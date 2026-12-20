const ASSETS={
 "bg": "assets/bg.jpg",
 "t1": "assets/t1.webp",
 "t2": "assets/t2.webp",
 "t3": "assets/t3.webp",
 "te": "assets/te.webp",
 "pl": "assets/pl.webp",
 "rn1": "assets/rn1.webp",
 "rn2": "assets/rn2.webp",
 "rn3": "assets/rn3.webp",
 "rn4": "assets/rn4.webp",
 "rn5": "assets/rn5.webp",
 "rn6": "assets/rn6.webp",
 "rn7": "assets/rn7.webp",
 "rn8": "assets/rn8.webp",
 "idle": "assets/idle.webp",
 "fs1": "assets/fs1.webp",
 "fs2": "assets/fs2.webp",
 "fs3": "assets/fs3.webp",
 "hd": "assets/hd.webp",
 "hr1": "assets/hr1.webp",
 "hr2": "assets/hr2.webp",
 "lc1": "assets/lc1.webp",
 "lc2": "assets/lc2.webp",
 "fr": "assets/fr.webp",
 "e1": "assets/e1.webp",
 "e2": "assets/e2.webp",
 "e3": "assets/e3.webp",
 "e4": "assets/e4.webp",
 "jump": "assets/jump.webp",
 "pj": "assets/pj.webp",
 "fwd": "assets/fwd.webp",
 "back": "assets/back.webp",
 "backT": "assets/backT.webp",
 "pause": "assets/pause.webp",
 "play": "assets/play.webp",
 "restart": "assets/restart.webp",
 "quit": "assets/quit.webp",
 "setting": "assets/setting.webp",
 "start": "assets/start.webp",
 "heart": "assets/heart.webp",
 "flagR": "assets/flagR.webp",
 "flagW": "assets/flagW.webp",
 "blk": "assets/blk.webp",
 "gem": "assets/gem.webp",
 "lad": "assets/lad.webp",
 "axe": "assets/axe.webp",
 "coin": "assets/coin.webp",
 "bridge": "assets/bridge.webp",
 "crack": "assets/crack.webp",
 "axeW": "assets/axe_weapon.webp",
 "grass": "assets/grass.webp"
};
const GR=[[2,2,96,68],[2,72,98,69],[2,143,88,60],[2,205,53,66],[2,273,207,35]],GS=.45;
const IDLEWAIT=4,FDT=.45,OY=80,T=60,R=9,A=ASSETS,I={},$=s=>document.querySelector(s),cv=$('#c'),X=cv.getContext('2d',{alpha:false});
const LV=[
// ===== LEVEL 1 · JUNGLE TRAIL — gentle intro: rolling hills, a rock staircase, ladders at a platform END and MID, a 3-high dirt wall hides the 3rd egg
{nm:'Jungle Trail',w:124,sp:2,fin:[119,6],
 gr:[[0,19,6],[21,31,6],[31,41,5],[44,66,6],[68,86,6],[89,105,6],[105,113,5],[113,124,6]],
 br:[[41,44,5],[86,89,6]],
 pl:[[24,29,3],[49,57,5],[51,57,4],[53,61,3],[96,102,2]],
 ld:[[28,3,5],[60,3,5],[98,2,5]],
 bk:[[8,3],[9,3],[10,3],[33,3],[34,3],[35,3],[55,1],[56,1],[116,3],[117,3]],
 co:[[5,7,5],[18,18,4],[19,20,3],[21,21,4],[22,23,5],[24,25,2],[27,28,2],[32,38,4],[41,43,4],[46,48,5],[49,50,4],[51,52,3],[53,56,2],
     [65,65,4],[66,67,3],[68,68,4],[70,74,5],[78,82,5],[86,88,5],[96,97,1],[99,99,1],[101,101,1],[107,111,4],[114,115,5]],
 gm:[[34,2],[57,2],[67,4],[109,3]],
 eg:[[26,2],[100,1]],
 dirt:[[76,6,3]],
 fr:[[13,6,11,16],[26,6,22,30],[36,5,33,39],[63,6,60,65],[81,6,78,85],[93,6,91,97],[109,5,106,112],[116,6,113,118]],
 cp:[[46,6],[70,6],[91,6]]},
// ===== LEVEL 2 · MISTY SWAMP — islands linked by collapsing bridges & stepping stones, a 2-stage ladder tower, a mid-platform ladder, a tree-wall you must climb over
{nm:'Misty Swamp',tint:'rgba(40,150,140,.22)',w:146,sp:1,fin:[141,6],
 gr:[[0,11,6],[15,28,6],[32,42,6],[55,67,6],[75,88,7],[88,100,6],[103,112,5],[116,128,6],[128,134,7],[134,146,6]],
 br:[[11,15,6],[28,32,6],[67,75,6],[112,116,5]],
 pl:[[16,21,4],[20,26,2],[44,46,5],[48,50,4],[52,54,5],[58,64,3],[82,87,3],[84,85,4],[84,85,5],[84,85,6]],
 ld:[[21,2,5],[61,3,5],[82,3,6]],
 bk:[[36,3],[37,3],[60,1],[93,3],[94,3],[95,3],[121,3],[122,3]],
 co:[[3,5,5],[11,14,5],[19,20,3],[22,23,1],[33,35,5],[38,41,5],[42,43,4],[46,47,3],[50,51,3],[56,57,5],[59,60,2],[62,63,2],
     [67,69,5],[71,74,5],[76,80,6],[82,83,2],[85,86,2],[89,92,5],[97,99,5],[99,99,4],[100,102,3],[103,103,4],[105,110,4],[112,115,4],
     [118,126,5],[129,133,6],[136,139,5]],
 gm:[[20,1],[61,2],[84,2],[124,2]],
 eg:[[24,1],[48,3],[70,5]],
 fr:[[7,6,5,10],[22,6,16,26],[37,6,33,40],[57,6,56,60],[64,6,62,66],[78,7,76,81],[93,6,89,97],[107,5,104,111],[124,6,119,127],[131,7,129,133],[139,6,135,143]],
 cp:[[16,6],[56,6],[89,6],[120,6]]},
// ===== LEVEL 3 · SUNSET CANOPY — vertical: terraces climb to a high plateau, a canyon you can fall into (ladder gets you out), floating branch highway, sealed rock cave, summit finish
{nm:'Sunset Canopy',tint:'rgba(255,150,50,.2)',w:136,sp:2,fin:[130,3],
 gr:[[0,15,6],[15,23,5],[23,34,7],[34,42,5],[42,52,4],[67,77,4],[77,99,6],[99,107,5],[107,115,4],[117,136,3]],
 br:[[23,31,5]],
 pl:[[8,14,2],[31,34,5],[53,56,3],[57,62,2],[64,67,3],[70,75,2],[85,90,1],[85,90,2],[85,90,3]],
 ld:[[9,2,5],[32,5,6],[74,2,3]],
 bk:[[37,3],[38,3],[39,3],[48,1],[49,1],[103,3],[104,3],[122,1],[123,1]],
 co:[[4,6,5],[10,11,1],[13,13,1],[16,21,4],[23,30,4],[24,26,6],[28,30,6],[35,40,4],[43,50,3],[53,55,2],[57,61,1],[64,66,2],[68,73,3],[71,73,1],
     [79,83,5],[92,98,5],[100,106,4],[108,114,3],[115,116,2],[118,121,2],[126,129,2]],
 gm:[[8,1],[27,3],[72,1],[110,2],[124,2]],
 eg:[[12,1],[27,6]],
 dirt:[[87,6,2]],
 fr:[[10,6,3,13],[19,5,16,22],[28,7,24,30],[36,5,35,40],[46,4,43,50],[59,2,57,61],[72,4,68,76],[80,6,77,84],[94,6,91,98],[103,5,100,106],[111,4,108,114],[125,3,119,129]],
 cp:[[17,5],[44,4],[68,4],[92,6],[109,4]]},
];
let W,g,ld,it,dm,dg,bb,fr,cps,fin,bt,db,pt,P,cam=0,lv=0,sc0=0,st='menu',lives,eggs,coins,gems,score,toast='',tt=0,spawn,ck,mute=0,tm=0,eggNeed=3;
const keys={},tc={};let jp=0,ap=0,near=0,nr=0;const jb=$('[data-p=j]');
function load(n){const d=n<0?cm2d():LV[n];W=d.w;g=Array.from({length:R},()=>Array(W).fill(0));const row={};
d.gr.forEach(([a,b,r])=>{for(let c=a;c<b;c++){row[c]=r;for(let y=r;y<R;y++)g[y][c]=1}});
d.br.forEach(([a,b,r])=>{for(let c=a;c<b;c++)g[r][c]=6});d.pl.forEach(([a,b,r])=>{for(let c=a;c<b;c++)g[r][c]=1});d.bk.forEach(([c,r])=>g[r][c]=3);
ld=d.ld.map(([c,a,b])=>({x:c*T,y:a*T,h:(b-a+1)*T}));it=[];
d.co.forEach(([a,b,r])=>{for(let c=a;c<=b;c++)it.push({k:'c',x:(c+.5)*T,y:(r+.5)*T})});
d.gm.forEach(([c,r])=>it.push({k:'g',x:(c+.5)*T,y:(r+.5)*T}));d.eg.forEach(([c,r],i)=>it.push({k:'e',i,x:(c+.5)*T,y:(r+.5)*T}));(d.hr||[]).forEach(([c,r])=>it.push({k:'h',x:(c+.5)*T,y:(r+.5)*T}));
dm={};dg={};bb={};(d.dirt||[]).forEach(([c,r,h],i)=>{for(let k=1;k<=h;k++)g[r-k][c]=7;dm[(r-1)*W+c]={i:d.eg.length+i}});
(d.wall||[]).forEach(([c,r,h])=>{for(let k=1;k<=h;k++)g[r-k][c]=7});
fr=d.fr.map(([c,r,a,b])=>({x:c*T,y:r*T-42,w:50,h:42,a:a*T,b:b*T,d:1,dead:0}));
cps=d.cp.map(([c,r])=>({x:c*T,y:r*T,on:0}));fin={x:d.fin[0]*T,y:d.fin[1]*T};bt={};db=[];pt=[];
spawn={x:d.sp*T,y:d.spy!==undefined?d.spy:(row[d.sp]||6)*T-56};eggNeed=d.eg.length+(d.dirt||[]).length;ck=spawn;eggs=coins=gems=0;lives=5;score=sc0;
P={x:spawn.x,y:spawn.y,vx:0,vy:0,w:34,h:56,face:1,og:0,jumps:0,cl:null,inv:0,atk:0,hu:0,it:0}}
const at=(c,r)=>c<0||c>=W?1:(r<0||r>=R?0:g[r][c]);
const SFXV={'hurt':0.5,'fall':0.5,'win':0.5,'bump':0.5,'ladder_jump':0.5,'jump':0.5,'double_jump':0.5,'attack':0.5,'dig_break':0.5,'egg':0.5,'dig_hit':0.5,'bridge_fall':0.5,'coin':0.5,'gem':0.5,'heart':0.5,'stomp':0.5,'checkpoint':0.5},SFX={};for(const k in SFXV){const a=new Audio('assets/sfx/'+k+'.wav');a.preload='auto';SFX[k]=a}
var ACX=null,SB={};(function(){const C=window.AudioContext||window.webkitAudioContext;if(!C||location.protocol=='file:')return;try{ACX=new C();for(const k in SFXV)fetch(SFX[k].src).then(r=>r.arrayBuffer()).then(b=>ACX.decodeAudioData(b)).then(d=>{SB[k]=d}).catch(()=>{});const rs=()=>{if(ACX.state!='running')ACX.resume().catch(()=>{})};['pointerdown','keydown','touchstart'].forEach(v=>addEventListener(v,rs,true))}catch(e){ACX=null}})();
function sfx(n){if(!opts.sfx)return;if(ACX&&ACX.state=='running'&&SB[n]){try{const s=ACX.createBufferSource(),g=ACX.createGain();s.buffer=SB[n];g.gain.value=Math.min(1,SFXV[n]);s.connect(g);g.connect(ACX.destination);s.start(0);return}catch(e){}}try{const a=SFX[n].cloneNode();a.volume=Math.min(1,SFXV[n]);a.play().catch(()=>{})}catch(e){}}
const BGM=new Audio('assets/main_menu.mp3');BGM.loop=true;BGM.volume=.5;BGM.preload='auto';
const MNU=new Audio('assets/main_menu.mp3');MNU.loop=true;MNU.volume=1;
function msync(){try{const m=opts.mus&&(st=='menu'||st=='settings'),p=opts.mus&&st=='play';
if(m){if(MNU.paused)MNU.play().catch(()=>{})}else if(!MNU.paused){MNU.pause();MNU.currentTime=0}
if(p){if(BGM.paused)BGM.play().catch(()=>{})}else if(!BGM.paused)BGM.pause()}catch(e){}}setInterval(msync,100);
function burst(x,y,col,n=8){if(!opts.gfx)return;if(opts.gfx==1)n=Math.ceil(n/2);for(let i=0;i<n;i++)pt.push({x,y,vx:(Math.random()-.5)*240,vy:-Math.random()*240,l:.6,col})}
function say(s){toast=s;tt=2}
function hurt(){if(P.inv>0)return;P.hu=.7;if(lv>=0)lives--;P.inv=1.5;sfx('hurt');if(lives<=0){lives=0;end('over')}}
function pit(){if(lv>=0)lives--;sfx('fall');if(lives<=0){lives=0;end('over');return}if(ck===spawn){const l=lives;load(lv);lives=l;P.inv=1.5;return}P.x=ck.x;P.y=ck.y;P.vx=P.vy=0;P.cl=null;P.inv=1.5}
let cu=0;
function countUp(){const bs=[...document.querySelectorAll('#wr b')],t0=performance.now(),id=++cu;bs.forEach(b=>b.textContent=(b.dataset.p||'')+0);
const f=t=>{if(id!=cu)return;let done=1;bs.forEach((b,i)=>{const p=Math.min(1,Math.max(0,(t-t0-i*300)/900));if(p<1)done=0;b.textContent=(b.dataset.p||'')+Math.round(+b.dataset.n*(1-Math.pow(1-p,3)))});if(!done)requestAnimationFrame(f)};requestAnimationFrame(f)}
function end(s){st=s;show(s);$('#hp').style.display='none';if(s=='win'){sfx('win');const sc=score-sc0;
$('#wi').innerHTML=[0,1,2].map(i=>`<img src="${A['e'+(i+1)]}" style="height:calc(46*var(--u))">`).join('');
$('#wr').innerHTML=`<div class="tb"><span>Eggs 3/3</span><b data-n="300">300</b><span>Coins ×${coins}</span><b data-n="${coins*10}">${coins*10}</b><span>Gems ×${gems}</span><b data-n="${gems*50}">${gems*50}</b><span class="t2">Level score</span><b class="t2" data-n="${sc}">${sc}</b><span class="t2">Total</span><b class="t2" data-n="${score}">${score}</b></div>`;
countUp();$('#nx').style.display=lv<LV.length-1?'block':'none'}}
function bump(c,r){g[r][c]=4;bb[r*W+c]=.2;const q=Math.random(),k=q<.3?'h':q<.65?'c':'g';sfx('bump');it.push({k,x:(c+.5)*T,y:r>0?r*T-26:(r+1)*T+26})}
function move(dt){let b=P.y+P.h;P.x+=P.vx*dt;
for(let r=Math.floor(P.y/T);r<=Math.floor((P.y+P.h-.01)/T);r++)for(let c=Math.floor(P.x/T);c<=Math.floor((P.x+P.w-.01)/T);c++){const v=at(c,r);if(v==1||v==3||v==4||v==7){if(P.vx>0)P.x=c*T-P.w;else if(P.vx<0)P.x=(c+1)*T}}
P.x=Math.max(15,Math.min(W*T-P.w-15,P.x));P.y+=P.vy*dt;let land=0;
if(!P.cl)for(let r=Math.floor(P.y/T);r<=Math.floor((P.y+P.h)/T);r++)for(let c=Math.floor(P.x/T);c<=Math.floor((P.x+P.w-.01)/T);c++){const v=at(c,r),tp=r*T;
if(v==1||v==3||v==4||v==7){if(P.vy>0){P.y=tp-P.h;P.vy=0;land=1}else if(P.vy<0){P.y=tp+T;P.vy=0;if(v==3)bump(c,r)}}
else if((v==2||v==6)&&P.vy>=0&&b<=tp+1&&P.y+P.h>tp){P.y=tp-P.h;P.vy=0;land=1;if(v==6&&!bt[r*W+c])bt[r*W+c]=.001}}
if(land){P.og=.1;P.jumps=0}}
function ov(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function dTarget(){const zx=P.face>0?P.x+P.w:P.x-60,zy=P.y-40,pc=P.y+P.h/2;let best=null,bd=1e9;
for(let r=Math.floor(zy/T);r<=Math.floor((P.y+P.h-1)/T);r++)for(let c=Math.floor(zx/T);c<=Math.floor((zx+60)/T);c++)if(at(c,r)==7){const q=Math.abs((c+.5)*T-(P.x+P.w/2))+Math.abs((r+.5)*T-pc)*2;if(q<bd){bd=q;best=[c,r]}}
return best}
function upd(dt){near=!P.cl&&!!dTarget();if(near!=nr){nr=near;jb.src=near?A.axe:A.jump}
const L=keys.KeyA||keys.ArrowLeft||tc.l,Rr=keys.KeyD||keys.ArrowRight||tc.r,U=keys.KeyW||keys.ArrowUp||tc.u,D=keys.KeyS||keys.ArrowDown||tc.d;
const J=jp||tc.jj;jp=0;tc.jj=0;P.inv=Math.max(0,P.inv-dt);P.hu=Math.max(0,P.hu-dt);P.it=!P.vx&&!P.cl&&P.og>.05&&!P.atk&&!P.hu&&!J&&!ap&&!U&&!D?P.it+dt:0;P.atk=Math.max(0,P.atk-dt);tm+=dt;
const feet=P.y+P.h,cx=P.x+P.w/2;
if(!P.cl&&(U||D)){const l=ld.find(l=>cx>l.x&&cx<l.x+T&&((U&&feet>l.y+8&&P.y<l.y+l.h)||(D&&feet>=l.y-4&&feet<l.y+l.h)));if(l){P.cl=l;P.x=l.x+T/2-P.w/2;P.vx=P.vy=0}}
if(P.cl){const l=P.cl;P.vy=((D?1:0)-(U?1:0))*160;P.vx=0;P.y+=P.vy*dt;P.x+=((Rr?1:0)-(L?1:0))*0;
if(J&&!at(Math.floor((P.x+P.w/2)/T),Math.floor((P.y+P.h/2)/T))){P.cl=null;P.vy=-520;P.jumps=1;P.vx=((Rr?1:0)-(L?1:0))*200;sfx('ladder_jump')}
else if(P.y+P.h<=l.y){P.y=l.y-P.h;P.vy=0;P.cl=null}else if(P.y+P.h>=l.y+l.h){P.y=l.y+l.h-P.h;P.cl=null}}
else{P.vx=((Rr?1:0)-(L?1:0))*260;if(P.vx)P.face=Math.sign(P.vx);P.og=Math.max(0,P.og-dt);
if(J){if(P.og>0&&P.jumps==0){P.vy=-700;P.jumps=1;P.og=0;sfx('jump')}else if(P.jumps<2){P.vy=-780;P.jumps=2;sfx('double_jump')}}
P.vy=Math.min(900,P.vy+2000*dt);move(dt)}
if(ap){ap=0;P.atk=.25;sfx('attack');
{const best=dTarget();
if(best){const [c,r]=best,k=r*W+c;dg[k]=(dg[k]||0)+1;burst((c+.5)*T,(r+.5)*T,'#2a6a4a',6);
if(dg[k]>=2){g[r][c]=0;sfx('dig_break');burst((c+.5)*T,(r+.5)*T,'#0a4a3a',14);if(dm[k]){it.push({k:'e',i:dm[k].i,x:(c+.5)*T,y:(r+.5)*T});say('Egg found underground!');sfx('egg')}}else sfx('dig_hit')}}
fr.forEach(f=>{if(!f.dead&&Math.abs(f.x+25-(cx+P.face*45))<55&&Math.abs(f.y-P.y)<50){f.dead=FDT;score+=25;burst(f.x+25,f.y+20,'#6c3',8)}})}
for(const k in bb){bb[k]-=dt;if(bb[k]<=0)delete bb[k]}
for(const k in bt){bt[k]+=dt;if(bt[k]>.5){const r=Math.floor(k/W),c=k%W;g[r][c]=0;delete bt[k];db.push({x:c*T,y:r*T,vy:0});sfx('bridge_fall')}}
db.forEach(d=>{d.vy+=1800*dt;d.y+=d.vy*dt});db=db.filter(d=>d.y<700);
const CT=20-OY;if(P.y<CT){P.y=CT;if(P.vy<0)P.vy=0}P.hb={x:P.x,y:P.y,w:P.w,h:P.h};
it=it.filter(i=>{if(Math.abs(i.x-cx)<34&&Math.abs(i.y-(P.y+P.h/2))<44){
if(i.k=='c'){coins++;score+=10;sfx('coin')}else if(i.k=='g'){gems++;score+=50;sfx('gem')}
else if(i.k=='h'){if(lives<5)lives++;score+=20;sfx('heart')}else{eggs++;score+=100;say('Egg '+eggs+'/'+eggNeed);sfx('egg')}
return false}return true});
fr.forEach(f=>{if(f.dead){f.dead-=dt;return}f.x+=f.d*60*dt;if(f.x<f.a)f.d=1;if(f.x+f.w>f.b)f.d=-1;if(ov(P,f)){if(P.vy>0&&P.y+P.h-P.vy*dt<=f.y+14){f.dead=FDT;P.vy=-480;P.jumps=1;score+=25;sfx('stomp')}else if(P.inv<=0){hurt();P.vy=-350;P.vx=-P.face*200}}});
fr=fr.filter(f=>!(f.dead&&f.dead<=0));
cps.forEach(c=>{if(!c.on&&Math.abs(cx-c.x)<30&&Math.abs(P.y+P.h-c.y)<80){c.on=1;ck={x:c.x,y:c.y-P.h};say('Saved!');sfx('checkpoint')}});
if(Math.abs(cx-fin.x)<35&&Math.abs(P.y+P.h-fin.y)<110){if(eggs>=eggNeed){if(lv<0){sfx('win');cedit('Level complete!')}else end('win')}else if(tt<.5)say('Collect all '+eggNeed+' eggs first! ('+eggs+'/'+eggNeed+')')}
if(P.y>R*T+80)pit();
pt.forEach(p=>{p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});pt=pt.filter(p=>p.l>0);tt=Math.max(0,tt-dt);
cam=Math.max(0,Math.min(W*T-VW,cx-VW/2))}
function sf(c,r){const v=g[r][c];return(v==1||v==2||v==7)&&(r==0||at(c,r-1)==0||at(c,r-1)==2||at(c,r-1)==6)}
function mkbg(){const im=I.bg,w=im.width,h=im.height,B=Math.round(w*.3),n=w-B,c=document.createElement('canvas');c.width=n;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,n,h,0,0,n,h);
const t=document.createElement('canvas');t.width=B;t.height=h;const y=t.getContext('2d');y.drawImage(im,n,0,B,h,0,0,B,h);y.globalCompositeOperation='destination-in';const gr=y.createLinearGradient(0,0,B,0);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=gr;y.fillRect(0,0,B,h);x.drawImage(t,0,0);I.bgs=c}
var mbB=null,mbX=null,mbOk=0;
var PSC={},PSK=0;
function ps(key,img,sx,sy,sw,sh,w,h,fl){const k=cv.height/540;if(PSK!=cv.height){PSC={};PSK=cv.height}const id=key+(fl?'f':'');let c=PSC[id];if(!c){c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';if(fl){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(img,sx,sy,sw,sh,0,0,c.width,c.height);PSC[id]=c}return c}
function pi(key,img,w,h,fl){return ps(key,img,0,0,img.width,img.height,w,h,fl)}
function mkbgd(k,tn){if(!I.bgs)mkbg();const c=document.createElement('canvas');c.width=Math.max(1,Math.round(540*I.bgs.width/I.bgs.height*k));c.height=cv.height;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(I.bgs,0,0,c.width,c.height);if(tn){x.fillStyle=tn;x.fillRect(0,0,c.width,c.height)}I.bgd=c;I.bgdT=tn}
function draw(){const k=cv.height/540;X.setTransform(k,0,0,k,0,0);X.imageSmoothingEnabled=true;X.imageSmoothingQuality=MOB?'medium':'high';const TH=(T+1)*I.t1.height/I.t1.width,GL=[];if(!I.bgs)mkbg();const bw=540*I.bgs.width/I.bgs.height,o=-((cam*.3)%bw);
if(!opts.gfx){X.fillStyle='#10241f';X.fillRect(0,0,VW,540)}if(opts.gfx){const tb=lv>=0?LV[lv].tint:(CM&&THM[CM.th||0][1]);if(!I.bgd||I.bgd.height!=cv.height||I.bgdT!==tb)mkbgd(k,tb);const D=I.bgd,dw=D.width;X.save();X.setTransform(1,0,0,1,0,0);for(let x=-Math.floor((cam*.3*k)%dw);x<cv.width;x+=dw)X.drawImage(D,x,0);X.restore()}
const tn=lv>=0?LV[lv].tint:(CM&&THM[CM.th||0][1]);
X.save();X.translate(-Math.round(cam),OY);
for(let c=Math.max(0,Math.floor(cam/T)-1);c<Math.min(W,Math.floor(cam/T)+Math.ceil(VW/T)+3);c++)for(let r=0;r<R;r++){const v=g[r][c];if(!v)continue;const x=c*T,y=r*T;
if(v==1||v==2||v==7){const s=r==0||at(c,r-1)==0||at(c,r-1)==2||at(c,r-1)==6;X.fillStyle='#002b25';X.fillRect(x,y,T,T+1);if(s){if((((c*73856093)^(r*19349663))>>>0)%100<45){let a=c,e=c;while(a>0&&sf(a-1,r))a--;while(e<W-1&&sf(e+1,r))e++;GL.push([x,y+T+1-TH,((c*2654435761)^(r*40503))>>>0,a*T,(e+1)*T])}X.save();if(c%2){X.translate(x+T,0);X.scale(-1,1);X.drawImage(I.t1,0,y+T+1-TH,T+1,TH)}else X.drawImage(I.t1,x,y+T+1-TH,T+1,TH);X.restore()}else X.drawImage(I.te,x,y,T+1,T+1)}
else if(v==6){const sh=bt[r*W+c]?(Math.random()-.5)*4:0;X.drawImage(I.bridge,x+sh,y,T,18)}
else{const u=bb[r*W+c]?1-bb[r*W+c]/.2:1;X.drawImage(I.blk,x,y+(u<1?-Math.sin(u*Math.PI*3)*(1-u)*9:0),T,T)}}
GL.forEach(([gx,gy,h,x0,x1])=>{const q=GR[h%GR.length],dw=q[2]*GS,dh=q[3]*GS;X.save();X.beginPath();X.rect(x0,gy-dh-20,x1-x0,dh+60);X.clip();X.drawImage(I.grass,q[0],q[1],q[2],q[3],gx+T/2-dw/2+((h>>3)%17-8),gy+6-dh,dw,dh);X.restore()});
db.forEach(d=>X.drawImage(I.bridge,d.x,d.y,T,18));
ld.forEach(l=>{const w=54,s=w/I.lad.width,th=I.lad.height*s;for(let y=0;y<l.h;y+=th){const h=Math.min(th,l.h-y);X.drawImage(I.lad,0,0,I.lad.width,h/s,l.x+T/2-w/2,l.y+y,w,y+th<l.h?h+.75:h)}});
for(const k in dg){const c=k%W,r=Math.floor(k/W);if(g[r][c]==7){X.drawImage(I.crack,c*T,r*T,T,T)}}
cps.forEach(c=>{const m=I.flagW;X.drawImage(m,c.x,c.y-90,90*m.width/m.height,90)});
X.drawImage(I.flagR,fin.x,fin.y-130,130*I.flagR.width/I.flagR.height,130);
it.forEach(i=>{const bob=0;if(i.k=='c'){const cw=26*Math.max(.08,Math.abs(Math.cos(tm*3+i.x)));X.drawImage(I.coin,i.x-cw/2,i.y+bob-13,cw,26)}
else{const m=i.k=='g'?I.gem:i.k=='h'?I.heart:I['e'+(((i.i||0)%3)+1)],h=i.k=='e'?44:32;X.drawImage(m,i.x-h*m.width/m.height/2,i.y+bob-h/2,h*m.width/m.height,h)}});
fr.forEach(f=>{if(f.dead){const m=I['fs'+Math.min(3,1+Math.floor((FDT-f.dead)/FDT*3))],dw=m.width*.348,dh=m.height*.348;X.drawImage(m,f.x+25-dw/2,f.y+f.h+2-dh,dw,dh)}else{const fh=58*I.fr.height/I.fr.width;X.drawImage(I.fr,f.x-4,f.y+f.h+2-fh,58,fh)}});
if(!(P.inv>0&&Math.floor(tm*14)%2)&&!(st=='edit'&&!CM.sp)){X.save();const cx=P.x+P.w/2,fy=P.y+P.h;X.translate(cx,fy);X.scale(P.face,1);const sq=P.vy<-100?1.06:P.vy>300?.96:1+Math.sin(tm*20)*(P.vx?.03:0);
if(P.cl){const m=I[((Math.floor(P.y/16)%2)+2)%2?'lc2':'lc1'],cw=76*m.width/m.height;X.scale(P.face,1);X.drawImage(m,-cw/2,-76,cw,76)}else if(P.hu>0){const m=P.vx?I[Math.floor(tm*10)%2?'hr2':'hr1']:I.hd,mw=m.width*76/220,mh=m.height*76/220;X.drawImage(m,-mw/2,-mh,mw,mh)}else if(P.og<=0){const m=I.pj,jw=m.width*76/220,jh=m.height*76/220;X.drawImage(m,-jw/2,-jh,jw,jh)}else if(P.vx&&P.og>0&&!P.cl){const m=I['rn'+(Math.floor(tm*14)%8+1)],rw=76*m.width/m.height;X.drawImage(m,-rw/2,-76,rw,76)}else if(P.it>IDLEWAIT){const pw=76*I.pl.width/I.pl.height;X.drawImage(I.pl,-pw/2*sq,-76,pw*sq,76)}else{const m=I.idle,iw=m.width*76/220,ih=m.height*76/220;X.drawImage(m,-iw/2*sq,-ih,iw*sq,ih)}
if(P.atk>0&&!P.cl){const a=(.25-P.atk)/.25*2.2-1.2;X.translate(14,-30);X.rotate(a);X.drawImage(I.axeW,0,-8.4,56,24.8)}X.restore()}
pt.forEach(p=>{X.fillStyle=p.col;X.fillRect(p.x,p.y,5,5)});if(st=='edit')edDraw();X.restore();
if(st=='play'&&opts.mb){if(!mbB){mbB=document.createElement('canvas');mbX=mbB.getContext('2d')}const ok=mbB.width==cv.width&&mbB.height==cv.height;if(!ok){mbB.width=cv.width;mbB.height=cv.height}const sp=Math.hypot(P.vx,P.vy*.6),mx=opts.mbv*5/100*.85,a=Math.min(mx,sp/600*mx);if(ok&&mbOk&&a>.03){X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=a;X.drawImage(mbB,0,0);X.restore()}mbX.globalCompositeOperation='copy';mbX.drawImage(cv,0,0);mbOk=1}else mbOk=0;
if((st=='play'||st=='pause')&&opts.hud){const rr=(x,y,w,h,r)=>{X.fillStyle='rgba(8,20,16,.6)';X.beginPath();X.roundRect(x,y,w,h,r);X.fill()};
for(let i=0;i<5;i++){X.globalAlpha=i<lives?1:.25;X.drawImage(I.heart,20+i*38,15,32,32*I.heart.height/I.heart.width)}X.globalAlpha=1;
X.font='bold 20px "Trebuchet MS",sans-serif';X.fillStyle='#fff7d6';X.textBaseline='middle';X.textAlign='left';
[[I.e1,eggs+'/'+eggNeed],[I.coin,coins],[I.gem,gems]].forEach(([m,t],i)=>{const hx=20,y=72+i*36;if(m==I.e1)X.drawImage(m,23,20,50,60,hx+2,y-14,28*50/60,28);else if(m)X.drawImage(m,hx,y-14,m.width/m.height*28,28);else{X.fillStyle='#ffd23f';X.beginPath();X.arc(hx+13,y,12,0,7);X.fill();X.strokeStyle='#b8860b';X.lineWidth=2;X.stroke();X.fillStyle='#fff7d6'}X.fillStyle='#fff7d6';X.fillText(''+t,hx+38,y)});
const s='Score '+score;X.font='bold 22px "Trebuchet MS",sans-serif';const w=X.measureText(s).width+32;X.fillStyle='#fff7d6';X.textAlign='center';X.fillText(s,VW-72-w/2,32)}
if(st=='play'&&opts.fps){X.save();X.font='bold 20px "Trebuchet MS",sans-serif';X.fillStyle='#fff7d6';X.textBaseline='middle';X.textAlign='center';X.fillText('FPS '+(fpsV||'--'),VW/2,32);X.restore()}
X.strokeStyle='#10241f';X.lineWidth=4;X.fillStyle='#fff7d6';X.textAlign='center';
if(tt>0&&st!='menu'&&st!='settings'&&st!='win'&&st!='over'){X.globalAlpha=Math.min(1,tt);X.font='bold 26px "Trebuchet MS",sans-serif';X.fillText(toast,VW/2,500);X.globalAlpha=1}X.textAlign='left'}
var fpsN=0,fpsT=0,fpsV=0;let last=0,acc=0;function loop(t){if(t<=last){requestAnimationFrame(loop);return}const rw=t-last,d=Math.min(.05,rw/1000||0);last=t;if(st=='play'&&rw>0&&rw<500){fpsN++;fpsT+=rw;if(fpsT>=500){fpsV=Math.round(fpsN*1000/fpsT);fpsN=fpsT=0}}else{fpsN=fpsT=0}if(st=='play'&&d>0){const n=Math.ceil(d*120),h=d/n;for(let i=0;i<n&&st=='play';i++)upd(h)}if(st=='play'){fa+=(d*1000-fa)*.05;if(++fc>300&&fa>34&&rq>.75&&!opts.res){rq=Math.max(.75,rq*.9);fc=0;fa=16;fit()}}else fc=0;if(st=='edit')edTick(d);if(st=='play'||st=='edit'||dirty){dirty=0;draw()}requestAnimationFrame(loop)}
function show(id){dirty=1;msync();if(id!=''&&window.tcReset)tcReset();$('#tc').style.display=id==''&&st=='play'&&opts.tch?'flex':'none';$('#ed').style.display=st=='edit'?'block':'none';document.querySelectorAll('.s').forEach(s=>s.classList.toggle('on',s.id==id))}
function begin(n){jp=ap=0;if(rq!=1){rq=1;fa=16;fc=0;fit()}for(const k in keys)keys[k]=0;for(const k in tc)tc[k]=0;if(window.tcReset)tcReset();lv=n;sc0=n==lv&&arguments[1]!==undefined?arguments[1]:sc0;load(n);try{BGM.currentTime=0;if(opts.mus)BGM.play().catch(()=>{})}catch(e){}st='play';show('');$('#hp').style.display='block';acc=0;if(n>=0)say('Level '+(n+1)+(LV[n].nm?': '+LV[n].nm:''))}
const act={start(){opts.cr?cbegin():begin(0,0)},restart(){begin(lv,sc0)},next(){begin(lv+1,score)},quit(){if(lv<0){cedit();return}toMenu()},
pause(){if(st=='play'){st='pause';show('pause')}},resume(){if(st=='pause'){st='play';show('')}},exit(){try{if(window.AndroidApp&&AndroidApp.exit){AndroidApp.exit();return}}catch(e){}window.close()},settings(){st='settings';sel=0;mark();show('settings')},sback(){st='menu';show('menu')},sdef(){Object.assign(opts,{gfx:2,res:0,fs:0,sfx:1,mus:1,tch:TCH,hud:1,fps:0,mb:0,mbv:12,cr:0});tchM=0;refresh()}};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a)act[a.dataset.a]()});
addEventListener('keydown',e=>{if(e.repeat)return;if(st=='settings'){const c=e.code;if(c=='ArrowUp'||c=='KeyW'){sel=(sel+OPT.length-1)%OPT.length;mark()}else if(c=='ArrowDown'||c=='KeyS'){sel=(sel+1)%OPT.length;mark()}else if(['ArrowLeft','ArrowRight','KeyA','KeyD','Enter','Space'].includes(c))tog(sel,c=='ArrowLeft'||c=='KeyA'?-1:1);else if(c=='Escape'||c=='Backspace')act.sback();else if(c=='KeyR')act.sdef();e.preventDefault();return}keys[e.code]=1;if(e.code=='Space'){if(st=='play')jp=1;e.preventDefault()}if(e.code.startsWith('Arrow'))e.preventDefault();if(e.code=='Enter'){if(st=='play')ap=1;if(st=='menu')act.start();if(st=='edit')act.ctest()}if(e.code=='Escape'){st=='play'?act.pause():st=='edit'?act.cmenu():act.resume()}});
addEventListener('keyup',e=>keys[e.code]=0);
const lose=()=>{for(const k in keys)keys[k]=0;for(const k in tc)tc[k]=0;if(window.tcReset)tcReset();if(st=='play')act.pause()};addEventListener('blur',lose);document.addEventListener('visibilitychange',()=>{if(document.hidden)lose()});
(function(){const tcEl=$('#tc'),BT=[...tcEl.querySelectorAll('[data-p]')],ptr=new Map(),SW={l:['back','backT','',''],r:['fwd','backT','','scaleX(-1)'],u:['fwd','backT','rotate(-90deg)','rotate(90deg)'],d:['fwd','backT','rotate(90deg)','rotate(-90deg)']};
const U=()=>parseFloat($('#g').style.getPropertyValue('--u'))||1;
function hit(x,y,pad){let k=null,bd=1e12;for(const b of BT){const r=b.getBoundingClientRect();if(x<r.left-pad||x>r.right+pad||y<r.top-pad||y>r.bottom+pad)continue;const dx=x-(r.left+r.right)/2,dy=y-(r.top+r.bottom)/2,d=dx*dx+dy*dy;if(d<bd){bd=d;k=b.dataset.p}}return k}
function pick(x,y,cur){const u=U();let k=hit(x,y,0)||hit(x,y,12*u);if(!k&&cur){const b=BT.find(e=>e.dataset.p==cur),r=b&&b.getBoundingClientRect(),p=56*u;if(r&&x>=r.left-p&&x<=r.right+p&&y>=r.top-p&&y<=r.bottom+p)k=cur}return k}
function tapJ(){if(near)ap=1;else tc.jj=1}
function sync(){const on={};for(const k of ptr.values())if(k)on[k]=1;for(const k of 'lrud')tc[k]=on[k]?1:0;BT.forEach(b=>{const k=b.dataset.p,p=!!on[k];if(b._p!==p){b._p=p;b.classList.toggle('dn',p);if(SW[k]){const w=SW[k];b.src=A[w[p?0:1]];b.style.transform=w[p?2:3]}}})}
tcEl.addEventListener('pointerdown',e=>{e.preventDefault();try{e.target.setPointerCapture(e.pointerId)}catch(_){}const k=pick(e.clientX,e.clientY,null);ptr.set(e.pointerId,k);if(k=='j')tapJ();sync()});
tcEl.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;e.preventDefault();const o=ptr.get(e.pointerId),k=pick(e.clientX,e.clientY,o);if(k!==o){ptr.set(e.pointerId,k);if(k=='j')tapJ();sync()}});
['pointerup','pointercancel','lostpointercapture'].forEach(v=>tcEl.addEventListener(v,e=>{if(ptr.delete(e.pointerId))sync()}));
window.tcReset=()=>{ptr.clear();sync()}})();
document.querySelectorAll('img').forEach(i=>i.draggable=false);
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('dragstart',e=>e.preventDefault());
document.querySelectorAll('img[data-i]').forEach(i=>i.src=A[i.dataset.i]);
addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&!opts.tch&&!tchM){opts.tch=1;refresh();if(st=='play')$('#tc').style.display='flex'}},true);
var VW=960,MAXA=2.4,rq=1,fa=16,fc=0;function fit(){const G=$('#g'),FR=[0,.5,.75,1][opts.res];const ar=Math.max(16/9,Math.min(MAXA,innerWidth/innerHeight));let h=Math.min(innerHeight,innerWidth/ar);const w=h*ar;VW=Math.round(540*ar);G.style.width=w+'px';G.style.height=h+'px';$('#g').style.setProperty('--u',h/540+'px');const dp=window.devicePixelRatio||1,nw=Math.round(w*dp),nh=Math.round(h*dp);OPT[1][2]=['AUTO',...[.5,.75,1].map(f=>Math.round(f*100)+'% ('+Math.round(nw*f)+' x '+Math.round(nh*f)+')')];const rb=document.querySelectorAll('.sr b')[1];if(rb)rb.textContent=OPT[1][2][opts.res];
const bl=FR&&FR<1?(1/FR-1)*.8/dp:0;G.classList.toggle('lr',bl>0);G.style.setProperty('--b',bl.toFixed(2)+'px');
const pw=FR?Math.max(320,Math.round(nw*FR)):Math.max(640,Math.min(MOB?1920:2560,Math.round(w*(window.devicePixelRatio||1)*rq))),ph=Math.round(pw*540/VW);if(cv.width!=pw||cv.height!=ph){cv.width=pw;cv.height=ph}dirty=1}addEventListener('resize',()=>{fit();if(st=='edit')cam=clampCam(cam)});document.addEventListener('fullscreenchange',()=>{const f=+!!document.fullscreenElement;if(opts.fs!=f){opts.fs=f;refresh()}});

let tchM=0;var dirty=1;const MOB=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);const TCH=+('ontouchstart' in window||navigator.maxTouchPoints>0||(window.matchMedia&&matchMedia('(any-pointer:coarse)').matches)),opts={gfx:2,res:0,fs:0,sfx:1,mus:1,tch:TCH,hud:1,fps:0,mb:0,mbv:12,cr:0},OPT=[['gfx','GRAPHICS',['LOW','MEDIUM','HIGH']],['res','SCREEN SIZE',['AUTO','960 x 540','1280 x 720','1920 x 1080']],['fs','FULLSCREEN'],['sfx','SOUND EFFECTS'],['mus','MUSIC'],['tch','TOUCH CONTROLS'],['hud','HUD'],['fps','FPS COUNTER'],['mb','MOTION BLUR'],['mbv','ADJUST MOTION BLUR',Array.from({length:21},(_,i)=>i*5+'%')],['cr','MODE',['NORMAL','CREATIVE']]];let sel=0;fit();
$('#sr').innerHTML=OPT.map(([k,l],i)=>`<div class="sr" data-r="${i}"><span class="sl">${l}</span><span class="sv"><i>‹</i><b></b><i>›</i></span></div>`).join('');
function refresh(){document.querySelectorAll('.sr b').forEach((b,i)=>{const L=OPT[i][2],v=opts[OPT[i][0]];b.textContent=L?L[v]:(v?'ON':'OFF')});document.querySelectorAll('.sr').forEach((r,i)=>r.classList.toggle('dis',OPT[i][0]=='mbv'&&!opts.mb));$('#g').classList.toggle('lo',opts.gfx<2);try{if(opts.fs&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{opts.fs=0;refresh()});else if(!opts.fs&&document.fullscreenElement)document.exitFullscreen()}catch(e){}fit()}
function mark(){document.querySelectorAll('.sr').forEach((e,i)=>e.classList.toggle('on',i==sel))}
function tog(i,d=1){const k=OPT[i][0],L=OPT[i][2];if(k=='mbv'&&!opts.mb)return;if(k=='tch')tchM=1;opts[k]=k=='mbv'?Math.max(0,Math.min(20,opts[k]+d)):L?(opts[k]+d+L.length)%L.length:opts[k]?0:1;refresh()}
refresh();mark();
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){sel=+r.dataset.r;mark();const ar=e.target.closest('.sv i');tog(sel,ar&&ar===ar.parentNode.firstElementChild?-1:1)}});
document.addEventListener('mouseover',e=>{const r=e.target.closest('[data-r]');if(r&&+r.dataset.r!=sel){sel=+r.dataset.r;mark()}});
document.querySelectorAll('#menu h1').forEach(h=>{h.classList.add('wv');
h.innerHTML=[...h.textContent].map((ch,i)=>`<span style="--a:calc(5*var(--u));--d:.9s;--l:-${(i*.11).toFixed(2)}s">${ch==' '?'&nbsp;':ch}</span>`).join('')});
// ================= CREATIVE MODE (level editor + test play) =================
// Settings -> MODE: CREATIVE, then the normal Start button opens the editor. Everything uses the built-in assets (text where there is no image).
const TL=[['ground','GROUND','t1','Fills the column from this cell down to the bottom'],['stone','STONE','te','A single solid tile (floating platform)'],['block','BLOCK','blk','Bump it from below: drops a heart, coin or gem'],['bridge','BRIDGE','bridge','Collapses shortly after you step on it'],
['dirt','DIRT','axe','Breakable wall: hit it twice with the axe'],['digegg','DIG EGG','e4','Dirt that hides an egg inside'],['ladder','LADDER','lad','Climb with W / S or the arrow keys'],['coin','COIN','coin','+10 points'],['gem','GEM','gem','+50 points'],
['egg','EGG','e1','The finish only opens once every egg is collected'],['heart','HEART','heart','Restores one life'],['frog','FROG','fr','Patrols the ground below it. Stomp it or hit it with the axe'],['cp','FLAG','flagW','Checkpoint'],
['fin','FINISH','flagR','Goal flag (only one)'],['spawn','SPAWN','pl','Where the player starts (only one)'],['erase','ERASE','','Clears the cell (right-click also erases)'],['pan','PAN','','Drag to scroll the map (or A / D, arrow keys, mouse wheel)']];
const DRAGOK=['ground','stone','block','bridge','dirt','digegg','ladder','coin','gem','erase'],TV={stone:1,block:3,bridge:6,dirt:7,digegg:8},IK={coin:'c',gem:'g',egg:'e',heart:'h'},CSK='pawnRunnerCreative3';
let CM=null,etool='ground',hv=null;const EDS={down:0,last:null,hl:0,hr:0,sure:0,st:0};
const THM=[['JUNGLE',null],['SWAMP','rgba(40,150,140,.22)'],['SUNSET','rgba(255,150,50,.2)']];
const newCM=()=>{const w=60;return{v:3,th:0,w,t:Array.from({length:R},()=>Array(w).fill(0)),ld:[],it:[],fr:[],cp:[],sp:null,fin:[w-4,5]}};
function cinit(){if(CM)return;try{const s=JSON.parse(localStorage.getItem(CSK));if(s&&s.v==3&&s.t&&s.t.length==R&&s.t.every(r=>r.length==s.w)&&s.sp!==undefined&&s.fin){CM=s;return}}catch(e){}CM=newCM()}
function csave(){clearTimeout(EDS.st);EDS.st=setTimeout(()=>{try{localStorage.setItem(CSK,JSON.stringify(CM))}catch(e){}},300)}
const solidT=v=>v==1||v==3||v==7||v==8;
function frogRange(c,r){const f=r+1,t=CM.t,s=(x,y)=>y>=0&&y<R&&x>=0&&x<CM.w&&solidT(t[y][x]);let a=c,b=c;while(b-c<3&&b+1<CM.w&&s(b+1,f)&&!s(b+1,r))b++;while(c-a<3&&a>0&&s(a-1,f)&&!s(a-1,r))a--;return[a,b+1]}
function cm2d(){const SP=CM.sp||[2,5],d={nm:'Creative',tint:THM[CM.th||0][1]||undefined,w:CM.w,sp:SP[0],spy:(SP[1]+1)*T-56,fin:[CM.fin[0],CM.fin[1]+1],gr:[],br:[],pl:[],ld:[],bk:[],co:[],gm:[],eg:[],hr:[],dirt:[],wall:[],fr:[],cp:[]};
for(let r=0;r<R;r++)for(let c=0;c<CM.w;c++){const v=CM.t[r][c];if(v==1)d.pl.push([c,c+1,r]);else if(v==3)d.bk.push([c,r]);else if(v==6)d.br.push([c,c+1,r]);else if(v==7)d.wall.push([c,r+1,1]);else if(v==8)d.dirt.push([c,r+1,1])}
CM.it.forEach(i=>{if(i.k=='c')d.co.push([i.c,i.c,i.r]);else if(i.k=='g')d.gm.push([i.c,i.r]);else if(i.k=='e')d.eg.push([i.c,i.r]);else d.hr.push([i.c,i.r])});
const by={};CM.ld.forEach(([c,r])=>(by[c]=by[c]||[]).push(r));for(const c in by){const rs=by[c].sort((a,b)=>a-b);let a=rs[0],p=a;for(let i=1;i<=rs.length;i++){if(rs[i]!==p+1){d.ld.push([+c,a,p]);a=rs[i]}p=rs[i]}}
CM.fr.forEach(f=>{const[a,b]=frogRange(f.c,f.r);d.fr.push([f.c,f.r+1,a,b])});CM.cp.forEach(([c,r])=>d.cp.push([c,r+1]));return d}
function toMenu(){lv=0;load(0);cam=0;tt=0;st='menu';show('menu');$('#hp').style.display='none'}
function clampCam(x){return Math.max(0,Math.min(Math.max(0,W*T-VW),x))}
function updW(){$('#cwv').textContent=CM.w+' COLS';$('#cth').textContent='THEME: '+THM[CM.th||0][0]}
function selTool(id){etool=id;document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==id));}
function cbegin(){cinit();lv=-1;jp=ap=0;for(const k in keys)keys[k]=0;EDS.down=0;EDS.hl=EDS.hr=0;load(-1);cam=0;tt=0;hv=null;st='edit';show('');$('#hp').style.display='none';updW();selTool(etool)}
function cedit(msg){lv=-1;jp=ap=0;for(const k in keys)keys[k]=0;load(-1);hv=null;st='edit';show('');$('#hp').style.display='none';cam=clampCam(cam);tt=0;if(msg)say(msg)}
function edTick(d){tm+=d;tt=Math.max(0,tt-d);const s=((keys.KeyD||keys.ArrowRight||EDS.hr)?1:0)-((keys.KeyA||keys.ArrowLeft||EDS.hl)?1:0);if(s)cam=clampCam(cam+s*720*d)}
const isSF=(c,r)=>(CM.sp&&CM.sp[0]==c&&CM.sp[1]==r)||(CM.fin[0]==c&&CM.fin[1]==r);
function clearCell(c,r,kl){CM.t[r][c]=0;if(!kl)CM.ld=CM.ld.filter(q=>!(q[0]==c&&q[1]==r));CM.it=CM.it.filter(i=>!(i.c==c&&i.r==r));CM.fr=CM.fr.filter(f=>!(f.c==c&&f.r==r));CM.cp=CM.cp.filter(q=>!(q[0]==c&&q[1]==r))}
function ptrCell(e){const b=cv.getBoundingClientRect(),gx=(e.clientX-b.left)/b.width*VW,gy=(e.clientY-b.top)/b.height*540;return{c:Math.floor((gx+Math.round(cam))/T),r:Math.floor((gy-OY)/T)}}
function edAct(p,drag){if(!p||p.c<0||p.c>=W||p.r<0||p.r>=R)return;const k=p.c+','+p.r;if(drag&&k==EDS.last)return;if(drag&&EDS.down==1&&!DRAGOK.includes(etool))return;EDS.last=k;
const{c,r}=p,t=EDS.down==2?'erase':etool,M=CM.t;
if(t=='pan')return;
if(t=='erase'){clearCell(c,r);if(CM.sp&&CM.sp[0]==c&&CM.sp[1]==r)CM.sp=null}
else if(t=='ground'){for(let y=r;y<R;y++)if(!isSF(c,y)){clearCell(c,y,y==r);M[y][c]=1}}
else if(TV[t]){if(isSF(c,r))return;clearCell(c,r,t=='stone');M[r][c]=TV[t]}
else{if(M[r][c]&&!(t=='ladder'&&M[r][c]==1))return;
if(t=='spawn'||t=='fin'){const o=t=='spawn'?CM.fin:CM.sp;if(o&&o[0]==c&&o[1]==r)return;CM[t=='spawn'?'sp':'fin']=[c,r]}
else if(t=='ladder'){if(!CM.ld.some(q=>q[0]==c&&q[1]==r))CM.ld.push([c,r])}
else if(t=='frog'){CM.fr=CM.fr.filter(f=>!(f.c==c&&f.r==r));CM.fr.push({c,r})}
else if(t=='cp'){CM.cp=CM.cp.filter(q=>!(q[0]==c&&q[1]==r));CM.cp.push([c,r])}
else{CM.it=CM.it.filter(i=>!(i.c==c&&i.r==r));CM.it.push({k:IK[t],c,r})}}
load(-1);csave()}
function ghost(tl,c,r){const x=c*T,y=r*T,im=tl[2]&&I[tl[2]];X.save();X.globalAlpha=.6;
if(im&&im.width){const s=Math.min(T*.9/im.width,T*.9/im.height),w=im.width*s,h=im.height*s;X.drawImage(im,x+(T-w)/2,y+(T-h)/2,w,h)}
X.restore()}
function edDraw(){const c0=Math.max(0,Math.floor(cam/T)),c1=Math.min(W,c0+Math.ceil(VW/T)+2);X.save();
for(let r=0;r<R;r++)for(let c=c0;c<c1;c++){const v=CM.t[r][c];if(v==7||v==8){X.globalAlpha=.7;X.drawImage(I.crack,c*T,r*T,T,T);if(v==8){const m=I.e4,h=34;X.globalAlpha=.9;X.drawImage(m,c*T+T/2-h*m.width/m.height/2,r*T+T/2-h/2,h*m.width/m.height,h)}X.globalAlpha=1}}
X.lineWidth=1;X.strokeStyle='rgba(255,247,214,.14)';X.beginPath();for(let c=c0;c<=c1;c++){X.moveTo(c*T+.5,0);X.lineTo(c*T+.5,R*T)}for(let r=0;r<=R;r++){X.moveTo(c0*T,r*T+.5);X.lineTo(c1*T,r*T+.5)}X.stroke();
if(hv&&etool!='pan'){const e=EDS.down==2||etool=='erase';if(!EDS.down||EDS.down==1||e){const tl=TL.find(x=>x[0]==(EDS.down==2?'erase':etool));ghost(tl,hv.c,hv.r)}X.strokeStyle=EDS.down==2||etool=='erase'?'#ff6b6b':'#ffd23f';X.lineWidth=3;X.strokeRect(hv.c*T+1.5,hv.r*T+1.5,T-3,T-3)}X.restore()}
function cwidth(dw){const nw=Math.max(20,Math.min(300,CM.w+dw));if(nw==CM.w)return;
if(nw>CM.w){CM.t.forEach(row=>{for(let c=CM.w;c<nw;c++)row.push(0)})}
else{CM.t.forEach(row=>row.length=nw);CM.ld=CM.ld.filter(q=>q[0]<nw);CM.it=CM.it.filter(i=>i.c<nw);CM.fr=CM.fr.filter(f=>f.c<nw);CM.cp=CM.cp.filter(q=>q[0]<nw);
if(CM.sp)CM.sp[0]=Math.min(CM.sp[0],nw-1);CM.fin[0]=Math.min(CM.fin[0],nw-1);if(CM.sp&&CM.sp[0]==CM.fin[0]&&CM.sp[1]==CM.fin[1])CM.sp[0]=Math.max(0,CM.sp[0]-2);if(CM.sp)CM.t[CM.sp[1]][CM.sp[0]]=0;CM.t[CM.fin[1]][CM.fin[0]]=0}
CM.w=nw;load(-1);cam=clampCam(cam);updW();csave()}
Object.assign(act,{ctest(){if(st=='edit')begin(-1,0)},cmenu(){if(st=='edit')toMenu()},cwm(){cwidth(-10)},cwp(){cwidth(10)},cth(){if(st!='edit')return;CM.th=((CM.th||0)+1)%THM.length;updW();dirty=1;csave()},
cclear(){const b=$('#ccl');if(!EDS.sure){EDS.sure=1;b.textContent='SURE?';setTimeout(()=>{EDS.sure=0;b.textContent='CLEAR'},2200);return}EDS.sure=0;b.textContent='CLEAR';CM=newCM();cam=0;load(-1);updW();csave()}});
$('#pal').innerHTML=TL.filter(t=>t[2]).map(t=>`<div class="pb" data-t="${t[0]}"><span class="ic"><img src="${A[t[2]]}" alt="" draggable="false"></span></div>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)selTool(b.dataset.t)});
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(h)EDS['h'+h.dataset.h]=1});
['pointerup','pointercancel'].forEach(v=>document.addEventListener(v,()=>{EDS.hl=EDS.hr=0}));
cv.addEventListener('pointerdown',e=>{if(st!='edit')return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}EDS.down=e.button==2?2:1;EDS.last=null;EDS.px=e.clientX;EDS.c0=cam;const p=ptrCell(e);hv=p.c>=0&&p.c<W&&p.r>=0&&p.r<R?p:null;if(etool=='pan'&&EDS.down==1)return;edAct(p)});
cv.addEventListener('pointermove',e=>{if(st!='edit')return;const p=ptrCell(e);hv=p.c>=0&&p.c<W&&p.r>=0&&p.r<R?p:null;if(!EDS.down)return;if(etool=='pan'&&EDS.down==1)cam=clampCam(EDS.c0-(e.clientX-EDS.px)*VW/cv.getBoundingClientRect().width);else edAct(p,1)});
['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,e=>{EDS.down=0;EDS.last=null;if(e.pointerType=='touch')hv=null}));
cv.addEventListener('pointerleave',()=>{if(!EDS.down)hv=null});
cv.addEventListener('wheel',e=>{if(st!='edit')return;e.preventDefault();cam=clampCam(cam+(e.deltaX||e.deltaY))},{passive:false});
let n=0;const ks=Object.keys(A);ks.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{if(++n==ks.length){load(0);requestAnimationFrame(loop)}};i.src=A[k];I[k]=i});
