'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  FileText,
  Mic,
  Award,
  Trophy,
  Beaker,
  Users,
  Calendar,
  MapPin,
  ExternalLink,
  Sparkles,
  Filter,
  Clock,
} from 'lucide-react';
import {
  sortedTimelineEvents,
  typeMeta,
  formatTimelineDate,
  allTimelineYears,
  featuredMilestoneCount,
  ongoingEventCount,
  careerSpanYears,
  type TimelineEventType,
} from '@/data/timeline';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  GraduationCap,
  Briefcase,
  FileText,
  Mic,
  Award,
  Trophy,
  Beaker,
  Users,
};

const allTypes = Object.keys(typeMeta) as TimelineEventType[];

export default function ResearchTimeline() {
  const [selectedTypes, setSelectedTypes] = useState<Set<TimelineEventType>>(
    new Set(allTypes)
  );
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleType = (type: TimelineEventType) => {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedTypes.size === allTypes.length) {
      setSelectedTypes(new Set());
    } else {
      setSelectedTypes(new Set(allTypes));
    }
  };

  const filteredEvents = useMemo(() => {
    return sortedTimelineEvents.filter((e) => {
      if (!selectedTypes.has(e.type)) return false;
      if (selectedYear !== 'all' && new Date(e.date).getFullYear() !== selectedYear)
        return false;
      return true;
    });
  }, [selectedTypes, selectedYear]);

  const stats = [
    {
      label: 'Total Milestones',
      value: sortedTimelineEvents.length,
      icon: Sparkles,
      color: 'text-cyan-400',
    },
    {
      label: 'Featured',
      value: featuredMilestoneCount,
      icon: Trophy,
      color: 'text-yellow-400',
    },
    {
      label: 'Ongoing',
      value: ongoingEventCount,
      icon: Clock,
      color: 'text-emerald-400',
    },
    {
      label: 'Years Active',
      value: careerSpanYears,
      icon: Calendar,
      color: 'text-purple-400',
    },
  ];

  return (
    <section
      id="timeline"
      className="py-20 px-4 sm:px-6 lg:px-8 dark:bg-[#060a1f] bg-white relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-400 text-cyan-600 text-xs font-medium mb-4">
            <Sparkles size={14} />
            <span>Research Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900 mb-4">
            Research{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            A chronological view of education, research positions, publications,
            conferences, grants, and awards — tracing the path from undergraduate
            studies to the present.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="glass-card rounded-xl p-4 sm:p-5 text-center"
              >
                <Icon className={`mx-auto mb-2 ${stat.color}`} size={24} />
                <div className={`text-2xl sm:text-3xl font-bold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-2xl p-4 sm:p-5 mb-10"
        >
          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-gray-600 dark:text-gray-300">
            <Filter size={14} />
            <span>Filter by type</span>
            <button
              onClick={toggleAll}
              className="ml-auto text-xs px-3 py-1 rounded-full dark:bg-cyan-500/10 bg-cyan-50 dark:text-cyan-400 text-cyan-600 hover:opacity-80 transition"
            >
              {selectedTypes.size === allTypes.length ? 'Clear all' : 'Select all'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {allTypes.map((type) => {
              const meta = typeMeta[type];
              const Icon = iconMap[meta.icon] || Sparkles;
              const active = selectedTypes.has(type);
              return (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    active
                      ? `bg-gradient-to-r ${meta.bg} ${meta.color}`
                      : 'dark:bg-slate-800/50 bg-gray-100 text-gray-500 border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <Icon size={12} />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Year filter */}
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
            <Calendar size={14} />
            <span>Filter by year</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedYear('all')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                selectedYear === 'all'
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'dark:bg-slate-800/50 bg-gray-100 text-gray-500 hover:opacity-80'
              }`}
            >
              All years
            </button>
            {allTimelineYears.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  selectedYear === year
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'dark:bg-slate-800/50 bg-gray-100 text-gray-500 hover:opacity-80'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Empty state */}
        {filteredEvents.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center text-gray-500 dark:text-gray-400">
            <Filter className="mx-auto mb-3 opacity-50" size={32} />
            <p>No events match the current filters.</p>
            <button
              onClick={() => {
                setSelectedTypes(new Set(allTypes));
                setSelectedYear('all');
              }}
              className="mt-4 text-sm text-cyan-400 hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Timeline */}
        <div className="relative">
          {/* Vertical center line */}
          {filteredEvents.length > 0 && (
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent sm:-translate-x-1/2" />
          )}

          <div className="space-y-6 sm:space-y-2">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event, idx) => {
                const meta = typeMeta[event.type];
                const Icon = iconMap[meta.icon] || Sparkles;
                const isLeft = idx % 2 === 0;
                const isExpanded = expandedId === event.id;

                return (
                  <motion.div
                    key={event.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.3) }}
                    className={`relative flex items-start sm:items-center gap-4 sm:gap-0 ${
                      isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                    }`}
                  >
                    {/* Card side (desktop) */}
                    <div className="flex-1 hidden sm:block">
                      <TimelineCard
                        event={event}
                        meta={meta}
                        Icon={Icon}
                        isExpanded={isExpanded}
                        onToggle={() =>
                          setExpandedId(isExpanded ? null : event.id)
                        }
                        align={isLeft ? 'right' : 'left'}
                      />
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 z-10 flex-shrink-0">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${
                          event.featured
                            ? 'from-yellow-500/30 to-amber-500/30 ring-2 ring-yellow-400/50'
                            : 'from-cyan-500/20 to-purple-500/20 ring-1 ring-cyan-400/30'
                        } backdrop-blur-sm`}
                      >
                        <Icon
                          className={
                            event.featured ? 'text-yellow-400' : meta.color
                          }
                          size={16}
                        />
                        {event.ongoing && (
                          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-[#060a1f] animate-pulse" />
                        )}
                      </motion.div>
                    </div>

                    {/* Mobile card (full width below dot) */}
                    <div className="flex-1 ml-12 sm:ml-0 sm:hidden">
                      <TimelineCard
                        event={event}
                        meta={meta}
                        Icon={Icon}
                        isExpanded={isExpanded}
                        onToggle={() =>
                          setExpandedId(isExpanded ? null : event.id)
                        }
                        align="left"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer note */}
        {filteredEvents.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs text-gray-500 dark:text-gray-400 mt-10"
          >
            Click any card to expand details ·{' '}
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Green dot = ongoing
            </span>{' '}
            ·{' '}
            <span className="inline-flex items-center gap-1">
              <Trophy size={10} className="text-yellow-400" />
              Gold ring = featured milestone
            </span>
          </motion.p>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Card subcomponent
// ─────────────────────────────────────────────────────────────────────────

interface CardProps {
  event: (typeof sortedTimelineEvents)[number];
  meta: (typeof typeMeta)[TimelineEventType];
  Icon: React.ComponentType<{ className?: string; size?: number }>;
  isExpanded: boolean;
  onToggle: () => void;
  align: 'left' | 'right';
}

function TimelineCard({ event, meta, Icon, isExpanded, onToggle, align }: CardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`glass-card rounded-xl p-4 sm:p-5 cursor-pointer bg-gradient-to-br ${meta.bg} border ${
        align === 'right' ? 'sm:text-right' : 'sm:text-left'
      }`}
      onClick={onToggle}
    >
      {/* Date */}
      <div
        className={`flex items-center gap-2 text-xs text-gray-400 mb-2 ${
          align === 'right' ? 'sm:justify-end' : 'sm:justify-start'
        }`}
      >
        <Calendar size={12} />
        <span>
          {formatTimelineDate(event.date, event.endDate, event.ongoing)}
        </span>
        <span
          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${meta.color} dark:bg-slate-800/50 bg-white/50`}
        >
          <Icon size={10} />
          {meta.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-semibold dark:text-white text-gray-900 text-sm sm:text-base mb-1.5 leading-snug">
        {event.title}
      </h3>

      {/* Organization */}
      {event.organization && (
        <div
          className={`flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-1 ${
            align === 'right' ? 'sm:justify-end' : 'sm:justify-start'
          }`}
        >
          <Briefcase size={11} />
          <span>{event.organization}</span>
        </div>
      )}

      {/* Location */}
      {event.location && (
        <div
          className={`flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-2 ${
            align === 'right' ? 'sm:justify-end' : 'sm:justify-start'
          }`}
        >
          <MapPin size={11} />
          <span>{event.location}</span>
        </div>
      )}

      {/* Description */}
      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
        {event.description}
      </p>

      {/* Expand indicator */}
      <div
        className={`flex items-center gap-1 mt-2 text-xs text-cyan-400 ${
          align === 'right' ? 'sm:justify-end' : 'sm:justify-start'
        }`}
      >
        <span>{isExpanded ? 'Show less' : 'Show more'}</span>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`mt-3 pt-3 border-t dark:border-white/10 border-gray-200 overflow-hidden ${
              align === 'right' ? 'sm:text-right' : 'sm:text-left'
            }`}
          >
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-3">
              {event.description}
            </p>

            {event.highlights && event.highlights.length > 0 && (
              <ul
                className={`space-y-1.5 mb-3 ${
                  align === 'right' ? 'sm:text-right' : 'sm:text-left'
                }`}
              >
                {event.highlights.map((h, i) => (
                  <li
                    key={i}
                    className={`text-xs text-gray-500 dark:text-gray-400 flex items-start gap-1.5 ${
                      align === 'right'
                        ? 'sm:flex-row-reverse sm:text-right'
                        : 'sm:flex-row sm:text-left'
                    }`}
                  >
                    <Sparkles size={11} className="mt-0.5 text-cyan-400 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {event.url && (
              <a
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline ${
                  align === 'right' ? 'sm:flex-row-reverse' : ''
                }`}
              >
                <ExternalLink size={11} />
                <span>View resource</span>
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
