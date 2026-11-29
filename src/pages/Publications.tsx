import React, { useState } from 'react';
import { publications } from '../data/publications';
import { PublicationCard } from '../components/cards/PublicationCard';
import { BookOpen, Search, Info } from 'lucide-react';

export const Publications: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = publications.filter((pub) => {
    return (
      searchQuery === '' ||
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  const workshopAcceptances = filtered.filter((p) => p.category === 'workshop');
  const workingManuscripts = filtered.filter((p) => p.category !== 'workshop');

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-ink-muted mb-2">Academic portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Publications and manuscripts
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Stellar Alignment is an independent empirical research initiative investigating learned objectives, evaluator reliability, and preference architectures.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 mb-12 border-b border-border">
          <div className="text-xs font-mono text-ink-muted">
            {filtered.length} {filtered.length === 1 ? 'output' : 'outputs'}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search manuscripts, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background-surface border border-border rounded-md pl-9 pr-4 py-2 text-xs text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue transition-colors"
            />
          </div>
        </div>

        {workshopAcceptances.length > 0 && (
          <div className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary mb-6 font-display">
              Peer-reviewed workshop acceptances
            </h2>
            <div className="space-y-6">
              {workshopAcceptances.map((pub) => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </div>
          </div>
        )}

        {workingManuscripts.length > 0 && (
          <div className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary mb-6 font-display">
              Working manuscripts and technical reports
            </h2>
            <div className="space-y-6">
              {workingManuscripts.map((pub) => (
                <PublicationCard key={pub.id} publication={pub} />
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-14 bg-background-surface border border-border rounded-lg mb-14">
            <BookOpen className="w-7 h-7 text-ink-muted mx-auto mb-3" />
            <div className="text-sm font-medium text-ink-primary">No matching outputs found</div>
            <p className="text-xs text-ink-secondary mt-1">
              Try adjusting your search query.
            </p>
          </div>
        )}

        <div className="mt-14 p-5 rounded-lg bg-background-surface border border-border text-xs text-ink-secondary space-y-1.5">
          <div className="text-ink-primary font-semibold flex items-center gap-2">
            <Info className="w-4 h-4 text-accent-blue" />
            <span>Epistemic status and attribution notice</span>
          </div>
          <p className="leading-relaxed">
            Stellar Alignment reports only verified empirical research and manuscripts. Evaluation scripts, dataset splits, and model checkpoints are released under permissive open-source licenses to facilitate community audit and replication.
          </p>
        </div>
      </div>
    </div>
  );
};
