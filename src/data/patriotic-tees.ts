// Patriotic (Indian tricolor) tees. Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Made with scripts/place-art-mockup.cjs (black + white) then scripts/make-folk-color-mockups.cjs (charcoal + green).
// Art files: /Users/sid/Documents/Books/SidJamStudio_LAPTOP/patriotic/ (from the Drive folder "patriotic").
import type { Design } from './designs';

export const patrioticTees: Design[] = [
  { slug: 'tricolor-warli-peacock-mandala', title: 'Tricolor Warli Peacock Mandala', art: 'Warli', region: 'India', accent: 'sun', lead: 'white' },
  { slug: 'bharat-mata-watercolor-tricolor', title: 'Bharat Mata in Watercolor Tricolor', art: 'Watercolor', region: 'India', accent: 'berry', lead: 'black' },
  { slug: 'tricolor-watercolor-swoosh', title: 'Saffron, Cream and Sage Swooshes', art: 'Watercolor tricolor', region: 'India', accent: 'leaf', lead: 'charcoal' },
];
