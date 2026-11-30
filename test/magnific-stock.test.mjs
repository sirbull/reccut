import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const { createStockHost }=require('../src/main/stock');
const { mapResults,validateSource }=require('../src/shared/stockSources.cjs');
const { secrets }=require('../src/main/stock/secrets');
const source=require('../src/main/stock/builtins').find(p=>p.id==='magnific');
// Fields and nesting from an authenticated stock_search("woman", content_type="video")
// response and tools/list. Public sample IDs/URLs are replaced with test fixtures.
const item={id:123,title:'Woman at the beach',type:'video',previewUrl:'https://cdn.example.org/poster.jpg',videoPreviewUrl:'https://cdn.example.org/preview.mp4',premium:true,aiGenerated:false,creditCost:600};
const response={items:[item],pagination:{page:1,lastPage:2,total:75,perPage:20},instruction:'Use stock_get for details and stock_download for the licensed file.'};
const mp4=Buffer.concat([Buffer.from([0,0,0,24]),Buffer.from('ftypisom'),Buffer.alloc(32)]);
const storage={isEncryptionAvailable:()=>true,encryptString:s=>Buffer.from(s),decryptString:b=>b.toString()};
const temp=()=>fs.mkdtempSync(path.join(os.tmpdir(),'reccut-magnific-'));
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
function setup(dir,respond){
 secrets(dir,storage).set('magnific:oauth',{access_token:'test-only',expiresAt:Date.now()+3600000});
 const calls=[],files=[];
 const host=createStockHost({dir,cacheDir:path.join(dir,'cache'),safeStorage:storage,lookup:async()=>[{address:'8.8.8.8'}],fetchImpl:async(url,opts)=>{
  if(url==='https://mcp.magnific.com/'){
   const rpc=JSON.parse(opts.body);
   if(rpc.method!=='tools/call')return new Response(JSON.stringify({result:{}}));
   calls.push(rpc.params);
   const value=await respond(rpc.params.name,rpc.params.arguments);
   return new Response(JSON.stringify({result:{structuredContent:value}}));
  }
  files.push(url);return new Response(mp4);
 }});
 host.acceptCosts('magnific');return{host,calls,files};
}

test('the live Magnific search shape maps videos without requiring a download URL',()=>{
 assert.ok(validateSource(source));
 const rows=mapResults(source,response,{kind:'video',strict:true});
 assert.equal(rows.length,1);assert.equal(rows[0].preview,item.previewUrl);assert.equal(rows[0].videoPreview,item.videoPreviewUrl);
 assert.equal(rows[0].full,'');assert.equal(rows[0].media,'video');
});

test('old empty caches are bypassed and Magnific pagination determines More',async()=>{
 const dir=temp();try{
  const {host,calls}=setup(dir,(_tool,args)=>({...response,pagination:{...response.pagination,page:args.page}}));
  const old=digest(`magnific:${digest(JSON.stringify(source))}:woman:1:video`);
  fs.writeFileSync(path.join(dir,'cache',old+'.json'),JSON.stringify({time:Date.now(),value:[]}));
  const req={query:'woman',kind:'video',provider:'magnific'};
  const first=await host.search(req);assert.equal(first.items.length,1);assert.equal(first.more,true);assert.deepEqual(first.errors,[]);
  assert.equal(first.items[0].full,undefined);assert.equal(first.items[0].videoPreview,undefined);
  assert.equal(calls.length,1);assert.equal(calls[0].arguments.content_type,'video');
  await host.search(req);assert.equal(calls.length,1);
  const last=await host.search({...req,page:2});assert.equal(last.more,false);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test('preview, details and download use the verified camelCase fields and numeric tool IDs',async()=>{
 const dir=temp();try{
  const {host,calls,files}=setup(dir,(tool,args)=>{
   if(tool==='stock_search')return response;
   assert.equal(args.id,123);assert.equal(typeof args.id,'number');assert.equal(args.type,'video');
   if(tool==='stock_get')return {id:123,type:'video',previewUrl:null,url:'https://www.magnific.com/video/woman-123',author:{name:'Test Creator'},dimensions:{width:1920,height:1080}};
   assert.equal(tool,'stock_download');assert.equal(args.max_bytes,300e6);
   return {status:'ready',downloadUrl:'https://cdn.example.org/original.mp4',instruction:'Download this URL.'};
  });
  const {items}=await host.search({query:'woman',kind:'video',provider:'magnific'}),token=items[0].token;
  assert.ok(fs.existsSync(await host.videoPreview(token)));assert.deepEqual(files,[item.videoPreviewUrl]);
  const asset=await host.download(token,path.join(dir,'media'));
  assert.equal(asset.source.author,'Test Creator');assert.equal(asset.source.pageUrl,'https://www.magnific.com/video/woman-123');
  assert.equal(asset.source.full,undefined);assert.equal(asset.source.videoPreview,undefined);
  assert.equal(files.at(-1),'https://cdn.example.org/original.mp4');assert.deepEqual(fs.readFileSync(asset.path),mp4);
  await host.details(token);assert.equal(calls.filter(c=>c.name==='stock_get').length,1,'item details are cached');
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test('an unreadable nonempty response is an error, is not cached, and can recover on retry',async()=>{
 const dir=temp();let broken=true;try{
  const {host,calls}=setup(dir,()=>broken?{items:[{id:123,title:'No readable URLs'}]}:response);
  const req={query:'woman',kind:'video',provider:'magnific'};
  const failed=await host.search(req);assert.equal(failed.items.length,0);assert.equal(failed.errors[0].code,'response');assert.match(failed.errors[0].message,/could not read/);
  broken=false;const retry=await host.search(req);assert.equal(retry.items.length,1);assert.deepEqual(retry.errors,[]);assert.equal(calls.length,2);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});

test('a genuine empty result remains distinct from an unsupported response',()=>{
 assert.deepEqual(mapResults(source,{items:[]},{kind:'video',strict:true}),[]);
 assert.throws(()=>mapResults(source,{unexpected:[]},{kind:'video',strict:true}),{code:'STOCK_RESPONSE_UNSUPPORTED'});
});

test('MCP errors never trigger an unfiltered search or leak server text',async()=>{
 const dir=temp();try{
  const {host,calls}=setup(dir,()=>{throw Error('credential-must-not-be-shown');});
  const result=await host.search({query:'woman',kind:'video',provider:'magnific'});
  assert.equal(calls.length,1);assert.equal(calls[0].arguments.content_type,'video');
  assert.equal(result.errors[0].code,'request');assert.doesNotMatch(JSON.stringify(result),/credential-must-not-be-shown/);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
