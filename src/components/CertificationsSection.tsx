import { ChangeEvent, RefObject } from 'react';
import { ExternalLink, Eye, FileText, Trash2, Upload } from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { UploadedCertificateFile } from './ExperienceEducationSection';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
  uploadedCertificates: Record<string, UploadedCertificateFile>;
  fileInputRefs: Record<string, RefObject<HTMLInputElement | null>>;
  onFileSelected: (certId: string, file: File) => void;
  onRemoveUpload: (certId: string) => void;
  onViewCertificate: (cert: CertificationItem) => void;
}

export function CertificationsSection({
  certifications,
  uploadedCertificates,
  fileInputRefs,
  onFileSelected,
  onRemoveUpload,
  onViewCertificate,
}: CertificationsSectionProps) {
  const handleInputChange = (certId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelected(certId, file);
    }
    e.target.value = '';
  };

  return (
    <section
      id="certifications"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
              06 · Verified Credentials
            </p>
            <h2 className="mt-2.5 font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
              Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9E9DB8]">
            Cloud, AI, data science, and forensic analytics credentials with official verification links and full certificate previews.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert) => {
            const uploaded = uploadedCertificates[cert.id];
            const previewSrc =
              cert.imageSrc ??
              (uploaded && uploaded.mimeType.startsWith('image/')
                ? uploaded.dataUrl
                : undefined);
            const isPdf = uploaded?.mimeType === 'application/pdf';
            const hasCertificate = Boolean(cert.imageSrc || uploaded);

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1222] transition-colors duration-150 hover:border-[#A78BFA]/40"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full border-b border-white/[0.08] bg-[#080B16] overflow-hidden">
                    {previewSrc ? (
                      <button
                        type="button"
                        onClick={() => onViewCertificate(cert)}
                        aria-label={`Inspect ${cert.title} certificate`}
                        className="group relative block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A78BFA]"
                      >
                        <img
                          src={previewSrc}
                          alt={`${cert.title} certificate`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070913]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#070913]/90 px-2.5 py-1 text-xs font-medium text-white">
                            <Eye className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                            <span>Inspect Full View</span>
                          </span>
                        </div>
                      </button>
                    ) : isPdf && uploaded ? (
                      <button
                        type="button"
                        onClick={() => onViewCertificate(cert)}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A78BFA]"
                      >
                        <FileText className="h-8 w-8 text-[#A78BFA]" aria-hidden="true" />
                        <p className="max-w-[260px] truncate text-sm font-semibold text-[#F5F5FA]">
                          {uploaded.name}
                        </p>
                        <p className="text-xs text-[#9E9DB8]">PDF Attached · Click to view</p>
                      </button>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                        <Upload className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#E6E5F2]">
                          Certificate Copy Pending Upload
                        </p>
                        <p className="text-xs text-[#9E9DB8] max-w-xs">
                          Attach an official PDF or PNG copy for local preview
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRefs[cert.id]?.current?.click()}
                          className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#F5F5FA] hover:border-[#A78BFA]/50 hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                        >
                          <Upload className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                          <span>Attach File</span>
                        </button>
                      </div>
                    )}

                    {cert.allowsUpload && (
                      <input
                        ref={fileInputRefs[cert.id]}
                        type="file"
                        accept="image/*,.pdf,application/pdf"
                        aria-label={`Upload certificate for ${cert.title}`}
                        onChange={(e) => handleInputChange(cert.id, e)}
                        className="sr-only"
                      />
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="font-mono text-xs text-[#A78BFA]">{cert.issuer}</p>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#F5F5FA] leading-snug">
                      {cert.title}
                    </h3>

                    <div className="mt-3 space-y-1 font-mono text-xs text-[#9E9DB8]">
                      {cert.issueDate && (
                        <p className="tabular-nums">
                          Issued: <span className="text-[#E6E5F2]">{cert.issueDate}</span>
                          {cert.expiryDate ? ` · Expires ${cert.expiryDate}` : ''}
                        </p>
                      )}
                      {cert.validationNumber && (
                        <p className="break-all">
                          Validation: <span className="text-[#E6E5F2]">{cert.validationNumber}</span>
                        </p>
                      )}
                      {cert.credentialId && (
                        <p className="break-all">
                          Credential ID: <span className="text-[#E6E5F2]">{cert.credentialId}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] px-5 sm:px-6 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (hasCertificate) {
                        onViewCertificate(cert);
                      } else if (cert.allowsUpload) {
                        fileInputRefs[cert.id]?.current?.click();
                      }
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-[#F5F5FA] hover:bg-[#8B5CF6] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  >
                    {hasCertificate ? (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Attach File</span>
                      </>
                    )}
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-transparent px-3.5 py-2 text-xs font-medium text-[#C4C2D6] hover:border-[#A78BFA]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                      <span>{cert.verificationLabel ?? 'Verify'}</span>
                    </a>
                  )}

                  {cert.allowsUpload && uploaded && (
                    <>
                      <button
                        type="button"
                        onClick={() => fileInputRefs[cert.id]?.current?.click()}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#C4C2D6] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Replace</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveUpload(cert.id)}
                        aria-label={`Remove uploaded certificate for ${cert.title}`}
                        className="inline-flex min-h-[38px] items-center rounded-lg border border-white/10 px-2.5 py-2 text-xs text-[#9E9DB8] hover:border-red-400/40 hover:text-red-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
