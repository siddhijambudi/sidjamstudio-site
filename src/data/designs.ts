// Indian folk art + streetwear designs. Mockups live in public/images/designs/<slug>-black.jpg and -white.jpg.
export const CONTACT_EMAIL = 'hello@sidjamstudio.com';
// WhatsApp: number in international format, digits only (used for wa.me links).
export const WHATSAPP_NUMBER = '14088005387';
export const WHATSAPP_DISPLAY = '+1 408 800 5387';
export const WHATSAPP_USERNAME = 'SidJamStudio';
// Every tee is the same flat price, no multi-tee discounts.
export const PRICE = 20;
// Bigger blank tees cost more, same as Etsy: 2XL +$2, 3XL +$4.
export const SIZE_EXTRA: Record<string, number> = { '2XL': 2, '3XL': 4 };
// Same sizes as the Etsy shop.
export const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL'] as const;
// Stripe Payment Links (Dashboard → Payment Links). Leave empty until the Stripe account is set up:
// the basket then shows only "Send order" and we reply with how to pay.
// Only the 1-tee ($20) link is used; for 2+ tees we send a card link for the exact total.
export const STRIPE_LINKS = { one: 'https://buy.stripe.com/4gM00i9kVcCgaYhgOB1ck00' };
// Paste the Etsy shop link here to show an "Etsy shop" button on the Designs page.
export const ETSY_URL = 'https://www.etsy.com/shop/SidJamStudio';

export interface Design {
  slug: string;
  title: string;
  art: string;
  region: string;
  accent: 'sun' | 'sky' | 'leaf' | 'berry' | 'grape';
  lead: 'black' | 'white' | 'charcoal' | 'green'; // color shown first
  etsyId?: string; // Etsy listing number; leave out if the tee isn't on Etsy
}

export const designs: Design[] = [
  { slug: 'kachhi-dance-duet', title: 'Kachhi Dance Duet', art: 'Kutch Bharat', region: 'Gujarat', accent: 'berry', lead: 'white', etsyId: '4626257298' },
  { slug: 'warli-peacock-mandala', title: 'Warli Peacock Mandala', art: 'Warli', region: 'Maharashtra', accent: 'berry', lead: 'white', etsyId: '4626258384' },
  { slug: 'warli-streetwear', title: 'Warli Streetwear', art: 'Warli', region: 'Maharashtra', accent: 'leaf', lead: 'black', etsyId: '4626247937' },
  { slug: 'madhubani-streetwear', title: 'Madhubani Streetwear', art: 'Madhubani', region: 'Bihar', accent: 'berry', lead: 'white', etsyId: '4626248393' },
  { slug: 'pattachitra-streetwear', title: 'Pattachitra Streetwear', art: 'Pattachitra', region: 'Odisha & West Bengal', accent: 'sun', lead: 'green', etsyId: '4626248735' },
  { slug: 'kutch-embroidery-streetwear', title: 'Kutch Bharat Streetwear', art: 'Kutch Bharat', region: 'Gujarat', accent: 'sky', lead: 'white', etsyId: '4626249037' },
  { slug: 'gond-face', title: 'Gond Face', art: 'Gond', region: 'Madhya Pradesh', accent: 'grape', lead: 'white', etsyId: '4626249463' },
  { slug: 'thanjavur-dancer', title: 'Thanjavur Dancer', art: 'Thanjavur painting', region: 'Tamil Nadu', accent: 'berry', lead: 'green', etsyId: '4626261180' },
  { slug: 'onam-pookalam', title: 'Onam Pookalam', art: 'Pookalam floral carpet', region: 'Kerala', accent: 'sun', lead: 'white', etsyId: '4626250147' },
  { slug: 'kalamkari-tree-of-life', title: 'Kalamkari Tree of Life', art: 'Kalamkari', region: 'Andhra Pradesh', accent: 'leaf', lead: 'white', etsyId: '4626261868' },
  { slug: 'chandua-joy', title: 'Chandua Joy', art: 'Chandua appliqué', region: 'Odisha', accent: 'berry', lead: 'charcoal', etsyId: '4626250535' },
  { slug: 'aipan-mandala-dancer', title: 'Aipan Mandala Dancer', art: 'Aipan', region: 'Uttarakhand', accent: 'berry', lead: 'black', etsyId: '4626251019' },
  { slug: 'peacock-feather', title: 'Peacock Feather', art: 'Kalamkari + Madhubani', region: 'Andhra Pradesh & Bihar', accent: 'sky', lead: 'white', etsyId: '4626251307' },
  { slug: 'kachhi-bharat-verse', title: 'Kachhi Bharat Verse', art: 'Kutch-style Bharat border', region: 'Gujarat', accent: 'sun', lead: 'green', etsyId: '4626251753' },
  { slug: 'pichhwai-streetwear', title: 'Pichhwai Streetwear', art: 'Pichhwai', region: 'Rajasthan', accent: 'sky', lead: 'white', etsyId: '4626251977' },
  { slug: 'dance-on', title: 'Dance On', art: 'Warli-inspired street art', region: 'Maharashtra', accent: 'berry', lead: 'charcoal', etsyId: '4626263656' },
];

export function mailtoFor(title?: string): string {
  const subject = title ? `Design inquiry: ${title}` : 'Custom design inquiry';
  const body = title
    ? `Hi SidJam Studio,\n\nI'm interested in the "${title}" design.\n\nTee color:\nPrint (front only or front + back):\nSize:\nQuantity:\n\nThanks!`
    : `Hi SidJam Studio,\n\nI'd like a custom design.\n\nWhat I have in mind:\nTee color:\nPrint (front only or front + back):\nSize:\nQuantity:\n\nThanks!`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappFor(title?: string): string {
  const text = title
    ? `Hi SidJam Studio! I'm interested in the "${title}" design. Tee color: Print (front only or front + back): Size: Quantity:`
    : `Hi SidJam Studio! I'd like to order a tee / ask about a custom design.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
