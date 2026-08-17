import { motion } from 'framer-motion';
import { ArrowDown, Download, MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { AvailabilityBadge } from '../components/AvailabilityBadge';
import { CodeSnippet } from '../components/CodeSnippet';

export function HeroSection() {
  const handleScroll = (id) => {
    const element = document.querySelector(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
   <section className="relative min-h-[65vh] flex items-top section-padding pt-3 sm:pt-5 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--accent)]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <AvailabilityBadge text={personalInfo.availability} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--text-primary)] leading-tight mb-6"
            >
              {personalInfo.tagline.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="text-gradient">
                {personalInfo.tagline.split(' ').slice(2, 5).join(' ')}
              </span>{' '}
              {personalInfo.tagline.split(' ').slice(5).join(' ')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-[var(--text-secondary)] mb-8 max-w-xl leading-relaxed"
            >
              {personalInfo.shortAbout}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-7 mb-12 mt-3 ml-10"
            >
              <button
                onClick={() => handleScroll('#projects')}
                className="btn-primary flex items-center gap-2"
              >
                View My Work
                <ArrowDown size={18} />
              </button>
              <button
                onClick={() => handleScroll('#contact')}
                className="btn-secondary flex items-center gap-2"
              >
                <MessageCircle size={18} />
                Let's Talk
              </button>
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-secondary flex items-center gap-2"
              >
                <Download size={18} />
                Resume
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-8"
            >
              {[
                { value: '3+', label: 'Years Learning' },
                { value: '10+', label: 'Projects Built' },
                { value: '5+', label: 'Technologies' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-[var(--accent)]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[var(--text-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Code Snippet Visual */}
          <div className="order-1 lg:order-2">
            <CodeSnippet />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-[var(--text-muted)]"
        >
          <span className="text-xs font-medium">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
