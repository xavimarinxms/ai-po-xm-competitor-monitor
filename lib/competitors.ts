import { Competitor } from '@/types';

// Default competitor list — users can customize in the demo
export const DEFAULT_COMPETITORS: Competitor[] = [
  {
    id: 'linear',
    name: 'Linear',
    logo: 'L',
    feedUrl: 'https://linear.app/changelog/rss',
    color: '#5E6AD2',
  },
  {
    id: 'notion',
    name: 'Notion',
    logo: 'N',
    feedUrl: 'https://www.notion.so/blog/rss.xml',
    color: '#000000',
  },
  {
    id: 'figma',
    name: 'Figma',
    logo: 'F',
    feedUrl: 'https://www.figma.com/blog/feed/',
    color: '#F24E1E',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    logo: 'V',
    feedUrl: 'https://vercel.com/blog/rss.xml',
    color: '#000000',
  },
];

export const SAMPLE_FEED_ITEMS = [
  {
    title: 'Linear 2024.3 — Cycles redesign and new roadmap view',
    link: 'https://linear.app/changelog',
    pubDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'We\'ve redesigned Cycles with a new timeline view and added a public roadmap feature that lets you share progress with stakeholders.',
    competitor: 'Linear',
    competitorColor: '#5E6AD2',
  },
  {
    title: 'Introducing Notion AI Q&A — ask anything about your workspace',
    link: 'https://notion.so/blog',
    pubDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Notion AI can now answer questions about your documents, databases, and pages — instantly, with sources.',
    competitor: 'Notion',
    competitorColor: '#000000',
  },
  {
    title: 'Figma Dev Mode GA — shipped to all teams',
    link: 'https://figma.com/blog',
    pubDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'Dev Mode is now generally available for all Figma teams. It includes code snippets, variable inspection, and a redesigned developer handoff experience.',
    competitor: 'Figma',
    competitorColor: '#F24E1E',
  },
  {
    title: 'Vercel v0 — AI-generated UI components from text',
    link: 'https://vercel.com/blog',
    pubDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'v0 by Vercel generates production-ready React components from a text prompt, using shadcn/ui and Tailwind CSS.',
    competitor: 'Vercel',
    competitorColor: '#000000',
  },
  {
    title: 'Linear Triage — smarter inbox for teams',
    link: 'https://linear.app/changelog',
    pubDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    description: 'The new Triage inbox helps teams process incoming issues faster with bulk actions, smart sorting, and team-level routing rules.',
    competitor: 'Linear',
    competitorColor: '#5E6AD2',
  },
];
