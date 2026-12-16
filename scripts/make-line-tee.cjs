// Clothesline tee cutouts for the home page (public/images/line/*.webp, 640px, transparent).
// Usage: node scripts/make-line-tee.cjs <green|charcoal|black|white> <humor-mockup.jpg | artwork.png> <out.webp> <printWidthPx>
// A .png source is a transparent artwork and is printed as is; a .jpg is a humor mockup whose text gets lifted.
// Cuts the blank flat-lay black tee out of its scene, recolours it, then lifts the light (cream) text
// from the humor mockup photo and prints it on the chest.
const sharp=require('/Users/sid/sidjamstudio-site/node_modules/sharp');
const BLANK="/Users/sid/Documents/Books/SidJamStudio_LAPTOP/deep research 11_10/designs/on tees/black-tees/office-white-desk/blank-mockup-base.png";
const COLORS={green:[91,103,90],charcoal:[74,74,78],black:null,white:'white'};
const N=1000;
(async()=>{
  const [color,srcF,outF,tw]=process.argv.slice(2);
  const blk=await sharp(BLANK).resize(N,N).removeAlpha().raw().toBuffer();
  // tee mask: flood fill dark, unsaturated pixels from the centre
  const tee=new Uint8Array(N*N);{const st=[500*N+500];const Lp=p=>(blk[p*3]+blk[p*3+1]+blk[p*3+2])/3;
    while(st.length){const p=st.pop();if(tee[p]||Lp(p)>=70)continue;const q=p*3,mx=Math.max(blk[q],blk[q+1],blk[q+2]),mn=Math.min(blk[q],blk[q+1],blk[q+2]);if(mx-mn>12)continue;
      tee[p]=1;const x=p%N,y=(p/N)|0;if(x>0)st.push(p-1);if(x<N-1)st.push(p+1);if(y>0)st.push(p-N);if(y<N-1)st.push(p+N);}}
  // fill small holes (collar label etc.): close the mask
  let al=Buffer.from(tee.map(v=>v?255:0));
  const g=async(buf,sg,th)=>{const o=await sharp(buf,{raw:{width:N,height:N,channels:1}}).blur(sg).extractChannel(0).raw().toBuffer();return Buffer.from(o.map(v=>v>th?255:0));};
  al=await g(await g(al,3,20),3,235);
  const soft=await sharp(al,{raw:{width:N,height:N,channels:1}}).blur(0.8).extractChannel(0).raw().toBuffer();
  const t=COLORS[color],out=Buffer.alloc(N*N*4);let x0=N,x1=0,y0=N,y1=0;
  for(let p=0;p<N*N;p++){const i=p*3,o=p*4,L=(blk[i]+blk[i+1]+blk[i+2])/3;let r=blk[i],gg=blk[i+1],b=blk[i+2];
    if(t==='white'){r=gg=b=Math.max(170,Math.min(255,238+(L-22)*1.8));}
    else if(t){const k=0.72+L/55;r=t[0]*k;gg=t[1]*k;b=t[2]*k;}
    out[o]=Math.min(255,r);out[o+1]=Math.min(255,gg);out[o+2]=Math.min(255,b);out[o+3]=soft[p];
    if(al[p]){const x=p%N,y=(p/N)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
  let txt;
  if(srcF.toLowerCase().endsWith('.png')){txt=await sharp(srcF).png().toBuffer();}
  else{
  // lift cream text from the mockup: alpha = how much lighter than the local shirt
  const {data:s,info:si}=await sharp(srcF).raw().toBuffer({resolveWithObject:true});
  const bg=await sharp(srcF).blur(25).raw().toBuffer();const SW=si.width,SH=si.height;
  let A=Buffer.alloc(SW*SH);for(let p=0;p<SW*SH;p++){const i=p*3,L=(s[i]+s[i+1]+s[i+2])/3,BL=(bg[i]+bg[i+1]+bg[i+2])/3;A[p]=Math.max(0,Math.min(255,((t==='white'?BL-L:L-BL)-28)*8));}
  A=await sharp(A,{raw:{width:SW,height:SH,channels:1}}).median(5).blur(0.6).extractChannel(0).raw().toBuffer();
  // keep only the text block: rows 30-90%, and the widest run of non-empty columns (drops stray wrinkles at the side)
  const ry0=Math.round(SH*.3),ry1=Math.round(SH*.9),col=new Array(SW).fill(0);
  for(let y=ry0;y<ry1;y++)for(let x=0;x<SW;x++)if(A[y*SW+x]>128)col[x]++;
  let best=[0,0],st=-1,gap=0;for(let x=0;x<=SW;x++){const on=x<SW&&col[x]>0;if(on){if(st<0)st=x;gap=0;}else if(st>=0){gap++;if(gap>SW*.03||x===SW){const e=x-gap;if(e-st>best[1]-best[0])best=[st,e];st=-1;gap=0;}}}
  for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(y<ry0||y>=ry1||x<best[0]-4||x>best[1]+4)A[y*SW+x]=0;
  // ink colour = average of the solid text pixels in the photo
  let ink=[0,0,0],nk=0;for(let p=0;p<SW*SH;p++)if(A[p]===255){ink[0]+=s[p*3];ink[1]+=s[p*3+1];ink[2]+=s[p*3+2];nk++;}ink=ink.map(v=>Math.round(v/nk));
  if(t!=='white')ink=[236,226,200]; // light inks: keep the clean cream
  const rgba=Buffer.alloc(SW*SH*4);for(let p=0;p<SW*SH;p++){rgba[p*4]=ink[0];rgba[p*4+1]=ink[1];rgba[p*4+2]=ink[2];rgba[p*4+3]=A[p];}
  txt=await sharp(rgba,{raw:{width:SW,height:SH,channels:4}}).png().toBuffer();
  }
  const tw1000=Math.round(+tw*(x1-x0)/640); // textWidthPx is given at the final 640px tee width
  const art=await sharp(txt).trim({threshold:10}).resize({width:tw1000}).png().toBuffer({resolveWithObject:true});
  const cx=(x0+x1)/2, cy=y0+(y1-y0)*0.4;
  const comp=await sharp(out,{raw:{width:N,height:N,channels:4}}).composite([{input:art.data,left:Math.round(cx-art.info.width/2),top:Math.round(cy-art.info.height/2),blend:'atop'}]).png().toBuffer();
  const w=x1-x0+1,h=y1-y0+1;
  await sharp(comp).extract({left:x0,top:y0,width:w,height:h}).resize({width:640,height:640,fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:86,alphaQuality:100}).toFile(outF);
  console.log(outF,'tee box',x0,y0,x1,y1);
})();
