import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SectionWrapper({ children, id, className = '' }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });

  return (
    <section
      id={id}
      ref={ref}
      className={`section-padding py-20 sm:py-24 lg:py-32 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="container-custom"
      >
        {children}
      </motion.div>
    </section>
  );
}
