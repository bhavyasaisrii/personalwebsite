import { ChangeEvent, RefObject } from 'react';
import { ExternalLink, Eye, FileText, Trash2, Upload } from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { UploadedCertificateFile } from './ExperienceEducationSection';
import { SectionLayout } from './SectionLayout';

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
    <SectionLayout id="certifications" poseId="present">
      <div>
        <div>
          <p className="text-sm font-medium text-[#F472B6]">Verified Credentials</p>
          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Certifications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C4B5FD]/85">
            Cloud, AI, and internship credentials. Click any certificate to inspect a full preview, or upload your certificate image or PDF file into available slots.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((cert) => {
            const uploaded = uploadedCertificates[cert.id];
            const previewSrc =
              cert.imageSrc ??
              (uploaded && uploaded.mimeType.startsWith('image/') ? uploaded.dataUrl : undefined);
            const isPdf = uploaded?.mimeType === 'application/pdf';
            const hasCertificate = Boolean(cert.imageSrc || uploaded);

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0E26]/75 backdrop-blur-md overflow-hidden transition-all duration-200 hover:border-[#C4B5FD]/35"
              >
                <div>
                  {/* Certificate Preview Surface */}
                  <div className="relative aspect-[16/10] w-full border-b border-white/10 bg-[#07091A] overflow-hidden">
                    {previewSrc ? (
                      <button
                        type="button"
                        onClick={() => onViewCertificate(cert)}
                        aria-label={`Open full preview of ${cert.title}`}
                        className="group relative h-full w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F472B6]"
                      >
                        <img
                          src={previewSrc}
                          alt={`${cert.title} certificate`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07091A]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-2.5">
                          <span className="inline-flex items-center gap-1 rounded-lg bg-[#07091A]/90 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white">
                            <Eye className="w-3 h-3 text-[#F472B6]" aria-hidden="true" />
                            <span>Enlarge</span>
                          </span>
                        </div>
                      </button>
                    ) : isPdf && uploaded ? (
                      <button
                        type="button"
                        onClick={() => onViewCertificate(cert)}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F472B6]"
                      >
                        <FileText className="w-8 h-8 text-[#F472B6]" aria-hidden="true" />
                        <p className="text-xs font-semibold text-[#F5F3FF] truncate max-w-[200px]">
                          {uploaded.name}
                        </p>
                        <p className="text-[11px] text-[#C4B5FD]/80">PDF Attached · View</p>
                      </button>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                        <Upload className="w-5 h-5 text-[#F472B6]" aria-hidden="true" />
                        <p className="text-xs font-medium text-[#E9D5FF]">Upload Certificate</p>
                        <p className="text-[11px] text-[#C4B5FD]/70">Image or PDF</p>
                        <button
                          type="button"
                          onClick={() => fileInputRefs[cert.id]?.current?.click()}
                          className="mt-1 inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#C4B5FD]/30 bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#F5F3FF] hover:border-[#F472B6] hover:bg-[#F472B6]/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                        >
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          <span>Choose File</span>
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

                  {/* Certificate Details */}
                  <div className="p-4 sm:p-5">
                    <p className="text-[11px] font-medium text-[#F472B6]">{cert.issuer}</p>
                    <h3 className="mt-1 text-base font-bold text-[#F5F3FF] leading-snug">
                      {cert.title}
                    </h3>

                    <div className="mt-2.5 space-y-1 text-[11px] text-[#C4B5FD]/80">
                      {cert.issueDate && (
                        <p>
                          Issued: <span className="text-[#E9D5FF]">{cert.issueDate}</span>
                        </p>
                      )}
                      {cert.validationNumber && (
                        <p className="font-mono break-all">
                          Validation: <span className="text-[#E9D5FF]">{cert.validationNumber}</span>
                        </p>
                      )}
                      {cert.credentialId && (
                        <p className="font-mono break-all">
                          ID: <span className="text-[#E9D5FF]">{cert.credentialId}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 sm:px-5 py-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (hasCertificate) {
                        onViewCertificate(cert);
                      } else if (cert.allowsUpload) {
                        fileInputRefs[cert.id]?.current?.click();
                      }
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-[#F5F3FF] hover:bg-gradient-to-r hover:from-[#7C3AED] hover:to-[#EC4899] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                  >
                    {hasCertificate ? (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload</span>
                      </>
                    )}
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#C4B5FD]/25 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E9D5FF] hover:border-[#F472B6]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                    >
                      <ExternalLink className="w-3 h-3 text-[#F472B6]" aria-hidden="true" />
                      <span>{cert.verificationLabel ?? 'View Credential'}</span>
                    </a>
                  )}

                  {cert.allowsUpload && uploaded && (
                    <>
                      <button
                        type="button"
                        onClick={() => fileInputRefs[cert.id]?.current?.click()}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                      >
                        <Upload className="w-3 h-3" aria-hidden="true" />
                        <span>Replace</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveUpload(cert.id)}
                        aria-label={`Remove uploaded certificate for ${cert.title}`}
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-white/10 px-2 py-1.5 text-xs text-[#C4B5FD]/75 hover:border-[#F472B6]/40 hover:text-[#F9A8D4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </SectionLayout>
  );
}
