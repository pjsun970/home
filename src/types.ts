export type ThemeColor = 'blue' | 'indigo' | 'purple' | 'cyan' | 'rose' | 'emerald';

export type ThemeFont = 'sans' | 'display' | 'serif' | 'mono';

export interface SiteSettings {
  brandName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  primaryColor: ThemeColor;
  customPrimaryHex: string; // Dynamic coloring
  fontFamily: ThemeFont;
  heroBgUrl: string;
  phone: string;
  email: string;
  address: string;
}

export type PortfolioCategory = 'corporate' | 'commerce' | 'startup' | 'personal';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  year: string;
  imageUrl: string;
  description: string;
  tags: string[];
  link: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  purpose: string;
  budget: string;
  details: string;
  createdAt: string;
  status: 'pending' | 'contacting' | 'completed';
}
