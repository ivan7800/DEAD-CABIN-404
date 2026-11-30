/* Checks local release wiring without browser/network dependencies. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('all CSS and JS referenced in index exist and are local',()=>{
 const html=read('index.html');for(const [,url] of html.matchAll(/(?:src|href)="((?:js|css)\/[a-z-]+\.(?:js|css))"/g)){
  assert.ok(fs.existsSync(path.join(root,url)),`Missing ${url}`);
 }
 assert.match(html,/premium-art\.js/);assert.match(html,/illustration\.css/);assert.match(html,/cinematic-room/);
});
test('PWA precaches all runtime scripts and styles',()=>{
 const html=read('index.html'),sw=read('sw.js');for(const [,url] of html.matchAll(/(?:src|href)="((?:js|css)\/[a-z-]+\.(?:js|css))"/g))assert.ok(sw.includes(`'./${url}'`),`Uncached ${url}`);
 assert.match(sw,/dead-cabin-404-v3-0-rc6/);
});
test('source contains no external font, tracking, or audio dependency',()=>{
 const html=read('index.html'),audio=read('js/audio.js');assert.doesNotMatch(html,/https?:\/\//);assert.doesNotMatch(audio,/fetch\(|\.mp3|\.ogg|\.wav/);
});
test('illustrations cover all 25 rooms and 7 enemy variants',()=>{
 const engine=require('node:vm'),ctx={globalThis:{}};ctx.globalThis.DeadCabinEngine={ROOM_TYPES:Array(25).fill('hall'),ENEMY_TYPES:Object.fromEntries(['possessed','stalker','brute','boss','wraith','leech','heart'].map(x=>[x,{}]))};
 ctx.globalThis.DeadCabinArt={roomArt:(i,k)=>k?`<svg><rect/></svg>`:'<svg></svg>'};
 engine.runInNewContext(read('js/premium-art.js'),ctx);for(let i=0;i<25;i++)assert.match(ctx.globalThis.DeadCabinArt.roomArt(i,true),new RegExp(`dcGlow${i}`));
 for(const type of ['hero','possessed','stalker','brute','boss','wraith','leech','heart'])assert.match(ctx.globalThis.DeadCabinArt.miniature(type),/miniature-art/);
});
test('pixel art renders every room and enemy with the scene module frozen',()=>{
 const vm=require('node:vm'),ctx={globalThis:{}};
 for(const name of ['engine','art','premium-art','chapter-art','scene-art','pixel-art-32a'])vm.runInNewContext(read(`js/${name}.js`),ctx);
 const {DeadCabinArt:A,DeadCabinEngine:E,DeadCabinSceneArt:S,DeadCabinChapterArt:C}=ctx.globalThis;
 assert.equal(new Set(E.ROOM_TYPES.map((_,i)=>A.roomArt(i,true))).size,25);
 assert.match(A.roomArt(0,false),/pixel-art/);
 for(const type of ['hero',...Object.keys(E.ENEMY_TYPES)])assert.match(A.miniature(type),/pixel-art/);
 assert.match(S.render(E.createGame(1),E),/premium-scene-art pixel-art/);
 for(let i=1;i<=8;i++)assert.match(C.render(i),/chapter-art pixel-art/);
});
test('premium atlases render all states locally and standalone embeds every asset',()=>{
 const vm=require('node:vm'),ctx={globalThis:{}};
 for(const name of ['engine','art','premium-art','chapter-art','scene-art','pixel-art-32a','premium-atlases-33g'])vm.runInNewContext(read(`js/${name}.js`),ctx);
 const {DeadCabinArt:A,DeadCabinEngine:E,DeadCabinSceneArt:S,DeadCabinChapterArt:C}=ctx.globalThis;
 for(let i=0;i<25;i++)assert.match(A.roomArt(i,true),/rooms-premium\.webp/);
 assert.match(A.roomArt(22,true),/viewBox="300 300 100 100"/);
 assert.doesNotMatch(A.roomArt(22,true),/<image[^>]+[xy]="-/);
 assert.match(A.miniature("hero"),/class="miniature-art atlas-art" viewBox="0 0 100 100"/);
 assert.match(A.miniature("hero"),/actors\/hero\.webp/);
 assert.doesNotMatch(A.miniature("hero"),/creatures-premium\.webp/);
 for(let i=1;i<=8;i++)assert.match(C.render(i),/chapters-premium\.webp/);
 for(const type of ['hero',...Object.keys(E.ENEMY_TYPES)]){
  assert.match(A.miniature(type),new RegExp(`actors/${type}\\.webp`));
  assert.ok(fs.existsSync(path.join(root,`assets/art/actors/${type}.webp`)));
  assert.match(read('sw.js'),new RegExp(`actors/${type}\\.webp`));
 }
 for(const id of ['scout','medic','occultist'])assert.match(A.portraitArt(id),/portraits-premium\.webp/);
 assert.match(S.render(E.createGame(1),E),/rooms-premium\.webp/);
 const html=read('JUGAR-SIN-INSTALAR.html');assert.equal((html.match(/data:image\/webp;base64,/g)||[]).length,11);
 for(const name of ['rooms','chapters','portraits'])assert.ok(fs.existsSync(path.join(root,`assets/art/${name}-premium.webp`)));
});
