import React from 'react';
import { siteConfig } from '../config/site';
import { ResearchPipelineWorkflow } from '../components/visualizations/ResearchPipelineWorkflow';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  const principles = [
    {
      title: 'Independent task-level evaluation',
      desc: 'Ground-truth verification must never rely on circular self-evaluation by the model family being evaluated. We employ verifiable formal benchmarks to maintain an empirical baseline.',
    },
    {
      title: 'Controlled experimental design',
      desc: 'Every parameter—from temperature and prompt scaffolding to sampling budgets—is held under strict control to isolate evaluator variance from stochastic sampling noise.',
    },
    {
      title: 'Statistical rigor and significance',
      desc: 'Candidate selection across large budgets introduces multiple-testing hazards. We apply formal statistical comparisons and corrections before claiming performance shifts.',
    },
    {
      title: 'Transparent reporting and open checkpoints',
      desc: 'Scientific progress requires reproducibility. We publish evaluation scripts, exact hyperparameters, and open model checkpoints rather than un-auditable closed snapshots.',
    },
    {
      title: 'Explicit limitations and boundary conditions',
      desc: 'We state what our findings do not prove. Negative results, non-generalizable configurations, and specific generator-evaluator pairings are documented candidly.',
    },
    {
      title: 'Decoupling metrics from marketing',
      desc: 'We distinguish measurable empirical divergence from hyperbolic claims of universal model collapse, reporting benchmark scores without fabricated rankings.',
    },
  ];

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-ink-muted mb-2">About the laboratory</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            An independent initiative for empirical AI safety
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Stellar Alignment ({siteConfig.fullName}) investigates how learned objectives, reward models, and automated evaluators behave when subjected to optimization pressure.
          </p>
        </div>

        {/* Mission & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-7 bg-background-surface border border-border rounded-lg p-7 md:p-9 space-y-4">
            <p className="text-xs font-mono text-ink-muted">Scientific mission</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-display">
              Advancing empirical AI safety and alignment
            </h2>
            <div className="space-y-4 text-ink-secondary text-sm sm:text-base leading-relaxed">
              <p>
                As frontier artificial intelligence systems scale in capability, their post-training alignment, reinforcement learning, and inference-time search increasingly depend on learned evaluators—including outcome reward models, process verifiers, and automated judges.
              </p>
              <p>
                Our mission is to advance the empirical understanding of these evaluators: charting their failure boundaries, measuring Goodhart divergence under selection pressure, and developing multi-dimensional reward architectures capable of robust generalization.
              </p>
              <p>
                Stellar Alignment’s research begins with our founding project: the{' '}
                <strong className="text-ink-primary font-semibold">Associative Reward Model (ARM)</strong>. We operate as an independent research initiative, prioritizing empirical rigor, open-source models, and transparent evaluation protocols.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-background-surface border border-border rounded-lg p-7 md:p-9 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-ink-muted mb-2">Central research question</p>
              <h3 className="text-xl font-semibold text-ink-primary font-display mb-3">
                How reliable are learned objectives under optimization?
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Learned evaluators that appear well-calibrated on static test sets frequently degrade when models face optimization pressure. Understanding where and why objectives decouple from genuine task intent is the central empirical question guiding our work.
              </p>
            </div>

            <div className="p-4 rounded-md bg-background border border-border text-xs text-ink-secondary leading-relaxed">
              <span className="text-ink-primary font-semibold block mb-1">
                Institutional clarification
              </span>
              Stellar Alignment is a newly founded independent research initiative. Its institutional portfolio begins with the ARM project; prior independent research by the researcher was conducted separately.
            </div>
          </div>
        </div>

        {/* Methodological Principles */}
        <div className="mb-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-ink-muted mb-2">Standards and rigor</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display">
              Research philosophy and principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {principles.map((p) => (
              <div
                key={p.title}
                className="bg-background-surface border border-border rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-ink-primary font-display mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Visualization */}
        <div className="mb-20">
          <ResearchPipelineWorkflow />
        </div>

        {/* Open Questions & Collaboration */}
        <div className="mb-16 bg-background-surface border border-border rounded-lg p-7 md:p-9">
          <p className="text-xs font-mono text-ink-muted mb-2">Open questions</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-display mb-3">
            Active collaboration problems
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed mb-6 max-w-3xl">
            Scoped empirical questions where independent researchers and students can collaborate with Stellar Alignment on accessible compute.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-md bg-background border border-border">
              <div className="font-medium text-ink-primary mb-1">
                Multi-turn sycophancy auditing
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Measuring how scalar vs. decomposed evaluators behave when users push back across multi-turn conversations.
              </p>
            </div>
            <div className="p-4 rounded-md bg-background border border-border">
              <div className="font-medium text-ink-primary mb-1">
                Verifier drift on code synthesis
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Tracking where test-time search diverges from unit-test execution pass rates under Best-of-N scaling.
              </p>
            </div>
            <div className="p-4 rounded-md bg-background border border-border">
              <div className="font-medium text-ink-primary mb-1">
                Incident-to-eval test cases
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Mapping newly disclosed alignment and guardrail incidents into minimal, reproducible stress-test prompts.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
            >
              <span>Founding project: ARM</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
            >
              <span>Latest News &amp; Incident Registry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <Link
            to="/researcher"
            className="text-sm font-medium text-ink-secondary hover:text-ink-primary"
          >
            Researcher profile
          </Link>
        </div>
      </div>
    </div>
  );
};
