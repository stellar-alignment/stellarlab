import React from 'react';
import { Publication } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { FileText, Github, ExternalLink } from 'lucide-react';

interface PublicationCardProps {
  publication: Publication;
}

export const PublicationCard: React.FC<PublicationCardProps> = ({ publication }) => {
  return (
    <Card className="p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <Badge
          variant={publication.category === 'workshop' ? 'emerald' : 'slate'}
          size="sm"
        >
          {publication.categoryLabel}
        </Badge>
        <span className="text-xs font-mono text-ink-muted">
          {publication.year}
        </span>
      </div>

      <h3 className="text-xl sm:text-2xl font-semibold text-ink-primary mb-2 font-display leading-snug">
        {publication.title}
      </h3>

      <div className="text-xs text-accent-cyan font-medium mb-1">
        {publication.venue}
      </div>
      {publication.authors && (
        <div className="text-xs text-ink-muted mb-4">
          {Array.isArray(publication.authors) ? publication.authors.join(', ') : publication.authors}
        </div>
      )}

      <p className="text-sm text-ink-secondary leading-relaxed mb-5 bg-background p-4 rounded-md border border-border">
        {publication.abstract}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {publication.keywords.map((kw) => (
          <Badge key={kw} variant="slate" size="sm">
            {kw}
          </Badge>
        ))}
      </div>

      <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          {publication.links.pdf && publication.links.pdf !== '#' && (
            <a
              href={publication.links.pdf}
              className="inline-flex items-center gap-1.5 text-accent-blue hover:text-accent-blue-hover font-medium"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Paper PDF</span>
            </a>
          )}
          {publication.links.code && (
            <a
              href={publication.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Replication code</span>
            </a>
          )}
          {publication.links.model && (
            <a
              href={publication.links.model}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent-blue hover:text-accent-blue-hover font-medium"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Model weights</span>
            </a>
          )}
        </div>
        <span className="text-xs text-ink-muted">
          {publication.status}
        </span>
      </div>
    </Card>
  );
};
