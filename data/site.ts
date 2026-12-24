/** The one product list. It feeds the hero, the menu, the cards, the filter and search. */
export type Status = 'live' | 'open' | 'progress' | 'retired';

export const statusLabel: Record<Status, string> = { live: 'Live', open: 'Open source', progress: 'In progress', retired: 'Retired' };

/** Checked against the source on 24 December 2026. */
export const counts = { learnPages: 236, stars: 3781 };

/** Pages in each chapter of Learn, in the handbook's own order. They add up to counts.learnPages. */
export const chapters = [
  { label: 'Start here', value: 6 },
  { label: 'Builder foundations', value: 10 },
  { label: 'LLM fundamentals', value: 15 },
  { label: 'Prompt and context engineering', value: 10 },
  { label: 'Retrieval and RAG', value: 15 },
  { label: 'Agents and tool use', value: 14 },
  { label: 'Model adaptation', value: 10 },
  { label: 'Evals and reliability', value: 25 },
  { label: 'LLMOps and production', value: 14 },
  { label: 'AI system design', value: 20 },
  { label: 'Security, safety and governance', value: 10 },
  { label: 'Data for AI', value: 7 },
  { label: 'AI data structures and algorithms', value: 13 },
  { label: 'Career and interviews', value: 32 },
  { label: 'AI leadership handbook', value: 18 },
  { label: 'Glossary', value: 1 },
  { label: 'Comparisons', value: 11 },
  { label: 'Teardowns', value: 4 },
  { label: 'FAQ', value: 1 },
];

export type Product = {
  id: string;
  name: string;
  line: string;
  answer: string;
  status: Status;
  href: string;
  cta: string;
  image?: string;
  /** A real screenshot, for the hero and the menu. */
  shot: string;
  /** Where the picture is held when it is cropped. */
  focus?: string;
  /** Shown in place of a picture. */
  figure?: { value: number; unit: string };
  words: string[];
};

export const products: Product[] = [
  { id: 'masterdexter', name: 'MasterDexter', line: 'Learn AI by shipping it.', answer: 'Learn AI by shipping it. 4 live systems in 6 weeks.', status: 'live', href: 'https://www.masterdexter.io', cta: 'Open MasterDexter', shot: '/products/masterdexter.jpg', image: '/products/masterdexter.jpg', focus: '0 0', words: ['learn', 'course', 'cohort', 'career', 'study', 'teach', 'engineer', 'job', 'masterdexter', 'ship'] },
  { id: 'dextar', name: 'Dextar', line: 'Private AI, inside your network.', answer: 'Private AI, inside your network.', status: 'live', href: 'https://www.dextar.co', cta: 'Open Dextar', shot: '/products/dextar.jpg', image: '/products/dextar.jpg', focus: '0 0', words: ['private', 'network', 'company', 'business', 'data', 'documents', 'internal', 'client', 'dextar', 'build a', 'build an', 'automate'] },
  { id: 'repo', name: 'AI Engineer Headquarters', line: 'AI engineering, free and open.', answer: 'AI engineering, free and open.', status: 'open', href: 'https://github.com/hemansnation/AI-Engineer-Headquarters', cta: 'Open GitHub', shot: '/products/repo.jpg', figure: { value: counts.stars, unit: 'GitHub stars' }, words: ['github', 'code', 'repo', 'open source'] },
  { id: 'learn', name: 'Learn', line: 'Our handbook. No login.', answer: `${counts.learnPages} free pages. No login.`, status: 'live', href: 'https://www.masterdexter.io/learn', cta: 'Start reading', shot: '/products/learn.jpg', figure: { value: counts.learnPages, unit: 'free pages' }, words: ['free', 'read', 'handbook', 'guide', 'notes', 'docs'] },
  { id: 'redline', name: 'Redline', line: 'Six lanes. No brakes.', answer: 'Six lanes. No brakes.', status: 'live', href: 'https://www.masterdexter.io/play/redline', cta: 'Play Redline', shot: '/products/redline.jpg', image: '/products/redline.jpg', focus: '50% 0', words: ['game', 'fun', 'play', 'bored', 'car', 'redline'] },
];

export type Answer = Pick<Product, 'id' | 'name' | 'answer' | 'href' | 'cta' | 'image' | 'focus'>;

export const teams = { id: 'teams', name: 'MasterDexter Teams', answer: 'Your engineers learn by shipping, together.', href: 'https://www.masterdexter.io/team-training', cta: 'See team training', image: '/products/teams.jpg', focus: '0 0', words: ['team', 'teams', 'employees', 'staff', 'engineers in'] };

export const steps = [
  { name: 'Problem', line: 'One person. One specific pain.' },
  { name: 'Insight', line: 'How they solve it today.' },
  { name: 'Learning', line: 'A raw solution we can test.' },
  { name: 'Outcome', line: 'A link anyone can open.' },
  { name: 'Traction', line: 'Real users, or back to step 1.' },
];

export const questions = [
  { id: 'invest', question: 'Do you invest in startups?', answer: 'No. We build our own products.' },
  { id: 'build', question: 'Can you build a product for my company?', answer: 'Yes. Dextar does that work.' },
  { id: 'license', question: 'Can I use your open source code at work?', answer: 'Check the license file in each repository first.' },
  { id: 'where', question: 'Where are you based?', answer: 'HemansAI is registered in India and in the United States.' },
];

export const topics = ['A product idea', 'A partnership', 'Press or speaking', 'Something else'];

export const menu = [
  { name: 'Products', href: '/products' },
  { name: 'Studio', href: '/about' },
  { name: 'Work with us', href: '/work-with-us' },
];

export const follow = [
  { name: 'GitHub', href: 'https://github.com/hemansnation' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/hemansnation/' },
  { name: 'Newsletter', href: 'https://newsletter.himanshuramchandani.co/subscribe' },
];

export const legal = [
  { name: 'Privacy', href: '/privacy-policy' },
  { name: 'Terms', href: '/terms-of-service' },
  { name: 'Cancellation', href: '/cancellation-and-refund-policy' },
  { name: 'Support', href: '/support' },
];

export const company = {
  india: {
    name: 'HEMANSAI (OPC) PRIVATE LIMITED',
    address: '170 Sector D, Scheme No 71, Gumashta Nagar, Indore, Madhya Pradesh 452009',
  },
  us: { name: 'HemansAI Labs LLC', address: '800 N King Street, Wilmington, DE 19801, United States' },
  /** Monday to Friday, 9 to 6 in India, as the Support page says. */
  hours: [1, 2, 3, 4, 5].map((day) => ({ day, open: '09:00', close: '18:00' })),
  timeZone: 'Asia/Kolkata',
  email: 'contact@hemansai.com',
  phone: { label: '+91 90749 19189', href: 'tel:+919074919189' },
};
