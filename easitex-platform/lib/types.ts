export const CATEGORIES = [
  'Textile Industry',
  'Sustainability',
  'Regulations',
  'Certifications',
  'Research',
  'Technology',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image_url: string | null;
  category: Category;
  author_name: string;
  source_attribution: string | null;
  tags: string[];
  read_time_minutes: number;
  is_featured: boolean;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at?: string;
}

export interface Blueprint {
  id: string;
  title: string;
  description: string;
  category: Category;
  format: string;
  pages: string;
  highlights: string[];
  file_url: string | null;
  published: boolean;
}

export interface FormState {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
}
