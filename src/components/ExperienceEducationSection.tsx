import { Award, Briefcase, Eye, GraduationCap } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  EXPERIENCES,
  INITIAL_CERTIFICATIONS,
} from '../data/portfolioData';

export interface UploadedCertificateFile {
  name: string;
  dataUrl: string;
  mimeType: string;
}

interface ExperienceEducationSectionProps {
  uploadedCertificates: Record<string, UploadedCertificateFile>;
  onViewCertificate: (certId: string) => void;
}

export function ExperienceEducationSection({
  uploadedCertificates,
  onViewCertificate,
}: ExperienceEducationSectionProps) {
  return (
    <>
      {/* 04 · EXPERIENCE */}
      <section
        id="experience"
        className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
                04 · Practical Experience
              </p>
              <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
                Experience
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9E9DB8]">
                Applied industry simulation work in structured data analysis and forensic technology.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {EXPERIENCES.map((exp) => {
                const linkedCert = INITIAL_CERTIFICATIONS.find(
                  (c) => c.id === exp.certificateId
                );
                const uploadedCert = uploadedCertificates[exp.certificateId];
                const hasCert = Boolean(linkedCert?.imageSrc || uploadedCert);

                return (
                  <article
                    key={exp.id}
                    className="rounded-2xl border border-white/[0.09] bg-[#0D1222] p-6 sm:p-7 transition-colors duration-150 hover:border-[#A78BFA]/35"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#131A31] text-[#A78BFA]">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-mono text-xs text-[#A78BFA]">{exp.category}</p>
                          <h3 className="mt-1 font-serif-heading text-xl sm:text-2xl font-semibold text-[#F5F5FA]">
                            {exp.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#C4C2D6]">{exp.organization}</p>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-[#C4B5FD] tabular-nums whitespace-nowrap shrink-0 sm:pt-1">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-5 border-t border-white/[0.08] pt-4 text-sm sm:text-[15px] leading-[1.7] text-[#D8D7E8]">
                      {exp.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#9E9DB8]">
                      {exp.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-[#A78BFA] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                      {hasCert && (
                        <button
                          type="button"
                          onClick={() => onViewCertificate(exp.certificateId)}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      )}

                      <a
                        href="#certifications"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4C2D6] hover:border-[#A78BFA]/40 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                      >
                        <Award className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                        <span>All Credentials</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 05 · EDUCATION */}
      <section
        id="education"
        className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
                05 · Academic Record
              </p>
              <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
                Education
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9E9DB8]">
                Computer science engineering degree track and prior academic milestones.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <article
                    key={edu.id}
                    className="py-6 first:pt-5 last:pb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          idx === 0
                            ? 'border-[#A78BFA]/45 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                            : 'border-white/10 bg-[#0D1222] text-[#A78BFA]'
                        }`}
                      >
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#F5F5FA]">
                          {edu.level}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#C4C2D6]">
                          {edu.institution}
                          {edu.period ? (
                            <span className="font-mono text-xs text-[#9E9DB8] ml-2 tabular-nums">
                              · {edu.period}
                            </span>
                          ) : null}
                        </p>
                        {edu.focus && (
                          <p className="mt-2 text-xs leading-relaxed text-[#9E9DB8]">
                            {edu.focus}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pl-12.5 sm:pl-0 shrink-0 sm:text-right">
                      <span className="font-mono text-sm font-semibold text-[#C4B5FD] tabular-nums whitespace-nowrap">
                        {edu.score}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
