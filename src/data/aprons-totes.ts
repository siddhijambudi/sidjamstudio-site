// Aprons (black, kitchen designs) and totes (natural cream canvas, our folk art), since 2026-12-18.
// Images: public/images/aprons-totes/<slug>.jpg. Print files: Drive SidJamStudio/designs/approved/{apron,tote}-*/
// Every piece can carry the buyer's own words (gender-neutral examples only, owner 12-18).
import { designs } from './designs';

export const APRON_PRICE = 28;
export const TOTE_PRICE = 20;

export const aprons = [
  { slug: 'apron-chai-apron', title: 'The Chai Club', art: 'Madhubani chai & roti', accent: 'sun', example: 'The Chai Club / Chai · Roti · Love' },
  { slug: 'apron-chief-paratha-officer', title: 'Chief Paratha Officer', art: 'Warli peacock circle', accent: 'berry', example: 'Chief Paratha Officer / Second helpings guaranteed' },
  { slug: 'apron-family-kitchen', title: 'The Rao Kitchen', art: 'Pichhwai cows & lotus', accent: 'sky', example: 'The Rao Kitchen / Est. 1998 · Always open' },
  { slug: 'apron-home-chef', title: 'Home Chef', art: 'Peacock feather', accent: 'leaf', example: 'Home Chef / Made with love, no measuring' },
] as const;

const SKIP = new Set(['kachhi-bharat-verse']); // mostly a cream text box: gets lost on a cream tote
export const totes = designs.filter((d) => !SKIP.has(d.slug)).map((d) => ({
  slug: `tote-${d.slug}`, title: d.title, art: d.art, accent: d.accent,
}));
