// New Year party tees (website only). Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Print files: Drive SidJamStudio/designs/custom/2026-12-17-newyear-*/
// custom: true = we need the buyer's words first, so the card has order buttons instead of "Add to basket".
import type { Design } from './designs';

export const newYearTees: (Design & { custom?: boolean })[] = [
  { slug: 'new-year-family-name', title: 'Your Family Name, 2027', art: 'Matching family tees', region: 'your name on it', accent: 'sun', lead: 'white', custom: true },
  { slug: 'asleep-by-ten', title: "Happy New Year. I'll be asleep by ten.", art: 'New Year', region: 'funny quote', accent: 'sky', lead: 'black' },
  { slug: 'same-as-last-years', title: "My resolution: Same as last year's.", art: 'New Year', region: 'funny quote', accent: 'berry', lead: 'charcoal' },
];
