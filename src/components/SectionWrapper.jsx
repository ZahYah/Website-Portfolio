import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SectionWrapper({ children, id, className = '' }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const hasBackground = className.includes('bg-');

  return (
    <section
      id={id}
      ref={ref}
      className={`py-8 ${!hasBackground ? 'section-padding' : '-mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8'} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`container-custom ${hasBackground ? 'section-padding' : ''}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
