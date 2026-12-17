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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040510]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#C4B5FD]/25 bg-[#0C0F28] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E9D5FF] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-12">
          <p className="text-xs font-medium text-[#F472B6]">{certificate.issuer}</p>
          <h3
            id="certificate-modal-title"
            className="mt-1 font-serif-heading text-xl sm:text-2xl font-bold text-[#F5F3FF]"
          >
            {certificate.title}
          </h3>
        </div>

        {/* High-Resolution Certificate Viewer */}
        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#07091A]">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`${certificate.title} full certificate`}
              referrerPolicy="no-referrer"
              className="w-full max-h-[68vh] object-contain mx-auto"
            />
          ) : isPdf && uploadedFile ? (
            <iframe
              src={uploadedFile.dataUrl}
              title={certificate.title}
              className="w-full h-[65vh] bg-white"
            />
          ) : (
            <div className="p-10 text-center text-sm text-[#C4B5FD]">
              No certificate file attached yet.
            </div>
          )}
        </div>

        {/* Metadata & Official Verification Link */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-[#C4B5FD]/85">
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
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{certificate.verificationLabel ?? 'Verify Credential'}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
