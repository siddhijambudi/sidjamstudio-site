// Holi (festival of colours) tees. Mockups: public/images/designs/<slug>-{black,white,charcoal,green}.jpg
// Made with scripts/place-art-mockup.cjs (ART_W=500 ART_DY=45). Art files: /Users/sid/Documents/Books/SidJamStudio_LAPTOP/holi/
// (from the Drive folder "Holi"). Bura Na Mano and Warli use a "- light ink" copy (black ink turned cream) on the dark tees.
import type { Design } from './designs';

export const holiTees: Design[] = [
  { slug: 'bura-na-mano-holi-hai', title: 'Bura Na Mano, Holi Hai', art: 'Folk art lettering', region: 'India', accent: 'berry', lead: 'white' },
  { slug: 'pichhwai-holi-radha-krishna', title: 'Pichhwai Holi with Radha and Krishna', art: 'Pichhwai', region: 'Rajasthan', accent: 'sun', lead: 'black' },
  { slug: 'kalamkari-holi-rangoli-mandala', title: 'Kalamkari Holi Rangoli Mandala', art: 'Kalamkari', region: 'Andhra Pradesh', accent: 'leaf', lead: 'white' },
  { slug: 'warli-holi-circle-dancers', title: 'Warli Holi Circle of Dancers', art: 'Warli', region: 'Maharashtra', accent: 'sky', lead: 'charcoal' },
];
