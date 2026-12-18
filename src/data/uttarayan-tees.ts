// Uttarayan (Makar Sankranti kite festival, Gujarat) tees. Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Made with scripts/place-art-mockup.cjs (black + white) then scripts/make-folk-color-mockups.cjs (charcoal + green).
import type { Design } from './designs';

// custom: true = we need the buyer's family or group name first, so the card has order buttons instead of "Add to basket".
export const uttarayanTees: (Design & { custom?: boolean; colors?: readonly string[] })[] = [
  { slug: 'kite-team-family-name', title: 'Your Family Name, Kite Team 2027', art: 'Matching family and group tees', region: 'your name on it', accent: 'sun', lead: 'white', custom: true, colors: ['black', 'white', 'charcoal', 'green'] },
  { slug: 'stayed-for-the-chikki', title: 'I came for the kites. I stayed for the chikki.', art: 'Kite festival', region: 'funny quote', accent: 'leaf', lead: 'black' },
  { slug: 'uttarayan-kite-festival', title: 'Uttarayan Kite Festival', art: 'Warli + bandhani kite', region: 'Gujarat', accent: 'sun', lead: 'black' },
  { slug: 'madhubani-kite-duel', title: 'Madhubani Kite Duel', art: 'Madhubani', region: 'Bihar & Gujarat', accent: 'berry', lead: 'white' },
  { slug: 'pichhwai-kite-sacred-cows', title: 'Pichhwai Kite with Sacred Cows', art: 'Pichhwai', region: 'Rajasthan & Gujarat', accent: 'sky', lead: 'white' },
  { slug: 'tribal-kite-festival', title: 'Tribal Kite Festival in Flight', art: 'Warli', region: 'Maharashtra & Gujarat', accent: 'leaf', lead: 'black' },
];
