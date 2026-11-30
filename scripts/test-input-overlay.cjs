// Real recorder canvas and IPC, isolated profile and synthetic helper events.
// No global keyboard reading, downloads, camera or microphone are used.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const assert = require('node:assert/strict'), crypto = require('node:crypto');
const { EventEmitter } = require('node:events');
const electron = require('electron'), root = path.resolve(__dirname, '..');

if (!electron.app) {
  (async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reccut-input-overlay-'));
    const build = path.join(dir, 'build'); fs.mkdirSync(build);
    for (const name of fs.readdirSync(path.join(root, 'build'))) {
      if (!['app.js', 'app.js.map', 'app.css', 'app.css.map'].includes(name))
        fs.symlinkSync(path.join(root, 'build', name), path.join(build, name));
    }
    await require('esbuild').build({ stdin: { contents: `import './src/renderer/app.jsx';
      import * as engine from './src/renderer/recorder/engine.js';
      import {saveSettings} from './src/renderer/recorder/settings.js';
      import {heldAt} from './src/shared/model.js';
      import {drawInputOverlay} from './src/shared/render.js';
      window.overlayTest={engine,saveSettings,heldAt,drawInputOverlay};`, resolveDir: root, loader: 'jsx' },
      outfile: path.join(build, 'app.js'), bundle: true, format: 'esm', platform: 'browser', target: 'chrome130',
      jsx: 'automatic', jsxImportSource: 'preact', loader: { '.svg': 'text' } });
    fs.copyFileSync(path.join(root, 'build/app.css'), path.join(build, 'app.css'));
    const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE;
    const child = require('node:child_process').spawn(electron, [__filename, dir], { env, cwd: root, stdio: 'inherit' });
    child.on('exit', code => { if (code === 0) fs.rmSync(dir, { recursive: true, force: true }); process.exitCode = code ?? 1; });
  })().catch(error => { console.error(error); process.exitCode = 1; });
} else {
  const { app, BrowserWindow } = electron, dir = process.argv[2];
  const profile = path.join(dir, 'profile'); fs.mkdirSync(profile); fs.mkdirSync(path.join(dir, 'videos'));
  app.setPath('appData', profile); app.setPath('userData', profile); app.setPath('videos', path.join(dir, 'videos'));
  const helper = Buffer.from('synthetic helper for overlay test');
  const hash = crypto.createHash('sha256').update(helper).digest('hex');
  const keys = require('../src/main/keystrokes'), asset = keys.assetName();
  assert.ok(asset, 'test needs a platform supported by the add-on');
  const addonDir = path.join(profile, 'addons/keystrokes'); fs.mkdirSync(addonDir, { recursive: true });
  fs.writeFileSync(path.join(addonDir, asset), helper);
  fs.writeFileSync(path.join(addonDir, 'addon.json'), JSON.stringify({ version: '1.0.0', sha256: hash, gameConsentAt: 'fixture' }));
  const packId = asset.replace(/^reccut-/, '').replace(/\.exe$/, '');
  const addonCatalog = { packages: { [packId]: { files: [{ path: asset, sha256: hash }] } } };
  let proc, helperArgs;
  require.cache[require.resolve('../src/main/keystrokes')].exports = { ...keys, createKeystrokes: opts => keys.createKeystrokes({ ...opts, addonCatalog,
    spawnSyncImpl: () => ({ stdout: 'granted\n' }), spawnImpl: (_file, args) => {
      helperArgs = args; proc = new EventEmitter(); proc.stdout = new EventEmitter();
      proc.stdin = { end: () => proc.emit('exit', 0) }; proc.kill = () => proc.emit('exit', 0);
      return proc;
    } }) };
  const load = BrowserWindow.prototype.loadFile;
  BrowserWindow.prototype.loadFile = function (file, ...args) {
    return load.call(this, file === path.join(root, 'build/index.html') ? path.join(dir, 'build/index.html') : file, ...args);
  };
  const timeout = setTimeout(() => { console.error('Input overlay UI test timed out'); app.exit(1); }, 60000);
  let started = false;
  app.on('browser-window-created', (_event, win) => {
    win.webContents.on('did-finish-load', async () => {
      if (started || !win.webContents.getURL().endsWith('/build/index.html')) return;
      started = true;
      const js = code => win.webContents.executeJavaScript(`{${code}}`);
      const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
      const wait = async code => { for (let n = 0; n < 160; n++) { if (await js(code)) return; await pause(25); } throw Error(`Condition failed: ${code}`); };
      const key = (type, keyCode) => win.webContents.sendInputEvent({ type, keyCode });
      const blue = () => js(`(()=>{const c=document.querySelector('.rec-preview canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]<40&&d[i+1]>95&&d[i+1]<165&&d[i+2]>200)n++;return n})()`);
      try {
        await wait(`!!window.overlayTest && !!document.querySelector('[aria-label="Welcome to Reccut"]')`);
        await js(`navigator.mediaDevices.getUserMedia=async()=>{throw Error('No media devices in overlay test')};document.querySelector('[aria-label="Welcome to Reccut"] button').blur();
          [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Create Project').click();void 0`);
        await wait(`!!document.querySelector('[aria-label="AI Models (Optional)"]')`);
        await js(`[...document.querySelector('[aria-label="AI Models (Optional)"]').querySelectorAll('button')].find(b=>b.textContent.trim()==='Not Now').click();void 0`);
        await wait(`!document.querySelector('.modal-backdrop') && !!document.querySelector('.rec-preview canvas')`);
        await js(`overlayTest.saveSettings({showKeys:true,inputKeyboard:'half',inputOverlay:true,inputPills:false,screenId:null,cameraId:null});
          document.activeElement?.blur();overlayTest.engine.setActive(true);void 0`);
        win.show(); win.focus();
        await pause(200);
        assert.equal(await blue(), 0);
        key('keyDown', 'W'); await pause(100);
        const one = await blue(); assert.ok(one > 50, 'W must light up before recording, even without selected media');
        key('keyDown', 'D'); await pause(100);
        assert.ok(await blue() > one * 1.5, 'two keys stay highlighted together');
        key('keyUp', 'W'); await pause(100);
        assert.ok(await blue() > 50, 'D stays highlighted after W is released');
        key('keyUp', 'D'); await pause(100); assert.equal(await blue(), 0);
        await js(`const input=document.createElement('input');input.type='password';input.id='private-overlay-test';document.body.append(input);input.focus();void 0`);
        key('keyDown', 'W'); await pause(100); assert.equal(await blue(), 0, 'private text fields never light preview keys');
        key('keyUp', 'W');
        await js(`document.querySelector('#private-overlay-test').remove();void 0`);
        const recordingDir = await js(`window.api.recBegin({t0:Date.now(),base:${JSON.stringify(path.join(dir, 'recordings'))},keys:{keyboard:'half',shortcuts:true}})`);
        await js(`overlayTest.engine.recording.value=true;void 0`);
        assert.deepEqual(helperArgs, ['--game']);
        // Local DOM keys must not substitute for the global helper during recording.
        key('keyDown', 'W'); await pause(100); assert.equal(await blue(), 0); key('keyUp', 'W');
        proc.stdout.emit('data', 'READY\nD W\nD D\n'); await pause(100);
        assert.ok(await blue() > one * 1.5, 'helper presses light the real recording preview');
        proc.stdout.emit('data', 'U W\n'); await pause(100); assert.ok(await blue() > 50);
        proc.stdout.emit('data', 'U D\n'); await pause(100); assert.equal(await blue(), 0);
        await js(`window.api.recFinish({duration:1,pauses:[],overlays:{inputs:{on:true,keyboard:'half'}}})`);
        await js(`overlayTest.engine.recording.value=false;void 0`);
        const rec = JSON.parse(fs.readFileSync(path.join(recordingDir, 'recording.json'), 'utf8'));
        assert.deepEqual(rec.inputs.map(row => row.slice(1)), [['W', 1], ['D', 1], ['W', 0], ['D', 0]]);
        const playback = await js(`(()=>{const rec=${JSON.stringify(rec)},c=document.createElement('canvas');c.width=1920;c.height=1080;
          const g=c.getContext('2d');overlayTest.drawInputOverlay(g,{keyboard:'half',held:overlayTest.heldAt(rec.inputs,rec.inputs[0][0])},c.width,c.height);
          const d=g.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]<40&&d[i+1]>95&&d[i+1]<165&&d[i+2]>200)n++;return n})()`);
        assert.ok(playback > 50, 'saved presses light up in the shared playback/export renderer');
        assert.equal(proc.listenerCount('exit') > 0, true);
        console.log('Input overlay UI: focused preview, simultaneous keys, release, private fields, helper IPC, saved events and playback passed.');
        clearTimeout(timeout); app.exit(0);
      } catch (error) { console.error(error); clearTimeout(timeout); app.exit(1); }
    });
  });
  require('../src/main/main');
}
