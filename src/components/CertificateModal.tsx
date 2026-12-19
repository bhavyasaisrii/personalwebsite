import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { CertificationItem } from '../data/portfolioData';
import { UploadedCertificateFile } from './ExperienceEducationSection';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  uploadedFile?: UploadedCertificateFile;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  uploadedFile,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const imageSrc =
    certificate.imageSrc ??
    (uploadedFile && uploadedFile.mimeType.startsWith('image/')
      ? uploadedFile.dataUrl
      : undefined);
  const isPdf = uploadedFile?.mimeType === 'application/pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060E]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1326] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#E4E2F0] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-12">
          <p className="text-xs font-medium text-[#A78BFA]">{certificate.issuer}</p>
          <h3
            id="certificate-modal-title"
            className="mt-1 font-serif-heading text-xl sm:text-2xl font-bold text-[#F4F4F8]"
          >
            {certificate.title}
          </h3>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#080B16]">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`${certificate.title} full certificate`}
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[68vh] w-full object-contain"
            />
          ) : isPdf && uploadedFile ? (
            <iframe
              src={uploadedFile.dataUrl}
              title={certificate.title}
              className="h-[65vh] w-full bg-white"
            />
          ) : (
            <div className="p-10 text-center text-sm text-[#A5A3BD]">
              No certificate file attached yet.
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4 text-xs text-[#A5A3BD]">
          <div className="space-y-1 font-mono">
            {certificate.validationNumber && (
              <p>Validation Number: {certificate.validationNumber}</p>
            )}
            {certificate.credentialId && (
              <p>
                Credential ID: {certificate.credentialId}
                {certificate.certificationNumber
                  ? ` · Certification #: ${certificate.certificationNumber}`
                  : ''}
              </p>
            )}
            {certificate.issueDate && (
              <p>
                Issued: {certificate.issueDate}
                {certificate.expiryDate ? ` · Expires: ${certificate.expiryDate}` : ''}
              </p>
            )}
          </div>

          {certificate.verificationUrl && (
            <a
              href={certificate.verificationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{certificate.verificationLabel ?? 'Verify Credential'}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
