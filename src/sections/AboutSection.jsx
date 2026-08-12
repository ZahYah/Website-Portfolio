import { motion } from 'framer-motion';
import { Code2, Palette, Zap, Lightbulb } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { SectionHeader } from '../components/SectionHeader';
import { personalInfo } from '../data/personal';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, well-structured code that scales'
  },
  {
    icon: Palette,
    title: 'UI/UX Focus',
    description: 'Creating intuitive interfaces with attention to detail'
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing for speed and smooth user experiences'
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Turning complex challenges into elegant solutions'
  }
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeader
        subtitle="About Me"
        title="Passionate About Frontend Excellence"
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-6 text-[var(--text-secondary)] leading-relaxed">
            <p className="text-lg">
              I am a passionate frontend developer with a strong foundation in modern web technologies. 
              I specialize in building <span className="text-[var(--text-primary)] font-medium">responsive, accessible, and visually polished</span> web interfaces 
              that deliver exceptional user experiences.
            </p>
            <p>
              With expertise in HTML5, CSS3, JavaScript, and React, I transform design concepts into 
              functional, performant web applications. My journey in tech is driven by curiosity and a 
              desire to create products that make a difference.
            </p>
            <p>
              I believe in writing clean, maintainable code and staying up-to-date with the latest 
              frontend trends and best practices. Whether it's implementing complex UI interactions or 
              optimizing performance, I approach every challenge with enthusiasm and attention to detail.
            </p>
          </div>

          {/* Location */}
          <div className="mt-8 p-4 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border)]">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm text-[var(--text-secondary)]">
                Based in <span className="font-medium text-[var(--text-primary)]">{personalInfo.location}</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
