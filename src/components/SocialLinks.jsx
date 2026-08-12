import { Mail, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/personal';

// Custom SVG components to replace removed brand icons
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

function LinkedinIcon({ size = 20, className = '' }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.github,
    icon: GithubIcon,
    label: 'View GitHub profile'
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedin,
    icon: LinkedinIcon,
    label: 'View LinkedIn profile'
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: Mail,
    label: 'Send email'
  }
];

export function SocialLinks({ className = '', iconSize = 20 }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target={link.name !== 'Email' ? '_blank' : undefined}
            rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            className="p-2.5 rounded-xl transition-all duration-300 hover:bg-[var(--bg-tertiary)] hover:text-[var(--accent)] hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <Icon size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}

export function SocialLinksWithLabels() {
  return (
    <div className="flex flex-col gap-3">
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target={link.name !== 'Email' ? '_blank' : undefined}
            rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-[var(--bg-tertiary)] group focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <Icon size={20} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
            <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
              {link.name}
            </span>
            <ExternalLink size={14} className="ml-auto text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        );
      })}
    </div>
  );
}