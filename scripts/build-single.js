'use strict';
/* Construye un único HTML ejecutable en file:// sin servidor ni dependencias. */
const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');
let source=fs.readFileSync(path.join(root,'index.html'),'utf8');
const style=['style.css','premium.css','cinematic.css','illustration.css','edition18.css','edition20.css','edition21.css','edition22.css','edition23.css','edition24.css','edition25.css','edition211.css','edition30.css','edition30rc2.css','edition30rc6.css','edition31-visual-polish.css','pixel-art-32.css'].map(n=>fs.existsSync(path.join(root,'css',n))?fs.readFileSync(path.join(root,'css',n),'utf8'):'').join('\n');
const js=['engine.js','art.js','premium-art.js','chapter-art.js','audio.js','horror-director.js','feedback.js','card-ui.js','telemetry.js','tension.js','atmosphere.js','scene-art.js','pixel-art-32a.js','premium-atlases-33g.js','app.js','cinematic.js'].filter(name=>fs.existsSync(path.join(root,'js',name))).map(name=>fs.readFileSync(path.join(root,'js',name),'utf8'));
source=source.replace(/\s*<link rel="stylesheet" href="css\/[^"]+">/g,'');source=source.replace('</head>',`<style>\n${style}\n</style>\n</head>`);
source=source.replace(/\s*<script src="js\/[^"]+" defer><\/script>/g,'');
source=source.replace(/\s*<link rel="manifest" href="manifest\.webmanifest">/,'');
source=source.replace(/\s*<link rel="apple-touch-icon" href="assets\/icon-180\.png">/,'');
const icon=fs.readFileSync(path.join(root,'assets/icon.svg')).toString('base64');
source=source.replace('<link rel="icon" href="assets/icon.svg" type="image/svg+xml">',`<link rel="icon" href="data:image/svg+xml;base64,${icon}" type="image/svg+xml">`);
source=source.replace(/<script>if \("serviceWorker" in navigator.*?<\/script>/s,'');
const all=js.map(x=>`<script>\n${x.replace(/<\/script/gi,'<\\/script')}\n</script>`).join('\n');
source=source.replace('</body>',all+'\n</body>');
for(const asset of [...['rooms','chapters','portraits'].map(name=>`assets/art/${name}-premium.webp`),...['hero','possessed','stalker','brute','boss','wraith','leech','heart'].map(name=>`assets/art/actors/${name}.webp`)]){
 source=source.replaceAll(asset,`data:image/webp;base64,${fs.readFileSync(path.join(root,asset)).toString('base64')}`);
}
const output=path.resolve(root,'JUGAR-SIN-INSTALAR.html');fs.writeFileSync(output,source);
const release=path.resolve(root,'..','DEAD-CABIN-404-v3.0-RC6-JUGAR.html');fs.writeFileSync(release,source);
console.log('Creado:',output,'('+Buffer.byteLength(source)+' bytes)');
console.log('Creado:',release);
