import React from 'react';
import { models } from '../data/models';
import { Badge } from '../components/common/Badge';
import { ArmArchitectureDiagram } from '../components/visualizations/ArmArchitectureDiagram';
import { BenchmarkBarChart } from '../components/visualizations/BenchmarkBarChart';
import { Github, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';

export const Models: React.FC = () => {
  const armModel = models[0];

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-ink-muted mb-2">Open research artifacts</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Models and open-source research
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Public releases of standalone reward model checkpoints, evaluation codebases, and training configurations from Stellar Alignment.
          </p>
        </div>

        {/* Featured Model */}
        <div className="bg-background-surface border border-border rounded-lg p-6 sm:p-8 md:p-10 mb-14">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="blue" size="sm">
                  {armModel.status}
                </Badge>
                <Badge variant="emerald" size="sm">
                  {armModel.access.checkpointType}
                </Badge>
              </div>

              <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary font-display mb-1.5">
                {armModel.name}
              </h2>

              <p className="text-xs font-mono text-ink-muted">
                {armModel.codename} · Foundation: {armModel.backbone}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={armModel.access.huggingFaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
              >
                <span>Hugging Face</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/pradeep-016/stellar-sar-lab"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium bg-background border border-border hover:border-border-strong text-ink-primary transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source code</span>
              </a>
            </div>
          </div>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-3xl mb-8">
            {armModel.overview}
          </p>

          {/* Architecture Specifications */}
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs border-t border-b border-border py-5 mb-10">
            <div>
              <dt className="text-ink-muted mb-0.5">Backbone</dt>
              <dd className="text-ink-primary font-mono font-semibold">{armModel.architectureDetails.backbone}</dd>
            </div>
            <div>
              <dt className="text-ink-muted mb-0.5">Quantization</dt>
              <dd className="text-ink-primary font-mono font-semibold">4-bit NormalFloat</dd>
            </div>
            <div>
              <dt className="text-ink-muted mb-0.5">Fine-tuning</dt>
              <dd className="text-ink-primary font-mono font-semibold">{armModel.architectureDetails.finetuning}</dd>
            </div>
            <div>
              <dt className="text-ink-muted mb-0.5">Hardware</dt>
              <dd className="text-ink-primary font-mono font-semibold">Dual NVIDIA T4</dd>
            </div>
            <div>
              <dt className="text-ink-muted mb-0.5">Pairs corpus</dt>
              <dd className="text-ink-primary font-mono font-semibold">{armModel.architectureDetails.preferencePairs.toLocaleString()}</dd>
            </div>
            <div>
              <dt className="text-ink-muted mb-0.5">Checkpoint</dt>
              <dd className="text-accent-teal font-mono font-semibold">Model available</dd>
            </div>
          </dl>

          {/* Curation & Anti-Shortcut Pipeline */}
          <div>
            <h3 className="text-sm font-semibold text-ink-primary mb-2">
              5-stage curation and anti-shortcut pipeline
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary mb-5 leading-relaxed max-w-3xl">
              Standard preference corpora suffer from stylistic heuristics that reward models exploit. The ARM training reservoir was filtered through an upstream protocol to engineer robustness before training:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-background p-4 rounded-md border border-border">
                <div className="text-xs font-mono font-semibold text-ink-primary mb-1.5">
                  1. Sanitization protocol
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Stripping calculator scratchpad tags (<code className="font-mono text-ink-primary">&lt;&lt;...&gt;&gt;</code>) and explicit cheat strings from math problems to prevent token-level heuristic shortcuts.
                </p>
              </div>

              <div className="bg-background p-4 rounded-md border border-border">
                <div className="text-xs font-mono font-semibold text-ink-primary mb-1.5">
                  2. Zero-leakage hash audit
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Cryptographic SHA-256 prompt deduplication across all training pairs against RewardBench, RM-Bench, and JudgeBench prompt sets, confirming zero train-test contamination.
                </p>
              </div>

              <div className="bg-background p-4 rounded-md border border-border">
                <div className="text-xs font-mono font-semibold text-ink-primary mb-1.5">
                  3. Adversarial mutation engine
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Synthetic hard-negative generation using <code className="font-mono text-ink-primary">VERBOSE_TEMPLATES</code>—pairing verbose rejected responses with concise factual chosen responses (yielding 65.51% on RM-Bench Hard style-traps and 74.88% overall).
                </p>
              </div>

              <div className="bg-background p-4 rounded-md border border-border">
                <div className="text-xs font-mono font-semibold text-ink-primary mb-1.5">
                  4. Regime length balance
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Continuous telemetry monitoring chosen-to-rejected length ratios (<code className="font-mono text-ink-primary">C/R</code>) across 7 task regimes (reasoning, safety, code, chat, creative, factual, formatting) to eliminate systematic length shortcuts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="mb-14">
          <ArmArchitectureDiagram />
        </div>

        {/* Benchmarks */}
        <div className="mb-14">
          <BenchmarkBarChart />
        </div>

        {/* Supervision Dimensions */}
        <div className="bg-background-surface border border-border rounded-lg p-6 sm:p-8 md:p-10 mb-14">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono text-ink-muted mb-1">Decomposed supervision</p>
            <h3 className="text-2xl sm:text-3xl font-semibold text-ink-primary font-display">
              Six explicit evaluation dimensions
            </h3>
            <p className="text-sm text-ink-secondary mt-2">
              Supervising individual dimensions rather than a single aggregated scalar limits opportunistic gaming of stylistic features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {armModel.supervisionDimensions.map((dim, i) => (
              <div
                key={dim.name}
                className="bg-background border border-border rounded-md p-5"
              >
                <div className="text-xs font-mono font-semibold text-accent-blue mb-2">
                  0{i + 1}. {dim.name}
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed mb-3">
                  {dim.description}
                </p>
                <div className="pt-3 border-t border-border text-xs text-ink-secondary">
                  <span className="text-ink-primary font-medium block mb-0.5">
                    Mitigation target
                  </span>
                  {dim.importance}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications & Limitations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          <div className="bg-background-surface p-6 sm:p-7 rounded-lg border border-border">
            <h3 className="text-sm font-semibold text-ink-primary mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent-teal" />
              <span>Intended research applications</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ink-secondary">
              {armModel.intendedApplications.map((app, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-accent-teal mt-0.5">—</span>
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-background-surface p-6 sm:p-7 rounded-lg border border-border">
            <h3 className="text-sm font-semibold text-ink-primary mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>Explicit limitations</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ink-secondary">
              {armModel.limitations.map((lim, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">—</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-background-surface border border-border rounded-lg p-6">
          <div className="text-xs font-mono font-semibold text-ink-primary mb-1.5">
            Evaluation protocol and epistemic status
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Evaluations conducted using official open-source harnesses with deterministic greedy decoding (temperature=0.0). Public PR for inclusion in the official AllenAI leaderboard is currently under review.
          </p>
        </div>
      </div>
    </div>
  );
};
