// Patriotic (Indian tricolor) tees. Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Made with scripts/place-art-mockup.cjs (black + white) then scripts/make-folk-color-mockups.cjs (charcoal + green).
// Art files: /Users/sid/Documents/Books/SidJamStudio_LAPTOP/patriotic/ (from the Drive folder "patriotic").
import type { Design } from './designs';

export const patrioticTees: Design[] = [
  { slug: 'tricolor-warli-peacock-mandala', title: 'Tricolor Warli Peacock Mandala', art: 'Warli', region: 'India', accent: 'sun', lead: 'white' },
];
