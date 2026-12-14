// Work & job humor tees, the same designs as our Etsy shop (etsyId = Etsy listing number).
// Mockups: public/images/humor/<slug>-<color>.jpg for every color in HUMOR_COLORS.
export const HUMOR_COLORS = ['black', 'white', 'charcoal', 'green'] as const;
// Same sizes as the Etsy shop (S to 3XL).
export { SIZES as HUMOR_SIZES } from './designs';

export const HUMOR_GROUPS = [
  { key: 'animals', label: 'Animal coworkers' },
  { key: 'quotes', label: 'Sarcastic quotes' },
  { key: 'ai', label: 'AI humor' },
] as const;

export interface HumorTee {
  slug: string;
  title: string;
  tag: string;
  group: (typeof HUMOR_GROUPS)[number]['key'];
  etsyId: string;
}

export const humorTees: HumorTee[] = [
  { slug: 'i-wrote-this-myself', title: "I wrote this myself. Technically, I pressed enter.", tag: 'AI humor', group: 'ai', etsyId: '4627646282' },
  { slug: 'leading-our-ai-strategy', title: "Leading our AI strategy. I made a login.", tag: 'Emu', group: 'ai', etsyId: '4627635783' },
  { slug: 'ai-meeting-summary', title: "AI meeting summary: Nothing happened. Three pages.", tag: 'Panda', group: 'ai', etsyId: '4627634723' },
  { slug: 'were-an-ai-first-company', title: "We're an AI-first company. The printer's still broken.", tag: 'Capybara', group: 'ai', etsyId: '4627634137' },
  { slug: 'ai-wrote-my-email', title: "AI wrote my email. Four paragraphs for 'yes'.", tag: 'AI humor', group: 'ai', etsyId: '4627633297' },
  { slug: 'still-not-working', title: "Razzmatazzing… Still not working.", tag: 'Work humor', group: 'quotes', etsyId: '4626930840' },
  { slug: 'on-company-time', title: "Tomfoolering… On company time.", tag: 'Work humor', group: 'quotes', etsyId: '4626920415' },
  { slug: 'do-not-disturb', title: "Hullabalooing… Do not disturb.", tag: 'Work from home', group: 'quotes', etsyId: '4626919463' },
  { slug: 'please-hold', title: "Flibbertigibbeting… Please hold.", tag: 'Work from home', group: 'quotes', etsyId: '4626918833' },
  { slug: 'its-a-quick-fix-day-nine', title: "It's a quick fix. Day nine.", tag: 'Capybara', group: 'animals', etsyId: '4624742848' },
  { slug: 'i-just-saw-this-i-saw-it', title: "I just saw this. I saw it Tuesday.", tag: 'Emu', group: 'animals', etsyId: '4624736397' },
  { slug: 'ill-be-quick-forty-one-slides', title: "I'll be quick. Forty-one slides.", tag: 'Snail', group: 'animals', etsyId: '4624735321' },
  { slug: 'i-took-the-minutes-nobody-noticed', title: "I took the minutes. Nobody noticed.", tag: 'Capybara', group: 'animals', etsyId: '4623984998' },
  { slug: 'thats-a-great-question-im-stalling', title: "That's a great question. I'm stalling.", tag: 'Turtle', group: 'animals', etsyId: '4623977115' },
  { slug: 'my-camera-isnt-working-neither-am-i', title: "My camera isn't working. Neither am I.", tag: 'Panda', group: 'animals', etsyId: '4623975941' },
  { slug: 'i-fix-bad-posture-except-my-own', title: "I fix bad posture. Except my own.", tag: 'Ostrich', group: 'animals', etsyId: '4623173069' },
  { slug: 'my-commute-is-twelve-steps-still-late', title: "My commute is twelve steps. Still late.", tag: 'Snail', group: 'animals', etsyId: '4623180880' },
  { slug: 'trust-me-im-certified-one-webinar', title: "Trust me, I'm certified. One webinar.", tag: 'Capybara', group: 'animals', etsyId: '4623179620' },
  { slug: 'voted-most-reliable-by-me', title: "Voted most reliable. By me.", tag: 'Kangaroo', group: 'animals', etsyId: '4623168801' },
  { slug: 'its-urgent-is-it-though', title: "It's urgent. Is it though?", tag: 'Panda', group: 'animals', etsyId: '4622549608' },
  { slug: 'technically-online-spiritually-elsewhere', title: "Technically online. Spiritually elsewhere.", tag: 'Capybara', group: 'animals', etsyId: '4622548136' },
  { slug: 'ill-write-that-down-write-what-down', title: "I'll write that down. Write what down?", tag: 'Goldfish', group: 'animals', etsyId: '4622055736' },
  { slug: 'i-found-the-problem-it-wasnt-plugged', title: "I found the problem. It wasn't plugged in.", tag: 'Octopus', group: 'animals', etsyId: '4622048277' },
  { slug: 'lets-put-a-pin-in-it-and', title: "Let's put a pin in it. And lose the pin.", tag: 'Kangaroo', group: 'animals', etsyId: '4622038577' },
  { slug: 'im-back-at-work-in-slippers', title: "I'm back at work. In slippers.", tag: 'Kangaroo', group: 'animals', etsyId: '4621971275' },
  { slug: 'were-seeing-rapid-growth-since-1974', title: "We're seeing rapid growth. Since 1974.", tag: 'Turtle', group: 'animals', etsyId: '4621969957' },
  { slug: 'im-going-to-lunch-goodbye-forever', title: "I'm going to lunch. Goodbye forever.", tag: 'Emu', group: 'animals', etsyId: '4621975406' },
  { slug: 'im-not-stressed-this-is-my-shape', title: "I'm not stressed. This is my shape.", tag: 'Pufferfish', group: 'animals', etsyId: '4621967485' },
  { slug: 'thank-you-i-love-it-what-is', title: "Thank you, I love it. What is it?", tag: 'Goldfish', group: 'animals', etsyId: '4621966209' },
  { slug: 'risk-assessment-not-worth-it', title: "Risk assessment. Not worth it.", tag: 'Octopus', group: 'animals', etsyId: '4621964787' },
  { slug: 'im-here-to-help-not-really', title: "I'm here to help. Not really.", tag: 'Pufferfish', group: 'animals', etsyId: '4621969996' },
  { slug: 'prepared-for-everything-expecting-nothing', title: "Prepared for everything. Expecting nothing.", tag: 'Ostrich', group: 'animals', etsyId: '4621927275' },
  { slug: 'busy-week-ahead-for-someone', title: "Busy week ahead. For someone.", tag: 'Panda', group: 'animals', etsyId: '4621292204' },
  { slug: 'youre-absolutely-right-im-changing-nothing', title: "You're absolutely right. I'm changing nothing.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615756706' },
  { slug: 'written-by-a-human-mostly', title: "Written by a human. Mostly.", tag: 'AI humor', group: 'ai', etsyId: '4615756016' },
  { slug: 'ai-wont-take-my-job-it-doesnt', title: "AI won't take my job. It doesn't want it.", tag: 'AI humor', group: 'ai', etsyId: '4615755376' },
  { slug: 'be-kind-im-trying-dont-push-it', title: "Be kind. I'm trying. Don't push it.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615754456' },
  { slug: 'thanks-in-advance-for-doing-it-my', title: "Thanks in advance for doing it my way.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615753750' },
  { slug: 'lets-take-this-offline-forever', title: "Let's take this offline. Forever.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615753104' },
  { slug: 'its-on-my-list-so-is-everything', title: "It's on my list. So is everything.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4615740259' },
  { slug: 'let-me-share-my-screen-not-that', title: "Let me share my screen. Not that tab.", tag: 'Octopus', group: 'animals', etsyId: '4615751556' },
  { slug: 'im-unavailable-indefinitely', title: "I'm unavailable. Indefinitely.", tag: 'Ostrich', group: 'animals', etsyId: '4615750886' },
  { slug: 'i-looked-into-it-briefly', title: "I looked into it. Briefly.", tag: 'Ostrich', group: 'animals', etsyId: '4615738063' },
  { slug: 'i-can-multitask-badly', title: "I can multitask. Badly.", tag: 'Octopus', group: 'animals', etsyId: '4615749596' },
  { slug: 'bring-your-kid-to-work-day-every', title: "Bring your kid to work day. Every day.", tag: 'Kangaroo', group: 'animals', etsyId: '4615748664' },
  { slug: 'any-questions-didnt-think-so', title: "Any questions? Didn't think so.", tag: 'Kangaroo', group: 'animals', etsyId: '4615735963' },
  { slug: 'carrying-the-team-again', title: "Carrying the team. Again.", tag: 'Kangaroo', group: 'animals', etsyId: '4615747410' },
  { slug: 'hopping-on-a-call-hopping-right-off', title: "Hopping on a call. Hopping right off.", tag: 'Kangaroo', group: 'animals', etsyId: '4615734651' },
  { slug: 'ive-got-a-lot-going-on-mostly', title: "I've got a lot going on. Mostly snacks.", tag: 'Kangaroo', group: 'animals', etsyId: '4615745958' },
  { slug: 'sorry-what-i-wasnt-listening', title: "Sorry, what? I wasn't listening.", tag: 'Goldfish', group: 'animals', etsyId: '4615745330' },
  { slug: 'work-life-balance-barely', title: "Work-life balance. Barely.", tag: 'Flamingo', group: 'animals', etsyId: '4615744704' },
  { slug: 'im-on-it-eventually', title: "I'm on it. Eventually.", tag: 'Capybara', group: 'animals', etsyId: '4615731787' },
  { slug: 'out-of-office-mentally', title: "Out of office. Mentally.", tag: 'Capybara', group: 'animals', etsyId: '4615731173' },
  { slug: 'quick-question-no-such-thing', title: "Quick question? No such thing.", tag: 'Capybara', group: 'animals', etsyId: '4615741814' },
  { slug: 'lets-circle-back-never', title: "Let's circle back. Never.", tag: 'Capybara', group: 'animals', etsyId: '4615741184' },
  { slug: 'let-me-check-my-calendar-no', title: "Let me check my calendar. No.", tag: 'Capybara', group: 'animals', etsyId: '4615728317' },
  { slug: 'this-could-have-been-an-email', title: "This could have been an email.", tag: 'Capybara', group: 'animals', etsyId: '4615727311' },
  { slug: 'noted-ignored', title: "Noted. Ignored.", tag: 'Capybara', group: 'animals', etsyId: '4615738486' },
  { slug: 'thanks-for-your-patience-keep-it-up', title: "Thanks for your patience. Keep it up.", tag: 'Capybara', group: 'animals', etsyId: '4614477875' },
  { slug: 'working-from-home-always-have', title: "Working from home. Always have.", tag: 'Turtle', group: 'animals', etsyId: '4614486030' },
  { slug: 'open-to-feedback-not-yours', title: "Open to feedback. Not yours.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4614490422' },
  { slug: 'thats-above-my-pay-grade-most-things', title: "That's above my pay grade. Most things are.", tag: 'Panda', group: 'animals', etsyId: '4614489866' },
  { slug: 'loved-your-presentation-the-ending', title: "Loved your presentation. The ending.", tag: 'Ostrich', group: 'animals', etsyId: '4614477433' },
  { slug: 'per-my-last-email', title: "Per my last email.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4614491976' },
  { slug: 'unsubscribe', title: "Unsubscribe.", tag: 'Sarcastic quote', group: 'quotes', etsyId: '4614478291' },
  { slug: 'im-fine-totally-fine', title: "I'm fine. Totally fine.", tag: 'Pufferfish', group: 'animals', etsyId: '4614474581' },
  { slug: 'on-my-way-dont-wait-up', title: "On my way. Don't wait up.", tag: 'Snail', group: 'animals', etsyId: '4614486700' },
  { slug: 'i-see-no-problem-problem-solved', title: "I see no problem. Problem solved.", tag: 'Ostrich', group: 'animals', etsyId: '4614472979' },
  { slug: 'sounds-urgent-anyway', title: "Sounds urgent. Anyway.", tag: 'Capybara', group: 'animals', etsyId: '4614470731' },
];
