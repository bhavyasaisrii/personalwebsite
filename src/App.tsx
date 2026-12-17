import { createRef, RefObject, useEffect, useMemo, useState } from 'react';
import { Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { BuyMeADrinkSection } from './components/BuyMeADrinkSection';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ChallengeBhavyaSection } from './components/ChallengeBhavyaSection';
import { ContactSection } from './components/ContactSection';
import { CosmicBackground } from './components/CosmicBackground';
import { CustomCursor } from './components/CustomCursor';
import {
  ExperienceEducationSection,
  UploadedCertificateFile,
} from './components/ExperienceEducationSection';
import { HeroSection } from './components/HeroSection';
import { LetsBuildSection } from './components/LetsBuildSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { QrPreviewModal } from './components/QrPreviewModal';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import {
  CertificationItem,
  INITIAL_CERTIFICATIONS,
  PinnedProject,
  PROFILE,
} from './data/portfolioData';

const SECTION_IDS = [
  'home',
  'about',
  'challenge-bhavya',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'activities',
  'lets-build',
  'contact',
  'buy-me-a-drink',
];

const CERT_STORAGE_KEY = 'bhavya_uploaded_certificates_v1';
const QR_STORAGE_KEY = 'bhavya_upi_qr_image_v1';
const DEFAULT_UPI_QR_SRC = '/assets/aistudio/image_6cf06a4e.png';

interface UploadedQrFile {
  name: string;
  dataUrl: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<PinnedProject | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [qrZoomOpen, setQrZoomOpen] = useState(false);
  const [cursorEffectsEnabled, setCursorEffectsEnabled] = useState(true);
  const [uploadedQr, setUploadedQr] = useState<UploadedQrFile | null>(() => {
    try {
      const saved = localStorage.getItem(QR_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UploadedQrFile) : null;
    } catch {
      return null;
    }
  });
  const activeQrSrc = uploadedQr?.dataUrl ?? DEFAULT_UPI_QR_SRC;

  const [uploadedCertificates, setUploadedCertificates] = useState<
    Record<string, UploadedCertificateFile>
  >(() => {
    try {
      const saved = localStorage.getItem(CERT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, UploadedCertificateFile>) : {};
    } catch {
      return {};
    }
  });

  const fileInputRefs = useMemo(() => {
    const refs: Record<string, RefObject<HTMLInputElement | null>> = {};
    for (const cert of INITIAL_CERTIFICATIONS) {
      if (cert.allowsUpload) {
        refs[cert.id] = createRef<HTMLInputElement | null>();
      }
    }
    return refs;
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const persistCertificates = (next: Record<string, UploadedCertificateFile>) => {
    setUploadedCertificates(next);
    try {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Large PDFs remain available in current session memory
    }
  };

  const handleCertificateFileSelected = (certId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        persistCertificates({
          ...uploadedCertificates,
          [certId]: {
            name: file.name,
            dataUrl: reader.result,
            mimeType:
              file.type ||
              (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/png'),
          },
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveUploadedCertificate = (certId: string) => {
    const next = { ...uploadedCertificates };
    delete next[certId];
    persistCertificates(next);
  };

  const handleTriggerUploadById = (certId: string) => {
    fileInputRefs[certId]?.current?.click();
  };

  const handleViewCertificateById = (certId: string) => {
    const found = INITIAL_CERTIFICATIONS.find((c) => c.id === certId);
    if (found) setSelectedCertificate(found);
  };

  const handleQrFileSelected = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const next: UploadedQrFile = { name: file.name, dataUrl: reader.result };
        setUploadedQr(next);
        try {
          localStorage.setItem(QR_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Image remains available in current session memory
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveQr = () => {
    setUploadedQr(null);
    setQrZoomOpen(false);
    try {
      localStorage.removeItem(QR_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060818] text-[#F5F3FF]">
      <CosmicBackground />
      <CustomCursor enabled={cursorEffectsEnabled} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />

      <main id="main-content" className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <ChallengeBhavyaSection
          qrImageSrc={activeQrSrc}
          onUploadQr={handleQrFileSelected}
          onOpenQrZoom={() => setQrZoomOpen(true)}
        />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceEducationSection
          uploadedCertificates={uploadedCertificates}
          onViewCertificate={handleViewCertificateById}
          onTriggerCertificateUpload={handleTriggerUploadById}
        />
        <CertificationsSection
          certifications={INITIAL_CERTIFICATIONS}
          uploadedCertificates={uploadedCertificates}
          fileInputRefs={fileInputRefs}
          onFileSelected={handleCertificateFileSelected}
          onRemoveUpload={handleRemoveUploadedCertificate}
          onViewCertificate={setSelectedCertificate}
        />
        <ActivitiesSection />
        <LetsBuildSection />
        <ContactSection />
        <BuyMeADrinkSection
          qrImageSrc={activeQrSrc}
          qrFileName={uploadedQr?.name}
          isCustomUpload={Boolean(uploadedQr)}
          onUploadQr={handleQrFileSelected}
          onRemoveQr={handleRemoveQr}
          onOpenZoom={() => setQrZoomOpen(true)}
        />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#060818]/85 backdrop-blur-md py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-serif-heading text-sm font-bold text-[#F5F3FF]">
              {PROFILE.name}
            </p>
            <p className="text-xs text-[#C4B5FD]/70">
              {PROFILE.subtitle} · Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#C4B5FD]/80">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] rounded"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={() => setCursorEffectsEnabled((prev) => !prev)}
              aria-pressed={cursorEffectsEnabled}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-[#E9D5FF] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
            >
              <Sparkles className="w-3 h-3 text-[#F472B6]" aria-hidden="true" />
              <span>Character Cursor: {cursorEffectsEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        uploadedFile={selectedCertificate ? uploadedCertificates[selectedCertificate.id] : undefined}
        onClose={() => setSelectedCertificate(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <QrPreviewModal
        open={qrZoomOpen}
        qrImageSrc={activeQrSrc}
        onClose={() => setQrZoomOpen(false)}
      />
    </div>
  );
}
