import { motion } from 'framer-motion';

const codeLines = [
  { text: 'const developer = {', color: 'text-sky-400' },
  { text: '  name: "Adebayo Isaiah",', color: 'text-emerald-400' },
  { text: '  role: "Frontend Developer",', color: 'text-emerald-400' },
  { text: '  location: "Lagos, Nigeria",', color: 'text-emerald-400' },
  { text: '  skills: ["React", "Tailwind", "JS"],', color: 'text-amber-400' },
  { text: '  passion: "Building great UX",', color: 'text-emerald-400' },
  { text: '  available: true', color: 'text-blue-400' },
  { text: '};', color: 'text-sky-400' },
];

export function CodeSnippet() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative hidden lg:block"
    >
      <div className="relative bg-[var(--code-bg)] rounded-2xl p-6 shadow-2xl border border-slate-700/50 overflow-hidden">
        {/* Window controls */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-xs text-slate-500 font-mono">developer.js</span>
        </div>

        {/* Code content */}
        <div className="font-mono text-sm leading-relaxed">
          {codeLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              className="flex"
            >
              <span className="text-slate-600 w-6 text-right mr-4 select-none">
                {index + 1}
              </span>
              <span className={line.color}>{line.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Cursor blink */}
        <motion.div
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-6 left-[180px] w-2 h-5 bg-[var(--accent)]"
        />

        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl blur-xl -z-10"></div>
      </div>
    </motion.div>
  );
}
