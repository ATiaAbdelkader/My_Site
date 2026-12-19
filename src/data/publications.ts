/**
 * Publicly listed research outputs for Abdelkader Atia.
 *
 * The ResearchGate links below point to the corresponding public paper pages.
 * Add DOI and citation counts only when they have been verified from the
 * publisher or indexing service.
 */

export type PublicationType =
  | 'journal'
  | 'conference'
  | 'preprint'
  | 'book'
  | 'book-chapter'
  | 'thesis';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  abstract?: string;
  type: PublicationType;
  citations?: number;
  pdfUrl?: string;
  featured?: boolean;
  tags?: string[];
}

export const publications: Publication[] = [
  {
    id: 'rg-001',
    title:
      'Breeding with the People: Farmer-Led Strategies for Sustainable Sheep in Arid Organic Systems',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leyla Hadef', 'Tarek Boussaada'],
    journal: 'ResearchGate poster',
    year: 2026,
    url: 'https://www.researchgate.net/publication/410743636_Breeding_with_the_People_Farmer-Led_Strategies_for_Sustainable_Sheep_in_Arid_Organic_Systems',
    type: 'conference',
    featured: true,
    tags: ['sheep-breeding', 'farmer-led', 'arid-systems', 'participatory-breeding'],
  },
  {
    id: 'rg-002',
    title: 'Sheep Male Traits Preferences Among Sheep Keepers: A Survey-Based Study',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leila Hadef', 'Tarek Boussaada'],
    journal: 'ResearchGate poster',
    year: 2026,
    url: 'https://www.researchgate.net/publication/410743846_Sheep_Male_Traits_Preferences_Among_Sheep_Keepers_A_Survey-Based_Study',
    type: 'conference',
    featured: true,
    tags: ['sheep-breeding', 'trait-preferences', 'survey-research', 'arid-agriculture'],
  },
  {
    id: 'rg-003',
    title:
      'The Preferences for Sheep Traits Among Male Keepers in El Oued, Algeria: Socio-Cultural and Breeding Insights',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leyla Hadef', 'Tarek Boussaada'],
    journal: 'Archives of Veterinary Science',
    year: 2026,
    doi: '10.5380/avs.v31i2.102881',
    url: 'https://www.researchgate.net/publication/407559770_The_Preferences_for_sheep_traits_among_male_keepers_in_El_Oued_Algeria_socio-cultural_and_breeding_insights',
    type: 'journal',
    featured: true,
    tags: ['sheep-breeding', 'trait-preferences', 'el-oued', 'veterinary-science'],
  },
  {
    id: 'rg-004',
    title:
      'Breeding with the People: Farmer-Led Strategies for Sustainable Sheep in Arid Organic Systems',
    authors: ['Atia Abdelkader', 'H. Brahim', 'H. Leyla', 'Tarek Boussaada'],
    journal: 'Animal - science proceedings',
    year: 2026,
    url: 'https://www.researchgate.net/publication/404154848_35_Breeding_with_the_people_farmer-led_strategies_for_sustainable_sheep_in_arid_organic_systems',
    type: 'conference',
    tags: ['sheep-breeding', 'farmer-led', 'arid-systems', 'animal-science'],
  },
  {
    id: 'rg-005',
    title: 'AI Powered Microscopy for Animal Semen Analysis',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leila Hadef'],
    journal: 'ResearchGate presentation',
    year: 2023,
    url: 'https://www.researchgate.net/publication/383660399_AI_powered_microscopy_for_animal_semen_analysis',
    type: 'conference',
    tags: ['artificial-intelligence', 'microscopy', 'semen-analysis', 'animal-reproduction'],
  },
  {
    id: 'rg-006',
    title:
      'Effect of Date Palm Pollen Extract Supplementation on Ram Epididymal Sperm Quality during Chilled Storage',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leyla Hadef', 'Naima Hadjab'],
    journal: 'Annals of Arid Zone',
    year: 2026,
    volume: '65',
    issue: '3',
    pages: '263-272',
    doi: '10.56093/aaz.v65i3.174157',
    url: 'https://doi.org/10.56093/aaz.v65i3.174157',
    abstract:
      'Date palm pollen extract protected ovine epididymal sperm during chilled storage at 4°C, with the 80 mg/mL concentration best preserving motility and membrane integrity over 48 hours.',
    type: 'journal',
    featured: true,
    tags: ['date-palm-pollen', 'semen-preservation', 'ram-reproduction', 'antioxidants'],
  },
  {
    id: 'rg-007',
    title:
      'Phytochemical Composition and Biological Activities of Date Palm Pollen from El Oued Area, Southeast Algeria',
    authors: ['Atia Abdelkader', 'Brahim Hamad', 'Leyla Hadef', 'Ouissam Benmoussa'],
    journal: 'Acta agriculturae Slovenica',
    year: 2026,
    volume: '122',
    issue: '3',
    pages: '1-13',
    doi: '10.14720/aas.2026.122.3.23138',
    url: 'https://doi.org/10.14720/aas.2026.122.3.23138',
    abstract:
      'Phytochemical composition and biological activity of date palm pollen from the El Oued region, assessed as a potential functional food ingredient.',
    type: 'journal',
    featured: true,
    tags: ['date-palm-pollen', 'phytochemistry', 'el-oued', 'functional-food'],
  },
];

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: 'Journal Article',
  conference: 'Conference / Presentation',
  preprint: 'Preprint',
  book: 'Book',
  'book-chapter': 'Book Chapter',
  thesis: 'Thesis',
};

export const publicationTypeColors: Record<PublicationType, string> = {
  journal: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  conference: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  preprint: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
  book: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  'book-chapter': 'bg-teal-500/10 text-teal-400 border-teal-500/30',
  thesis: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
};

/** Get all unique tags from publications */
export const allTags = Array.from(
  new Set(publications.flatMap((p) => p.tags ?? []))
).sort();

/** Get all unique years from publications, sorted descending */
export const allYears = Array.from(
  new Set(publications.map((p) => p.year))
).sort((a, b) => b - a);

/** Total citation count from verified records only */
export const totalCitations = publications.reduce(
  (sum, p) => sum + (p.citations ?? 0),
  0
);

/** Featured publications (shown on homepage) */
export const featuredPublications = publications.filter((p) => p.featured);
