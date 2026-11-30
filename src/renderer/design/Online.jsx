import {useEffect,useRef,useState} from 'preact/hooks';
import {signal} from '@preact/signals';
import {AudioLines,Play,Square,ExternalLink,PanelLeftClose,X} from 'lucide-preact';
import {Button,IconButton,Section,Toggle,Modal,toast} from '../ui.jsx';
import {fileUrl} from '../player.js';
import {stockServiceStatus} from '../../shared/stockStatus.js';
import {StockVideoPreview} from './StockVideoPreview.jsx';
import {projectEpoch} from '../editor/store.js';
import {currentDesign,designCommit,openDesign,selection} from './store.js';
import {newDesign,newLayer,fitBox} from '../../shared/design.js';
import {ensureImage,designDir} from './assets.js';
import {uid} from '../../shared/model.js';
import {LibraryCard} from './LibraryPanel.jsx';
import {LibrarySections} from './LibrarySection.jsx';
import {clearLibraryPreview,createFromTemplate} from './library.js';
export const stockConfig=signal(null);
export const STOCK_KINDS={photo:'Photos',illustration:'Illustrations',vector:'Vectors',icon:'Icons',video:'Videos',music:'Music',sfx:'Sound Effects'};
const offers=kinds=>(kinds||[]).map(k=>STOCK_KINDS[k]).join(', ');
export async function refresh(patch){stockConfig.value=await window.api.stockSettings(patch);return stockConfig.value;}
const fail=e=>toast(e.message,{kind:'error'});
export function StockCostsDialog({provider,onClose}){
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 const enable=async()=>{
  setBusy(true);setError('');
  try{await window.api.stockAcceptCosts(provider.id);await refresh();onClose();}
  catch(e){setError(e.message);}
  finally{setBusy(false);}
 };
 return <Modal title={`Enable ${provider.name} stock tools?`} class="stock-cost-dialog" width={480} onClose={()=>{if(!busy)onClose();}} footer={<><Button disabled={busy} onClick={onClose}>Cancel</Button><Button variant="primary" disabled={busy} onClick={enable}>{busy?'Enabling…':'Enable Stock Tools'}</Button></>}>
  <p>You are connected to {provider.name}. Reccut needs your permission to use its stock tools.</p>
  <p>Searches, previews and downloads may use your account credits and plan limits. {provider.name} determines availability and cost.</p>
  <p class="hint">Your choice is remembered until you sign out.</p>
  {error&&<p class="stock-settings-error" role="alert">{error}</p>}
 </Modal>;
}
export function OnlineSettings({sourcesOnly=false,focusProvider=null}){
 const [keys,setKeys]=useState({}),[checks,setChecks]=useState({}),[busy,setBusy]=useState(''),[cost,setCost]=useState(null),[catalog,setCatalog]=useState(''),[focused,setFocused]=useState(focusProvider);
 const root=useRef(null),c=stockConfig.value;
 useEffect(()=>{refresh().then(config=>{
  setCatalog(config.catalog||'');
  if(sessionStorage.getItem('focus-image-sources')){sessionStorage.removeItem('focus-image-sources');requestAnimationFrame(()=>root.current?.scrollIntoView({block:'start'}));}
 }).catch(fail);},[]);
 useEffect(()=>{setFocused(focusProvider);},[focusProvider]);
 useEffect(()=>{if(focused&&c)requestAnimationFrame(()=>root.current?.querySelector(`[data-stock-provider="${focused}"]`)?.scrollIntoView({block:'nearest'}));},[focused,Boolean(c),c?.providers.length]);
 const run=async(id,fn)=>{setBusy(id);try{await fn();await refresh();}catch(e){fail(e);}finally{setBusy('');}};
 if(!c)return <p class="hint">Loading stock services…</p>;
 const available=(c.availablePlugins||[]).filter(p=>!p.installed);
 return <div class="stock-settings" id="image-source-settings" ref={root}>
  <Section title="Online Resources" collapsible={false} class="section stock-settings-section" actions={<label class="stock-service-toggle"><span>Allow online searches</span><Toggle checked={c.enabled!==false} onChange={enabled=>refresh({enabled}).catch(fail)}/></label>}>
   <p class="hint">Search terms go to the services you enable. Media is downloaded when you preview or use it.</p>
  </Section>
  <Section title="Stock Services" collapsible={false} class="section stock-settings-section">
   {c.providers.map(p=>{
    const status=stockServiceStatus(p),isBusy=busy===p.id,connected=p.signIn?p.signedIn:p.hasKey||!p.requiresKey;
    const saveKey=()=>run(p.id,async()=>{await window.api.stockSaveKey(p.id,keys[p.id]);setKeys(old=>({...old,[p.id]:''}));setChecks(old=>({...old,[p.id]:null}));});
    return <section class={`stock-service${focused===p.id?' focused':''}`} data-stock-provider={p.id} aria-label={p.name} key={p.id}>
     <header class="stock-service-heading"><h4>{p.name}</h4><span class={`stock-service-status ${status.state}`}>{c.enabled===false?'Online resources off':status.label}</span></header>
     <p class="stock-service-kinds">{offers(p.kinds)}</p>
     <label class="stock-service-toggle"><Toggle checked={c.sources?.[p.id]!==false} disabled={Boolean(busy)} onChange={enabled=>refresh({sources:{[p.id]:enabled}}).catch(fail)}/><span>Use {p.name} in searches</span></label>
     {status.state==='activation'&&<div class="stock-service-notice"><b>One more step</b><p>You are connected. Enable stock tools below to allow searches, previews and downloads using your account credits and plan limits.</p></div>}
     {p.requiresKey&&<div class="stock-service-key">
      <label for={`stock-key-${p.id}`}>{p.keyLabel||`${p.name} API key`}</label>
      <div class="stock-service-key-input"><input id={`stock-key-${p.id}`} class="text-input" aria-label={`${p.name} API key`} type="password" autoComplete="off" maxLength={2000} disabled={Boolean(busy)} value={keys[p.id]||''} placeholder={p.hasKey?'Key saved — enter to replace':'Paste your API key'} onInput={e=>setKeys({...keys,[p.id]:e.currentTarget.value})}/><Button disabled={!keys[p.id]?.trim()||Boolean(busy)} onClick={saveKey}>{p.hasKey?'Replace Key':'Save Key'}</Button></div>
     </div>}
     <div class="stock-service-actions">
      {connected&&p.costsCredits&&!p.costAccepted&&<Button variant="primary" disabled={Boolean(busy)||!p.enabled} onClick={()=>setCost(p)}>Enable {p.name}…</Button>}
      {p.signIn&&<><Button variant={p.signedIn?undefined:'primary'} disabled={Boolean(busy)||!p.signedIn&&!p.enabled} onClick={()=>run(p.id,async()=>{if(p.signedIn)await window.api.stockSignOut(p.id);else{await window.api.stockSignIn(p.id);setFocused(p.id);}})}>{isBusy?'Waiting for browser…':p.signedIn?'Sign Out':'Sign In'}</Button>{isBusy&&<Button onClick={()=>window.api.stockSignOut(p.id).catch(fail)}>Cancel Sign In</Button>}</>}
      {p.requiresKey&&<>
       <Button disabled={!p.ready||!p.enabled||Boolean(busy)||p.costsCredits&&!p.costAccepted} onClick={()=>run(p.id,async()=>{setChecks(old=>({...old,[p.id]:null}));const result=await window.api.stockTestConnection(p.id);setChecks(old=>({...old,[p.id]:`Connection OK · ${result.count} sample results`}));})}>{isBusy?'Working…':'Test Connection'}</Button>
       {p.keyHelpUrl&&<Button onClick={()=>window.api.openExternal(p.keyHelpUrl)}>Get API Key…</Button>}
       {p.hasKey&&<Button disabled={Boolean(busy)} onClick={()=>run(p.id,async()=>{await window.api.stockSaveKey(p.id,'');setChecks(old=>({...old,[p.id]:null}));})}>Remove Key</Button>}
      </>}
      <Button onClick={()=>window.api.openExternal(p.homepage)}>Website</Button>
     </div>
     {checks[p.id]&&<p class="hint" role="status">{checks[p.id]}</p>}
     {p.approvalRequired&&<p class="hint">Pexels app approval is required before this service can connect. You can save your key now.</p>}
     {p.requiresKey&&!p.hasKey&&<p class="hint">Save your API key above to connect this service.</p>}
     {p.costsCredits&&p.costAccepted&&<p class="hint">Stock tools are enabled. Account credits and plan limits apply until you sign out.</p>}
     {p.plugin&&<details class="stock-service-management"><summary>Manage source</summary><div class="stock-service-actions">
      <Button disabled={Boolean(busy)} onClick={()=>run(p.id,async()=>{const file=await window.api.saveFileDialog({title:'Export Stock Source',defaultPath:p.id+'.json'});if(file)await window.api.writeText(file,JSON.stringify(await window.api.stockManifest(p.id),null,2));})}>Export Source…</Button>
      <Button disabled={Boolean(busy)} onClick={()=>run(p.id,()=>window.api.stockRemove(p.id))}>Remove Service</Button>
     </div></details>}
    </section>;
   })}
  </Section>
  {available.length>0&&<Section title="Add a Service" collapsible={false} class="section stock-settings-section"><p class="hint">Connect another service using your own API key.</p>{available.map(p=><section class="stock-service" key={p.id} aria-label={`Add ${p.name}`}>
   <header class="stock-service-heading"><h4>{p.name}</h4></header><p class="stock-service-kinds">{offers(p.kinds)}</p>
   <p class="hint">{p.description}</p>
   <div class="stock-service-actions"><Button disabled={Boolean(busy)} onClick={()=>run(p.id,async()=>{await window.api.stockAddPlugin(p.id);setFocused(p.id);})}>Add {p.name}</Button><Button onClick={()=>window.api.openExternal(p.keyHelpUrl)}>Get API Key…</Button></div>
  </section>)}</Section>}
  <details class="stock-settings-advanced"><summary>Advanced sources and storage</summary><div class="stock-settings-section">
   <div class="stock-service-actions"><Button disabled={Boolean(busy)} onClick={()=>run('import',async()=>{const file=await window.api.openFileDialog({title:'Import Stock Source',filters:[{name:'JSON',extensions:['json']}]});if(file)await window.api.stockInstall(JSON.parse(await window.api.readText(file)));})}>Import Stock Source…</Button></div>
   <p class="hint">Keys and tokens stay on this computer and are never included in shared sources or projects. Encrypted system storage is used when available; otherwise credentials stay in memory for this session.</p>
   <p class="hint">Unsplash requires an approved confidential-key proxy and is not offered as a personal-key source.</p>
  </div></details>
  {!sourcesOnly&&<Section title="Online Template Catalog" collapsible={false} class="section stock-settings-section"><p class="hint">Reccut's catalog is set up for new profiles. Find it in Design → Templates → More Templates. You can use another catalog address, or clear the address and save to turn it off.</p><div class="stock-service-key-input"><input class="text-input" aria-label="Template catalog URL" placeholder="https://…/index.json" value={catalog} onInput={e=>setCatalog(e.currentTarget.value)}/><Button onClick={()=>refresh({catalog:catalog.trim()}).catch(fail)}>Save Catalog</Button></div></Section>}
  {cost&&<StockCostsDialog provider={cost} onClose={()=>setCost(null)}/>}
 </div>;
}
function StockImage({item,catalog=false}){
 const [url,setUrl]=useState('');useEffect(()=>{let alive=true;(catalog?window.api.stockCatalogPreview(item.id):window.api.stockPreview(item.token)).then(p=>{if(alive)setUrl(fileUrl(p))}).catch(()=>{});return()=>{alive=false}},[item.token,item.id]);
 return url?<img src={url} alt="" draggable={false}/>:<span class="dz-stock-loading">{item.providerName||'Template'}</span>;
}
async function placeStock(item,point){const epoch=projectEpoch.value,base=currentDesign.value,dir=await designDir(),result=await window.api.stockDownload(item.token,dir),image=await ensureImage(result.path);if(!image||epoch!==projectEpoch.value||base!==currentDesign.value)return;const d=base||newDesign({name:'Stock Design'}),id=uid(),box=fitBox(image.naturalWidth,image.naturalHeight,d.width*.9,d.height*.9),layer=newLayer('image',{name:result.name,asset:id,...box,x:(point?.x??d.width/2)-box.w/2,y:(point?.y??d.height/2)-box.h/2,fit:'contain'});clearLibraryPreview();designCommit(p=>{p.designAssets[id]={id,name:result.name,path:result.path,copied:true,origin:'placed',width:image.naturalWidth,height:image.naturalHeight,source:result.source};p.designs[d.id]={...d,layers:[...d.layers,layer]}});if(!base)openDesign(d.id);selection.value=[layer.id];}
export const DESIGN_STOCK_KINDS=['photo','illustration','vector','icon'];
// What a service still needs before it can search, or '' when it is ready.
function needs(p){return stockServiceStatus(p).reason;}
export function StockServicesDialog({onClose,focusProvider=null}){return <Modal title="Stock Services" class="stock-services-dialog" width={700} onClose={onClose} footer={<Button variant="primary" onClick={onClose}>Done</Button>}><OnlineSettings sourcesOnly focusProvider={focusProvider}/></Modal>;}
let audio=null,playingToken=signal('');
async function play(item){
 if(audio){audio.pause();audio=null;}if(playingToken.value===item.token){playingToken.value='';return;}
 playingToken.value=item.token;const file=await window.api.stockListen(item.token);if(playingToken.value!==item.token)return;
 audio=new Audio(fileUrl(file));audio.onended=()=>{playingToken.value='';};await audio.play();
}
export function stopStockAudio(){audio?.pause();audio=null;playingToken.value='';}
const seconds=ms=>{const s=Math.round(Number(ms)/1000);return s>0?` · ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'';};
export const stockCredit=item=>[item.author?`${item.author} / ${item.providerName}`:item.providerName,item.license].filter(Boolean).join(' · ');
async function openStockSource(item){
 try{const details=item.pageUrl?item:await window.api.stockDetails(item.token);const url=details.pageUrl||details.licenseUrl||stockConfig.value?.providers.find(p=>p.id===item.provider)?.homepage;if(url)await window.api.openExternal(url);else toast('This service did not provide a source page.',{kind:'error'});}catch(e){fail(e);}
}
// A plain card for rooms without the Design library cards (Edit).
export function StockCard({item,actions}){
 const [busy,setBusy]=useState(false),playing=playingToken.value===item.token;
 const run=async fn=>{setBusy(true);try{await fn(item);}catch(e){fail(e);}finally{setBusy(false);}};
 return <div class="stock-card" title={`${item.title||STOCK_KINDS[item.kind]} · ${stockCredit(item)}`} onContextMenu={async e=>{e.preventDefault();const id=await window.api.popupMenu([...actions.map(a=>({id:a.label,label:a.label})),{separator:true},{id:'source',label:'View Source and License'}]);if(id==='source')openStockSource(item);else{const a=actions.find(a=>a.label===id);if(a)run(a.run);}}}>
  <>{item.media==='video'?<StockVideoPreview item={item}>{item.preview&&<StockImage item={item}/>}</StockVideoPreview>:<div class="stock-thumb">{item.preview?<StockImage item={item}/>:<AudioLines size={28}/>}{item.media==='audio'&&<button type="button" class="stock-play" title={playing?'Stop':'Listen'} aria-label={playing?'Stop':'Listen'} onClick={()=>play(item).catch(e=>{playingToken.value='';fail(e);})}>{playing?<Square size={14}/>:<Play size={14}/>}</button>}</div>}</>
  <b>{item.title||STOCK_KINDS[item.kind]}</b><small>{stockCredit(item)}{item.media==='audio'?seconds(item.durationMs):''}</small>
  <div class="stock-card-actions">{actions.map((a,i)=><Button key={a.label} class="small" variant={i?undefined:'primary'} disabled={busy} onClick={()=>run(a.run)}>{busy&&!i?'Downloading…':a.label}</Button>)}</div>
 </div>;
}
// Rooms whose Stock is popped out into its own window ('design', 'edit').
export const stockPopout=signal([]);
export const popOutStock=room=>{if(!stockPopout.value.includes(room))stockPopout.value=[...stockPopout.value,room];};
export const dockStock=room=>{stockPopout.value=stockPopout.value.filter(r=>r!==room);};
// Search, media type and service per room survive docking and popping out.
const memory={};
const searchMemory=(room,kinds)=>memory[room]||(memory[room]=signal({term:'',kind:kinds[0],provider:''}));
// Searches every connected service at once, for one kind of media at a time. `room` keys the memory.
export function StockBrowser({room,kinds,query,renderCard,grid='dz-library-grid'}){
 const mem=searchMemory(room,kinds),saved=mem.value;
 const own=query===undefined,term=own?saved.term:query,kind=kinds.includes(saved.kind)?saved.kind:kinds[0],provider=saved.provider;
 const [result,setResult]=useState({key:'',rows:[],more:false,failed:false,rate:false,errors:[]}),[request,setRequest]=useState({key:'',page:1}),[loading,setLoading]=useState(false),[online,setOnline]=useState(navigator.onLine),[revision,setRevision]=useState(0),[setup,setSetup]=useState(false),[cost,setCost]=useState(null);
 const remember=patch=>{mem.value={...mem.peek(),...patch};};
 const setTerm=term=>remember({term}),setKind=kind=>remember({kind}),setProvider=provider=>remember({provider});
 const c=stockConfig.value,q=term.trim(),providers=(c?.providers||[]).filter(p=>p.enabled&&p.kinds?.includes(kind)),ready=providers.filter(p=>!needs(p)),waiting=providers.filter(needs),addable=(c?.availablePlugins||[]).filter(p=>!p.installed&&!p.approvalRequired&&p.kinds?.includes(kind));
 // An unavailable selected service must never silently send the query to other services.
 const from=provider,popped=stockPopout.value.includes(room),selected=from?ready.filter(p=>p.id===from):ready;
 const key=JSON.stringify([q,kind,from]),page=request.key===key?request.page:1;
 const {rows,more,failed,rate,errors=[]}=result.key===key?result:{rows:[],more:false,failed:false,rate:false,errors:[]};
 const popout=()=>{
  const target=room==='design-search'?'design':room;
  searchMemory(target,kinds).value={term,kind,provider};
  popOutStock(target);
 };
 useEffect(()=>{refresh().catch(()=>{});const retry=()=>{setOnline(navigator.onLine);setRevision(v=>v+1)};window.addEventListener('online',retry);window.addEventListener('offline',retry);return()=>{window.removeEventListener('online',retry);window.removeEventListener('offline',retry);stopStockAudio();}},[]);
 useEffect(()=>{stopStockAudio();setRequest({key,page:1});},[key]);
 useEffect(()=>{
  let alive=true;
  if(!q||!online||!c||c.enabled===false||!selected.length){setLoading(false);return;}
  setLoading(true);
  const timer=setTimeout(async()=>{
   try{
    const r=await window.api.stockSearch({query:q,page,kind,provider:from||undefined});
    if(alive)setResult(old=>({key,rows:page===1||old.key!==key?r.items:[...old.rows,...r.items.filter(item=>!old.rows.some(row=>row.token===item.token))],more:r.more,failed:r.offline,rate:r.rateLimited,errors:r.errors||[]}));
   }catch{if(alive)setResult(old=>({...old,key,rows:old.key===key?old.rows:[],more:false,failed:true,rate:false,errors:[]}));}
   finally{if(alive)setLoading(false);}
  },400);
  return()=>{alive=false;clearTimeout(timer);};
 },[key,page,online,c,revision]);
 const label=STOCK_KINDS[kind].toLowerCase();
 const chosen=c?.providers.find(p=>p.id===from),status=chosen&&stockServiceStatus(chosen),supported=chosen?.kinds?.includes(kind);
 const connect=p=>{if(p&&stockServiceStatus(p).state==='activation')setCost(p);else setSetup(p?.id||true);};
 const blocked=from?chosen&&supported?status.reason:`${chosen?.name||'The selected service'} is unavailable for ${label}. Select All services or choose another service.`:waiting.length?waiting.map(p=>`${p.name}: ${needs(p)}`).join(' '):`No connected service offers ${label}.`;

 return <div class="stock-browser">
  <div class="stock-toolbar">{own&&<input class="text-input" type="search" aria-label="Search stock" placeholder={`Search ${label}`} value={term} onInput={e=>setTerm(e.currentTarget.value)}/>}<span class="spacer"/><Button class="small" onClick={()=>setSetup(true)}>{ready.length?'Services…':'Add Service…'}</Button>{room&&!popped&&<IconButton icon={ExternalLink} title="Open Stock in its own window" onClick={popout}/>}</div>
  <div class="stock-chips" role="tablist" aria-label="Media type">{kinds.map(k=><button type="button" role="tab" key={k} aria-selected={k===kind} class={k===kind?'active':''} onClick={()=>setKind(k)}>{STOCK_KINDS[k]}</button>)}</div>
  {c?.enabled!==false&&(providers.length>0||provider)&&<div class="stock-chips services" role="tablist" aria-label="Service">
   <button type="button" role="tab" aria-selected={!provider} class={!provider?'active':''} onClick={()=>setProvider('')}>All services</button>
   {providers.map(p=>{const need=needs(p);return <button type="button" role="tab" key={p.id} aria-selected={from===p.id} class={`${from===p.id?'active':''}${need?' waiting':''}`} title={need?`${p.name}: ${need}`:`Only ${p.name}`} onClick={()=>{setProvider(p.id);if(need)connect(p);}}>{p.name}</button>;})}
  </div>}
  {c?.enabled===false?<><p class="hint">Online resources are off, so stock services are not searched.</p><Button onClick={()=>refresh({enabled:true}).catch(fail)}>Turn On Online Resources</Button></>
  :!c?<p class="hint">Loading services…</p>
  :!selected.length?<div class="stock-empty"><p class="hint">{blocked}{!from&&addable.length?` ${addable.map(p=>p.name).join(' and ')} can.`:''}</p><Button variant="primary" onClick={()=>connect(supported?chosen:null)}>{supported&&status?.state==='activation'?`Enable ${chosen.name}…`:supported&&status?.state==='sign-in'?`Sign In to ${chosen.name}…`:waiting.length?'Connect Service…':'Add Service…'}</Button></div>
  :<>
   {!online?<p class="hint">Reccut is offline. Go online to search stock.</p>
   :!q?<p class="hint">Search {label} from {selected.map(p=>p.name).join(', ')}. Credits travel with what you use.</p>
   :<>{loading&&<p class="hint">Searching…</p>}{rate&&<p class="hint">A service reached its request limit. Try again later.</p>}{errors.length>0&&!loading&&<div class="stock-search-errors" role="alert">{errors.map(error=><p class="hint" key={error.provider}>{error.message}</p>)}<Button class="small" onClick={()=>setRevision(v=>v+1)}>Try Again</Button>{errors.some(error=>error.code==='authentication')&&<Button class="small" onClick={()=>setSetup(errors.find(error=>error.code==='authentication').provider)}>Sign In…</Button>}</div>}{failed&&!loading&&!rate&&!errors.length&&<p class="hint">The services could not be reached. Check your connection and try again.</p>}{!loading&&!failed&&!errors.length&&!rows.length&&<p class="hint">No {label} found for “{q}”.</p>}
    <div class={grid}>{rows.map(renderCard)}</div>
    {more&&<Button disabled={loading} onClick={()=>setRequest({key,page:page+1})}>More {STOCK_KINDS[kind]}</Button>}</>}
  </>}
  {cost&&<StockCostsDialog provider={cost} onClose={()=>setCost(null)}/>}
  {setup&&<StockServicesDialog focusProvider={typeof setup==='string'?setup:null} onClose={()=>{setSetup(false);refresh().catch(()=>{});}}/>}
 </div>;
}
// Shown in the panel while Stock is in its own window.
export function StockPoppedOut({room}){return <div class="stock-empty"><p class="hint">Stock is open in its own window.</p><Button onClick={()=>dockStock(room)}>Put Back in Panel</Button></div>;}
// A movable, resizable window centred over the app. It opens large; drag the title bar to move it.
export function StockWindow({room,children}){
 const fit=b=>{const w=Math.min(window.innerWidth,b.w),h=Math.min(window.innerHeight,b.h);return{w,h,x:Math.max(0,Math.min(window.innerWidth-w,b.x)),y:Math.max(0,Math.min(window.innerHeight-h,b.y))};};
 const [box,setBox]=useState(()=>{const w=Math.min(1100,window.innerWidth-40),h=Math.min(820,window.innerHeight-80);return{x:Math.round((window.innerWidth-w)/2),y:Math.round((window.innerHeight-h)/2),w,h};});
 const cleanup=useRef(null),root=useRef(null);
 useEffect(()=>{
  const previous=document.activeElement;root.current?.focus();
  const resize=()=>setBox(b=>fit(b));window.addEventListener('resize',resize);
  return()=>{cleanup.current?.();window.removeEventListener('resize',resize);if(previous?.isConnected)previous.focus();};
 },[]);
 const begin=(e,resizing=false)=>{
  if(e.button!==0||!resizing&&e.target.closest('button'))return;
  e.preventDefault();cleanup.current?.();
  const start={...box,x0:e.clientX,y0:e.clientY},pointer=e.pointerId;
  const move=ev=>{
   if(ev.pointerId!==pointer)return;
   const dx=ev.clientX-start.x0,dy=ev.clientY-start.y0;
   setBox(resizing?fit({...start,w:Math.max(360,start.w+dx),h:Math.max(300,start.h+dy)}):fit({...start,x:start.x+dx,y:start.y+dy}));
  };
  const up=ev=>{if(ev.pointerId===pointer)cleanup.current?.();};
  const cancel=()=>cleanup.current?.();
  try{e.currentTarget.setPointerCapture(pointer);}catch{}
  cleanup.current=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);window.removeEventListener('blur',cancel);cleanup.current=null;};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);window.addEventListener('blur',cancel);
 };
 return <div ref={root} tabIndex={-1} class="stock-window" role="dialog" aria-label="Stock" onKeyDown={e=>{e.stopPropagation();if(e.key==='Escape'&&!e.target.closest('.modal'))dockStock(room);}} style={{left:`${box.x}px`,top:`${box.y}px`,width:`${box.w}px`,height:`${box.h}px`}}>
  <header onPointerDown={e=>begin(e)}><b>Stock</b><span class="spacer"/><IconButton icon={PanelLeftClose} title="Put Back in Panel" onClick={()=>dockStock(room)}/><IconButton icon={X} title="Close" onClick={()=>dockStock(room)}/></header>
  <div class="stock-window-body">{children}</div>
  <button type="button" class="stock-window-resize" aria-label="Resize Stock window" title="Drag to resize, or use arrow keys" onPointerDown={e=>begin(e,true)} onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const step=e.shiftKey?50:10;setBox(b=>fit({...b,w:Math.max(360,b.w+(e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0)),h:Math.max(300,b.h+(e.key==='ArrowDown'?step:e.key==='ArrowUp'?-step:0))}));}}/>
 </div>;
}
const designStockCard=item=><LibraryCard key={item.token} id={`stock:${item.token}`} apply={(_,point)=>placeStock(item,point)} title={`${item.title||STOCK_KINDS[item.kind]} · ${stockCredit(item)}`} menuItems={[{id:'source',label:'View Source and License',run:()=>openStockSource(item)}]}><StockImage item={item}/><b>{item.title||item.providerName}</b><small>{stockCredit(item)}</small></LibraryCard>;
export function StockPanel(){return stockPopout.value.includes('design')?<StockPoppedOut room="design"/>:<StockBrowser room="design" kinds={DESIGN_STOCK_KINDS} renderCard={designStockCard}/>;}
// The panel and floating window share their search, media type and service.
export function DesignStockWindow(){return <StockWindow room="design"><StockBrowser room="design" kinds={DESIGN_STOCK_KINDS} renderCard={designStockCard}/></StockWindow>;}
export function StockSearchSection({query=''}){if(!query.trim()||stockConfig.value?.enabled===false)return null;if(stockPopout.value.includes('design'))return <StockPoppedOut room="design"/>;return <section class="dz-library-section"><header><h3>Stock</h3></header><StockBrowser room="design-search" query={query} kinds={DESIGN_STOCK_KINDS} renderCard={designStockCard}/></section>;}
export function MoreTemplates(){const [items,setItems]=useState([]);stockConfig.value;useEffect(()=>{let alive=true;window.api.stockCatalog().then(r=>{if(alive)setItems(r)}).catch(()=>{});return()=>{alive=false}},[stockConfig.value]);if(!items.length)return null;return <LibrarySections sections={[{id:'online-templates',title:'More Templates',items,render:item=><LibraryCard key={item.id} id={`catalog:${item.id}`} apply={async()=>{const epoch=projectEpoch.value,template=await window.api.stockCatalogFile(item.id);if(epoch===projectEpoch.value)await createFromTemplate(template)}}><StockImage item={item} catalog/><b>{item.name}</b></LibraryCard>}]}/>;}
