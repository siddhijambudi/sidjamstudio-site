// Usage: node scripts/place-art-mockup.cjs <art.png> <slug> <outDir> [art-for-white-tee.png]
// The optional 4th file is used on the white tee (e.g. a dark-ink version of white-ink art).
// Puts transparent artwork on the black + white blank tee scenes (see design-mockup-workflow),
// centred on the collar line by its visual (alpha-weighted) centre. Also makes charcoal + green by recolouring the
// blank black tee and printing the art on it (cleaner than make-folk-color-mockups.cjs for soft/ragged art edges).
const sharp=require('/Users/sid/sidjamstudio-site/node_modules/sharp');
const T="/Users/sid/Documents/Books/SidJamStudio_LAPTOP/deep research 11_10/designs/on tees";
const scenes={black:{f:T+'/black-tees/office-white-desk/blank-mockup-base.png',cx:624,top:255},
              white:{f:T+'/white-tees/cozy-blanket/blank-mockup-base.png',cx:628,top:285}};
const W=+(process.env.ART_W||410), DY=+(process.env.ART_DY||0); // print width, extra downward shift (px at 1254)
const TEE={charcoal:[74,74,78],green:[91,103,90]};
(async()=>{
  const [art,slug,out,artWhite]=process.argv.slice(2);
  const prep=(f)=>sharp(f).trim().resize({width:W}).png().toBuffer({resolveWithObject:true});
  const a=await prep(art); const aw=artWhite?await prep(artWhite):a;
  const {data,info}=await sharp(a.data).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  let sx=0,s=0;for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++){const al=data[(y*info.width+x)*4+3];sx+=x*al;s+=al;}
  const vc=sx/s; console.log('size',info.width,info.height,'visual centre',vc.toFixed(1));
  for(const [c,sc] of Object.entries(scenes)){
    const left=Math.round(sc.cx-vc);
    const base=await sharp(sc.f).resize(1254,1254).png().toBuffer(); // sharp composites after resize, so do it in two steps
    const comp=await sharp(base).composite([{input:(c==='white'?aw:a).data,left,top:sc.top+DY}]).png().toBuffer();
    await sharp(comp).resize(1000,1000).jpeg({quality:82,mozjpeg:true}).toFile(`${out}/${slug}-${c}.jpg`);
  }
  // charcoal + green: recolour the black blank's tee (flood fill from the centre, skips desk props), then print
  const M=1254,{data:blk}=await sharp(scenes.black.f).resize(M,M).removeAlpha().raw().toBuffer({resolveWithObject:true});
  const tee=new Uint8Array(M*M);{const st=[Math.round(M*.5)*M+Math.round(M*.5)];const Lp=p=>(blk[p*3]+blk[p*3+1]+blk[p*3+2])/3;
    while(st.length){const p=st.pop();if(tee[p]||Lp(p)>=70)continue;const q=p*3,mx=Math.max(blk[q],blk[q+1],blk[q+2]),mn=Math.min(blk[q],blk[q+1],blk[q+2]);if(mx-mn>12)continue;
      tee[p]=1;const x=p%M,y=(p/M)|0;if(x>0)st.push(p-1);if(x<M-1)st.push(p+1);if(y>0)st.push(p-M);if(y<M-1)st.push(p+M);}}
  const left=Math.round(scenes.black.cx-vc);
  for(const [c,t] of Object.entries(TEE)){const o=Buffer.alloc(M*M*3);
    for(let p=0;p<M*M;p++){const i=p*3,L=(blk[i]+blk[i+1]+blk[i+2])/3;let r=blk[i],g=blk[i+1],b=blk[i+2];
      if(tee[p]){const k=0.72+L/55;r=t[0]*k;g=t[1]*k;b=t[2]*k;if(L>45){const w=(L-45)/25;r=r*(1-w)+blk[i]*w;g=g*(1-w)+blk[i+1]*w;b=b*(1-w)+blk[i+2]*w;}}
      o[i]=Math.min(255,r);o[i+1]=Math.min(255,g);o[i+2]=Math.min(255,b);}
    const comp=await sharp(o,{raw:{width:M,height:M,channels:3}}).composite([{input:a.data,left,top:scenes.black.top+DY}]).png().toBuffer();
    await sharp(comp).resize(1000,1000).jpeg({quality:82,mozjpeg:true}).toFile(`${out}/${slug}-${c}.jpg`);}
})();
