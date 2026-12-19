import { useEffect } from 'react';
import { Code2, ExternalLink, Github, Server, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060E]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1222] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#E4E2F0] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-12">
          <p className="font-mono text-xs text-[#A78BFA]">
            {project.categoryLabel} · {project.subtitle}
          </p>
          <h3
            id="project-modal-title"
            className="mt-1.5 font-serif-heading text-2xl sm:text-3xl font-semibold text-[#F5F5FA]"
          >
            {project.name}
          </h3>
        </div>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D8D7E8]">
          {project.description}
        </p>

        {project.pipelineSteps.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-xs text-[#A78BFA] mb-3">
              System Architecture &amp; Pipeline
            </h4>
            <div className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.09] bg-[#080B16]">
              {project.pipelineSteps.map((step, index) => (
                <div key={step.label} className="px-4 py-3 flex items-start gap-3">
                  <span className="font-mono text-xs text-[#A78BFA] pt-0.5 tabular-nums">
                    0{index + 1}.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5FA]">{step.label}</p>
                    <p className="text-xs text-[#9E9DB8] mt-0.5">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 border-t border-white/[0.08] pt-4">
          <p className="font-mono text-[11px] text-[#9E9DB8] mb-1.5">Technology Stack</p>
          <p className="font-mono text-xs sm:text-sm text-[#C4B5FD] leading-relaxed">
            {project.technologies.join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-5">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F5FA] hover:border-[#A78BFA]/50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            <Github className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>GitHub Repository</span>
          </a>
          {project.frontendUrl && (
            <a
              href={project.frontendUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4C2D6] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Frontend</span>
            </a>
          )}
          {project.backendUrl && (
            <a
              href={project.backendUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4C2D6] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Server className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Backend</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
