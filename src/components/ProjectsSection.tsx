import { ArrowUpRight, Code2, ExternalLink, Github, Layers, Server } from 'lucide-react';
import { PINNED_PROJECTS, PinnedProject, PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';
import { SectionLayout } from './SectionLayout';

interface ProjectsSectionProps {
  onSelectProject: (project: PinnedProject) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <SectionLayout id="projects" poseId="laptop">
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#F472B6]">
              Pinned GitHub Repository · @{PROFILE.githubUsername}
            </p>
            <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
              Featured Projects
            </h2>
          </div>

          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
          >
            <Github className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
            <span>All Repositories</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="space-y-5">
          {PINNED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-[#C4B5FD]/25 bg-gradient-to-br from-[#131138]/85 via-[#0C0F29]/85 to-[#090B20]/90 backdrop-blur-md p-6 sm:p-7 transition-all duration-200 hover:border-[#F472B6]/50 hover:shadow-[0_12px_40px_rgba(124,58,237,0.16)] space-y-5"
            >
              <div>
                <p className="text-xs font-medium text-[#F472B6]">
                  Pinned on GitHub · {project.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F3FF]">
                  {project.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#C4B5FD]/90">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-[#A78BFA] mb-1.5">Technologies</p>
                <p className="font-mono text-xs sm:text-sm text-[#E9D5FF] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              {/* Separate Authentic Links */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {project.liveDemoUrl && (
                  <MagneticWrapper strength={0.18}>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  </MagneticWrapper>
                )}

                {project.frontendUrl && (
                  <a
                    href={project.frontendUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#C4B5FD]/25 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F3FF] transition-colors hover:border-[#F472B6]/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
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
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#C4B5FD]/25 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F3FF] transition-colors hover:border-[#F472B6]/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                  >
                    <Server className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                    <span>Backend Source Code</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#E9D5FF] transition-colors hover:border-[#C4B5FD]/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>

                {project.agents && project.agents.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4B5FD] hover:border-[#F472B6]/40 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
                    <span>Architecture</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
