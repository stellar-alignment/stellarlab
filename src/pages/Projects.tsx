import React from 'react';
import { projects } from '../data/projects';
import { Badge } from '../components/common/Badge';
import { ArmArchitectureDiagram } from '../components/visualizations/ArmArchitectureDiagram';
import { BenchmarkBarChart } from '../components/visualizations/BenchmarkBarChart';
import { Github, AlertCircle, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  const armProject = projects[0];

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-ink-muted mb-2">Research portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-ink-primary font-display leading-tight mb-5">
            Research projects
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Stellar Alignment’s empirical research program begins with our founding project investigating multi-dimensional preference supervision and decomposed reward representations.
          </p>
        </div>

        <section
          id="arm"
          className="scroll-mt-24 bg-background-surface border border-border rounded-lg p-6 sm:p-8 md:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue" size="sm">
                Founding research project
              </Badge>
              <Badge variant="emerald" size="sm">
                Model available
              </Badge>
            </div>
            <span className="text-xs font-mono text-ink-muted">
              {armProject.slug.toUpperCase()}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-semibold text-ink-primary mb-2 font-display leading-tight">
            {armProject.title}
          </h2>

          <p className="text-xs font-mono text-ink-muted mb-8">
            Qwen3-8B · 4-bit NF4 QLoRA · Dual NVIDIA T4 GPUs · 7,500 preference pairs
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed">
              <p>{armProject.overview}</p>
              <p>
                Scalar reward models frequently suffer from style-traps, sycophancy, and length bias because all behavioral criteria are collapsed into a single scalar value. ARM remedies this vulnerability by supervising six explicit dimensional heads and penalizing inconsistent preferences through consistency loss regularization.
              </p>
              <p>
                As Stellar Alignment’s inaugural research initiative, ARM establishes our empirical pipeline for training, checkpointing, and evaluating decomposed evaluators that resist single-axis gaming.
              </p>
            </div>

            <div className="lg:col-span-5 bg-background border border-border p-6 rounded-md flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-ink-muted mb-2">
                  Core research question
                </p>
                <blockquote className="text-base font-serif italic text-ink-primary leading-relaxed border-l-2 border-accent-blue pl-4">
                  “{armProject.researchQuestion}”
                </blockquote>
              </div>
              <div className="pt-4 border-t border-border text-xs font-mono text-ink-muted">
                6 explicit evaluation axes + consistency loss
              </div>
            </div>
          </div>

          <div className="mb-12">
            <ArmArchitectureDiagram />
          </div>

          <div className="mb-12">
            <BenchmarkBarChart />
          </div>

          {/* Technical Specifications */}
          <div className="bg-background p-6 rounded-md border border-border mb-8">
            <h3 className="text-xs font-semibold text-ink-primary mb-4">
              Architecture and training specifications
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {Object.entries(armProject.specifications || {}).map(([key, val]) => (
                <div key={key} className="bg-background-surface p-3 rounded-md border border-border">
                  <dt className="text-ink-muted mb-0.5">{key}</dt>
                  <dd className="text-ink-primary font-mono font-medium">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Methodology */}
          <div className="bg-background p-6 rounded-md border border-border mb-8">
            <h3 className="text-xs font-semibold text-ink-primary mb-4">
              Training methodology and infrastructure
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-ink-secondary">
              {armProject.methodology.map((m, i) => (
                <li key={i} className="flex items-start gap-2 bg-background-surface p-3 rounded-md border border-border">
                  <span className="text-accent-blue mt-0.5">—</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Limitations */}
          <div className="bg-background p-6 rounded-md border border-border mb-8">
            <h3 className="text-xs font-semibold text-ink-primary mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>Model scope and limitations</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary pl-5 list-disc">
              {armProject.limitations.map((lim, i) => (
                <li key={i}>{lim}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={armProject.links.huggingFace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
              >
                <span>Model weights on Hugging Face</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={armProject.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md font-medium bg-background border border-border hover:border-border-strong text-ink-primary transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub repository</span>
              </a>
            </div>
            <span className="font-mono text-ink-muted">Apache 2.0</span>
          </div>
        </section>
      </div>
    </div>
  );
};
