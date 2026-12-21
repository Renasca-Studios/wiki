// A low-resolution, deterministic skyline. Redraw to preserve square pixels on narrow screens.
const canvas = document.querySelector('.hero canvas');
const ctx = canvas.getContext('2d');
function landscape() {
  const w=canvas.width=Math.round(canvas.clientWidth/3);
  const h=canvas.height=Math.round(canvas.clientHeight/3);
  let seed=608;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const box=(x,y,width,height,c)=>{
    ctx.fillStyle=c;
    ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(width),Math.ceil(height));
  };
  const sky=ctx.createLinearGradient(0,0,0,h*.72);
  ['#37325c','#814376','#cb636f','#ff9966','#ffd387'].forEach((c,i)=>sky.addColorStop(i/4,c));
  box(0,0,w,h,sky);
  for(let i=0;i<w*.12;i++) box(random()*w,random()*h*.3,1,1,'#ffe6cf8c');
  const horizon=Math.round(h*.68);
  const sun=Math.round(w*.65);
  box(sun-8,horizon-27,16,16,'#fff3ad');
  for(let i=0;i<20;i++){
    const x=Math.floor(random()*w), y=Math.floor(random()*h*.42)+5;
    const tint=y>h*.28?'#ffd19374':'#ffaba354';
    for(let j=0;j<4;j++) box(x-j*4,y+j,random()*18+4*j,1,tint);
  }
  function pine(x,y,size,c) {
    box(x,y-size,1,size,c);
    for(let t=2;t<=size-2;t+=2) {
      const a=Math.ceil(t/5);
      box(x-a,y-size+t,2*a+1,1,c);
      box(x-a+1,y-size+t+1,2*a-1,1,c);
    }
  }
  for(let layer=0;layer<3;layer++){
    const c=['#bf5e67','#834469','#51385c'][layer];
    for(let x=0;x<w;x++){
      const peak=Math.abs(Math.sin(x*.042+layer*5))*8+Math.sin(x*.09-layer)*3+Math.cos(x*.025)*6;
      const y=horizon+layer*5-Math.floor(peak)-random()*1.8;
      box(x,y,1,h-y,c);
      if(layer===2 && random()<.25) pine(x,y+2,4+random()*5,c);
    }
  }
  const keep=Math.floor(w*.815);
  const deep='#28263e';
  for(let x=0;x<w;x++){
    const slope=Math.abs(keep-x);
    const y=Math.min(h-1, horizon-5+Math.max(0,slope-15)*.51+Math.sin(x*.16)*2+random()*2);
    box(x,y,1,h-y,deep);
    if(random()<.21)pine(x,y+1,5+Math.floor(random()*12),deep);
  }
  function tower(x,y,r) {
    box(x-r,y,r*2+1,horizon-y+4,deep);
    box(x-r,y,2,horizon-y,'#52324a');
    box(x-r-1,y-2,r*2+3,3,deep);
    for(let i=-r-1;i<=r+1;i+=3)box(x+i,y-4,2,2,deep);
    for(let i=0;i<2;i++)box(x-r+2+i*3,y+4,1,3,'#ffbf67');
    box(x,y-12,1,9,deep);
    box(x+1,y-12,5,3,'#ed6335');
    box(x+6,y-11,3,3,'#b73235');
  }
  box(keep-12,horizon-14,23,17,deep);
  tower(keep-11,horizon-18,3);
  tower(keep+9,horizon-22,4);
  tower(keep-1,horizon-29,4);
  for(let i=0;i<4;i++)box(keep-6+i*4,horizon-9,1,2,'#ff9943');
  for(let x=0;x<w;x++){
    const y=h*.96-8*Math.cos(x*.038)-12*Math.pow(x/w,12);
    box(x,y,1,h-y,'#171827');
    if(random()<.18)pine(x,Math.floor(y)+2,8+Math.floor(random()*12),'#171827');
  }
  for(const [x,s] of [[w-5,42],[w-16,30],[w-25,21],[w*.44,23],[w*.48,15],[w*.46,19]])pine(Math.floor(x),h-1,s,'#171827');
}
new ResizeObserver(landscape).observe(canvas);
landscape();
