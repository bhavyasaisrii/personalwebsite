import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  EXPERIENCES,
  INITIAL_CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPrintableHtmlDocument(): string {
  const skillsRows = SKILL_CATEGORIES.map(
    (cat) => `<li><strong>${cat.title}:</strong> ${cat.skills.join(', ')}</li>`
  ).join('');

  const projectItems = PROJECTS.map(
    (p) => `
      <div class="item">
        <div class="row">
          <strong>${p.name} — ${p.subtitle}</strong>
          <span>${p.liveDemoUrl ? p.liveDemoUrl : p.githubUrl}</span>
        </div>
        <p>${p.description}</p>
        <p class="meta">Stack: ${p.technologies.join(' · ')} | Source: ${p.githubUrl}</p>
      </div>`
  ).join('');

  const eduRows = EDUCATION_TIMELINE.map(
    (e) => `
      <div class="row">
        <span><strong>${e.level}</strong> — ${e.institution}${e.period ? ` (${e.period})` : ''}</span>
        <span><strong>${e.score}</strong></span>
      </div>`
  ).join('');

  const expRows = EXPERIENCES.map(
    (exp) => `
      <div class="item">
        <div class="row">
          <strong>${exp.title} — ${exp.organization}</strong>
          <span>${exp.period}</span>
        </div>
        <p>${exp.summary}</p>
      </div>`
  ).join('');

  const certRows = INITIAL_CERTIFICATIONS.map(
    (c) => `<li><strong>${c.title}</strong> — ${c.issuer}${c.issueDate ? ` (${c.issueDate})` : ''}</li>`
  ).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${PROFILE.name} — Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.5; font-size: 13.5px; }
  h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
  .subtitle { color: #4b5563; margin: 4px 0 8px; font-weight: 500; }
  .contact { font-size: 12.5px; color: #374151; border-bottom: 1px solid #d1d5db; padding-bottom: 12px; margin-bottom: 16px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #4338ca; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; margin: 18px 0 10px; }
  .item { margin-bottom: 12px; }
  .row { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  p { margin: 4px 0; }
  .meta { font-size: 12px; color: #4b5563; }
  ul { margin: 6px 0; padding-left: 18px; }
  li { margin-bottom: 4px; }
</style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="subtitle">${PROFILE.role}</div>
  <div class="contact">${PROFILE.email} · GitHub: ${PROFILE.githubUrl} · LinkedIn: ${PROFILE.linkedinUrl}</div>
  <h2>Summary</h2>
  <p>${PROFILE.aboutParagraph}</p>
  <h2>Education</h2>
  ${eduRows}
  <h2>Experience</h2>
  ${expRows}
  <h2>Projects</h2>
  ${projectItems}
  <h2>Technical Skills</h2>
  <ul>${skillsRows}</ul>
  <h2>Certifications</h2>
  <ul>${certRows}</ul>
</body>
</html>`;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadHtmlResume = () => {
    const html = buildPrintableHtmlDocument();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Bhavya_Sai_Sri_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060E]/85 backdrop-blur-md p-4 sm:p-6 print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1222] p-6 sm:p-8 shadow-2xl print:max-h-none print:border-0 print:bg-white print:text-black print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5 print:hidden">
          <div>
            <p className="text-xs font-medium text-[#A78BFA]">Curriculum Vitae</p>
            <h2
              id="resume-modal-title"
              className="mt-1 font-serif-heading text-2xl font-bold text-[#F5F5FA]"
            >
              {PROFILE.name} — Resume
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadHtmlResume}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F5FA] hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <Printer className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F5F5FA] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clean Structured Resume Document Preview */}
        <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#D8D7E8] print:mt-0 print:text-black">
          <div className="border-b border-white/[0.08] pb-4 print:border-gray-300">
            <h3 className="font-serif-heading text-2xl font-bold text-[#F5F5FA] print:text-black">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#A78BFA] print:text-gray-700">
              {PROFILE.role}
            </p>
            <p className="mt-2 font-mono text-xs text-[#9E9DB8] print:text-gray-600">
              {PROFILE.email} · github.com/{PROFILE.githubUsername} · linkedin.com/in/bhavya-bandarupalli-a948bb385
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Summary
            </h4>
            <p className="mt-2 text-sm text-[#D8D7E8] print:text-gray-800">
              {PROFILE.aboutParagraph}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Education
            </h4>
            <div className="mt-2 divide-y divide-white/[0.06] border-t border-white/[0.08] print:divide-gray-200 print:border-gray-300">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
                  <div>
                    <p className="font-semibold text-[#F5F5FA] print:text-black">{edu.level}</p>
                    <p className="text-xs text-[#9E9DB8] print:text-gray-600">
                      {edu.institution}
                      {edu.period ? ` · ${edu.period}` : ''}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#C4B5FD] tabular-nums print:text-gray-800">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Experience
            </h4>
            <div className="mt-2 space-y-2 border-t border-white/[0.08] pt-2.5 print:border-gray-300">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#F5F5FA] print:text-black">
                      {exp.title} — {exp.organization}
                    </p>
                    <span className="font-mono text-xs text-[#9E9DB8] tabular-nums print:text-gray-600">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#D8D7E8] print:text-gray-800">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Selected Projects
            </h4>
            <div className="mt-2 space-y-3 border-t border-white/[0.08] pt-2.5 print:border-gray-300">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#F5F5FA] print:text-black">
                      {project.name} · <span className="font-normal text-[#9E9DB8]">{project.subtitle}</span>
                    </p>
                    <span className="font-mono text-[11px] text-[#A78BFA] print:text-gray-700">
                      {project.liveDemoUrl ?? 'github.com/bhavyasaisrii'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#D8D7E8] print:text-gray-800">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Technical Skills
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-2.5 sm:grid-cols-2 print:border-gray-300">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id} className="text-xs text-[#D8D7E8] print:text-gray-800">
                  <strong className="text-[#F5F5FA] print:text-black">{cat.title}:</strong>{' '}
                  {cat.skills.join(' · ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-medium text-[#A78BFA] print:text-gray-700">
              Certifications
            </h4>
            <ul className="mt-2 space-y-1 border-t border-white/[0.08] pt-2.5 text-xs text-[#D8D7E8] print:border-gray-300 print:text-gray-800">
              {INITIAL_CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <strong className="text-[#F5F5FA] print:text-black">{cert.title}</strong> — {cert.issuer}
                  {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
