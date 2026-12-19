import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Server,
} from 'lucide-react';
import {
  PROFILE,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption = 'all' | ProjectCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ai-agents', label: 'AI & Agents' },
  { id: 'security-systems', label: 'Security & Tooling' },
  { id: 'data-science', label: 'Data Science' },
];

function ArchitecturePanel({ project }: { project: ProjectItem }) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#090D1A] p-6 sm:p-7">
      <div className="flex items-center justify-between gap-2 text-xs text-[#9E9DB8]">
        <span className="font-mono text-[#A78BFA]">System Architecture</span>
        <span className="font-mono tabular-nums text-[11px]">
          {project.pipelineSteps.length} Stages
        </span>
      </div>

      {/* Crisp Editorial Pipeline Diagram */}
      <ol className="my-6 space-y-2.5">
        {project.pipelineSteps.map((step, index) => (
          <li
            key={step.label}
            className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0F1528] px-3.5 py-2.5"
          >
            <span className="font-mono text-xs text-[#A78BFA] tabular-nums pt-0.5 shrink-0">
              0{index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#F5F5FA]">{step.label}</p>
              <p className="text-xs text-[#9E9DB8] truncate">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="border-t border-white/[0.07] pt-3.5 text-xs leading-relaxed text-[#9E9DB8]">
        {project.architectureSummary}
      </p>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featuredProjects = visibleProjects.filter((p) => p.featured);
  const secondaryProjects = visibleProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
              03 · Selected Engineering Work
            </p>
            <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
              Featured Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9E9DB8]">
              Verified software engineering, AI agent orchestration, static security analysis, and machine learning repositories from GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0F1E] p-1"
            >
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                      active
                        ? 'bg-[#8B5CF6] text-white'
                        : 'text-[#9E9DB8] hover:text-[#F5F5FA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Github className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>All Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Flagship Projects Showcase (AgentFlow & PR Guardian) */}
        {featuredProjects.length > 0 && (
          <div className="mt-10 space-y-6">
            {featuredProjects.map((project, idx) => {
              const diagramOnRight = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  data-cursor="project"
                  className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1222] transition-colors duration-150 hover:border-[#A78BFA]/40"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-5 border-b lg:border-b-0 border-white/[0.08] ${
                        diagramOnRight ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      }`}
                    >
                      <ArchitecturePanel project={project} />
                    </div>

                    <div
                      className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
                        diagramOnRight ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div>
                          <p className="font-mono text-xs text-[#A78BFA]">
                            {project.categoryLabel} · {project.subtitle}
                          </p>
                          <h3 className="mt-2 font-serif-heading text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5FA]">
                            {project.name}
                          </h3>
                        </div>

                        <p className="text-sm sm:text-[15px] leading-[1.7] text-[#D8D7E8]">
                          {project.description}
                        </p>

                        <ul className="space-y-1.5 border-t border-white/[0.07] pt-4 text-xs sm:text-[13px] text-[#9E9DB8]">
                          {project.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 rounded-full bg-[#A78BFA] shrink-0"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="border-t border-white/[0.07] pt-4">
                          <p className="font-mono text-[11px] text-[#9E9DB8] mb-1.5">
                            Technology Stack
                          </p>
                          <p className="font-mono text-xs text-[#C4B5FD] leading-relaxed">
                            {project.technologies.join(' · ')}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/50 hover:bg-white/[0.07] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                        >
                          <Github className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                          <span>GitHub Repository</span>
                        </a>

                        {project.frontendUrl && (
                          <a
                            href={project.frontendUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4C2D6] transition-colors hover:border-[#A78BFA]/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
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
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4C2D6] transition-colors hover:border-[#A78BFA]/40 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                          >
                            <Server className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                            <span>Backend</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#C4B5FD] hover:text-white whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                        >
                          <Layers className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                          <span>Inspect Details</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Projects Grid (Credit Intelligence & GARUDA) */}
        {secondaryProjects.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                data-cursor="project"
                className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#0D1222] p-6 sm:p-7 transition-colors duration-150 hover:border-[#A78BFA]/40"
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-xs text-[#A78BFA]">
                      {project.categoryLabel}
                    </p>
                    <h3 className="mt-2 font-serif-heading text-xl sm:text-2xl font-semibold text-[#F5F5FA]">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9E9DB8]">{project.subtitle}</p>
                  </div>

                  <p className="text-sm leading-[1.7] text-[#D8D7E8]">
                    {project.description}
                  </p>

                  <div className="border-t border-white/[0.07] pt-3.5">
                    <p className="font-mono text-[11px] text-[#9E9DB8] mb-1">
                      Pipeline Modules
                    </p>
                    <p className="text-xs text-[#D8D7E8]">
                      {project.pipelineSteps.map((s) => s.label).join(' → ')}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.07] pt-3.5">
                    <p className="font-mono text-xs text-[#C4B5FD] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#F5F5FA] transition-colors hover:border-[#A78BFA]/50 hover:bg-white/[0.07] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  >
                    <Github className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  >
                    <span>Inspect Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
