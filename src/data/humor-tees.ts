// Work & job humor tees, the same designs as our Etsy shop (etsyId = Etsy listing number).
// Mockups: public/images/humor/<slug>-<color>.jpg for every color in HUMOR_COLORS.
export const HUMOR_COLORS = ['black', 'white', 'charcoal', 'green'] as const;
// Same sizes as the Etsy shop (S to 3XL).
export { SIZES as HUMOR_SIZES } from './designs';

export const HUMOR_GROUPS = [
  { key: 'animals', label: 'Animal coworkers' },
  { key: 'quotes', label: 'Sarcastic quotes' },
] as const;

export interface HumorTee {
  slug: string;
  title: string;
  tag: string;
  group: (typeof HUMOR_GROUPS)[number]['key'];
  etsyId: string;
  lead: (typeof HUMOR_COLORS)[number]; // color shown first
}

export const humorTees: HumorTee[] = [
  { slug: 'my-boss-wants-me-to-produce-more', title: "My boss wants me to produce more. I can't afford produce.", tag: 'Work humor', group: 'quotes', etsyId: '4627646282', lead: 'green' },
  { slug: 'i-got-a-2-raise-eggs-got', title: "I got a 2% raise. Eggs got a 20% raise.", tag: 'Work humor', group: 'quotes', etsyId: '4627635783', lead: 'white' },
  { slug: 'gas-prices-are-premium-my-pay-is', title: "Gas prices are premium. My pay is regular.", tag: 'Work humor', group: 'quotes', etsyId: '4627634723', lead: 'white' },
  { slug: 'asked-for-a-raise-they-gave-me', title: "Asked for a raise. They gave me a standing desk.", tag: 'Work humor', group: 'quotes', etsyId: '4627634137', lead: 'charcoal' },
  { slug: 'payroll-is-calculating-my-raise-they-need', title: "Payroll is calculating my raise. They need a magnifying glass.", tag: 'Work humor', group: 'quotes', etsyId: '4627633297', lead: 'green' },
  { slug: 'the-vending-machine-took-my-dollar-it', title: "The vending machine took my dollar. It earns more than I do.", tag: 'Work humor', group: 'quotes', etsyId: '4626930840', lead: 'green' },
  { slug: 'on-company-time', title: "Tomfoolering… On company time.", tag: 'Work humor', group: 'quotes', etsyId: '4626920415', lead: 'green' },
  { slug: 'do-not-disturb', title: "Hullabalooing… Do not disturb.", tag: 'Work from home', group: 'quotes', etsyId: '4626919463', lead: 'white' },
  { slug: 'please-hold', title: "Flibbertigibbeting… Please hold.", tag: 'Work from home', group: 'quotes', etsyId: '4626918833', lead: 'charcoal' },
  { slug: 'its-a-quick-fix-day-nine', title: "It's a quick fix. Day nine.", tag: 'Capybara', group: 'animals', etsyId: '4624742848', lead: 'charcoal' },
  { slug: 'i-just-saw-this-i-saw-it', title: "I just saw this. I saw it Tuesday.", tag: 'Emu', group: 'animals', etsyId: '4624736397', lead: 'white' },
  { slug: 'i-punched-the-clock-its-still-ahead', title: "I punched the clock. It's still ahead.", tag: 'Work humor', group: 'quotes', etsyId: '4624735321', lead: 'black' },
  { slug: 'feedback-is-a-gift-keep-the-receipt', title: "Feedback is a gift. Keep the receipt.", tag: 'Work humor', group: 'quotes', etsyId: '4623984998', lead: 'white' },
  { slug: 'travel-budget-frozen-now-i-only-travel', title: "Travel budget frozen. Now I only travel to the fridge.", tag: 'Work humor', group: 'quotes', etsyId: '4623977115', lead: 'green' },
  { slug: 'my-camera-isnt-working-neither-am-i', title: "My camera isn't working. Neither am I.", tag: 'Panda', group: 'animals', etsyId: '4623975941', lead: 'green' },
  { slug: 'i-fix-bad-posture-except-my-own', title: "I fix bad posture. Except my own.", tag: 'Ostrich', group: 'animals', etsyId: '4623173069', lead: 'white' },
  { slug: 'my-commute-is-twelve-steps-still-late', title: "My commute is twelve steps. Still late.", tag: 'Snail', group: 'animals', etsyId: '4623180880', lead: 'charcoal' },
  { slug: 'trust-me-im-certified-one-webinar', title: "Trust me, I'm certified. One webinar.", tag: 'Capybara', group: 'animals', etsyId: '4623179620', lead: 'charcoal' },
  { slug: 'voted-most-reliable-by-me', title: "Voted most reliable. By me.", tag: 'Kangaroo', group: 'animals', etsyId: '4623168801', lead: 'charcoal' },
  { slug: 'its-urgent-is-it-though', title: "It's urgent. Is it though?", tag: 'Panda', group: 'animals', etsyId: '4622549608', lead: 'charcoal' },
  { slug: 'technically-online-spiritually-elsewhere', title: "Technically online. Spiritually elsewhere.", tag: 'Capybara', group: 'animals', etsyId: '4622548136', lead: 'white' },
  { slug: 'ill-write-that-down-write-what-down', title: "I'll write that down. Write what down?", tag: 'Goldfish', group: 'animals', etsyId: '4622055736', lead: 'charcoal' },
  { slug: 'direct-deposit-directly-into-my-rent', title: "Direct deposit. Directly into my rent.", tag: 'Work humor', group: 'quotes', etsyId: '4622048277', lead: 'white' },
  { slug: 'lets-put-a-pin-in-it-and', title: "Let's put a pin in it. And lose the pin.", tag: 'Kangaroo', group: 'animals', etsyId: '4622038577', lead: 'white' },
  { slug: 'our-pay-is-competitive-its-losing', title: "Our pay is competitive. It's losing.", tag: 'Work humor', group: 'quotes', etsyId: '4621971275', lead: 'white' },
  { slug: 'i-need-this-by-friday-which-friday', title: "I need this by Friday. Which Friday?", tag: 'Work humor', group: 'quotes', etsyId: '4621969957', lead: 'black' },
  { slug: 'can-i-pick-your-brain-its-closed', title: "Can I pick your brain? It's closed.", tag: 'Work humor', group: 'quotes', etsyId: '4621975406', lead: 'green' },
  { slug: 'im-not-stressed-this-is-my-shape', title: "I'm not stressed. This is my shape.", tag: 'Pufferfish', group: 'animals', etsyId: '4621967485', lead: 'white' },
  { slug: 'thank-you-i-love-it-what-is', title: "Thank you, I love it. What is it?", tag: 'Goldfish', group: 'animals', etsyId: '4621966209', lead: 'charcoal' },
  { slug: 'risk-assessment-not-worth-it', title: "Risk assessment. Not worth it.", tag: 'Octopus', group: 'animals', etsyId: '4621964787', lead: 'green' },
  { slug: 'im-here-to-help-not-really', title: "I'm here to help. Not really.", tag: 'Pufferfish', group: 'animals', etsyId: '4621969996', lead: 'green' },
  { slug: 'prepared-for-everything-expecting-nothing', title: "Prepared for everything. Expecting nothing.", tag: 'Ostrich', group: 'animals', etsyId: '4621927275', lead: 'charcoal' },
  { slug: 'busy-week-ahead-for-someone', title: "Busy week ahead. For someone.", tag: 'Panda', group: 'animals', etsyId: '4621292204', lead: 'charcoal' },
  { slug: 'lets-set-expectations-low', title: "Let's set expectations. Low.", tag: 'Work humor', group: 'quotes', etsyId: '4615756706', lead: 'white' },
  { slug: 'thanks-for-your-input-its-in-the', title: "Thanks for your input. It's in the bin.", tag: 'Work humor', group: 'quotes', etsyId: '4615756016', lead: 'green' },
  { slug: 'respectfully-no', title: "Respectfully. No.", tag: 'Work humor', group: 'quotes', etsyId: '4615755376', lead: 'charcoal' },
  { slug: 'be-kind-im-trying-dont-push-it', title: "Be kind. I'm trying. Don't push it.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615754456', lead: 'black' },
  { slug: 'thanks-in-advance-for-doing-it-my', title: "Thanks in advance for doing it my way.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615753750', lead: 'green' },
  { slug: 'lets-take-this-offline-forever', title: "Let's take this offline. Forever.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615753104', lead: 'green' },
  { slug: 'its-on-my-list-so-is-everything', title: "It's on my list. So is everything.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615740259', lead: 'white' },
  { slug: 'coffee-always', title: "Coffee? Always.", tag: 'Work humor', group: 'quotes', etsyId: '4615751556', lead: 'green' },
  { slug: 'im-unavailable-indefinitely', title: "I'm unavailable. Indefinitely.", tag: 'Ostrich', group: 'animals', etsyId: '4615750886', lead: 'charcoal' },
  { slug: 'i-looked-into-it-briefly', title: "I looked into it. Briefly.", tag: 'Ostrich', group: 'animals', etsyId: '4615738063', lead: 'white' },
  { slug: 'i-can-multitask-badly', title: "I can multitask. Badly.", tag: 'Octopus', group: 'animals', etsyId: '4615749596', lead: 'charcoal' },
  { slug: 'bring-your-kid-to-work-day-every', title: "Bring your kid to work day. Every day.", tag: 'Kangaroo', group: 'animals', etsyId: '4615748664', lead: 'charcoal' },
  { slug: 'any-questions-didnt-think-so', title: "Any questions? Didn't think so.", tag: 'Kangaroo', group: 'animals', etsyId: '4615735963', lead: 'black' },
  { slug: 'calling-in-sick-of-this', title: "Calling in sick. Of this.", tag: 'Work humor', group: 'quotes', etsyId: '4615747410', lead: 'green' },
  { slug: 'deadline-it-moved-again', title: "Deadline? It moved. Again.", tag: 'Work humor', group: 'quotes', etsyId: '4615734651', lead: 'white' },
  { slug: 'secret-santa-limit-is-twenty-i-aimed', title: "Secret Santa limit is twenty. I aimed lower.", tag: 'Work humor', group: 'quotes', etsyId: '4615745958', lead: 'charcoal' },
  { slug: 'sorry-what-i-wasnt-listening', title: "Sorry, what? I wasn't listening.", tag: 'Goldfish', group: 'animals', etsyId: '4615745330', lead: 'white' },
  { slug: 'work-life-balance-barely', title: "Work-life balance. Barely.", tag: 'Flamingo', group: 'animals', etsyId: '4615744704', lead: 'charcoal' },
  { slug: 'seen-unanswered', title: "Seen. Unanswered.", tag: 'Work humor', group: 'quotes', etsyId: '4615731787', lead: 'white' },
  { slug: 'out-of-office-mentally', title: "Out of office. Mentally.", tag: 'Capybara', group: 'animals', etsyId: '4615731173', lead: 'charcoal' },
  { slug: 'quick-question-no-such-thing', title: "Quick question? No such thing.", tag: 'Capybara', group: 'animals', etsyId: '4615741814', lead: 'charcoal' },
  { slug: 'lets-circle-back-never', title: "Let's circle back. Never.", tag: 'Capybara', group: 'animals', etsyId: '4615741184', lead: 'black' },
  { slug: 'let-me-check-my-calendar-no', title: "Let me check my calendar. No.", tag: 'Capybara', group: 'animals', etsyId: '4615728317', lead: 'white' },
  { slug: 'this-could-have-been-an-email', title: "This could have been an email.", tag: 'Capybara', group: 'animals', etsyId: '4615727311', lead: 'charcoal' },
  { slug: 'noted-ignored', title: "Noted. Ignored.", tag: 'Capybara', group: 'animals', etsyId: '4615738486', lead: 'charcoal' },
  { slug: 'thanks-for-your-patience-keep-it-up', title: "Thanks for your patience. Keep it up.", tag: 'Capybara', group: 'animals', etsyId: '4614477875', lead: 'green' },
  { slug: 'unlimited-pto-never-approved', title: "Unlimited PTO. Never approved.", tag: 'Work humor', group: 'quotes', etsyId: '4614486030', lead: 'charcoal' },
  { slug: 'open-to-feedback-not-yours', title: "Open to feedback. Not yours.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4614490422', lead: 'green' },
  { slug: 'thats-above-my-pay-grade-most-things', title: "That's above my pay grade. Most things are.", tag: 'Panda', group: 'animals', etsyId: '4614489866', lead: 'charcoal' },
  { slug: 'loved-your-presentation-the-ending', title: "Loved your presentation. The ending.", tag: 'Ostrich', group: 'animals', etsyId: '4614477433', lead: 'charcoal' },
  { slug: 'my-door-is-always-open-it-isnt', title: "My door is always open. It isn't.", tag: 'Work humor', group: 'quotes', etsyId: '4614491976', lead: 'charcoal' },
  { slug: 'unsubscribe', title: "Unsubscribe.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4614478291', lead: 'white' },
  { slug: 'im-fine-totally-fine', title: "I'm fine. Totally fine.", tag: 'Pufferfish', group: 'animals', etsyId: '4614474581', lead: 'white' },
  { slug: 'can-you-stay-late-watch-me-leave', title: "Can you stay late? Watch me leave.", tag: 'Work humor', group: 'quotes', etsyId: '4614486700', lead: 'charcoal' },
  { slug: 'i-see-no-problem-problem-solved', title: "I see no problem. Problem solved.", tag: 'Ostrich', group: 'animals', etsyId: '4614472979', lead: 'white' },
  { slug: 'sounds-urgent-anyway', title: "Sounds urgent. Anyway.", tag: 'Capybara', group: 'animals', etsyId: '4614470731', lead: 'black' },
];
