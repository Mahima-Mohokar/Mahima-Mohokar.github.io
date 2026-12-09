// All site text. Every fact comes from Mahima's resume.

import type { AppKey } from './shots'

export const profile = {
  name: 'Mahima Mohokar',
  shortName: 'MAHIMA',
  role: 'Senior React Native Developer',
  location: 'Mumbai, India',
  email: 'mahimamohokar29@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahimamohokar/',
  resume: './resume/Mahima-Mohokar-Resume.pdf',
}

/* ------------------------------ Projects ------------------------------ */

export type Project = {
  id: AppKey
  title: string
  category: string
  tagline: string
  years: string
  company: string
  description: string
  highlights: string[]
  tech: string[]
  accent: string
  filter: 'TRAVEL' | 'HEALTHCARE' | 'COMMERCE'
  live: { label: string; url: string }
  role: string
}

export const projects: Project[] = [
  {
    id: 'eightydays',
    title: 'EightyDays',
    category: 'AI Travel Planner',
    tagline: 'Android & iOS · 100K+ users',
    years: '2025 — now',
    company: 'Colourblind Ventures',
    description:
      'A travel platform used by 100K+ people worldwide. I lead its React Native development end to end — architecture, maps, AI features, bookings and releases.',
    highlights: [
      'Built Mapbox maps with geolocation, marker clustering, collections and bottom sheets.',
      'Built real-time AI chat and recommendations over Server-Sent Events, with memoised streaming UI.',
      'Delivered hotel and restaurant booking flows — availability, reservations, cancellations, payments.',
      'Architected an OTA update system: fixes ship in under 5 minutes instead of 48 hours.',
      'Offline-first caching and sync; cut background list creation failures by 97%.',
      'Custom native UI components for Android and iOS.',
    ],
    tech: ['React Native', 'TypeScript', 'Mapbox', 'SSE', 'Native Modules', 'OTA', 'Mixpanel'],
    accent: '#818cf8',
    filter: 'TRAVEL',
    live: { label: 'Website', url: 'https://eightydays.ai' },
    role: 'Lead React Native developer',
  },
  {
    id: 'verivaxx',
    title: 'VeriVaxx',
    category: 'Healthcare App',
    tagline: 'Android & iOS · 99.5% crash-free',
    years: '2022 — 2025',
    company: 'LeanQuality Solutions',
    description:
      'A health records app I owned end to end — features, architecture, API integration, debugging and releases.',
    highlights: [
      'Patient records: medications, vitals, medical history, allergies and immunisations.',
      'NFC on Android and iOS for one-tap sharing of emergency health records.',
      'Medication reminders with scheduled local notifications that survive restarts and time-zone changes.',
      'Root-cause crash fixes that reached a 99.5% crash-free session rate.',
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'NFC', 'Local Notifications'],
    accent: '#2dd4bf',
    filter: 'HEALTHCARE',
    live: { label: 'App Store', url: 'https://apps.apple.com/us/app/verivaxx/id6479302013' },
    role: 'Owned development end to end',
  },
  {
    id: 'shoppin',
    title: 'Shoppin',
    category: 'AI Fashion Commerce',
    tagline: 'Android & iOS · discovery to checkout',
    years: '2022 — 2025',
    company: 'LeanQuality Solutions',
    description:
      'A fashion discovery and shopping app with AI visual search and virtual try-on. I built and maintained its core shopping flows.',
    highlights: [
      'Product discovery, product details, cart and checkout in React Native and TypeScript.',
      'AI visual search and virtual try-on integrated through REST APIs.',
      'Large product feeds optimised with FlashList and pagination.',
      'Server state with TanStack Query caching and prefetching; Apple Pay and in-app subscriptions.',
    ],
    tech: ['React Native', 'TypeScript', 'FlashList', 'TanStack Query', 'Apple Pay'],
    accent: '#fb7185',
    filter: 'COMMERCE',
    live: { label: 'App Store', url: 'https://apps.apple.com/in/app/id6738202299' },
    role: 'React Native developer',
  },
]

/* ------------------------------ About ------------------------------ */

export const about = {
  paragraphs: [
    'I’m a <b>Senior React Native Developer</b> with 4+ years of building cross-platform apps for Android and iOS — in travel, healthcare and e-commerce.',
    'I care about the parts of mobile work people feel but rarely see: <hl>smooth streaming UI, fast lists, apps that keep working offline, and fixes that reach users in minutes</hl>.',
    'Today I lead React Native development for <b>EightyDays</b>, an AI travel planner with 100K+ users. Before that I owned <b>VeriVaxx</b>, a healthcare app, and built core flows for <b>Shoppin</b>, an AI fashion app.',
  ],
  quick: [
    { label: 'Focus', value: 'React Native' },
    { label: 'Platforms', value: 'Android & iOS' },
    { label: 'Based in', value: 'Mumbai' },
  ],
  // "What I'm good at" — click a row to read more.
  strengths: [
    { title: 'Real-time AI features', tag: 'SSE', text: 'Streaming AI chat and recommendations over Server-Sent Events, with renders kept smooth by React.memo and custom prop comparison.' },
    { title: 'Maps & location', tag: 'Mapbox', text: 'Geolocation, marker clustering, interactive collections, carousels and dynamic bottom sheets.' },
    { title: 'Fast, safe releases', tag: 'OTA', text: 'An Over-the-Air update system that cut eligible fix delivery from 48 hours to under 5 minutes.' },
    { title: 'Reliability', tag: 'Offline-first', text: 'Local caching, sync and background processing for low signal — and root-cause crash fixing to 99.5% crash-free sessions.' },
  ],
}

/* ------------------------------ Skills ------------------------------ */

export type SkillCategory = { id: string; title: string; tagline: string; icon: string; skills: { name: string; note: string }[] }

export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile',
    tagline: 'Cross-platform apps for Android and iOS.',
    icon: 'smartphone',
    skills: [
      { name: 'React Native', note: 'My main framework for 4+ years' },
      { name: 'Android', note: 'Shipped through Google Play Console' },
      { name: 'iOS', note: 'Shipped through TestFlight and App Store Connect' },
      { name: 'Native Modules', note: 'Custom native UI on EightyDays' },
      { name: 'Push Notifications', note: 'Push and scheduled local notifications' },
      { name: 'Deep Linking', note: 'Links that open the right screen' },
      { name: 'React Native Reanimated', note: 'Smooth native animations' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages & State',
    tagline: 'Typed code and predictable app state.',
    icon: 'code',
    skills: [
      { name: 'TypeScript', note: 'Used on VeriVaxx and Shoppin' },
      { name: 'JavaScript (ES6+)', note: 'Core language' },
      { name: 'React.js', note: 'Web UI with React' },
      { name: 'Redux Toolkit', note: 'Health record state on VeriVaxx' },
      { name: 'RTK Query', note: 'Data fetching and caching' },
      { name: 'MMKV', note: 'Fast key-value storage' },
      { name: 'AsyncStorage', note: 'Persistent local storage' },
    ],
  },
  {
    id: 'apis',
    title: 'APIs & Architecture',
    tagline: 'Real-time data, offline-first apps, quick releases.',
    icon: 'plug',
    skills: [
      { name: 'REST APIs', note: 'Bookings, payments, AI search' },
      { name: 'Server-Sent Events', note: 'Streaming AI chat on EightyDays' },
      { name: 'WebSockets', note: 'Real-time connections' },
      { name: 'Axios', note: 'HTTP client' },
      { name: 'Firebase', note: 'Backend services for mobile apps' },
      { name: 'Offline-First', note: 'Caching, sync, background work' },
      { name: 'OTA Updates', note: '48 hours → under 5 minutes' },
      { name: 'Performance', note: 'Memoised renders, fast lists' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    tagline: 'From debugging to store release.',
    icon: 'wrench',
    skills: [
      { name: 'Android Studio', note: 'Android builds and debugging' },
      { name: 'Xcode', note: 'iOS builds and debugging' },
      { name: 'Git & GitHub', note: 'Version control and code review' },
      { name: 'Postman', note: 'API testing' },
      { name: 'Mixpanel', note: 'Product analytics on EightyDays' },
      { name: 'TestFlight', note: 'iOS beta releases' },
      { name: 'App Store Connect', note: 'iOS releases' },
      { name: 'Google Play Console', note: 'Android releases' },
    ],
  },
]

/* ------------------------------ Journey ------------------------------ */

export const journey = [
  {
    period: 'Feb 2025 — Present',
    tag: 'Full-time',
    org: 'Colourblind Ventures Pvt. Ltd.',
    title: 'Software Development Engineer',
    place: 'Mumbai',
    text: 'Lead end-to-end React Native development for EightyDays, an AI travel planner with 100K+ users on Android and iOS. Built the OTA update system, streaming AI chat, Mapbox maps and booking flows; review code and mentor teammates.',
    icon: 'briefcase',
  },
  {
    period: 'Oct 2022 — Feb 2025',
    tag: 'Full-time',
    org: 'LeanQuality Solutions Pvt. Ltd.',
    title: 'React Native Developer',
    place: 'Pune',
    text: 'Owned VeriVaxx end to end — health records, NFC emergency sharing, medication reminders and 99.5% crash-free sessions. Built Shoppin’s discovery-to-checkout flows with AI visual search and virtual try-on.',
    icon: 'briefcase',
  },
  {
    period: '2020 — 2023',
    tag: 'Education',
    org: 'Shri Shivaji Science College, Amravati',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Amravati',
    text: 'Graduated with a 7.5 CGPA.',
    icon: 'cap',
  },
]
