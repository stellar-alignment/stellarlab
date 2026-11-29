import React from 'react';
import { ResearchProject } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  project: ResearchProject;
  showFullDetails?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const isAccepted = project.statusType === 'accepted';

  return (
    <Card className="flex flex-col justify-between h-full p-6 md:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <Badge variant={isAccepted ? 'emerald' : 'blue'} size="sm">
            {project.status}
          </Badge>
          <span className="text-xs font-mono text-ink-muted">
            {project.id === 'evaluator-reliability-tts' ? 'Empirical study' : 'Model architecture'}
          </span>
        </div>

        <h3 className="text-2xl font-semibold text-ink-primary mb-3 font-display leading-snug">
          {project.title}
        </h3>

        <p className="text-sm text-ink-secondary leading-relaxed mb-6 max-w-3xl">
          {project.overview}
        </p>

        <blockquote className="bg-background border-l-2 border-accent-blue px-4 py-3 mb-6 text-sm italic text-ink-primary font-serif leading-relaxed">
          “{project.researchQuestion}”
        </blockquote>

        {project.empiricalFindings && (
          <div className="mb-6 p-4 rounded-md bg-background border border-border">
            {project.empiricalFindings.highlightMetric && (
              <div className="text-lg font-semibold font-mono text-ink-primary mb-1">
                {project.empiricalFindings.highlightMetric}
              </div>
            )}
            <p className="text-xs text-ink-secondary leading-relaxed">
              {project.empiricalFindings.summary}
            </p>
          </div>
        )}

        {project.specifications && (
          <dl className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs border-t border-b border-border py-4">
            {Object.entries(project.specifications)
              .slice(0, 4)
              .map(([key, value]) => (
                <div key={key}>
                  <dt className="text-ink-muted mb-0.5">{key}</dt>
                  <dd className="text-ink-primary font-mono font-medium truncate">{value}</dd>
                </div>
              ))}
          </dl>
        )}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/projects#${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-hover"
        >
          <span>Methodology and limitations</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        <div className="flex items-center gap-3">
          {project.links.huggingFace && (
            <a
              href={project.links.huggingFace}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-background border border-border hover:border-border-strong text-ink-primary transition-colors"
            >
              Hugging Face weights
            </a>
          )}
          {project.links.code && (
            <a
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md bg-background border border-border hover:border-border-strong text-ink-secondary hover:text-ink-primary transition-colors"
              aria-label="GitHub repository"
              title="GitHub repository"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
};
