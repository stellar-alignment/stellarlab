import React from 'react';
import { ModelRelease } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ModelCardProps {
  model: ModelRelease;
}

export const ModelCard: React.FC<ModelCardProps> = ({ model }) => {
  return (
    <Card className="p-6 md:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue" size="sm">
              {model.status}
            </Badge>
            <Badge variant="emerald" size="sm">
              Model available
            </Badge>
          </div>
          <span className="text-xs font-mono text-ink-muted">
            {model.backbone}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-semibold text-ink-primary mb-1.5 font-display">
          {model.name}
        </h3>

        <p className="text-xs font-mono text-ink-muted mb-4">
          {model.tagline}
        </p>

        <p className="text-sm text-ink-secondary leading-relaxed mb-6 max-w-3xl">
          {model.overview}
        </p>

        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6 text-xs border-t border-b border-border py-4">
          <div>
            <dt className="text-ink-muted mb-0.5">Backbone</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.architectureDetails.backbone}</dd>
          </div>
          <div>
            <dt className="text-ink-muted mb-0.5">Quantization</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.architectureDetails.quantization}</dd>
          </div>
          <div>
            <dt className="text-ink-muted mb-0.5">Hardware</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.architectureDetails.hardware}</dd>
          </div>
          <div>
            <dt className="text-ink-muted mb-0.5">Fine-tuning</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.architectureDetails.finetuning}</dd>
          </div>
          <div>
            <dt className="text-ink-muted mb-0.5">Preference pairs</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.architectureDetails.preferencePairs.toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-ink-muted mb-0.5">License</dt>
            <dd className="text-ink-primary font-mono font-medium">{model.access.license}</dd>
          </div>
        </dl>

        <div className="mb-6">
          <div className="text-xs text-ink-muted mb-2">
            Six supervision dimensions
          </div>
          <div className="flex flex-wrap gap-1.5">
            {model.supervisionDimensions.map((dim) => (
              <Badge key={dim.name} variant="slate" size="sm">
                {dim.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/models"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
        >
          <span>Architecture and benchmarks</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        <a
          href={model.access.huggingFaceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-colors"
        >
          <span>Model weights on Hugging Face</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </Card>
  );
};
