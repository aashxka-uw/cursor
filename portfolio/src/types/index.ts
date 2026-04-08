export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'Branding' | 'Web' | 'Motion' | 'Print';
  year: number;
  client: string;
  thumbnail: string;
  heroImage: string;
  description: string;
  brief: string;
  role: string[];
  process: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}
