import { useState } from 'react';
import { Award, Check, Edit3, Eye, Upload } from 'lucide-react';
import { EDUCATION_TIMELINE, EXPERIENCES, INITIAL_CERTIFICATIONS } from '../data/portfolioData';
import { SectionLayout } from './SectionLayout';

export interface UploadedCertificateFile {
  name: string;
  dataUrl: string;
  mimeType: string;
}

interface ExperienceEducationSectionProps {
  uploadedCertificates: Record<string, UploadedCertificateFile>;
  onViewCertificate: (certId: string) => void;
  onTriggerCertificateUpload: (certId: string) => void;
}

const NOTES_STORAGE_KEY = 'bhavya_experience_optional_notes_v1';

export function ExperienceEducationSection({
  uploadedCertificates,
  onViewCertificate,
  onTriggerCertificateUpload,
}: ExperienceEducationSectionProps) {
  const [optionalNotes, setOptionalNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const startEditing = (id: string) => {
    setEditingId(id);
    setDraftNote(optionalNotes[id] ?? '');
  };

  const saveNote = (id: string) => {
    const trimmed = draftNote.trim();
    const updated = { ...optionalNotes };
    if (trimmed) {
      updated[id] = trimmed;
    } else {
      delete updated[id];
    }
    setOptionalNotes(updated);
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    setEditingId(null);
  };

  return (
    <>
      {/* 5. EXPERIENCE SECTION — Left: Character in black formal outfit, Right: Deloitte Virtual Internship */}
      <SectionLayout id="experience" poseId="celebrate">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-[#F472B6]">Internships</p>
            <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
              Experience &amp; Internships
            </h2>
          </div>

          <div className="space-y-5">
            {EXPERIENCES.map((exp) => {
              const uploadedCert = uploadedCertificates[exp.certificateId];
              const linkedCert = INITIAL_CERTIFICATIONS.find((c) => c.id === exp.certificateId);
              const hasCert = Boolean(linkedCert?.imageSrc || uploadedCert);
              const savedNote = optionalNotes[exp.id];
              const isEditing = editingId === exp.id;

              return (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-[#C4B5FD]/20 bg-[#0B0E26]/75 backdrop-blur-md p-6 sm:p-7 transition-colors duration-150 hover:border-[#F472B6]/40 space-y-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#F472B6]">{exp.category}</p>
                      {exp.period && (
                        <span className="font-mono text-xs text-[#C4B5FD]/80 tabular-nums">
                          {exp.period}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-serif-heading text-2xl font-bold text-[#F5F3FF]">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#DDD6FE]">{exp.organization}</p>
                    {exp.summary && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#C4B5FD]/90">
                        {exp.summary}
                      </p>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-3 rounded-xl border border-white/15 bg-[#07091A]/80 p-4">
                      <label
                        htmlFor={`exp-note-${exp.id}`}
                        className="block text-xs font-medium text-[#C4B5FD]"
                      >
                        Optional Internship Details (editable)
                      </label>
                      <textarea
                        id={`exp-note-${exp.id}`}
                        rows={3}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Add your internship timeframe, key focus, or highlights when ready..."
                        className="w-full rounded-lg border border-white/15 bg-[#0B0E26] px-3 py-2 text-sm text-[#F5F3FF] placeholder:text-[#C4B5FD]/40 focus:border-[#F472B6] focus:outline-none focus:ring-2 focus:ring-[#F472B6]/40"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => saveNote(exp.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-3.5 py-1.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Save Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="inline-flex min-h-[36px] items-center rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#C4B5FD] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : savedNote ? (
                    <p className="text-sm leading-relaxed text-[#C4B5FD]/85 whitespace-pre-line">
                      {savedNote}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {hasCert ? (
                      <button
                        type="button"
                        onClick={() => onViewCertificate(exp.certificateId)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onTriggerCertificateUpload(exp.certificateId)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#C4B5FD]/25 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#F5F3FF] hover:border-[#F472B6]/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
                        <span>Attach Deloitte Certificate</span>
                      </button>
                    )}

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEditing(exp.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-[#C4B5FD]/85 hover:border-[#C4B5FD]/35 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                        <span>{savedNote ? 'Edit Details' : 'Add Optional Details'}</span>
                      </button>
                    )}

                    <a
                      href="#certifications"
                      className="inline-flex min-h-[40px] items-center gap-1.5 px-2 text-xs font-medium text-[#A78BFA] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
                    >
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Certifications</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </SectionLayout>

      {/* 6. EDUCATION SECTION — Left: Character holding a book, Right: Academic Timeline */}
      <SectionLayout id="education" poseId="reading">
        <div>
          <div>
            <p className="text-sm font-medium text-[#F472B6]">Academic Timeline</p>
            <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
              Education
            </h2>
          </div>

          <div className="relative mt-8 pl-7 sm:pl-9 space-y-5">
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-3 top-3 bottom-3 w-px bg-gradient-to-b from-[#F472B6] via-[#A78BFA]/60 to-transparent"
            />

            {EDUCATION_TIMELINE.map((edu, idx) => (
              <article
                key={edu.id}
                className="relative rounded-2xl border border-white/10 bg-[#0B0E26]/75 backdrop-blur-md p-5 sm:p-6 transition-colors duration-150 hover:border-[#C4B5FD]/35"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border ${
                    idx === 0
                      ? 'border-[#F472B6] bg-[#EC4899]/30 shadow-[0_0_12px_rgba(244,114,182,0.65)]'
                      : 'border-[#A78BFA] bg-[#0B0E26]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5F3FF]" />
                </span>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#F5F3FF]">
                    {edu.level}
                  </h3>
                  {edu.period && (
                    <span className="font-mono text-xs text-[#F472B6] tabular-nums whitespace-nowrap">
                      {edu.period}
                    </span>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[#DDD6FE]">
                    {edu.institution}
                  </p>
                  {edu.score && (
                    <span className="font-mono text-xs text-[#F9A8D4] tabular-nums whitespace-nowrap">
                      {edu.score}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
