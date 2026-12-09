// Usage: node scripts/fetch-etsy-humor.mjs <listings.tsv> <out-dir> <out.json>
// TSV rows: etsyListingId<TAB>title<TAB>tag<TAB>imgs, where imgs are the first 4 Etsy photo ids as hash/number/suffix
// (from i.etsystatic.com/69063298/r/il/<hash>/<number>/il_fullxfull.<number>_<suffix>.jpg).
// Detects each photo's shirt colour (black/white/charcoal/green), crops it square and saves <slug>-<colour>.jpg.
// Download each Etsy listing's colour mockups, work out the shirt colour, save square 1000px JPGs.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/Users/sid/sidjamstudio-site/package.json');
const sharp = require('sharp');
const [tsv, outDir, jsonOut] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const slugify = (s) => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 7).join('-');
const rows = fs.readFileSync(tsv, 'utf8').trim().split('\n').map((l) => l.split('\t'));
const out = []; const used = new Set();
for (const [id, title, tag, imgs] of rows) {
  let slug = slugify(title); while (used.has(slug)) slug += '-2'; used.add(slug);
  const colors = {}; const log = [];
  for (const p of imgs.split(',')) {
    const [h, n, suf] = p.split('/');
    const url = `https://i.etsystatic.com/69063298/r/il/${h}/${n}/il_fullxfull.${n}_${suf}.jpg`;
    const cache = `raw/${n}.jpg`; fs.mkdirSync("raw", { recursive: true }); if (!fs.existsSync(cache)) { const r0 = await fetch(url); if (!r0.ok) { console.error("fail", url); continue; } fs.writeFileSync(cache, Buffer.from(await r0.arrayBuffer())); } const res = { ok: true, arrayBuffer: async () => fs.readFileSync(cache) }; if (!res.ok) { console.error('fail', id, url, res.status); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    const img = sharp(buf); const { width: W, height: H } = await img.metadata();
    if (W === H) continue; // size chart
    // sample the shirt fabric left of the print
    const s = await sharp(buf).extract({ left: Math.round(W * 0.27), top: Math.round(H * 0.55), width: Math.round(W * 0.05), height: Math.round(H * 0.1) }).stats();
    const [r, g, b] = s.channels.map((c) => c.mean); const lum = (r + g + b) / 3;
    const color = lum > 150 ? "white" : (g - b > 8 && g >= r - 4) ? "green" : lum < 95 ? "black" : "charcoal"; log.push(`${color}:${lum|0}:${(g-b)|0}`);
    if (colors[color]) { console.error('dup colour', id, color, r|0, g|0, b|0); continue; }
    const side = Math.min(W, H);
    await sharp(buf).extract({ left: Math.round((W - side) / 2), top: Math.round((H - side) / 2), width: side, height: side })
      .resize(1000, 1000).jpeg({ quality: 82, mozjpeg: true }).toFile(`${outDir}/${slug}-${color}.jpg`);
    colors[color] = true;
  }
  out.push({ slug, title, tag, etsyId: id, colors: ['black', 'white', 'charcoal', 'green'].filter((c) => colors[c]) });
  console.log(slug, log.join(' '));
}
fs.writeFileSync(jsonOut, JSON.stringify(out, null, 1));
console.log('\n', out.length, 'designs;', out.filter((d) => d.colors.length < 4).map((d) => d.slug + ':' + d.colors).join(' '));
