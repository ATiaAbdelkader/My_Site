/**
 * Research Timeline data
 *
 * A unified chronological view of Abdelkader's academic & research journey.
 * Combines education, positions, publications, conferences, grants, and awards
 * into a single timeline so visitors can see how the career unfolded.
 *
 * HOW TO ADD A MILESTONE:
 * Add a new entry to the `timelineEvents` array below. Set `featured: true`
 * for major milestones (PhD start, first international talk, big grant, etc.)
 * so they get highlighted on the timeline.
 */

export type TimelineEventType =
  | 'education'        // Formal degrees, certifications, training programs
  | 'position'         // Job roles, research positions, appointments
  | 'publication'      // Peer-reviewed papers, book chapters, books
  | 'conference'       // Talks, posters, panels at conferences
  | 'grant'            // Funding awards, scholarships, fellowships
  | 'award'            // Honors, prizes, recognitions
  | 'project'          // Major research projects / collaborations
  | 'training';        // Workshops delivered, training programs led

export interface TimelineEvent {
  id: string;
  date: string;                // ISO format: YYYY-MM-DD (use YYYY-MM-01 for month-only)
  endDate?: string;            // For multi-month/ongoing events (positions, projects)
  title: string;
  type: TimelineEventType;
  organization?: string;       // University, institute, company, conference
  location?: string;           // City, Country
  description: string;
  highlights?: string[];       // Bullet points of key achievements
  url?: string;                // Link to paper, project, event page
  featured?: boolean;          // Major milestones — shown larger on timeline
  ongoing?: boolean;           // Currently in progress (e.g. PhD candidacy)
}

export const timelineEvents: TimelineEvent[] = [
  // ──────────────────────────────────────────────────────────────────────
  // EDUCATION
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-001',
    date: '2022-10-01',
    endDate: undefined,
    title: 'PhD in Animal Sciences — Semen Quality & Reproductive Performance',
    type: 'education',
    organization: 'University of El Oued',
    location: 'El Oued, Algeria',
    description:
      'Doctoral research focused on semen quality assessment and reproductive performance improvement in cattle breeds adapted to arid and semi-arid environments. Investigating seasonal variation, heat-stress effects, and evidence-based breeding protocols.',
    highlights: [
      'Designed experimental protocols for semen quality evaluation across seasons',
      'Established baseline data for local cattle breeds under Saharan conditions',
      'Collaborating with livestock producers for field validation',
    ],
    featured: true,
    ongoing: true,
  },
  {
    id: 'tl-002',
    date: '2018-09-01',
    endDate: '2020-06-30',
    title: 'Master\'s Degree in Animal Production',
    type: 'education',
    organization: 'University of Biskra',
    location: 'Biskra, Algeria',
    description:
      'Advanced coursework in livestock nutrition, breeding, and reproduction. Master\'s thesis examined nutritional interventions for dairy cattle under heat stress in arid zones.',
    highlights: [
      'Graduated with distinction',
      'Thesis: "Nutritional Strategies for Dairy Cattle in Arid Climates"',
    ],
  },
  {
    id: 'tl-003',
    date: '2014-09-01',
    endDate: '2018-06-30',
    title: 'Bachelor\'s Degree in Agricultural Sciences',
    type: 'education',
    organization: 'University of El Oued',
    location: 'El Oued, Algeria',
    description:
      'Undergraduate foundation in agronomy, animal husbandry, and agricultural economics. Senior project on traditional sheep farming systems in the Sahara.',
  },

  // ──────────────────────────────────────────────────────────────────────
  // POSITIONS & APPOINTMENTS
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-004',
    date: '2023-03-01',
    endDate: undefined,
    title: 'FBS Assistant Master Trainer',
    type: 'position',
    organization: 'Farmer Business School Program',
    location: 'El Oued, Algeria',
    description:
      'Lead trainer in the Farmer Business School initiative, delivering business-skills curricula to smallholder farmers across the region. Co-developed Arabic and French adaptations of the FBS materials.',
    highlights: [
      'Delivered 50+ training programs reaching 500+ farmers',
      'Average 35% income increase reported by participants in year 1',
      '78% adoption rate of at least 3 new sustainable practices',
    ],
    featured: true,
    ongoing: true,
  },
  {
    id: 'tl-005',
    date: '2021-01-01',
    endDate: '2022-09-30',
    title: 'Research Assistant — Livestock Reproduction Lab',
    type: 'position',
    organization: 'University of El Oued',
    location: 'El Oued, Algeria',
    description:
      'Supported experimental work on cryopreservation protocols for local livestock breeds. Conducted semen analysis, data collection, and lab management.',
    highlights: [
      'Operated CASA system for computer-assisted semen analysis',
      'Contributed to 3 published papers on cryopreservation',
    ],
  },

  // ──────────────────────────────────────────────────────────────────────
  // PUBLICATIONS (selected milestones — full list in publications.ts)
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-006',
    date: '2024-06-15',
    title: 'Seasonal Variation in Bovine Semen Quality Under Arid Conditions',
    type: 'publication',
    organization: 'Journal of Arid Environments & Animal Science',
    location: 'Elsevier',
    description:
      'First-author paper quantifying 30-40% summer decline in semen motility for local cattle breeds, with implications for breeding calendar optimization.',
    highlights: [
      'Cited 8 times in first year of publication',
      'Featured in journal\'s "Editor\'s Choice" collection',
    ],
    featured: true,
    url: '#',
  },
  {
    id: 'tl-007',
    date: '2023-11-20',
    title: 'Hydroponic Fodder Systems for Arid-Zone Livestock: A Review',
    type: 'publication',
    organization: 'Sustainable Agriculture Reviews',
    location: 'Springer',
    description:
      'Comprehensive review of hydroponic fodder production as a water-efficient feed strategy for livestock in water-scarce regions.',
    url: '#',
  },

  // ──────────────────────────────────────────────────────────────────────
  // CONFERENCES & TALKS (selected — full list in talks.ts)
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-008',
    date: '2024-09-15',
    title: 'Cryopreservation Techniques for Local Livestock Breeds',
    type: 'conference',
    organization: 'International Conference on Animal Reproduction',
    location: 'Cairo, Egypt',
    description:
      'Invited talk presenting novel cryopreservation protocols developed for cattle breeds adapted to Saharan conditions.',
    highlights: [
      'Audience of 200+ international researchers',
      'Featured in conference highlights reel',
    ],
    featured: true,
  },
  {
    id: 'tl-009',
    date: '2023-07-10',
    title: 'Smart Agriculture in Algeria — FBS Methodology',
    type: 'conference',
    organization: 'Global Agritech Summit',
    location: 'Lima, Peru',
    description:
      'Presented the Farmer Business School methodology and impact data to an international audience of agricultural development practitioners.',
    highlights: [
      'Selected from 400+ abstract submissions',
      'Connected with 12 potential international collaborators',
    ],
  },
  {
    id: 'tl-010',
    date: '2022-05-22',
    title: 'Reproductive Performance in Arid Environments — Poster Session',
    type: 'conference',
    organization: 'European Federation of Animal Science (EAAP)',
    location: 'Porto, Portugal',
    description:
      'Poster presentation of preliminary PhD findings on seasonal semen quality variation in arid-zone cattle.',
  },

  // ──────────────────────────────────────────────────────────────────────
  // GRANTS & FUNDING (selected — full list in grants.ts)
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-011',
    date: '2023-04-01',
    title: 'National Research Grant — Arid-Zone Livestock Reproduction',
    type: 'grant',
    organization: 'Algerian Ministry of Higher Education & Scientific Research',
    location: 'Algiers, Algeria',
    description:
      'Three-year competitive grant funding the core experimental work of the PhD program, including lab equipment, field data collection, and conference travel.',
    highlights: [
      'Funded: 4,500,000 DZD (~$33,000 USD)',
      'Supports 3 graduate research assistants',
    ],
    featured: true,
    ongoing: true,
  },
  {
    id: 'tl-012',
    date: '2022-02-15',
    title: 'Travel Fellowship — EAAP Conference',
    type: 'grant',
    organization: 'European Federation of Animal Science',
    location: 'Porto, Portugal',
    description:
      'Competitive travel fellowship supporting participation in the EAAP annual meeting to present PhD research.',
  },

  // ──────────────────────────────────────────────────────────────────────
  // AWARDS & RECOGNITIONS
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-013',
    date: '2024-12-01',
    title: 'Outstanding Young Researcher Award',
    type: 'award',
    organization: 'Algerian Society for Animal Production',
    location: 'Algiers, Algeria',
    description:
      'National award recognizing contributions to livestock reproduction research and farmer training programs in arid regions.',
    featured: true,
  },
  {
    id: 'tl-014',
    date: '2023-09-30',
    title: '60+ International Certifications Milestone',
    type: 'award',
    organization: 'Multiple Institutions (Coursera, FAO, World Bank, etc.)',
    description:
      'Reached milestone of completing 60+ professional certifications from world-class institutions covering data analysis, sustainable agriculture, research methods, and project management.',
  },

  // ──────────────────────────────────────────────────────────────────────
  // PROJECTS
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-015',
    date: '2024-02-01',
    endDate: undefined,
    title: 'AI-Powered Farm Decision Support System',
    type: 'project',
    organization: 'University of El Oued — Industry Partnership',
    location: 'El Oued, Algeria',
    description:
      'Developing an AI-powered web and mobile application that helps farmers make data-driven decisions on planting, irrigation, and breeding schedules based on weather, soil, and market data.',
    highlights: [
      'Pilot program with 15 farms — 15-25% yield improvements',
      'Integrates IoT soil sensors with ML forecasting models',
    ],
    ongoing: true,
  },

  // ──────────────────────────────────────────────────────────────────────
  // TRAINING DELIVERED
  // ──────────────────────────────────────────────────────────────────────
  {
    id: 'tl-016',
    date: '2023-11-01',
    title: 'Regional Workshop Series — Sustainable Sheep Farming',
    type: 'training',
    organization: 'Chamber of Agriculture, El Oued',
    location: 'El Oued, Algeria',
    description:
      'Three-day intensive workshop series for 80 sheep farmers covering nutrition, breeding selection, and disease management in arid conditions.',
    highlights: [
      '3-day workshop, 80 farmers trained',
      'Distributed reference manuals in Arabic and French',
    ],
  },
];

// ────────────────────────────────────────────────────────────────────────
// HELPERS
// ────────────────────────────────────────────────────────────────────────

/** Chronologically sorted events (newest first). */
export const sortedTimelineEvents: TimelineEvent[] = [...timelineEvents].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

/** All unique years present in the timeline (descending). */
export const allTimelineYears: number[] = Array.from(
  new Set(timelineEvents.map((e) => new Date(e.date).getFullYear()))
).sort((a, b) => b - a);

/** Count of featured milestones. */
export const featuredMilestoneCount: number = timelineEvents.filter(
  (e) => e.featured
).length;

/** Count of ongoing events. */
export const ongoingEventCount: number = timelineEvents.filter(
  (e) => e.ongoing
).length;

/** Total span in years from earliest event to now. */
export const careerSpanYears: number = (() => {
  const dates = timelineEvents.map((e) => new Date(e.date).getTime());
  const earliest = Math.min(...dates);
  const now = Date.now();
  return Math.max(1, Math.round((now - earliest) / (1000 * 60 * 60 * 24 * 365)));
})();

/** Type labels with icon names + colors for rendering. */
export const typeMeta: Record<
  TimelineEventType,
  { label: string; icon: string; color: string; bg: string }
> = {
  education: {
    label: 'Education',
    icon: 'GraduationCap',
    color: 'text-blue-400',
    bg: 'from-blue-500/20 to-blue-500/5 border-blue-500/30',
  },
  position: {
    label: 'Position',
    icon: 'Briefcase',
    color: 'text-purple-400',
    bg: 'from-purple-500/20 to-purple-500/5 border-purple-500/30',
  },
  publication: {
    label: 'Publication',
    icon: 'FileText',
    color: 'text-cyan-400',
    bg: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30',
  },
  conference: {
    label: 'Conference',
    icon: 'Mic',
    color: 'text-amber-400',
    bg: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
  },
  grant: {
    label: 'Grant',
    icon: 'Award',
    color: 'text-emerald-400',
    bg: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
  },
  award: {
    label: 'Award',
    icon: 'Trophy',
    color: 'text-yellow-400',
    bg: 'from-yellow-500/20 to-yellow-500/5 border-yellow-500/30',
  },
  project: {
    label: 'Project',
    icon: 'Beaker',
    color: 'text-rose-400',
    bg: 'from-rose-500/20 to-rose-500/5 border-rose-500/30',
  },
  training: {
    label: 'Training',
    icon: 'Users',
    color: 'text-teal-400',
    bg: 'from-teal-500/20 to-teal-500/5 border-teal-500/30',
  },
};

/** Format an ISO date for compact display: "Sep 2024" or "Sep 2024 – Present". */
export function formatTimelineDate(
  date: string,
  endDate?: string,
  ongoing?: boolean
): string {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  if (ongoing) return `${fmt(date)} – Present`;
  if (endDate) return `${fmt(date)} – ${fmt(endDate)}`;
  return fmt(date);
}
