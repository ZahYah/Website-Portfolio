import { Heart, Code2 } from 'lucide-react';
import { personalInfo } from '../data/personal';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="container-custom section-padding py-12 px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
              {personalInfo.name}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {personalInfo.role}
            </p>
          </div>

          {/* Social Links */}
          <SocialLinks />

          {/* Built with */}
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Built with</span>
            <Heart size={14} className="text-red-500 fill-red-500" />
            <span>using</span>
            <Code2 size={14} className="text-[var(--accent)]" />
            <span className="font-medium text-[var(--text-secondary)]">React</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border)] text-center">
          <p className="text-sm text-[var(--text-muted)]">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
