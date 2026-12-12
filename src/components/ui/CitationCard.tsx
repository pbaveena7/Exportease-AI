import React from 'react';
import { BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface CitationCardProps {
  authority: string;
  reference: string;
  title: string;
  excerpt: string;
  url?: string;
  relevanceScore?: number;
  className?: string;
}

export const CitationCard: React.FC<CitationCardProps> = ({
  authority,
  reference,
  title,
  excerpt,
  url,
  relevanceScore,
  className,
}) => {
  return (
    <div
      className={cn(
        'p-3.5 rounded-xl border border-medium bg-surface-elevated/80 backdrop-blur-md hover:border-brand-500/40 transition-all text-xs',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-1.5 font-bold text-brand-400">
          <BookOpen size={14} className="shrink-0" />
          <span>{authority}</span>
          <span className="text-muted">•</span>
          <span className="text-muted font-mono text-[11px]">{reference}</span>
        </div>
        {relevanceScore !== undefined && (
          <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 font-semibold border border-brand-500/20">
            <ShieldCheck size={12} />
            {Math.round(relevanceScore * 100)}% Match
          </span>
        )}
      </div>
      <h6 className="font-semibold text-primary mb-1 leading-snug">{title}</h6>
      <p className="text-muted italic bg-surface/60 p-2 rounded-lg border border-subtle text-[11px] mb-2 leading-relaxed">
        "{excerpt}"
      </p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 font-medium"
        >
          <span>View Verified Document</span>
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
};
