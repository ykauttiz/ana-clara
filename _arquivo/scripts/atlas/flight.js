"use strict";
// Stars live in camera space. A pinhole projection supplies motion parallax.
window.NightFlight = function (ctx) {
  let seed = 713;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({length: 1450}, () => ({
    x: rand() * 2 - 1, y: rand() * 2 - 1, z: rand(),
    size: .25 + rand() ** 5 * 1.45, warm: rand() < .22
  }));
  const dust = Array.from({length: 2600}, (_, i) => {
    const r = .06 + rand() ** 1.5;
    return {r, a: r * 5 + i % 3 * 2.094 + (rand() - .5) * 1.6, y: (rand() - .5) * .16, size: rand()};
  });
  const tau = Math.PI * 2;
  const glow = (x,y,r,color) => {
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color); g.addColorStop(1,"transparent");
    ctx.fillStyle = g;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  };
  return function frame(w,h,time,progress,dx,dy,budget) {
    const span = Math.min(w,h);
    const travel = progress ** 2 * (3 - 2 * progress);
    const lift = Math.sin(Math.PI * travel);
    const drift = time * .006 + travel;
    ctx.clearRect(0,0,w,h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(w/2,h/2);
    ctx.rotate(.055 * Math.sin(time * .12) + .32 * lift);
    const cx = w * (.11 + dx * .09 - .11 * lift);
    const cy = h * (.04 + dy * .08);
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(-.45 + .17 * lift);
    ctx.scale(1 + .5 * lift,.32 + .43 * lift);
    glow(0,0,span*.86,"#46477eb0");
    glow(0,0,span*.43,"#a459725c");
    glow(0,0,span*.15,"#ffdacc65");
    ctx.restore();
    const count = Math.min(dust.length,budget * 19);
    for(let i=0;i<count;i++) {
      const p=dust[i], a=p.a + time*.022 + travel*1.25;
      const x=p.r*Math.cos(a), z=p.r*Math.sin(a);
      const tilt=.28 + lift*.48;
      const scale=span*.95/(1.7+z*Math.cos(tilt)-lift*.28);
      const y=(p.y+z*Math.sin(tilt))*scale;
      const px=cx+x*scale*.9+y*.43, py=cy+y*.9-x*scale*.43;
      const size=.38 + p.size * scale / 420;
      ctx.fillStyle=i%4===0?"#ffcdac99":"#aabbf385";
      ctx.fillRect(px,py,size,size);
    }
    for(let i=0;i<Math.min(stars.length,budget*9);i++){
      const p=stars[i], depth=.085+((p.z+1-drift%1)%1);
      const scale= Math.max(w,h)*.86/depth;
      const x=(p.x + .057*dx)*scale, y=(p.y + .05*dy)*scale;
      if(Math.abs(x)>w*.75||Math.abs(y)>h*.75)continue;
      const size=Math.min(2.8,p.size*.69/depth);
      ctx.globalAlpha=Math.min(1,(depth-.085)*6,(1.085-depth)*9)*(.8+.19*Math.sin(time*1.7+i));
      ctx.fillStyle=p.warm?"#ffdbb0":"#e2edff";
      ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill();
      if(size>1.15)glow(x,y,size*5,"#aac6ff55");
      if(lift>.01) {
        ctx.strokeStyle="#dfedff80";ctx.lineWidth=size*.7;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x*(1+.047*lift/depth),y*(1+.047*lift/depth));ctx.stroke();
      }
    }
    // Six orbiting lights cross the plane of the galaxy only during flight.
    if (lift > .01) {
      const radius = span * (.24 + .26 * (1-lift));
      function project(angle) {
        const z = Math.sin(angle);
        const k = 1 / (1.5 + .55*z);
        return [k*radius*Math.cos(angle), k*radius*z*.51, k];
      }
      ctx.rotate(-.42);
      for(let n=0;n<6;n++){
        const a = n*tau/6 + travel*tau;
        for(let j=17;j>=0;j--){
          const [x,y,k] = project(a-j*.022);
          ctx.globalAlpha = lift * (1-j/18) ** 2;
          ctx.fillStyle = n%2 ? "#ffe2b9" : "#ffc3da";
          ctx.beginPath();ctx.arc(x,y,k*(j===0?4:1.7),0,tau);ctx.fill();
          if(j===0) glow(x,y,k*26,"#ffbda998");
        }
      }
    }
    ctx.restore();
  };
};
