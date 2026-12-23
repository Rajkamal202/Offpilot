import { launchDateLabel } from '@/lib/launch';

export interface NavItem {
  href: string;
  label: string;
}

export interface DoodleItem {
  className: string;
  src: string;
}

export interface RemovesLogoItem {
  index: number;
  src: string;
  extraClass?: string;
}

export interface ReadingWord {
  text: string;
  start: number;
  end: number;
  isPhrase?: boolean;
}

export interface ResearchCard {
  finding: string;
  sourceLogo?: string;
  sourceAlt?: string;
  sourceMark?: string;
  title: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

export interface PlatformStatusItem {
  id: 'ios' | 'android' | 'chrome';
  platform: string;
  store: string;
  status: string;
  detail: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/product', label: 'Product' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/#desktop', label: 'Chrome' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
];

export const PLATFORM_STATUS: PlatformStatusItem[] = [
  {
    id: 'ios',
    platform: 'iPhone & iPad',
    store: 'App Store (iOS)',
    status: 'Coming Soon',
    detail: 'Block Reels, Shorts, and Spotlight while keeping DMs and messaging.',
  },
  {
    id: 'android',
    platform: 'Android Devices',
    store: 'Google Play',
    status: 'Coming Soon',
    detail: 'Per-app distracting feed controls with full messaging access.',
  },
  {
    id: 'chrome',
    platform: 'Desktop Browsers',
    store: 'Chrome Extension',
    status: 'Coming Soon',
    detail: 'Hide algorithmic feeds, block distracting sites, and set focus timers.',
  },
];

export const HERO_DOODLES: DoodleItem[] = [
  { className: 'distraction doodle-reels', src: '/assets/original/illustrations/crayon-instagram-384.webp' },
  { className: 'distraction doodle-shorts', src: '/assets/original/illustrations/crayon-shorts-384.webp' },
  { className: 'distraction doodle-snapchat', src: '/assets/original/illustrations/crayon-snapchat-384.webp' },
  { className: 'distraction doodle-tiktok', src: '/assets/original/illustrations/crayon-tiktok-384.webp' },
  { className: 'distraction doodle-facebook', src: '/assets/original/illustrations/crayon-facebook-384.webp' },
  { className: 'distraction doodle-x', src: '/assets/original/illustrations/crayon-x-384.webp' },
];

export const REMOVES_MORE_LOGOS: RemovesLogoItem[] = [
  { index: 0, src: '/assets/original/illustrations/crayon-instagram-reels-384.webp' },
  { index: 1, src: '/assets/original/illustrations/crayon-shorts-384.webp' },
  { index: 2, src: '/assets/original/illustrations/crayon-spotlight-384.webp' },
  { index: 3, src: '/assets/original/illustrations/crayon-tiktok-feed-384.webp' },
  { index: 4, src: '/assets/original/illustrations/crayon-facebook-reels-384.webp' },
  { index: 5, src: '/assets/original/illustrations/crayon-x-video-384.webp', extraClass: 'logo-x-video' },
];

export const READING_WORDS: ReadingWord[] = [
  { text: 'You', start: 0, end: 1 },
  { text: 'will', start: 1, end: 2 },
  { text: 'most', start: 2, end: 3 },
  { text: 'likely', start: 3, end: 4 },
  { text: 'spend', start: 4, end: 5 },
  { text: '60', start: 5, end: 6, isPhrase: true },
  { text: 'full', start: 6, end: 7 },
  { text: 'days', start: 7, end: 8 },
  { text: 'a', start: 8, end: 9 },
  { text: 'year', start: 9, end: 10 },
  { text: 'on', start: 10, end: 11 },
  { text: 'your', start: 11, end: 12 },
  { text: 'phone.', start: 12, end: 13 },
  { text: 'Do', start: 13, end: 14 },
  { text: 'you', start: 14, end: 15 },
  { text: 'want', start: 15, end: 16 },
  { text: 'these', start: 16, end: 17 },
  { text: 'back?', start: 17, end: 18 },
];

export const RESEARCH_CARDS: ResearchCard[] = [
  {
    finding: '“Short-form video algorithms create a feedback loop that reduces attention spans and increases compulsive checking.”',
    sourceMark: 'Brown University',
    title: 'Addictive Potential of Short-Form Video',
    href: '/resources#topics',
  },
  {
    finding: '“Short-form video use is linked to poorer mental health, shorter sleep and weaker cognitive functioning - hardest on adolescents.”',
    sourceLogo: '/assets/original/logos/research-logos/psychology-today.svg',
    sourceAlt: 'Psychology Today',
    title: 'Short Videos, Big Impact on Youth Mental Health',
    href: '/resources#topics',
  },
  {
    finding: '“A PRISMA-guided review of 17 studies found attentional disruption, reduced executive function and rising compulsive use.”',
    sourceLogo: '/assets/original/logos/research-logos/medrxiv.png',
    sourceAlt: 'medRxiv',
    title: 'Short-Form Video Use and Cognitive & Mental Health Outcomes',
    href: '/resources#topics',
  },
  {
    finding: '“Infinite scroll, algorithmic feeds and likes exploit youth vulnerabilities - impulse control, sleep and schoolwork all suffer.”',
    sourceLogo: '/assets/original/logos/research-logos/apa.svg',
    sourceAlt: 'American Psychological Association',
    title: 'Potential Risks of Content, Features, and Functions',
    href: '/resources#topics',
  },
  {
    finding: '“Infinite scroll raises dependency, visible metrics worsen self-esteem, and developing brains are the most vulnerable.”',
    sourceLogo: '/assets/original/logos/research-logos/apa.svg',
    sourceAlt: 'American Psychological Association',
    title: 'The Science of How Social Media Affects Youth',
    href: '/resources#topics',
  },
  {
    finding: '“Kids who binge short videos find anything without instant gratification hard to sit through - pediatricians liken the dopamine loop to a craving machine.”',
    sourceLogo: '/assets/original/logos/research-logos/wsj.svg',
    sourceAlt: 'The Wall Street Journal',
    title: 'TikTok Brain Explained: Why Some Kids Seem Hooked on Social Video Feeds',
    href: '/resources#topics',
  },
  {
    finding: '“The phone-based childhood has rewired development: attention fragmentation, addiction, loneliness and social comparison.”',
    sourceLogo: '/assets/original/logos/research-logos/the-atlantic.svg',
    sourceAlt: 'The Atlantic',
    title: 'End the Phone-Based Childhood Now - Jonathan Haidt',
    href: '/resources#topics',
  },
  {
    finding: '“The shift from play-based to phone-based childhood tracks the surge in teen anxiety and depression across the developed world.”',
    sourceLogo: '/assets/original/logos/research-logos/washington-post.svg',
    sourceAlt: 'The Washington Post',
    title: "Haidt's 'Anxious Generation' says childhood has been rewired",
    href: '/resources#topics',
  },
  {
    finding: '“Adolescents who spend more than three hours a day on social media face double the risk of anxiety and depression symptoms.”',
    sourceLogo: '/assets/original/logos/research-logos/nyt.svg',
    sourceAlt: 'The New York Times',
    title: 'Surgeon General: Why I Am Calling for a Warning Label on Social Media',
    href: '/resources#topics',
  },
  {
    finding: '“Credible evidence of harm: anxiety, depression, poor sleep - and design features built to be hard to put down.”',
    sourceMark: 'U.S. Surgeon General',
    title: 'Advisory on Social Media and Youth Mental Health',
    href: '/resources#topics',
  },
];

export const FOOTER_PRODUCT: FooterLink[] = [
  { label: 'Product overview', href: '/product' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Interactive demo', href: '/#demo' },
  { label: 'Chrome extension', href: '/#desktop', badge: 'Soon' },
];

export const FOOTER_RESOURCES: FooterLink[] = [
  { label: 'Resources & reflections', href: '/resources' },
  { label: 'Screen-time calculator', href: '/resources#screen-time' },
  { label: 'Frequently asked questions', href: '/resources#faq' },
  { label: 'Research highlights', href: '/#research' },
];

export const FOOTER_COMPANY: FooterLink[] = [
  { label: 'About OffPilot', href: '/about' },
  { label: 'Our mission', href: '/about#mission' },
  { label: 'Platform availability', href: '/#coming-soon' },
  { label: 'Back to top ↑', href: '#main' },
];

export const FOOTER_LAUNCH: FooterLink[] = [
  { label: 'iOS · App Store', href: '/#coming-soon', badge: 'Soon' },
  { label: 'Android · Google Play', href: '/#coming-soon', badge: 'Soon' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Delete Account', href: '/delete-account' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Contact', href: '/contact' },
];

export interface FeedPreviewPlatform {
  id: 'instagram' | 'youtube' | 'snapchat';
  name: string;
  removedFeature: string;
  keptDescription: string;
  filteredImg: string;
  alt: string;
}

export const FEED_PREVIEW_PLATFORMS: FeedPreviewPlatform[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    removedFeature: 'Reels',
    keptDescription: 'Reels disappear. Messages, search, and posts from accounts you follow stay right where you left them.',
    filteredImg: '/assets/original/screenshots/shots/instagram-light-400.webp',
    alt: 'Instagram in OffPilot with the Reels tab removed and DMs intact',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    removedFeature: 'Shorts',
    keptDescription: 'Shorts disappear. Subscriptions, search, and intentional long-form videos stay available.',
    filteredImg: '/assets/original/screenshots/shots/youtube-light-400.webp',
    alt: 'YouTube in OffPilot with Shorts removed',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    removedFeature: 'Spotlight',
    keptDescription: 'Spotlight disappears. Chat and Stories with real friends stay intact.',
    filteredImg: '/assets/original/screenshots/shots/snapchat-light-400.webp',
    alt: 'Snapchat in OffPilot with Spotlight removed',
  },
];

export interface ResourceTopic {
  id: string;
  title: string;
  intro: string;
  body: string;
  question: string;
}

export const RESOURCE_TOPICS: ResourceTopic[] = [
  {
    id: 'doomscrolling',
    title: 'Doomscrolling',
    intro: 'When a quick check keeps going.',
    body: 'Notice the moment a useful check turns into endless scrolling without a purpose. Removing short-video triggers makes stopping feel effortless.',
    question: 'What did I open this app to do?',
  },
  {
    id: 'attention',
    title: 'Attention',
    intro: 'Choose what gets more of you.',
    body: 'Think about the friends, conversations, and creators you choose deliberately. OffPilot clears away the rest so those connections come first.',
    question: 'What felt worth my attention today?',
  },
  {
    id: 'digital-wellbeing',
    title: 'Digital wellbeing',
    intro: 'Tech that fits your real life.',
    body: 'You should not have to delete every app just to stop getting pulled in. Selective feed filtering creates boundaries without isolating you.',
    question: 'What would a calm balance look like for me?',
  },
  {
    id: 'short-form',
    title: 'Reels & short-form feeds',
    intro: 'Restore natural stopping points.',
    body: 'Infinite auto-playing feeds remove every natural cue to put the phone down. Stripping out the endless lane restores intentional use.',
    question: 'Would I choose to watch another one right now?',
  },
  {
    id: 'focus',
    title: 'Deep focus',
    intro: 'Make room for what you meant to do.',
    body: 'Whether studying, creating, or resting, small friction against distraction protects hours of deep work every week.',
    question: 'What do I want this stretch of time to be for?',
  },
  {
    id: 'habits',
    title: 'Social media habits',
    intro: 'Small choices, made intentionally.',
    body: 'Start by noticing one daily habit — waking up, between meetings, or winding down — and shape your apps to serve only that purpose.',
    question: 'Is this a habit I chose, or one I fell into?',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'When will OffPilot be available?',
    a: `OffPilot is scheduled to launch on Android and iPhone on ${launchDateLabel} at midnight IST. Join the waitlist to get the launch update. OffPilot for Chrome is coming soon.`,
  },
  {
    q: 'Can I still use DMs and messaging?',
    a: 'Yes. OffPilot is built around keeping messaging, close connections, and search intact while blocking addictive short-form feeds like Reels, Shorts, and Spotlight.',
  },
  {
    q: 'Which platforms and feeds can OffPilot filter?',
    a: 'OffPilot supports selective distractions across Instagram (Reels & Explore), YouTube (Shorts), Snapchat (Spotlight), Facebook feeds, X, and upcoming desktop web controls via Chrome.',
  },
  {
    q: 'Can I toggle filters back on whenever I choose?',
    a: 'Yes. You stay in control of each platform setting and can customize or toggle specific feed rules anytime.',
  },
  {
    q: 'Will there be a desktop Chrome extension too?',
    a: 'Yes — OffPilot for Chrome is coming soon and brings the same feed filters, distraction blocking, and focus timers to desktop browsers.',
  },
];
