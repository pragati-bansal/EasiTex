import { CATEGORIES, type Category } from './types';

const SLUG_TO_CATEGORY: Record<string, Category> = {
  'textile-industry': 'Textile Industry',
  sustainability: 'Sustainability',
  regulations: 'Regulations',
  certifications: 'Certifications',
  research: 'Research',
  technology: 'Technology',
};

const CATEGORY_TO_SLUG: Record<Category, string> = {
  'Textile Industry': 'textile-industry',
  Sustainability: 'sustainability',
  Regulations: 'regulations',
  Certifications: 'certifications',
  Research: 'research',
  Technology: 'technology',
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'Textile Industry':
    'Sourcing shifts, spinning and weaving economics, mill capacity, and export trade across India and global apparel hubs.',
  Sustainability:
    'Industrial decarbonization, zero-liquid-discharge processing, renewable thermal energy, and water stewardship.',
  Regulations:
    'EU Ecodesign for Sustainable Products (ESPR), Digital Product Passports, CBAM, CSDDD, and domestic policy mandates.',
  Certifications:
    'OEKO-TEX, GOTS, ZDHC MRSL, GRS, and chain-of-custody verification standards for export-ready mills.',
  Research:
    'Peer-reviewed life cycle assessments, chemical vs. mechanical fiber recycling trials, and material science benchmarks.',
  Technology:
    'Lot-level ERP traceability, isotopic origin verification, NIR spectroscopy, and automated compliance intelligence.',
};

export function categoryToSlug(category: Category): string {
  return CATEGORY_TO_SLUG[category];
}

export function slugToCategory(slug: string): Category | null {
  return SLUG_TO_CATEGORY[slug.toLowerCase()] ?? null;
}

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}
