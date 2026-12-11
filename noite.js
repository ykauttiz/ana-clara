'use strict';
const el=s=>document.querySelector(s),canvas=el('canvas'),ctx=canvas.getContext('2d'),pause=el('#pause');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let still=reduced.matches,frame=0,last=0,elapsed=0,w,h,x,y,r,stars=[],glints=[],visible=true;
const bg=document.createElement('canvas'),p=bg.getContext('2d');
// The silhouette is drawn once. Only the light, fog and fireflies move.
function shores(rand){
 p.save();
 for(const side of [0,1]){
  p.save();
  if(side){p.translate(w,0);p.scale(-1,1)}
  const length=w*(side ? .215 : .26),base=h*.81;
  p.fillStyle='#080f1b';
  p.beginPath();p.moveTo(0,h);
  for(let i=0;i<=length;i++){
   const z=i/length;
   p.lineTo(i,base-h*.092*Math.pow(1-z,2)+1.5*Math.sin(z*15));
  }
  p.lineTo(0,base+2);p.fill();
  for(let i=0;i<88;i++){
   const z=rand(),a=z*length,b=base-h*.092*(1-z)**2+1.5*Math.sin(z*15);
   const size=(.018+.17*rand())*h*(1-z)**1.4;
   p.save();p.translate(a,b);p.scale(size*.001,size*.001);
   p.fillStyle=rand()>.4?'#070e19':'#091322';
   p.fillRect(-6,-1000,12,1008);
   for(let j=1;j<26;j++){
    const height=-1000+j*36;
    for(const dir of [-1,1]){
     const dx=dir*(j*4+8)*(rand()*.68+.48);
     p.beginPath();p.moveTo(0,height-46);
     p.lineTo(dx*.5,height);p.lineTo(dx,height+rand()*70);
     p.lineTo(dx*.34,height+32);p.lineTo(dx*.6,height+56);p.lineTo(0,height+21);p.fill();
    }
   }
   p.restore();
  }
  const shade=p.createLinearGradient(0,base,0,base+h*.13);
  shade.addColorStop(0,'#060d18cc');shade.addColorStop(1,'#060d1800');
  p.fillStyle=shade;p.beginPath();p.moveTo(0,base-1);p.lineTo(length,base-1);p.lineTo(0,base+h*.13);p.fill();p.restore();
 }
 p.restore();
}
function atmosphere(t){
 ctx.save();
 const n=w<700?16:32;
 for(let i=0;i<3;i++){
  const a=(.5+.32*Math.sin(t*.053+i*3))*w, b=h*(.599+i*.041);
  ctx.save();ctx.translate(a,b);ctx.scale(1,.048);
  light(0,0,w*.43,'#ffd7b522');ctx.restore();
 }
 for(let i=0;i<n;i++){
  const b=h*(.7+.21*Math.sin(i*9.7)**2)+Math.cos(t*.57+i)*8;
  const a=w*(i%2===0 ? .125 : .875)+Math.sin(i*41.3)*w*.129+12*Math.cos(t*.34+i)+breeze*17;
  const k=.5+.47*Math.sin(i*32+t*(.66+i%3*.12));
  ctx.globalAlpha=k*.85;
  light(a,b,5+k*4,'#ffaf5575');
  ctx.fillStyle='#ffdc98';ctx.beginPath();ctx.arc(a,b,.4+k*.95,0,7);ctx.fill();
 }
 ctx.restore();
}

function build(){
 const d=Math.min(devicePixelRatio||1,1.65);
 w=canvas.clientWidth;h=canvas.clientHeight;
 bg.width=canvas.width=w*d;bg.height=canvas.height=h*d;
 p.setTransform(d,0,0,d,0,0);ctx.setTransform(d,0,0,d,0,0);
 let seed=20261211;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 x=w*.5;y=h*.547;r=Math.min(w*.056,h*.041);
 const sky=p.createLinearGradient(0,0,0,h);
 ['#080e1d','#192641','#354966','#8a8690','#dbab94','#35475b','#15263b','#090f19'].forEach((c,i)=>sky.addColorStop([0,.29,.47,.60,.675,.678,.79,1][i],c));
 p.fillStyle=sky;p.fillRect(0,0,w,h);
 const halo=p.createRadialGradient(x,y,r*.5,x,y,h*.29);
 halo.addColorStop(0,'#ffddb595');halo.addColorStop(.3,'#feb6973b');halo.addColorStop(1,'#f6b29500');p.fillStyle=halo;p.fillRect(0,0,w,h*.676);
 stars=Array.from({length:Math.round(w*h/3900)},()=>[rand()*w,rand()*h*.55,.3+rand()*.85,rand()*6]);
 p.fillStyle='#ffecd2';p.shadowBlur=25;p.shadowColor='#ffd4ac';
 p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill();p.shadowBlur=0;
 for(let i=0;i<110;i++){
 const yy=h*(.48+rand()*.17),xx=rand()*w;p.fillStyle='rgba(251,212,197,'+rand()*.065+')';p.beginPath();p.ellipse(xx,yy,w*rand()*.19,rand()*1.9,0,0,Math.PI*2);p.fill();
 }
 for(let k=0;k<5;k++){
 const base=.675+k*.014;
 p.fillStyle=['#64677b','#454e65','#2d3c53','#19283e','#0b1626'][k];
 p.beginPath();p.moveTo(0,h*base);
 for(let i=0;i<=w;i+=1){
 const u=i/w,v=Math.abs(u-.49)*2;
 const mountain=Math.max(0,v-.12*k)*(.16+.05*Math.sin(12*u+k*4)+.028*Math.cos(35*u+k)+.011*Math.sin(80*u+k)+.006*Math.sin(i*.27)+rand()*.006);
 const yy=h*(base-mountain);
 p.lineTo(i,yy);
 if(k>=3&&mountain>.027&&rand()>.55){p.lineTo(i+1,yy-rand()*h*.025);p.lineTo(i+2,yy)}
 }
 p.lineTo(w,h*base);p.closePath();p.fill();
 p.fillStyle='#0c192926';p.fillRect(0,h*base,w,1);
 }
 glints=Array.from({length:490},()=>{const a=rand();return [x+(rand()-.5)*(r+3*r*a)*rand(),h*(.676+a*.217),rand()*r*.77+1,rand()*6,a]});
 for(let i=0;i<1000;i++){p.fillStyle=rand()>.45?'#94aece15':'#040b181f';p.fillRect(w*rand(),h*(.681+.28*rand()),rand()*32,.55)}
 const mist=p.createLinearGradient(0,h*.8,0,h);mist.addColorStop(0,'#090f1900');mist.addColorStop(1,'#090f19');p.fillStyle=mist;p.fillRect(0,.8*h,w,.2*h);
 shores(rand);
 draw();
}
const waves=[];
let breeze=0,aim=0;
const hero=el('header');
hero.addEventListener('pointermove',e=>{
 if(!still&&e.pointerType==='mouse')aim=e.clientX/w-.5;
});
hero.onpointerleave=()=>aim=0;
hero.addEventListener('click',e=>{
 if(still||e.target.closest('button,a,nav'))return;
 const b=hero.getBoundingClientRect(),v=e.clientY-b.top;
 if(waves.length>=7)waves.shift();
 waves.push({a:e.clientX-b.left,b:v,start:elapsed});
});
function light(a,b,size,colour){
 const g=ctx.createRadialGradient(a,b,0,a,b,size);
 g.addColorStop(0,colour);g.addColorStop(1,'rgba(255,195,143,0)');
 ctx.fillStyle=g;ctx.fillRect(a-size,b-size,2*size,2*size);
}
function skyStory(t){
 ctx.save();
 breeze+=(aim-breeze)*.06;
 light(x,y,r*(2.8+.22*Math.sin(t*.78)),'#ffebbe52');
 // Six stars retrace their path slowly across the sky.
 const pts=[[0,.25],[.22,.03],[.45,.35],[.72,0],[1,.28],[.52,1]];
 const compact=w<640 || h<620;
 const size=Math.min(w*.2,h*.22),cx=w*(compact ? .80 : .755)+14*breeze,cy=compact ? (w>h ? Math.max(92,h*.23) : Math.max(94,h*.145)) : h*.423;
 const phase=still?7:(t+2)%24;
 ctx.translate(cx,cy);
 ctx.rotate(-.18+.012*Math.sin(t*.31));
 for(let i=0;i<6;i++){
  const [a,b]=pts[i], [c,d]=pts[(i+1)%6];
  const f=Math.min(1,Math.max(0,phase-i*.8));
  const u=size*(a-.5),v=size*.41*(b-.5);
  ctx.globalAlpha=Math.max(.12,Math.min(.46,(16-phase)*.1));
  ctx.strokeStyle='#f9ddc2';ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(u,v);
  ctx.lineTo(u+(c-a)*size*f,v+(d-b)*size*.41*f);ctx.stroke();
  ctx.globalAlpha=.72+.25*Math.sin(t*1.3+i);
  light(u,v,9,'#ffe4b9a8');ctx.fillStyle='#fff2cb';ctx.beginPath();ctx.arc(u,v,1.45,0,7);ctx.fill();
 }
 ctx.restore();
 ctx.save();
 for(let i=0;i<5;i++){
  const a=((t*.019+.38-i*.018)%1.3-.15)*w;
  const b=h*(.49+Math.sin(t*.32+i)*.006)+Math.abs(i-2)*6;
  const s=Math.min(w/95,8)*(1-.075*i),wing=Math.sin(t*3.7+i*1.3)*s*.48;
  ctx.beginPath();ctx.moveTo(a-s,b+wing);ctx.quadraticCurveTo(a-s*.47,b-2,a,b+1);ctx.quadraticCurveTo(a+s*.48,b-2,a+s,b+wing);
  ctx.strokeStyle='#111b30bc';ctx.lineWidth=1.3;ctx.stroke();
 }
 ctx.restore();
}
function boat(t){
 const scale=Math.min(w/540,h/700,1.3);
 const bx=w*(.37+.057*Math.sin(t*.125)) + breeze*13,by=h*.787+Math.sin(t*1.31)*1.5;
 ctx.save();ctx.translate(bx,by);ctx.scale(scale,scale);
 for(let i=0;i<18;i++){
  const u=Math.sin(t*1.8+i)*3;
  ctx.fillStyle=i%3?'#f9bf825c':'#131d2dbb';
  ctx.fillRect(u-i*.48-2,i*1.7,4+i*.75,1);
 }
 for(let i=0;i<3;i++){
  const z=(t*.23+i/3)%1;
  ctx.strokeStyle='rgba(220,210,196,'+(.32*(1-z))+')';
  ctx.beginPath();ctx.ellipse(0,0,29+z*55,1+z*8,0,0,Math.PI*2);ctx.stroke();
 }
 ctx.rotate(.038*Math.sin(t*1.46));
 function fold(col,...xy){
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)ctx.lineTo(xy[i],xy[i+1]);
  ctx.closePath();ctx.fill();
 }
 fold('#b99180',-34,-17,32,-16,18,0,-15,0);
 fold('#ffe1bd',-18,-8,-2,-31,8,-8);
 fold('#d3a38b',-2,-31,19,-9,1,-5);
 fold('#edb99d',-35,-18,17,0,-17,0);
 fold('#fff0cf',34,-18,17,0,-17,0);
 light(0,-10,36+Math.sin(t*2)*3,'#ffc1788a');
 ctx.restore();
}
function ripples(t){
 for(let i=waves.length-1;i>=0;i--){
  const {a,b,start}=waves[i],q=(elapsed-start)/2100;
  if(q>=1){waves.splice(i,1);continue}
  ctx.save();ctx.translate(a,b);ctx.globalAlpha=(1-q)*.84;
  if(b>h*.68){
   ctx.strokeStyle='#ffdebb';
   for(let j=0;j<3;j++){
    const radius=100*Math.sqrt(Math.max(0,q-.095*j));
    ctx.beginPath();ctx.ellipse(0,0,radius,radius*.19,0,0,Math.PI*2);ctx.stroke();
   }
  }else{
   for(let j=0;j<9;j++){
    const len=(25+j*4)*Math.sqrt(q),dir=j*2.4;
    const dx=len*Math.cos(dir),dy=len*Math.sin(dir)+22*q*q;
    light(dx,dy,6,'#ffe4ad');ctx.fillStyle='#fff4e1';ctx.fillRect(dx-1,dy-1,2,2);
   }
  }
  ctx.restore();
 }
}

function draw(){
 const t=elapsed/1000;
 ctx.drawImage(bg,0,0,w,h);
 skyStory(t);
 ctx.fillStyle='#fff4de';
 for(const [a,b,s,f] of stars){ctx.globalAlpha=.48+.32*Math.sin(t*.95+f);ctx.beginPath();ctx.arc(a+breeze*10*s,b,s,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle='#ffdbac';
 for(const [a,b,s,f,z] of glints){ctx.globalAlpha=(1-z)*(.35+.31*Math.sin(t*1.7+f));ctx.fillRect(a-s/2+Math.sin(f+t*.8)*s*.55,b,s,.9)}
 ctx.globalAlpha=1;
 atmosphere(t);boat(t);ripples(t);
 const u=t%18;
 if(u<2.4){ctx.globalAlpha=Math.sin(u/2.4*Math.PI)*.62;const a=w*(.15+u*.072),b=h*(.085+u*.05);const trail=ctx.createLinearGradient(a-64,b-28,a,b);trail.addColorStop(0,'#fff0');trail.addColorStop(1,'#ffe7c9');ctx.strokeStyle=trail;ctx.beginPath();ctx.moveTo(a-64,b-28);ctx.lineTo(a,b);ctx.stroke();ctx.globalAlpha=1}
}
function loop(now){
 if(now-last>=40){elapsed+=Math.min(70,now-last);last=now;draw()}
 frame=requestAnimationFrame(loop);
}
function sync(){
 cancelAnimationFrame(frame);
 if(!still&&visible&&!document.hidden)frame=requestAnimationFrame(loop);
 document.documentElement.classList.toggle('still',still);
 pause.textContent=still?'Ativar animações':'Pausar animações';
 if(still){waves.length=0;aim=breeze=0;document.getAnimations?.().forEach(a=>a.cancel());draw()}
}
pause.hidden=false;pause.onclick=()=>{still=!still;sync()};
reduced.onchange=()=>{still=reduced.matches;sync()};
document.addEventListener('visibilitychange',sync);
addEventListener('resize',build);build();sync();
function enter(node){
 if(still||!node.animate||node.matches('p,.memory,.sig'))return;
 node.animate([{opacity:.25,transform:'translateY(11px)'},{opacity:1,transform:'none'}],{duration:720,easing:'ease-out'});
}
if(!still&&hero.animate)document.querySelectorAll('.intro > *, .foot').forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(12px)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration:970,delay:150+i*175,fill:'backwards',easing:'ease-out'}));
if('IntersectionObserver' in window){
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');enter(e.target);io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('article p,article h2,.sig,.times,.num,.flourish,.memory').forEach(n=>io.observe(n));
}
const bar=el('#progress');
const memories=[...document.querySelectorAll('.memory')];
function positionPhotos(){
 for(const photo of memories){
  const box=photo.getBoundingClientRect();
  if(box.bottom<0||box.top>innerHeight)continue;
  const offset=(innerHeight/2-box.top-box.height/2)/(innerHeight+box.height);
  photo.style.setProperty('--shift',still?'0px':(offset*24).toFixed(1)+'px');
 }
}
addEventListener('scroll',positionPhotos,{passive:true});
addEventListener('resize',positionPhotos);positionPhotos();
function progress(){bar.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'}
addEventListener('scroll',progress,{passive:true});progress();

// Keep navigation tied to where the reader is, including after a resize.
const parts=[...document.querySelectorAll('article section')];
const strip=el('.reader'),menu=el('#chapters'),links=[];
let selected=-1;
const pad=i=>String(i+1).padStart(2,'0');
function visit(i){
 if(!parts[i])return;
 if(menu.open)menu.close();
 parts[i].scrollIntoView({block:'start',behavior:still?'instant':'smooth'});
 parts[i].querySelector('h2').focus({preventScroll:true});
}
parts.forEach((part,i)=>{
 const title=part.querySelector('h2');title.tabIndex=-1;
 const item=document.createElement('button');
 item.textContent=pad(i)+'   '+title.textContent;
 item.onclick=()=>visit(i);links.push(item);el('#list').append(item);
});
function updateReader(){
 const here=parts.findLastIndex(p=>p.getBoundingClientRect().top<=innerHeight*.22);
 strip.hidden=here<0;
 if(here===selected)return;
 selected=here;
 if(here<0)return;
 el('#before').disabled=here===0;el('#next').disabled=here===parts.length-1;
 el('#count').textContent=pad(here)+' / 12';
 const title=parts[here].querySelector('h2').textContent;
 el('#chapter').textContent=title;
 if(!still&&el('#chapter').animate)el('#chapter').animate([{opacity:.25,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:310});
 el('#contents').setAttribute('aria-label','Abrir índice · '+title);
 links.forEach((b,i)=>b.setAttribute('aria-current',String(i===here)));
}
el('#contents').onclick=()=>{
 el('#motion').textContent=pause.textContent;menu.showModal();
 links[selected]?.focus({preventScroll:true});links[selected]?.scrollIntoView({block:'center',behavior:'instant'});
};
el('#before').onclick=()=>visit(selected-1);
el('#next').onclick=()=>visit(selected+1);
el('#close').onclick=()=>menu.close();
el('#motion').onclick=()=>{pause.click();el('#motion').textContent=pause.textContent};
menu.onclick=e=>{if(e.target===menu){const b=menu.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)menu.close()}};
addEventListener('scroll',updateReader,{passive:true});addEventListener('resize',updateReader);
document.fonts.ready.then(updateReader);updateReader();
