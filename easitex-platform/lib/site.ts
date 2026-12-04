export const SITE = {
  name: 'EasiTex',
  legalName: 'EasiTex Intelligence Desk',
  tagline: 'Textile Sustainability Intelligence Layer',
  editionLabel: 'International & India Edition',
  description:
    'Authoritative journalism, regulatory intelligence, and technical reporting on EU textile mandates, Indian mill decarbonization, certifications, and circular material science.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.easitex.online').replace(/\/$/, ''),
};
