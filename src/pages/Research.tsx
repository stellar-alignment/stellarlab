import React from 'react';
import { researchDirections } from '../data/research';
import { BestOfNSimulator } from '../components/visualizations/BestOfNSimulator';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Research: React.FC = () => {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-ink-muted mb-2">Scientific program</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Research directions and empirical agendas
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Stellar Alignment investigates native alignment, curated data pipelines, inference-time verification, and the phase boundaries of optimization pressure.
          </p>
        </div>

        {/* Quick Nav Anchors */}
        <div className="flex flex-wrap gap-2 pb-10 mb-14 border-b border-border text-xs">
          <span className="text-ink-muted self-center mr-1">Jump to:</span>
          {researchDirections.map((dir) => (
            <a
              key={dir.id}
              href={`#${dir.slug}`}
              className="px-3 py-1.5 rounded-md bg-background-surface border border-border hover:border-border-strong text-ink-secondary hover:text-ink-primary transition-colors"
            >
              {dir.title}
            </a>
          ))}
        </div>

        {/* Detailed Directions */}
        <div className="space-y-16">
          {researchDirections.map((direction, index) => (
            <section
              key={direction.id}
              id={direction.slug}
              className="scroll-mt-24 bg-background-surface border border-border rounded-lg p-6 sm:p-8 md:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs font-mono text-ink-muted block mb-1">
                    Program 0{index + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-display">
                    {direction.title}
                  </h2>
                </div>
                <span className="text-xs font-mono text-accent-teal bg-teal-500/15 border border-teal-500/30 px-2.5 py-0.5 rounded-md">
                  Active investigation
                </span>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-8 max-w-3xl">
                {direction.fullDescription}
              </p>

              {direction.distinctionNote && (
                <div className="mb-8 p-4 rounded-md bg-amber-500/15 border border-amber-500/30 text-xs sm:text-sm text-amber-200 leading-relaxed flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block mb-0.5">
                      Scientific distinction
                    </strong>
                    {direction.distinctionNote}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-background p-5 rounded-md border border-border">
                  <h3 className="text-xs font-semibold text-ink-primary mb-3">
                    Key research themes
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                    {direction.keyThemes.map((theme, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent-blue mt-0.5">—</span>
                        <span>{theme}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-background p-5 rounded-md border border-border">
                  <h3 className="text-xs font-semibold text-ink-primary mb-3">
                    Target research questions
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-ink-secondary">
                    {direction.coreQuestions.map((q, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-ink-muted mt-0.5">•</span>
                        <span className="italic font-serif text-ink-primary">“{q}”</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-border">
                <h3 className="text-xs font-semibold text-ink-primary mb-3">
                  Empirical methodologies
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-ink-secondary">
                  {direction.methodologies.map((m, i) => (
                    <li key={i} className="p-3 rounded-md bg-background border border-border">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        {/* Interactive Best-of-N Simulator */}
        <div className="mt-20">
          <BestOfNSimulator />
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
          >
            <span>Founding project: Associative Reward Model (ARM)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/publications"
            className="text-sm font-medium text-ink-secondary hover:text-ink-primary"
          >
            Publications portfolio
          </Link>
        </div>
      </div>
    </div>
  );
};
