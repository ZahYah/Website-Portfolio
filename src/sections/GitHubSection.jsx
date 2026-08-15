import { motion } from 'framer-motion';
// 1. Removed 'Github' from lucide-react import
import { Star, GitFork, ExternalLink, Code2, GitCommit } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { personalInfo } from '../data/personal';

// 2. Added lightweight GitHub SVG icon component
function GithubIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const githubStats = [
  { label: 'Repositories', value: '15+', icon: Code2 },
  { label: 'Commits', value: '200+', icon: GitCommit },
  { label: 'Stars Earned', value: '10+', icon: Star },
];

const featuredRepos = [
  {
    name: 'react-portfolio',
    description: 'A modern portfolio template built with React and Tailwind CSS',
    stars: 5,
    forks: 2,
    language: 'JavaScript',
    languageColor: 'bg-yellow-400'
  },
  {
    name: 'weather-app',
    description: 'Real-time weather application with location-based forecasts',
    stars: 3,
    forks: 1,
    language: 'JavaScript',
    languageColor: 'bg-yellow-400'
  },
  {
    name: 'task-manager',
    description: 'Productivity dashboard for managing tasks and projects',
    stars: 4,
    forks: 1,
    language: 'JavaScript',
    languageColor: 'bg-yellow-400'
  }
];

export function GitHubSection() {
  return (
    <SectionWrapper id="github" className="bg-[var(--bg-secondary)]">
      <div className="text-center mb-12 sm:mb-16 pt-0">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[var(--accent)]/10 text-[var(--accent)] mb-4"
        >
          Open Source
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4"
        >
          GitHub Activity
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto text-center"
        >
          Explore my code, contributions, and open-source projects. I'm always building 
          something new and sharing my work with the community.
        </motion.p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-12">
        {githubStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 text-center card-hover"
            >
              <Icon className="w-8 h-8 text-[var(--accent)] mx-auto mb-3" />
              <div className="text-3xl font-bold text-[var(--text-primary)] mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Repos */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {featuredRepos.map((repo, index) => (
          <motion.a
            key={repo.name}
            href={`${personalInfo.github}/${repo.name}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-6 card-hover group block"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                {repo.name}
              </h3>
              <ExternalLink size={16} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">
              {repo.description}
            </p>
            <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
              <span className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-full ${repo.languageColor}`}></span>
                {repo.language}
              </span>
              <span className="flex items-center gap-1">
                <Star size={14} />
                {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork size={14} />
                {repo.forks}
              </span>
            </div>
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-primary"
        >
          {/* 3. Replaced <Github /> with <GithubIcon /> */}
          <GithubIcon size={20} />
          Visit My GitHub Profile
        </a>
      </motion.div>
    </SectionWrapper>
  );
}