import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-surface border-t border-border text-ink-secondary py-16 mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border">
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="Stellar Alignment"
                className="w-7 h-7 object-contain"
              />
              <span className="font-display font-semibold text-lg text-ink-primary tracking-tight">
                Stellar Alignment
              </span>
            </Link>
            <p className="text-xs font-mono text-ink-muted">
              {siteConfig.fullName}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
              {siteConfig.description}
            </p>
          </div>

          {/* Research Pillars */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold text-ink-primary mb-4">
              Research Agenda
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLinks.research.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-ink-secondary hover:text-accent-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Initiative & Resources */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold text-ink-primary mb-4">
              Initiative
            </h4>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLinks.resources.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('http') ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary hover:text-accent-blue transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-ink-secondary hover:text-accent-blue transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.huggingFaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-secondary hover:text-accent-blue transition-colors"
                >
                  Hugging Face
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <div>
            © {currentYear} {siteConfig.name}. Independent empirical AI safety initiative.
          </div>
          <div className="font-mono">
            {siteConfig.contactEmailDisplay}
          </div>
        </div>
      </div>
    </footer>
  );
};
