// Usage: node scripts/remove-white-bg.cjs <in.png> <out.png>
// Makes the paper-white background of an artwork transparent. Only white that is connected to the image border
// is removed (so cream/white parts inside the art stay), and edge pixels are un-mixed from white so soft
// watercolor edges don't leave a white halo on dark tees.
const sharp=require('/Users/sid/sidjamstudio-site/node_modules/sharp');
(async()=>{
  const [inF,outF]=process.argv.slice(2);
  const {data:d,info}=await sharp(inF).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const W=info.width,H=info.height,N=W*H;
  const isBg=p=>{const i=p*3,mn=Math.min(d[i],d[i+1],d[i+2]),mx=Math.max(d[i],d[i+1],d[i+2]);return mn>244&&mx-mn<10;};
  const bg=new Uint8Array(N),st=[];
  for(let x=0;x<W;x++){st.push(x,(H-1)*W+x);}for(let y=0;y<H;y++){st.push(y*W,y*W+W-1);}
  while(st.length){const p=st.pop();if(bg[p]||!isBg(p))continue;bg[p]=1;const x=p%W,y=(p/W)|0;
    if(x>0)st.push(p-1);if(x<W-1)st.push(p+1);if(y>0)st.push(p-W);if(y<H-1)st.push(p+W);}
  // edge band: non-bg pixels within 3px of bg
  const dist=new Uint8Array(N).fill(255);let fr=[];for(let p=0;p<N;p++)if(bg[p]){dist[p]=0;fr.push(p);}
  for(let k=1;k<=3;k++){const nf=[];for(const p of fr){const x=p%W;for(const q of [x>0?p-1:-1,x<W-1?p+1:-1,p-W,p+W]){if(q<0||q>=N||dist[q]!==255)continue;dist[q]=k;nf.push(q);}}fr=nf;}
  const out=Buffer.alloc(N*4);
  for(let p=0;p<N;p++){const i=p*3,o=p*4;let a=255,r=d[i],g=d[i+1],b=d[i+2];
    if(bg[p])a=0;
    else if(dist[p]<=3){const mn=Math.min(r,g,b);const af=Math.max(0.15,Math.min(1,(255-mn)/60));a=Math.round(af*255);
      r=Math.max(0,Math.min(255,(r-255*(1-af))/af));g=Math.max(0,Math.min(255,(g-255*(1-af))/af));b=Math.max(0,Math.min(255,(b-255*(1-af))/af));}
    out[o]=r;out[o+1]=g;out[o+2]=b;out[o+3]=a;}
  await sharp(out,{raw:{width:W,height:H,channels:4}}).png().toFile(outF);
})();
