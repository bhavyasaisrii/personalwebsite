import { useEffect } from 'react';
import { X } from 'lucide-react';

interface QrPreviewModalProps {
  open: boolean;
  qrImageSrc: string | null;
  onClose: () => void;
}

export function QrPreviewModal({ open, qrImageSrc, onClose }: QrPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !qrImageSrc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060E]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1326] p-6 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enlarged QR code"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#E4E2F0] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium text-[#A78BFA]">Optional Appreciation</p>
        <h3
          id="qr-modal-title"
          className="mt-1 font-serif-heading text-2xl font-bold text-[#F4F4F8]"
        >
          Buy Bhavya a Drink
        </h3>

        <div className="mt-5 mx-auto inline-flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#050712] p-2">
          <img
            src={qrImageSrc}
            alt="Uploaded UPI QR scanner code"
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        <p className="mt-4 text-xs text-[#A5A3BD]">
          Just for fun — only if you feel like treating me!
        </p>
      </div>
    </div>
  );
}
