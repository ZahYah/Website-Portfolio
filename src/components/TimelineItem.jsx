import { motion } from 'framer-motion';
import { MapPin, Calendar, Briefcase } from 'lucide-react';

export function TimelineItem({ item, index, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8 sm:pl-12 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-0.5 bg-[var(--border)]"></div>
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-[var(--bg-primary)] bg-[var(--accent)] shadow-lg shadow-[var(--accent)]/30"></div>

      {/* Content card */}
      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 card-hover">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[var(--accent)]/10 text-[var(--accent)]">
            <Briefcase size={12} />
            {item.type}
          </span>
          {item.current && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Current
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1">
          {item.title}
        </h3>
        <p className="text-[var(--accent)] font-medium mb-3">
          {item.company}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)] mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} />
            {item.startDate} — {item.endDate}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} />
            {item.location}
          </span>
        </div>

        <ul className="space-y-2 mb-4">
          {item.description.map((desc, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0"></span>
              {desc}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
