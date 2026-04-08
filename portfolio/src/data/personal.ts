import type { Skill, Experience, SocialLink } from '../types';

export const personal = {
  name: 'Alex Mercer',
  role: 'Creative Director & Product Designer',
  tagline: 'Design that earns its keep.',
  bio: [
    "I'm a Berlin-based creative director with 10 years of practice across branding, product, and motion. I work with founders and leadership teams who want their visual work to do real business — not just look good in a deck. My process is direct: understand the problem, make the thing, iterate on evidence.",
    "Before going independent in 2018, I led design at two Series B startups and spent three years at a global branding studio in Amsterdam. Today I take on 4–6 projects per year, working closely with one team at a time. If you're building something that matters, I want to hear about it.",
  ],
  portrait: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face',
  location: 'Berlin, Germany',
  availability: 'Available from May 2025',
  email: 'alex@mercerdesign.co',
  cvUrl: '#',
};

export const skills: Skill[] = [
  {
    category: 'Design',
    items: ['Brand Identity', 'Design Systems', 'Product Design', 'Motion Design', 'Editorial', 'Typography'],
  },
  {
    category: 'Tools',
    items: ['Figma', 'After Effects', 'Cinema 4D', 'Framer', 'Illustrator', 'InDesign'],
  },
  {
    category: 'Craft',
    items: ['Art Direction', 'UX Research', 'Prototyping', 'Design Ops', 'Creative Strategy'],
  },
];

export const experience: Experience[] = [
  {
    title: 'Independent Creative Director',
    company: 'Self / Studio Mercer',
    period: '2018 — Present',
    description: 'Brand, product, and motion work for venture-backed startups and established companies across Europe and North America.',
  },
  {
    title: 'Head of Design',
    company: 'Fieldwork (Series B)',
    period: '2016 — 2018',
    description: 'Built and led a 7-person design team. Shipped the company\'s first design system and oversaw a full product redesign.',
  },
  {
    title: 'Senior Designer',
    company: 'Studio Fern, Amsterdam',
    period: '2013 — 2016',
    description: 'Brand identity and campaign design for global clients including Nike, Aesop, and Volkswagen.',
  },
];

export const socialLinks: SocialLink[] = [
  { platform: 'Twitter', url: 'https://twitter.com', label: 'Twitter / X' },
  { platform: 'LinkedIn', url: 'https://linkedin.com', label: 'LinkedIn' },
  { platform: 'Dribbble', url: 'https://dribbble.com', label: 'Dribbble' },
  { platform: 'GitHub', url: 'https://github.com', label: 'GitHub' },
  { platform: 'Are.na', url: 'https://are.na', label: 'Are.na' },
];
