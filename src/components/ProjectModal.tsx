import { useEffect, useState } from 'react';
import { Code2, ExternalLink, Github, Server, X } from 'lucide-react';
import { PinnedProject } from '../data/portfolioData';
import { CharacterAvatar } from './CharacterAvatar';

interface ProjectModalProps {
  project: PinnedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedAgentIdx, setSelectedAgentIdx] = useState(0);

  useEffect(() => {
    setSelectedAgentIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const agents = project.agents ?? [];
  const activeAgent = agents[selectedAgentIdx] ?? agents[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040510]/80 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C4B5FD]/25 bg-[#0C0F28] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E9D5FF] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-10">
          <div className="shrink-0">
            <CharacterAvatar poseId={project.poseId} size="sm" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#F472B6]">
              Pinned GitHub Repository · {project.subtitle}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-serif-heading text-2xl sm:text-3xl font-bold text-[#F5F3FF]"
            >
              {project.name}
            </h3>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#C4B5FD]/90">{project.description}</p>

        {/* Five Specialized Agents (from AgentFlow README) */}
        {agents.length > 0 && activeAgent && (
          <div className="mt-7 border-t border-white/10 pt-6">
            <h4 className="text-sm font-semibold text-[#F5F3FF]">
              Multi-Agent Workflow ({agents.length} Specialized Agents)
            </h4>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {agents.map((agent, idx) => {
                const selected = idx === selectedAgentIdx;
                return (
                  <button
                    key={agent.name}
                    type="button"
                    onClick={() => setSelectedAgentIdx(idx)}
                    className={`rounded-xl border p-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] ${
                      selected
                        ? 'border-[#F472B6] bg-[#F472B6]/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-[#C4B5FD]/80 hover:border-[#C4B5FD]/35'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#A78BFA] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="mt-0.5 text-xs font-semibold text-[#F5F3FF]">{agent.name}</p>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-[#07091A] p-4">
              <p className="text-xs font-medium text-[#F472B6]">{activeAgent.name} Agent</p>
              <p className="mt-1 text-sm text-[#E9D5FF]">{activeAgent.responsibility}</p>
            </div>
          </div>
        )}

        {/* Technologies */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <h4 className="text-xs font-medium text-[#A78BFA]">Technologies</h4>
          <p className="mt-1.5 font-mono text-xs text-[#E9D5FF] leading-relaxed">
            {project.technologies.join(' · ')}
          </p>
        </div>

        {/* Authentic Repository & Live Links */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          {project.frontendUrl && (
            <a
              href={project.frontendUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#F5F3FF] hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
            >
              <Code2 className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
              <span>Frontend Source Code</span>
            </a>
          )}

          {project.backendUrl && (
            <a
              href={project.backendUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#F5F3FF] hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
            >
              <Server className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Backend Source Code</span>
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#E9D5FF] hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>
    </div>
  );
}
