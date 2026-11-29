/* Arte de píxel original y determinista. Solo cambia la presentación; nunca el estado. */
(function(root){'use strict';
const A=root.DeadCabinArt,E=root.DeadCabinEngine,Scene=root.DeadCabinSceneArt,Chapters=root.DeadCabinChapterArt;
if(!A||!E)return;
const ink='#10191b',wood='#604632',edge='#a68055',gold='#eac083',cold='#486b6b',bone='#c5bba0',red='#9d5149';
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
function marks(seed,count,w,h){let n=seed|0,s='';for(let j=0;j<count;j++){n=(Math.imul(n,1664525)+1013904223)|0;let x=(n>>>0)%(w-4);n=(Math.imul(n,1664525)+1013904223)|0;let y=(n>>>0)%(h-4);s+=rect(x,y,j%3+1,1,j%5?'#b3977040':'#8eb9ad45')}return s}
function prop(type,x=0,y=0,k=1){let s='';const b=(a,c,w,h,t)=>rect(x+a*k,y+c*k,w*k,h*k,t);
switch(type){
case 'library':s=b(1,1,30,6,ink)+b(2,2,28,4,wood)+Array.from({length:13},(_,i)=>b(3+i*2,2,1,3,i%3?edge:red)).join('')+b(7,16,18,12,ink)+b(9,18,14,8,wood)+b(11,19,3,2,gold);break;
case 'bedroom':s=b(5,2,21,30,ink)+b(7,4,17,26,wood)+b(8,5,15,6,bone)+b(8,14,15,14,red)+b(10,16,11,2,edge);break;
case 'kitchen':s=b(2,3,27,10,ink)+b(4,5,23,6,wood)+b(7,6,5,3,gold)+b(18,6,5,3,gold)+b(5,19,23,11,ink)+b(7,21,19,7,wood)+b(9,23,14,2,edge);break;
case 'bath':s=b(2,8,29,20,bone)+b(5,11,23,13,cold)+b(7,14,19,2,'#7ea4a2')+b(23,2,3,9,edge);break;
case 'garden':s=b(1,4,4,28,wood)+b(27,2,4,30,wood)+b(4,8,24,3,cold)+b(7,23,18,4,'#3f5d48')+b(13,15,5,6,gold);break;
case 'altar':s=b(5,4,22,25,ink)+b(7,6,18,21,red)+b(14,9,4,14,gold)+b(10,15,12,3,gold)+b(3,26,26,3,edge);break;
case 'mirror':s=b(7,2,18,29,gold)+b(9,4,14,25,cold)+b(10,6,7,2,'#9ac0bd')+b(16,14,4,7,ink);break;
case 'dining':s=b(3,8,26,18,ink)+b(5,10,22,14,wood)+b(7,11,18,2,edge)+b(12,15,8,4,gold)+b(12,3,8,3,wood)+b(12,28,8,3,wood);break;
case 'radio':s=b(2,7,28,19,ink)+b(4,9,24,15,wood)+b(6,11,13,10,gold)+b(7,14,11,1,ink)+b(23,11,3,3,bone)+b(23,18,3,3,bone)+b(9,4,2,4,edge);break;
case 'entrance':s=b(8,2,16,28,ink)+b(10,4,12,25,wood)+b(13,9,1,18,edge)+b(19,17,2,2,gold)+b(2,27,28,4,edge);break;
case 'cellar':s=b(2,7,12,22,ink)+b(4,9,8,18,wood)+b(18,4,12,24,ink)+b(20,6,8,20,wood)+b(4,14,8,2,edge)+b(20,12,8,2,edge)+b(20,21,8,2,edge);break;
case 'attic':s=b(2,6,28,3,wood)+b(5,10,22,17,ink)+b(8,13,16,11,wood)+b(10,16,12,2,edge)+b(4,27,24,2,edge);break;
case 'shed':s=b(3,5,26,5,wood)+b(7,10,4,22,edge)+b(21,10,4,22,edge)+b(13,11,3,17,bone)+b(14,25,12,3,ink);break;
case 'storage':s=b(2,3,13,13,wood)+b(4,5,9,2,edge)+b(17,11,13,18,ink)+b(19,13,9,14,wood)+b(21,17,5,2,edge);break;
case 'lounge':s=b(3,5,26,11,red)+b(5,7,22,7,wood)+b(3,21,26,8,ink)+b(5,20,22,6,red)+b(11,16,11,3,edge);break;
default:s=b(3,3,5,26,wood)+b(24,3,5,26,wood)+b(7,8,18,2,edge)+b(7,21,18,2,edge)+b(13,11,6,9,ink);break;
}return s}
function room(i,known){if(!known)return `<svg class="room-art pixel-art" viewBox="0 0 64 64" preserveAspectRatio="none" aria-hidden="true">${rect(0,0,64,64,ink)}${marks(i+99,18,64,64)}${rect(4,4,56,2,'#44514b')}${rect(4,58,56,2,'#44514b')}${rect(4,4,2,56,'#44514b')}${rect(58,4,2,56,'#44514b')}</svg>`;
const type=E.ROOM_TYPES[i]||'hall',stone=['bath','cellar','altar'].includes(type),base=stone?'#424b48':'#4c3c2e';let floor=rect(0,0,64,64,ink)+rect(3,3,58,58,base);for(let n=0;n<9;n++)floor+=stone?rect(4,5+n*7,56,1,'#68726b'):rect(5+n*7,4,1,56,'#806347');
function roomDetail(i){const x=9+(i*17)%35,y=12+(i*23)%37;
const motifs=[
 rect(x,y,8,2,red)+rect(x+2,y+2,3,4,red)+rect(x+10,y+6,2,2,red),
 rect(x,y,9,7,ink)+rect(x+2,y+2,5,3,cold)+rect(x+3,y+3,2,1,'#b4d7c9'),
 rect(x,y,6,3,edge)+rect(x+2,y-3,2,3,gold)+rect(x-2,y+3,10,1,'#a88b6080'),
 rect(x,y,10,6,bone)+rect(x+2,y+1,6,1,ink)+rect(x+3,y+3,4,1,red),
 rect(x,y,9,2,'#648476')+rect(x+2,y-4,2,10,'#648476')+rect(x+7,y+1,5,2,ink)
];return motifs[i%5]+rect(13+(i*7)%29,47,2,1,gold)+rect(35+(i*11)%16,18,1,2,bone)}
const glow=rect(8,8,22,2,'#b9915366')+rect(8,10,14,2,'#b9915344');
return `<svg class="room-art pixel-art" viewBox="0 0 64 64" preserveAspectRatio="none" aria-hidden="true">${floor}${marks(i*167+31,30,64,64)}${rect(3,3,58,3,edge)}${rect(3,3,3,58,edge)}${rect(58,3,3,58,ink)}${rect(3,58,58,3,ink)}<g transform="translate(6 6)">${prop(type,0,0,1.55)}</g>${roomDetail(i)}${glow}${rect(48,8,4,5,gold)}${rect(47,13,6,1,edge)}</svg>`}
const sprites={hero:['....CC....','...CCCC...','...SSSS...','...SCCS...','...CCCC...','..CWWWWC..','..CWWWWC..','..CWCCWC..','...WCCW...','..WW..WW..'],possessed:['...BBBB...','..BSSSSB..','..SRRS S..'.replace(' ',''),'...BBBB...','..BRBBRB..','.B.RBBR.B.','...BBBB...','..BB..BB..'],stalker:['..B....B..','.BB.BB.BB.','..BBBBBB..','...RRRR...','..BBBBBB..','.BB.BBBB..','BB..BBBB..','...BB.BB..'],brute:['..BB..BB..','.BBBBBBBB.','BBBBRRBBBB','BBBBBBBBBB','BBBBBBBBBB','.BBBBBBBB.','..BB..BB..'],boss:['B.BB..BB.B','BBBBBBBBBB','.BBRRRRBB.','..BBBBBB..','.BBBBBBBB.','BBBBBBBBBB','BB.BBBB.BB','...BB.BB..'],wraith:['...CCCC...','..CCCCCC..','..CRR RCC.'.replace(' ',''),'.CCCCCCCC.','CCCCCCCCCC','CC.CCCC.CC','C..C..C..C'],leech:['.RRRRRRRR.','RRRRRRRRRR','RRRBBBBRRR','RRBRRRRBRR','RRRBBBBRRR','.RRRRRRRR.','R.RR..RR.R'],heart:['.RR....RR.','RRRR..RRRR','RRRRRRRRRR','.RRRRRRRR.','..RRRRRR..','...RRRR...','....RR....']};
function sprite(type){let rows=sprites[type]||sprites.possessed,p={B:ink,C:cold,R:red,S:bone,W:wood};return rows.map((row,y)=>[...row].map((ch,x)=>p[ch]?rect(x*3,y*3,3,3,p[ch]):'').join('')).join('')}
A.roomArt=room;
A.miniature=function(type){let kind=type==='hero'?'hero':(sprites[type]?type:'possessed');return `<svg class="miniature-art pixel-art" viewBox="0 0 36 42" aria-hidden="true" focusable="false">${rect(2,35,32,4,ink)}${rect(5,33,26,3,edge)}<g transform="translate(3 2)">${sprite(kind)}</g></svg>`};
A.portraitArt=function(id){let coat=id==='medic'?cold:id==='occultist'?'#56405a':wood,hair=id==='medic'?red:ink;return `<svg class="pixel-art" viewBox="0 0 48 48" role="img" aria-label="Retrato pixel art"><rect width="48" height="48" fill="${ink}"/>${marks(id.length*91,30,48,48)}${rect(7,34,34,14,coat)}${rect(13,12,22,23,hair)}${rect(16,17,16,17,bone)}${rect(17,23,3,2,ink)}${rect(28,23,3,2,ink)}${rect(22,29,5,2,red)}${rect(12,37,24,3,edge)}${rect(4,4,40,2,edge)}</svg>`};
A.eventArt=function(type){let t=['heart','blood','claw','mouth'].includes(type)?red:['eye','sigil','moon','roots'].includes(type)?cold:gold;let motif=rect(82,27,36,13,t)+rect(72,40,56,17,t)+rect(80,57,40,15,t)+rect(91,72,18,14,t)+rect(94,32,5,6,ink)+rect(108,32,5,6,ink);if(type==='lantern')motif=rect(85,27,30,55,edge)+rect(90,32,20,43,gold)+rect(95,45,10,17,red);if(type==='cross')motif=rect(94,22,12,63,t)+rect(75,42,50,14,t);return `<svg class="pixel-art" viewBox="0 0 200 118" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración pixel art de ${type}">${rect(0,0,200,118,ink)}${rect(4,4,192,110,'#32413e')}${marks(type.length*637,55,200,118)}${rect(10,88,180,18,wood)}${motif}${rect(4,4,192,3,edge)}${rect(4,111,192,3,edge)}</svg>`};
if(Scene){const old=Scene.render;root.DeadCabinSceneArt=Object.freeze({render:function(game,engine){if(!game||!engine)return old(game,engine);let i=Math.max(0,Math.min(24,Number(game.pos)||0)),type=engine.ROOM_TYPES[i]||'hall',foes=(game.enemies||[]).filter(e=>e.pos===i),rift=(game.sealSpots||[]).includes(i)&&!(game.sealed||[]).includes(i),clue=(game.objectiveSpots||[]).includes(i)&&!(game.objectiveDone||[]).includes(i),cursed=(game.cursed||[]).includes(i),status=foes.length?'amenaza':rift?'grieta':cursed?'maldición':clue?'pista':'exploración';let s=rect(0,0,320,148,ink)+rect(6,5,308,91,'#253536')+rect(6,96,308,48,'#46392f');for(let n=0;n<10;n++)s+=rect(8+n*32,99,2,43,'#806347');s+=rect(16,12,49,70,wood)+rect(20,17,41,61,ink)+rect(23,20,35,55,cold)+rect(250,12,53,70,wood)+rect(254,16,45,62,ink)+rect(260,21,33,52,'#354e50')+rect(232,25,22,6,gold)+rect(230,31,27,2,'#b3935a');s+=`<g transform="translate(106 37)">${prop(type,0,0,2.8)}</g>`;s+=rect(9,10,301,3,wood)+rect(8,65,302,3,'#6d5642')+rect(73,9,5,84,wood)+rect(242,9,5,84,wood)+rect(20,85,278,4,ink)+rect(91,104,82,2,'#9d7442')+rect(120,109,63,1,'#b98e4d')+rect(30,26,24,2,'#86adb0')+rect(267,24,22,2,'#86adb0')+marks(i*613+(game.chapter||1)*19,100,320,148);if(rift)s+=rect(147,101,30,5,'#ad76ba')+rect(158,85,8,20,'#ad76ba');if(clue)s+=rect(204,114,11,9,gold);if(cursed)s+=rect(8,86,304,4,red);if(foes.length)s+=`<g transform="translate(226 61) scale(2.5)">${sprite(foes[0].type)}</g>`;s+=rect(2,2,316,2,edge)+rect(2,144,316,2,edge);return `<svg class="premium-scene-art pixel-art" viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración pixel art de ${status} en ${engine.ROOM_NAMES[i]}">${s}</svg>`}})}
if(Chapters){Chapters.render=function(chapter){
 const id=Math.max(1,Math.min(8,Number(chapter)||1));
 const skies=['#20343a','#1d3640','#27362f','#322830','#263137','#243838','#342b32','#33242a'];
 let s=rect(0,0,320,110,ink)+rect(2,2,316,76,skies[id-1])+rect(2,78,316,30,'#1a2625');
 // A stepped roof, rough timber, silhouettes and warm windows remain legible at thumbnail size.
 s+=rect(223,8,24,24,'#a5a890')+rect(226,11,18,18,bone);
 for(let n=0;n<11;n++){let x=n*32+(n*id)%9,h=19+(n*13+id*7)%27;
  s+=rect(x,78-h,5,h,ink)+rect(x-8,78-h+10,21,5,ink)+rect(x-5,78-h+4,15,4,ink)}
 s+=rect(77,58,166,46,ink)+rect(82,62,156,42,wood);
 for(let n=0;n<13;n++)s+=rect(84+n*12,63,2,38,n%3?edge:ink);
 for(let n=0;n<12;n++){let y=26+n*3,w=8+n*6;
  s+=rect(160-w,24+y-26,w*2,4,ink)+rect(162-w,25+y-26,w*2-4,2,'#665548')}
 s+=rect(103,68,28,25,ink)+rect(107,71,20,18,gold)+rect(115,72,2,17,ink)+rect(107,79,20,2,ink);
 s+=rect(189,68,28,25,ink)+rect(193,71,20,18,gold)+rect(201,72,2,17,ink)+rect(193,79,20,2,ink);
 s+=rect(146,70,28,33,ink)+rect(151,75,18,28,'#241c1c')+rect(164,88,2,2,gold);
 s+=rect(72,99,174,3,edge)+rect(3,104,314,4,ink);
 s+=rect(92,68,5,22,'#42615b')+rect(222,64,4,24,'#42615b');
 if(id>1)s+=`<g transform="translate(259 61) scale(1.45)">${sprite(id===8?'heart':id===7?'boss':id===5?'wraith':id===4?'brute':'stalker')}</g>`;
 s+=marks(id*281,75,320,110);
 return `<svg class="chapter-art pixel-art" viewBox="0 0 320 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración pixel art del capítulo ${id}">${s}</svg>`
}}

})(globalThis);
