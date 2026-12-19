import { createRef, RefObject, useEffect, useMemo, useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { AstraCursor } from './components/AstraCursor';
import { CertificateModal } from './components/CertificateModal';
import { CertificationsSection } from './components/CertificationsSection';
import { ChallengeBhavyaSection } from './components/ChallengeBhavyaSection';
import { ContactSection } from './components/ContactSection';
import { CosmicBackground } from './components/CosmicBackground';
import {
  ExperienceEducationSection,
  UploadedCertificateFile,
} from './components/ExperienceEducationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { QrPreviewModal } from './components/QrPreviewModal';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import {
  CertificationItem,
  INITIAL_CERTIFICATIONS,
  PROFILE,
  ProjectItem,
} from './data/portfolioData';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'achievements',
  'contact',
];

const CERT_STORAGE_KEY = 'bhavya_uploaded_certificates_v1';
const UPLOADED_UPI_QR_SRC = '/assets/aistudio/image_6cf06a4e.png';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [qrZoomOpen, setQrZoomOpen] = useState(false);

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
      // Large files remain available in current session memory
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

  const handleViewCertificateById = (certId: string) => {
    const found = INITIAL_CERTIFICATIONS.find((c) => c.id === certId);
    if (found) setSelectedCertificate(found);
  };

  return (
    <div className="relative min-h-screen bg-[#070913] text-[#F5F5FA]">
      <AstraCursor />
      <CosmicBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="print:hidden">
        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceEducationSection
            uploadedCertificates={uploadedCertificates}
            onViewCertificate={handleViewCertificateById}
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
          <ContactSection />
          <ChallengeBhavyaSection
            qrImageSrc={UPLOADED_UPI_QR_SRC}
            onOpenQrZoom={() => setQrZoomOpen(true)}
          />
        </main>

        <footer className="relative z-10 border-t border-white/[0.08] bg-[#070913] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <div className="text-center sm:text-left">
              <p className="font-serif-heading text-sm font-semibold text-[#F5F5FA]">
                {PROFILE.name}
              </p>
              <p className="text-xs text-[#9E9DB8]">
                {PROFILE.role}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#9E9DB8]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </footer>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        uploadedFile={selectedCertificate ? uploadedCertificates[selectedCertificate.id] : undefined}
        onClose={() => setSelectedCertificate(null)}
      />
      <QrPreviewModal
        open={qrZoomOpen}
        qrImageSrc={UPLOADED_UPI_QR_SRC}
        onClose={() => setQrZoomOpen(false)}
      />
    </div>
  );
}
