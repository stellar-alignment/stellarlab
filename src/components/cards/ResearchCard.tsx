import React from 'react';
import { ResearchDirection } from '../../types';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ResearchCardProps {
  direction: ResearchDirection;
  index?: number;
}

export const ResearchCard: React.FC<ResearchCardProps> = ({ direction }) => {
  return (
    <article className="flex flex-col justify-between h-full bg-background-surface border border-border rounded-lg p-6 transition-colors duration-150 hover:border-border-strong">
      <div>
        <h3 className="text-xl font-semibold text-ink-primary mb-2.5 font-display leading-snug">
          {direction.title}
        </h3>

        <p className="text-sm text-ink-secondary leading-relaxed mb-5">
          {direction.shortDescription}
        </p>

        <div className="border-t border-border pt-4 mb-5">
          <ul className="space-y-2">
            {direction.keyThemes.slice(0, 3).map((theme) => (
              <li key={theme} className="flex items-start gap-2 text-xs text-ink-secondary leading-relaxed">
                <span className="text-accent-blue mt-0.5 select-none">—</span>
                <span>{theme}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-3 border-t border-border">
        <Link
          to={`/research#${direction.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-blue hover:text-accent-blue-hover transition-colors"
        >
          <span>Read research scope</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
