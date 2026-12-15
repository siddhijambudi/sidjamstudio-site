// Usage (from the repo root): node scripts/make-folk-color-mockups.cjs <slug> public/images/designs
// Makes <slug>-charcoal.jpg and <slug>-green.jpg from <slug>-black.jpg by recoloring the tee and keeping the print.
// Make charcoal + green folk mockups from the site's black mockup.
// art mask = where site black mockup differs from the black blank; small gaps (black outlines) closed.
const sharp=require('/Users/sid/sidjamstudio-site/node_modules/sharp');
const T="/Users/sid/Documents/Books/SidJamStudio_LAPTOP/deep research 11_10/designs/on tees";
const N=1000;
const raw=(f)=>sharp(f).resize(N,N).removeAlpha().raw().toBuffer();
async function closeMask(m){ // m: Uint8 0/255 single channel
  const g=async(buf,s,th)=>{const b=await sharp(buf,{raw:{width:N,height:N,channels:1}}).blur(s).extractChannel(0).raw().toBuffer();return Buffer.from(b.map(v=>v>th?255:0));};
  const dil=await g(m,1.2,40); return g(dil,1.2,215);
}
(async()=>{
  const [slug,outDir,mode]=process.argv.slice(2);
  const site=await raw(`public/images/designs/${slug}-black.jpg`);
  // pick the black blank scene this mockup was made from (smallest difference)
  let blk=null,best=1e18,scene='';
  for(const sc of ['messy-light-wood','office-white-desk','retro-walnut','cozy-blanket']){const b=await raw(T+'/black-tees/'+sc+'/blank-mockup-base.png');let d=0;
    for(let p=0;p<N*N;p+=7){const i=p*3;d+=Math.abs(site[i]-b[i])+Math.abs(site[i+1]-b[i+1])+Math.abs(site[i+2]-b[i+2]);}
    if(d<best){best=d;blk=b;scene=sc;}}
  console.log(slug,scene,(best/(N*N/7)/3).toFixed(1));
  const m=Buffer.alloc(N*N);
  for(let p=0;p<N*N;p++){const i=p*3;const d=Math.max(Math.abs(site[i]-blk[i]),Math.abs(site[i+1]-blk[i+1]),Math.abs(site[i+2]-blk[i+2]));m[p]=d>28?255:0;}
  let mask=await closeMask(m);
  // tee mask: flood fill dark pixels of the black blank from the centre (skips the pen etc.)
  const tee=new Uint8Array(N*N);{const st=[500*N+500];const Lp=(p)=>(blk[p*3]+blk[p*3+1]+blk[p*3+2])/3;
    while(st.length){const p=st.pop();if(tee[p]||Lp(p)>=70)continue;{const q=p*3,mx=Math.max(blk[q],blk[q+1],blk[q+2]),mn=Math.min(blk[q],blk[q+1],blk[q+2]);if(mx-mn>12)continue;}tee[p]=1;const x=p%N,y=(p/N)|0;
      if(x>0)st.push(p-1);if(x<N-1)st.push(p+1);if(y>0)st.push(p-N);if(y<N-1)st.push(p+N);}}
  const targets={charcoal:[74,74,78],green:[92,107,75]};
  for(const [name,t] of Object.entries(targets)){
    const out=Buffer.alloc(N*N*3);
    for(let p=0;p<N*N;p++){const i=p*3;
      const L=(blk[i]+blk[i+1]+blk[i+2])/3;
      let r=blk[i],g=blk[i+1],b=blk[i+2];
      if(tee[p]){ // tee fabric: keep folds/shading, shift to target colour
        const k=0.72+L/55; r=t[0]*k; g=t[1]*k; b=t[2]*k;
        if(L>45){const w=(L-45)/25;r=r*(1-w)+blk[i]*w;g=g*(1-w)+blk[i+1]*w;b=b*(1-w)+blk[i+2]*w;}
      }
      if(mask[p]){r=site[i];g=site[i+1];b=site[i+2];}
      out[i]=Math.min(255,r);out[i+1]=Math.min(255,g);out[i+2]=Math.min(255,b);}
    await sharp(out,{raw:{width:N,height:N,channels:3}}).jpeg({quality:82,mozjpeg:true}).toFile(`${outDir}/${slug}-${name}.jpg`);
  }
})();
