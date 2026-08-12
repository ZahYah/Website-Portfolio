import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Wrench, Brain } from 'lucide-react';

const iconMap = {
  Code2,
  Wrench,
  Brain
};

export function SkillCard({ category, index }) {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const Icon = iconMap[category.icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 sm:p-8 card-hover"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-[var(--accent)]/10">
          <Icon className="w-6 h-6 text-[var(--accent)]" />
        </div>
        <h3 className="text-xl font-bold text-[var(--text-primary)]">
          {category.name}
        </h3>
      </div>

      <div className="space-y-4">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="group"
            onMouseEnter={() => setHoveredSkill(skill.name)}
            onMouseLeave={() => setHoveredSkill(null)}
          >
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                {skill.name}
              </span>
              <span className="text-xs text-[var(--text-muted)] font-mono">
                {hoveredSkill === skill.name ? `${skill.level}%` : ''}
              </span>
            </div>
            <div className="h-2 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hover)]"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
