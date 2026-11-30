/* Local art atlases: the SVG viewport crops each authored scene without extra requests per tile. */
(function(root){'use strict';
const A=root.DeadCabinArt,E=root.DeadCabinEngine,Ch=root.DeadCabinChapterArt,Scene=root.DeadCabinSceneArt;
if(!A||!E||!Ch||!Scene)return;
const rooms='assets/art/rooms-premium.webp',chapters='assets/art/chapters-premium.webp',portraits='assets/art/portraits-premium.webp';
const positions={attic:0,bedroom:1,library:2,garden:3,bath:4,hall:5,dining:6,altar:7,mirror:8,lounge:9,kitchen:10,radio:11,cellar:12,storage:13,shed:14,entrance:15};
const actors={hero:'assets/art/actors/hero.webp',possessed:'assets/art/actors/possessed.webp',stalker:'assets/art/actors/stalker.webp',brute:'assets/art/actors/brute.webp',boss:'assets/art/actors/boss.webp',wraith:'assets/art/actors/wraith.webp',leech:'assets/art/actors/leech.webp',heart:'assets/art/actors/heart.webp'};
const oldRoom=A.roomArt,oldMini=A.miniature,oldPortrait=A.portraitArt;
function sceneIndex(i){return positions[E.ROOM_TYPES[i]]??5}
function roomImage(n){const col=n%4,row=Math.floor(n/4);return `<svg style="overflow:hidden" x="0" y="0" width="100" height="100" viewBox="${col*100} ${row*100} 100 100"><image href="${rooms}" x="0" y="0" width="400" height="400" preserveAspectRatio="none"/></svg>`}
function actorImage(path){return `<image href="${path}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet"/>`}
A.roomArt=function(i,known){if(!known||i<0||i>=25)return oldRoom(i,known);const n=sceneIndex(i);return `<svg class="room-art atlas-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${roomImage(n)}<rect x="1" y="1" width="98" height="98" fill="none" stroke="#d6b27a" stroke-opacity=".47" stroke-width="2"/></svg>`};
A.miniature=function(type){if(!(type in actors))return oldMini(type);return `<svg class="miniature-art atlas-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${actorImage(actors[type])}<rect x="2" y="2" width="96" height="96" fill="none" stroke="#dbb77e" stroke-width="3"/></svg>`};
A.portraitArt=function(id){const n={scout:0,medic:1,occultist:2}[id];if(n===undefined)return oldPortrait(id);return `<svg class="atlas-art" viewBox="${n*100} 0 100 100" role="img" aria-label="Retrato del superviviente"><image href="${portraits}" x="0" y="0" width="300" height="100" preserveAspectRatio="none"/></svg>`};
Ch.render=function(chapter){const id=Math.max(1,Math.min(8,Number(chapter)||1)),col=(id-1)%2,row=Math.floor((id-1)/2);return `<svg class="chapter-art atlas-art" viewBox="${col*320} ${row*110} 320 110" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración del capítulo ${id}"><image href="${chapters}" x="0" y="0" width="640" height="440" preserveAspectRatio="none"/></svg>`};
root.DeadCabinSceneArt=Object.freeze({render:function(game,engine){if(!game||!engine)return Scene.render(game,engine);const i=Math.max(0,Math.min(24,Number(game.pos)||0)),n=sceneIndex(i),col=n%4,row=Math.floor(n/4),foes=(game.enemies||[]).filter(e=>e.pos===i),rift=(game.sealSpots||[]).includes(i)&&!(game.sealed||[]).includes(i),clue=(game.objectiveSpots||[]).includes(i)&&!(game.objectiveDone||[]).includes(i),cursed=(game.cursed||[]).includes(i);const status=foes.length?'amenaza':rift?'grieta':cursed?'maldición':clue?'pista':'exploración';let art=`<svg style="overflow:hidden" x="0" y="0" width="320" height="148" viewBox="${col*320} ${row*320+70} 320 148"><image href="${rooms}" x="0" y="0" width="1280" height="1280" preserveAspectRatio="none"/></svg>`;
 if(cursed)art+='<rect x="0" y="0" width="320" height="148" fill="#5a2433" opacity=".22"/>';
 if(rift)art+='<path d="M130 130h60m-50-8h40m-25-8h15" stroke="#d99fe3" stroke-width="5" fill="none"/>';
 if(clue)art+='<path d="M273 96h12v12h-12z" fill="#ead3a1" stroke="#624f3a" stroke-width="3"/>';
 if(foes.length&&foes[0].type in actors)art+=`<svg x="250" y="39" width="58" height="78" viewBox="0 0 100 100">${actorImage(actors[foes[0].type])}</svg>`;
 return `<svg class="premium-scene-art atlas-art" viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración de ${status} en ${engine.ROOM_NAMES[i]}">${art}<rect x="2" y="2" width="316" height="144" fill="none" stroke="#c2a477" stroke-width="3"/></svg>`}});
})(globalThis);
