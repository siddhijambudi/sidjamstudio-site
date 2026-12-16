// Usage: node scripts/place-art-mockup.cjs <art.png> <slug> <outDir> [art-for-white-tee.png]
// The optional 4th file is used on the white tee (e.g. a dark-ink version of white-ink art).
// Puts transparent artwork on the black + white blank tee scenes (see design-mockup-workflow),
// centred on the collar line by its visual (alpha-weighted) centre. Then run make-folk-color-mockups.cjs for charcoal/green.
const sharp=require('/Users/sid/sidjamstudio-site/node_modules/sharp');
const T="/Users/sid/Documents/Books/SidJamStudio_LAPTOP/deep research 11_10/designs/on tees";
const scenes={black:{f:T+'/black-tees/office-white-desk/blank-mockup-base.png',cx:624,top:255},
              white:{f:T+'/white-tees/cozy-blanket/blank-mockup-base.png',cx:628,top:285}};
const W=410;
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
    const comp=await sharp(base).composite([{input:(c==='white'?aw:a).data,left,top:sc.top}]).png().toBuffer();
    await sharp(comp).resize(1000,1000).jpeg({quality:82,mozjpeg:true}).toFile(`${out}/${slug}-${c}.jpg`);
  }
})();
