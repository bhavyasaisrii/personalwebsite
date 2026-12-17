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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040510]/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#FDE68A]/25 bg-[#0C0F28] p-6 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enlarged QR code"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E9D5FF] hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs font-medium text-[#FDE68A]">Support &amp; Appreciation</p>
        <h3
          id="qr-modal-title"
          className="mt-1 font-serif-heading text-2xl font-bold text-[#F5F3FF]"
        >
          Buy Me a Drink ☕
        </h3>

        <div className="mt-5 mx-auto inline-flex items-center justify-center overflow-hidden rounded-2xl border border-[#C4B5FD]/30 bg-[#050712] p-2.5 shadow-[0_16px_48px_rgba(244,114,182,0.22)]">
          <img
            src={qrImageSrc}
            alt="Uploaded UPI QR scanner code for Buy Me a Drink"
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>

        <p className="mt-4 text-sm font-semibold text-[#FDE68A]">
          Scan to buy me a coffee ☕
        </p>
        <p className="mt-1 text-xs text-[#C4B5FD]/80">
          Just for fun — absolutely no pressure!
        </p>
      </div>
    </div>
  );
}
