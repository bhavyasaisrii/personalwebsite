import { ChangeEvent, DragEvent, useRef, useState } from 'react';
import { Coffee, Eye, QrCode, Trash2, Upload } from 'lucide-react';
import { SectionLayout } from './SectionLayout';

interface BuyMeADrinkSectionProps {
  qrImageSrc: string | null;
  qrFileName?: string;
  isCustomUpload?: boolean;
  onUploadQr: (file: File) => void;
  onRemoveQr: () => void;
  onOpenZoom: () => void;
}

export function BuyMeADrinkSection({
  qrImageSrc,
  qrFileName,
  isCustomUpload = false,
  onUploadQr,
  onRemoveQr,
  onOpenZoom,
}: BuyMeADrinkSectionProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUploadQr(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUploadQr(file);
    }
  };

  return (
    <SectionLayout id="buy-me-a-drink" poseId="coffee">
      <div className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#F472B6]">
            <Coffee className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
            <span>Little Coffee Break</span>
          </div>

          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Buy Me a Drink ☕
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E9D5FF]/90">
            Enjoying my work? You can treat me to a coffee! Every little cup of support makes my day brighter.
          </p>
        </div>

        {/* QR Scanner Card on the Right */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-2xl border backdrop-blur-md p-6 sm:p-8 transition-colors duration-200 ${
            isDragging
              ? 'border-[#FDE68A]/70 bg-[#17143D]/85'
              : 'border-[#C4B5FD]/20 bg-[#0B0E26]/75'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            aria-label="Upload your actual UPI QR scanner image"
            onChange={handleFileChange}
            className="sr-only"
          />

          <div className="flex flex-col items-center text-center">
            {qrImageSrc ? (
              <>
                <button
                  type="button"
                  onClick={onOpenZoom}
                  aria-label="Enlarge UPI QR scanner image"
                  className="group relative overflow-hidden rounded-2xl border border-[#C4B5FD]/30 bg-[#050712] p-2 shadow-[0_12px_40px_rgba(244,114,182,0.2)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0E26]"
                >
                  <img
                    src={qrImageSrc}
                    alt="Bhavya Sai Sri UPI QR scanner"
                    referrerPolicy="no-referrer"
                    className="h-80 w-auto max-w-full sm:h-96 rounded-xl object-contain"
                  />
                  <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-lg bg-[#060818]/90 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <Eye className="w-3 h-3 text-[#F472B6]" aria-hidden="true" />
                    <span>Click to enlarge</span>
                  </span>
                </button>

                <p className="mt-5 text-base font-semibold text-[#FDE68A]">
                  Scan to buy me a coffee ☕
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#C4B5FD]/80">
                  Just for fun — absolutely no pressure!
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 border-t border-white/10 pt-4 w-full">
                  <button
                    type="button"
                    onClick={onOpenZoom}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enlarge QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#E9D5FF] hover:border-[#F472B6]/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
                    <span>Replace QR</span>
                  </button>

                  {isCustomUpload && (
                    <button
                      type="button"
                      onClick={onRemoveQr}
                      aria-label={qrFileName ? `Reset from ${qrFileName}` : 'Reset to default QR image'}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs text-[#C4B5FD]/80 hover:border-[#F472B6]/40 hover:text-[#F9A8D4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex h-56 w-56 sm:h-64 sm:w-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#C4B5FD]/35 bg-[#07091C]/80 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FDE68A]/30 bg-[#F59E0B]/10 text-[#FDE68A]">
                    <QrCode className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#F5F3FF]">
                    Upload Your UPI QR Scanner
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4B5FD]/75">
                    Select or drop your actual QR image file here to display it unchanged.
                  </p>
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload QR Image</span>
                  </button>
                </div>

                <p className="mt-5 text-base font-semibold text-[#FDE68A]">
                  Scan to buy me a coffee ☕
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#C4B5FD]/80">
                  Just for fun — absolutely no pressure!
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
