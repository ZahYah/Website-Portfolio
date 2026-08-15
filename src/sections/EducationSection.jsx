import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { SectionHeader } from '../components/SectionHeader';
import { education, certifications } from '../data/education';

export function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeader
        subtitle="Education"
        title="Academic Background"
      />

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Education Cards */}
        <div className="space-y-6 text-center">
          <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center justify-center gap-2">
            <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
            Education
          </h3>

          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h4>
                  <p className="text-[var(--accent)] font-medium">
                    {edu.institution}
                  </p>
                </div>
                {edu.current && (
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    Current
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)] mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {edu.startDate} — {edu.endDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {edu.location}
                </span>
              </div>

              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {edu.description}
              </p>

              <ul className="space-y-2">
                {edu.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0"></span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div className="space-y-6 text-center">
          <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center justify-center gap-2">
            <Award className="w-5 h-5 text-[var(--accent)]" />
            Certifications
          </h3>

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[var(--accent)]/10">
                  <BookOpen className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">
                    {cert.issuer}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-muted)]">
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Learning Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-gradient-to-br from-[var(--accent)]/5 to-blue-500/5 border border-[var(--accent)]/20"
          >
            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
              Continuous Learning
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              I'm committed to continuous growth. Currently exploring advanced React patterns, 
              TypeScript, and modern CSS architectures. Always eager to learn new technologies 
              and improve my craft.
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
