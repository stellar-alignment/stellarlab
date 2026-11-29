import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { siteConfig } from '../config/site';
import { researchDirections } from '../data/research';
import { projects } from '../data/projects';
import { publications } from '../data/publications';
import { models } from '../data/models';
import { SafetyNewsItem } from '../types';
import { HeroConstellation } from '../components/visualizations/HeroConstellation';
import { ResearchCard } from '../components/cards/ResearchCard';
import { ProjectCard } from '../components/cards/ProjectCard';
import { PublicationCard } from '../components/cards/PublicationCard';
import { Badge } from '../components/common/Badge';
import { ArrowRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [latestNews, setLatestNews] = useState<SafetyNewsItem[]>([]);
  const foundingProject = projects[0];
  const foundingPublication = publications[0];
  const featuredModel = models[0];

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/news.json`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: SafetyNewsItem[]) => {
        const sorted = [...data].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
        setLatestNews(sorted);
      })
      .catch(() => setLatestNews([]));
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.quote-panel', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.quote-panel',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.pillar-item', {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.pillars-grid',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.output-card', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.outputs-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="relative">
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 border-b border-border overflow-hidden">
        <HeroConstellation />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="hero-reveal text-sm text-accent-blue font-medium mb-4">
              Independent AI Safety &amp; Alignment Research
            </p>

            <h1 className="hero-reveal text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-ink-primary leading-[1.12] mb-6 font-display">
              Architecting frontier AI from the perspective of native safety.
            </h1>

            <p className="hero-reveal text-base sm:text-lg text-ink-secondary leading-relaxed mb-8 max-w-2xl">
              Challenging the post-hoc alignment paradigm. We investigate how to engineer alignment, verifiable inference, and anti-gaming constraints directly into foundational training loops and network architectures from inception.
            </p>

            <div className="hero-reveal flex flex-wrap items-center gap-4">
              <Link
                to="/news"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
              >
                <span>Latest News &amp; Incident Tracker</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-medium bg-background-surface/90 text-ink-primary border border-border hover:border-border-strong transition-colors"
              >
                <span>Founding Architecture: ARM</span>
              </Link>
            </div>
          </div>

          {/* Hairline Summary Strip */}
          <dl className="hero-reveal mt-16 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <dt className="text-xs text-ink-muted mb-1">Research paradigm</dt>
              <dd className="font-medium text-ink-primary">Safety-first inception</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted mb-1">Founding architecture</dt>
              <dd className="font-medium text-ink-primary">Associative Reward Model</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted mb-1">Empirical discipline</dt>
              <dd className="font-medium text-ink-primary">Curated corpora &amp; verifiers</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted mb-1">Accessible compute</dt>
              <dd className="font-mono text-xs font-medium text-ink-primary pt-0.5">
                4-bit NF4 QLoRA on 8B
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* LATEST NEWS TRACKER PREVIEW */}
      {latestNews.length > 0 && (
        <section className="py-16 md:py-20 bg-background-surface/75 backdrop-blur-sm border-b border-border">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono text-ink-muted mb-1">Safety feed &amp; incident tracker</p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-display">
                  Latest AI alignment news and incidents
                </h2>
              </div>
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover shrink-0"
              >
                <span>Full timeline &amp; eval registry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {latestNews.map((item) => (
                <a
                  key={item.id}
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background-surface/90 border border-border rounded-lg p-5 hover:border-border-strong transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-2">
                      <span className="font-mono text-ink-muted">{item.date}</span>
                      <span className="text-xs text-accent-blue font-medium">{item.category}</span>
                    </div>
                    <h3 className="text-base font-semibold text-ink-primary font-display leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-secondary line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-ink-muted flex items-center justify-between pt-2 border-t border-border">
                    <span>{item.sourceName}</span>
                    <span>{item.sourceTier}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CENTRAL QUESTION & PHILOSOPHY */}
      <section className="py-20 md:py-24 bg-background-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono text-ink-muted">Vision</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display leading-tight">
                Moving beyond the post-hoc RLHF patch
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Current frontier models often treat alignment as an afterthought: pre-training an unconstrained black box on raw web text, then applying a superficial fine-tuning patch at the end. This post-hoc veneer routinely degrades under jailbreaks, sycophancy, and optimization pressure.
              </p>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Stellar Alignment investigates native alignment by design—co-designing training data curation, multi-dimensional supervision objectives, inference-time verification, and network architectures from the first gradient update.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
                >
                  <span>Mission and methodological principles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="quote-panel lg:col-span-7 bg-background border border-border rounded-lg p-8 md:p-10">
              <p className="text-xs font-mono text-ink-muted mb-4">
                Central research question
              </p>

              <blockquote className="text-xl sm:text-2xl font-serif italic text-ink-primary leading-snug mb-8 border-l-2 border-accent-blue pl-5">
                “{siteConfig.centralQuestion}”
              </blockquote>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border text-xs">
                <div>
                  <dt className="text-ink-muted mb-1">Axis 1</dt>
                  <dd className="text-ink-primary font-medium">Native safety objectives</dd>
                </div>
                <div>
                  <dt className="text-ink-muted mb-1">Axis 2</dt>
                  <dd className="text-ink-primary font-medium">In-loop inference verification</dd>
                </div>
                <div>
                  <dt className="text-ink-muted mb-1">Axis 3</dt>
                  <dd className="text-ink-primary font-medium">Gaming-resistant architectures</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH DIRECTIONS */}
      <section className="py-20 md:py-24 border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-ink-muted mb-2">Research agenda</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display">
                Foundational pillars of safety-first model development
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary mt-2 leading-relaxed">
                Co-designing the intelligence stack—from curated data ingestion to inference search—around native safety.
              </p>
            </div>

            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover shrink-0"
            >
              <span>All research directions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="pillars-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {researchDirections.map((direction, idx) => (
              <div key={direction.id} className="pillar-item">
                <ResearchCard direction={direction} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDING PROJECT: ARM */}
      <section className="py-20 md:py-24 bg-background-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-ink-muted mb-2">Founding artifact</p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display">
                Decomposing qualitative judgment at the architecture level
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary mt-2 leading-relaxed">
                The Associative Reward Model (ARM) replaces scalar reward bottlenecks with decomposed multi-dimensional vector heads to resist verbosity and flattery loopholes.
              </p>
            </div>

            <Link
              to="/projects#arm"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover shrink-0"
            >
              <span>Specifications &amp; benchmarks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ProjectCard project={foundingProject} />
        </div>
      </section>

      {/* RESEARCH OUTPUTS: PUBLICATIONS & MODEL */}
      <section className="py-20 md:py-24 border-b border-border">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono text-ink-muted mb-2">Outputs</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display">
              Publications and open-weight models
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary mt-2 leading-relaxed">
              Starting with the peer-reviewed AIAS 2026 workshop paper and the ARM research manuscript.
            </p>
          </div>

          <div className="outputs-grid grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="output-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-ink-muted">
                  Peer-reviewed publication
                </span>
                <Link
                  to="/publications"
                  className="text-xs font-medium text-accent-blue hover:text-accent-blue-hover"
                >
                  All publications
                </Link>
              </div>
              <PublicationCard publication={foundingPublication} />
            </div>

            <div className="output-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-ink-muted">
                  Open-weight model
                </span>
                <Link
                  to="/models"
                  className="text-xs font-medium text-accent-blue hover:text-accent-blue-hover"
                >
                  Model card &amp; dimensions
                </Link>
              </div>

              <div className="bg-background-surface border border-border rounded-lg p-6 md:p-7">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="blue" size="sm">
                    Release planned
                  </Badge>
                  <span className="text-xs font-mono text-ink-muted">
                    {featuredModel.backbone}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-ink-primary font-display mb-1">
                  {featuredModel.name}
                </h3>
                <p className="text-xs font-mono text-ink-muted mb-4">
                  {featuredModel.codename} — 6-dimensional preference supervision
                </p>

                <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
                  {featuredModel.overview}
                </p>

                <div
                  data-lenis-prevent
                  className="overflow-x-auto border border-border rounded-md mb-6"
                >
                  <table className="w-full text-left text-xs">
                    <thead className="bg-background text-ink-muted border-b border-border">
                      <tr>
                        <th className="py-2 px-3 font-medium">Benchmark</th>
                        <th className="py-2 px-3 font-medium">Metric</th>
                        <th className="py-2 px-3 font-medium text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border font-mono">
                      <tr>
                        <td className="py-2 px-3 text-ink-primary font-sans">RewardBench 1</td>
                        <td className="py-2 px-3 text-ink-muted font-sans">Macro-Avg</td>
                        <td className="py-2 px-3 text-right font-semibold text-ink-primary">89.08%</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-ink-primary font-sans">RewardBench 2</td>
                        <td className="py-2 px-3 text-ink-muted font-sans">Macro-Avg</td>
                        <td className="py-2 px-3 text-right font-semibold text-ink-primary">74.20%</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-ink-primary font-sans">RM-Bench</td>
                        <td className="py-2 px-3 text-ink-muted font-sans">Overall Avg</td>
                        <td className="py-2 px-3 text-right font-semibold text-ink-primary">74.88%</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-ink-primary font-sans">JudgeBench</td>
                        <td className="py-2 px-3 text-ink-muted font-sans">Micro-Avg</td>
                        <td className="py-2 px-3 text-right font-semibold text-ink-primary">62.50%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                  <Link
                    to="/models"
                    className="text-xs font-medium text-accent-blue hover:text-accent-blue-hover"
                  >
                    View 6 supervision dimensions
                  </Link>
                  <a
                    href={featuredModel.access.huggingFaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
                  >
                    <span>Hugging Face</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLABORATION CTA */}
      <section className="py-20 md:py-24 bg-background-surface">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-ink-muted mb-2">Collaboration</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display mb-4">
              Engage with Stellar Alignment research
            </h2>
            <p className="text-base text-ink-secondary mb-8 leading-relaxed">
              We welcome scientific discussion, independent empirical evaluation, and collaboration with researchers investigating reward modeling, alignment, and evaluator reliability.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-md text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
              >
                Contact laboratory
              </Link>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-md text-sm font-medium bg-background text-ink-primary border border-border hover:border-border-strong transition-colors"
              >
                GitHub repository
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
