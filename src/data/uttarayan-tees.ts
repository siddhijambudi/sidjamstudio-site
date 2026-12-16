// Uttarayan (Makar Sankranti kite festival, Gujarat) tees. Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Made with scripts/place-art-mockup.cjs (black + white) then scripts/make-folk-color-mockups.cjs (charcoal + green).
import type { Design } from './designs';

export const uttarayanTees: Design[] = [
  { slug: 'uttarayan-kite-festival', title: 'Uttarayan Kite Festival', art: 'Warli + bandhani kite', region: 'Gujarat', accent: 'sun', lead: 'black' },
  { slug: 'madhubani-kite-duel', title: 'Madhubani Kite Duel', art: 'Madhubani', region: 'Bihar & Gujarat', accent: 'berry', lead: 'white' },
];
