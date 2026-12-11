'use strict';
const el=s=>document.querySelector(s),canvas=el('canvas'),ctx=canvas.getContext('2d'),pause=el('#pause');
const clock=el('#clock'),end=Date.parse(el('time').dateTime);
const digits=['dias','horas','minutos','segundos'].map(unit=>{
 const cell=document.createElement('span'),b=document.createElement('b');
 cell.append(b,unit);clock.append(cell);return b;
});
function tick(){
 const t=Math.max(0,Math.floor((Date.now()-end)/1000));
 [Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].forEach((n,i)=>{
 const str=String(n).padStart(2,'0');if(digits[i].textContent!==str)digits[i].textContent=str;
 });
}
tick();clock.hidden=false;setInterval(tick,1000);
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let still=reduced.matches,frame=0,last=0,elapsed=0,w,h,x,y,r,stars=[],glints=[],visible=true;
const bg=document.createElement('canvas'),p=bg.getContext('2d');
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
 draw();
}
function draw(){
 const t=elapsed/1000;
 ctx.drawImage(bg,0,0,w,h);
 ctx.fillStyle='#fff4de';
 for(const [a,b,s,f] of stars){ctx.globalAlpha=.48+.32*Math.sin(t*.95+f);ctx.beginPath();ctx.arc(a,b,s,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle='#ffdbac';
 for(const [a,b,s,f,z] of glints){ctx.globalAlpha=(1-z)*(.35+.31*Math.sin(t*1.7+f));ctx.fillRect(a-s/2+Math.sin(f+t*.8)*s*.55,b,s,.9)}
 ctx.globalAlpha=1;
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
 if(still)document.getAnimations().forEach(a=>a.cancel());
}
pause.hidden=false;pause.onclick=()=>{still=!still;sync()};
reduced.onchange=()=>{still=reduced.matches;sync()};
document.addEventListener('visibilitychange',sync);
addEventListener('resize',build);build();sync();
function enter(node){if(!still&&node.animate)node.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:850,easing:'ease-out'})}
enter(el('.intro'));
if('IntersectionObserver' in window){
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){enter(e.target);io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('article p,h2,.sig,.times').forEach(n=>io.observe(n));
}
const bar=el('#progress');
function progress(){bar.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'}
addEventListener('scroll',progress,{passive:true});progress();
