import React from 'react';
import { updates } from '../data/updates';
import { Badge } from '../components/common/Badge';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Updates: React.FC = () => {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-ink-muted mb-2">Lab dispatches</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Research updates and milestones
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Chronological announcements, workshop acceptances, open-source model checkpoints, and research logs.
          </p>
        </div>

        <div className="max-w-4xl space-y-6">
          {updates.map((update) => (
            <article
              key={update.id}
              className="bg-background-surface border border-border rounded-lg p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant="blue" size="sm">
                  {update.category}
                </Badge>
                <span className="text-xs font-mono text-ink-muted inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{update.date}</span>
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-ink-primary mb-2 font-display">
                {update.title}
              </h2>

              <p className="text-sm sm:text-base text-ink-primary font-medium mb-3 leading-relaxed">
                {update.summary}
              </p>

              <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                {update.content}
              </p>

              {update.links && update.links.length > 0 && (
                <div className="pt-4 border-t border-border flex flex-wrap gap-5 text-xs font-medium">
                  {update.links.map((link, i) =>
                    link.url.startsWith('http') ? (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent-blue hover:text-accent-blue-hover"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        key={i}
                        to={link.url}
                        className="inline-flex items-center gap-1.5 text-accent-blue hover:text-accent-blue-hover"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 max-w-4xl p-5 rounded-lg bg-background-surface border border-border text-xs text-ink-secondary leading-relaxed">
          <strong className="text-ink-primary">Editorial integrity policy:</strong> Stellar Alignment records only verified milestones, workshop acceptances, and empirical completions. Unverified news or speculative roadmap entries are not published.
        </div>
      </div>
    </div>
  );
};
