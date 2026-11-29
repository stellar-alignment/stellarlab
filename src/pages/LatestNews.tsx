import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { safetyIssues } from '../data/safetyIssues';
import { SafetyCategory, SafetyNewsItem, SourceTier } from '../types';
import { Badge } from '../components/common/Badge';
import { BreachMap } from '../components/visualizations/BreachMap';
import {
  Calendar,
  ExternalLink,
  Search,
  Layers,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

const CATEGORIES: SafetyCategory[] = [
  'Alignment Failure',
  'Reward Hacking & Gaming',
  'Jailbreak & Injection',
  'Agentic Misbehavior',
  'Evaluation & Benchmarks',
  'Policy & Governance',
];

const SOURCE_TIERS: SourceTier[] = [
  'Primary Paper',
  'Forum & Community',
  'Lab / Institute Disclosure',
  'Incident Database',
  'Technical Press',
];

export const LatestNews: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<SafetyNewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'timeline' | 'registry'>('timeline');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedIssue, setSelectedIssue] = useState<string>('all');
  const [onlyResearchNotes, setOnlyResearchNotes] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const timelineTopRef = useRef<HTMLDivElement>(null);

  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}data/news.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load news feed');
        return res.json();
      })
      .then((data: SafetyNewsItem[]) => {
        if (!cancelled) {
          const sorted = [...data].sort((a, b) => b.date.localeCompare(a.date));
          setItems(sorted);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setItems([]);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedTier !== 'all' && item.sourceTier !== selectedTier) return false;
      if (selectedIssue !== 'all' && item.relatedIssueId !== selectedIssue) return false;
      if (onlyResearchNotes && !item.isResearchNote) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const match =
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.sourceName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [items, selectedCategory, selectedTier, selectedIssue, onlyResearchNotes, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedTier, selectedIssue, onlyResearchNotes, searchQuery]);

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(next);
    timelineTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useGSAP(
    () => {
      if (loading) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.news-anim-card', {
          y: 12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [loading, activeTab, safePage, filteredItems.length] }
  );

  const issueCounts = useMemo(() => {
    const counts: Record<string, { count: number; latestDate: string | null }> = {};
    for (const issue of safetyIssues) {
      counts[issue.id] = { count: 0, latestDate: null };
    }
    for (const item of items) {
      if (counts[item.relatedIssueId]) {
        counts[item.relatedIssueId].count += 1;
        if (
          !counts[item.relatedIssueId].latestDate ||
          item.date > counts[item.relatedIssueId].latestDate!
        ) {
          counts[item.relatedIssueId].latestDate = item.date;
        }
      }
    }
    return counts;
  }, [items]);

  const getSeverityBadge = (severity: SafetyNewsItem['severity']) => {
    if (severity === 'High') return 'amber';
    if (severity === 'Medium') return 'blue';
    return 'slate';
  };

  const getIssueTitle = (id: string) =>
    safetyIssues.find((i) => i.id === id)?.title || id;

  return (
    <div ref={containerRef} className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono text-ink-muted mb-2">
            AI Safety Feed · Papers, Labs &amp; Forums
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-4">
            Latest news and incident-to-eval registry
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Chronological tracking of AI alignment research, safety forum discussions, lab disclosures, and incidents mapped to reproducible evaluation checks.
          </p>
        </div>

        {/* Global AI Alignment & Security Breach Map */}
        <div className="mb-12">
          <BreachMap />
        </div>

        {/* View Tabs */}
        <div
          ref={timelineTopRef}
          className="scroll-mt-24 flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-border"
        >
          <div className="inline-flex rounded-md border border-border bg-background-surface/90 backdrop-blur-sm p-1">
            <button
              onClick={() => setActiveTab('timeline')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-medium transition-colors ${
                activeTab === 'timeline'
                  ? 'bg-indigo-500 text-white'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Dated Timeline ({items.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('registry')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs font-medium transition-colors ${
                activeTab === 'registry'
                  ? 'bg-indigo-500 text-white'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Incident-to-Eval Registry ({safetyIssues.length})</span>
            </button>
          </div>

          <div className="text-xs text-ink-muted font-mono">
            arXiv · Alignment Forum · LessWrong · Technical Press
          </div>
        </div>

        {activeTab === 'timeline' ? (
          <>
            {/* Filters */}
            <div className="bg-background-surface/85 backdrop-blur-sm border border-border rounded-lg p-4 mb-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search title, source..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-background/80 border border-border rounded-md pl-9 pr-3 py-2 text-xs text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Filter by category"
                  className="bg-background/80 border border-border rounded-md px-3 py-2 text-xs text-ink-primary focus:outline-none focus:border-accent-blue"
                >
                  <option value="all">All categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  aria-label="Filter by source tier"
                  className="bg-background/80 border border-border rounded-md px-3 py-2 text-xs text-ink-primary focus:outline-none focus:border-accent-blue"
                >
                  <option value="all">All sources</option>
                  {SOURCE_TIERS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedIssue}
                  onChange={(e) => setSelectedIssue(e.target.value)}
                  aria-label="Filter by linked issue"
                  className="bg-background/80 border border-border rounded-md px-3 py-2 text-xs text-ink-primary focus:outline-none focus:border-accent-blue"
                >
                  <option value="all">All tracked issues</option>
                  {safetyIssues.map((iss) => (
                    <option key={iss.id} value={iss.id}>
                      {iss.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border text-xs">
                <label className="inline-flex items-center gap-2 text-ink-secondary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyResearchNotes}
                    onChange={(e) => setOnlyResearchNotes(e.target.checked)}
                    className="rounded border-border text-accent-blue focus:ring-accent-blue"
                  />
                  <span>Stellar Alignment research notes only</span>
                </label>

                {(selectedCategory !== 'all' ||
                  selectedTier !== 'all' ||
                  selectedIssue !== 'all' ||
                  onlyResearchNotes ||
                  searchQuery !== '') && (
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedTier('all');
                      setSelectedIssue('all');
                      setOnlyResearchNotes(false);
                      setSearchQuery('');
                    }}
                    className="text-accent-blue hover:text-accent-blue-hover font-medium"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {/* Timeline List */}
            {loading ? (
              <div className="py-16 text-center text-sm text-ink-muted">
                Loading safety news and incident records...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-16 text-center bg-background-surface/85 backdrop-blur-sm border border-border rounded-lg">
                <BookOpen className="w-7 h-7 text-ink-muted mx-auto mb-2" />
                <div className="text-sm font-medium text-ink-primary">
                  No matching entries
                </div>
                <p className="text-xs text-ink-secondary mt-1">
                  Try clearing one of the active filters.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs font-mono text-ink-muted mb-4">
                  <span>
                    Showing {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                    {Math.min(safePage * ITEMS_PER_PAGE, filteredItems.length)} of{' '}
                    {filteredItems.length} entries
                  </span>
                  <span>
                    Page {safePage} of {totalPages}
                  </span>
                </div>

                <div className="space-y-4">
                  {paginatedItems.map((item) => (
                  <article
                    key={item.id}
                    className="news-anim-card bg-background-surface/85 backdrop-blur-sm border border-border rounded-lg p-6 transition-all duration-150 hover:border-border-strong hover:-translate-y-0.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-ink-primary bg-background px-2.5 py-0.5 rounded border border-border">
                          {item.date}
                        </span>
                        <Badge variant="blue" size="sm">
                          {item.category}
                        </Badge>
                        <Badge variant={getSeverityBadge(item.severity)} size="sm">
                          {item.severity}
                        </Badge>
                        {item.isResearchNote && (
                          <Badge variant="emerald" size="sm">
                            Lab Research Note
                          </Badge>
                        )}
                      </div>

                      <span className="text-xs font-mono text-ink-muted">
                        {item.sourceTier}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold text-ink-primary font-display mb-2 leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-sm text-ink-secondary leading-relaxed mb-4 overflow-hidden break-words">
                      {item.summary}
                    </p>

                    <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
                      <button
                        onClick={() => setSelectedIssue(item.relatedIssueId)}
                        className="text-ink-secondary hover:text-accent-blue transition-colors text-left"
                      >
                        Linked issue:{' '}
                        <span className="font-medium text-ink-primary underline decoration-border underline-offset-2">
                          {getIssueTitle(item.relatedIssueId)}
                        </span>
                      </button>

                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-accent-blue hover:text-accent-blue-hover"
                      >
                        <span>Source: {item.sourceName}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Timeline pagination"
                    className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs"
                  >
                    <button
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage <= 1}
                      className="px-3.5 py-2 rounded-md border border-border bg-background-surface text-ink-primary hover:border-border-strong disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5 font-mono">
                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          aria-current={page === safePage ? 'page' : undefined}
                          className={`w-8 h-8 rounded-md border text-xs font-medium transition-colors ${
                            page === safePage
                              ? 'bg-indigo-500 text-white border-indigo-500'
                              : 'bg-background-surface border-border text-ink-secondary hover:text-ink-primary hover:border-border-strong'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage >= totalPages}
                      className="px-3.5 py-2 rounded-md border border-border bg-background-surface text-ink-primary hover:border-border-strong disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            )}
          </>
        ) : (
          /* Incident-to-Eval Registry */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {safetyIssues.map((issue) => {
              const stats = issueCounts[issue.id] || { count: 0, latestDate: null };
              return (
                <div
                  key={issue.id}
                  className="news-anim-card bg-background-surface/85 backdrop-blur-sm border border-border rounded-lg p-6 flex flex-col justify-between transition-all duration-150 hover:border-border-strong hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <Badge
                        variant={issue.status === 'Active Research' ? 'emerald' : 'blue'}
                        size="sm"
                      >
                        {issue.status}
                      </Badge>
                      <span className="text-xs font-mono text-ink-muted">
                        {issue.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-semibold text-ink-primary font-display mb-2">
                      {issue.title}
                    </h2>

                    <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                      {issue.description}
                    </p>

                    <div className="bg-background/80 border border-border rounded-md p-3.5 mb-5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-primary mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-teal" />
                        <span>Reproducible eval check</span>
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {issue.evalCheck}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                    <div className="font-mono text-ink-muted">
                      {stats.count} linked {stats.count === 1 ? 'entry' : 'entries'}
                      {stats.latestDate ? ` · Latest: ${stats.latestDate}` : ''}
                    </div>
                    <button
                      onClick={() => {
                        setSelectedIssue(issue.id);
                        setActiveTab('timeline');
                      }}
                      className="font-medium text-accent-blue hover:text-accent-blue-hover"
                    >
                      View dated incidents
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
