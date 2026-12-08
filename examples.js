// Analytic examples are rendered locally at a fixed source resolution.
// These isolate different kinds of intensity variation without external assets.
export const EXAMPLES = [
  {id:'boundary',title:'Curved boundary',note:'A synthetic intensity boundary. Add noise to compare the masks, then increase smoothing to reduce background fluctuations.'},
  {id:'shapes',title:'Shapes & corners',note:'Straight boundaries, a circle, and corners at different contrasts.'},
  {id:'diagonal',title:'Oblique edges',note:'Parallel boundaries at different orientations reveal the influence of the pixel grid.'},
  {id:'rings',title:'Concentric rings',note:'Curved boundaries with decreasing separation. Increase smoothing to see which details remain distinct.'},
  {id:'texture',title:'Texture & shadow',note:'A sharp boundary, a gradual shadow, and fine texture in the same image.'},
  {id:'type',title:'Printed text',note:'Letterforms combine fine strokes, curves, and sharp corners.'},
  {id:'ramp',title:'Step & ramp',note:'An abrupt transition beside a gradual transition. Compare their response profiles.'},
  {id:'windows',title:'Window study',note:'A drawn facade with repeated lines, small details, and a broad lighting gradient.'},
];
export function makeExample(id) {
  const c=document.createElement('canvas'); c.width=384;c.height=288;
  const ctx=c.getContext('2d'), W=c.width,H=c.height;
  const im=ctx.createImageData(W,H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const u=x/W,v=y/H;let g=230;
    if(id==='boundary')g=u<.48+.10*Math.sin(v*7)+.05*v?48:208;
    if(id==='diagonal')g=((u*.85+v*.52)% .23<.115)?45:215;
    if(id==='rings'){const r=Math.hypot((u-.5)*1.33,v-.5);g=Math.sin(55*r*r+10*r)>0?220:45;}
    if(id==='texture')g=(u<.48?65:185)+23*Math.sin(x*.85)*Math.cos(y*.63)+28*(v-.5);
    if(id==='ramp')g=v<.5?(u<.5?45:215):45+170*Math.min(1,Math.max(0,(u-.2)/.6));
    if(id==='windows')g=225-65*u+12*v;
    const i=(y*W+x)*4;im.data.set([g,g,g,255],i);
  }
  ctx.putImageData(im,0,0);
  if(id==='shapes'){
    ctx.fillStyle='#333';ctx.fillRect(38,40,112,190);ctx.fillStyle='#8c8c8c';ctx.beginPath();ctx.arc(259,108,64,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#555';ctx.beginPath();ctx.moveTo(190,247);ctx.lineTo(300,175);ctx.lineTo(348,247);ctx.fill();
  }
  if(id==='type'){
    ctx.fillStyle='#292929';ctx.font='72px Georgia';ctx.fillText('Edges',32,110);ctx.font='italic 35px Georgia';ctx.fillText('in an image',34,163);
    ctx.fillRect(35,192,310,2);ctx.font='18px Georgia';ctx.fillText('Mathematics 99r · Fall 2026',35,229);
  }
  if(id==='windows'){
    ctx.fillStyle='#aaa';ctx.fillRect(28,24,328,241);
    for(let row=0;row<3;row++)for(let col=0;col<5;col++){
      const x=43+col*62,y=40+row*72;ctx.fillStyle=`rgb(${40+col*12},${40+col*12},${40+col*12})`;ctx.fillRect(x,y,43,51);
      ctx.fillStyle='#d8d8d8';ctx.fillRect(x+20,y,3,51);ctx.fillRect(x,y+24,43,3);ctx.fillRect(x-3,y+51,49,4);
    }
  }
  return c;
}
