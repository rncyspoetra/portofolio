import { lazy, Suspense, useMemo, useState } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import About from './components/sections/About';
import Certificates from './components/sections/Certificates';
import Contact from './components/sections/Contact';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import { certificates } from './data/certificates';
import { navigationItems } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';

const ProjectModal = lazy(() => import('./components/modals/ProjectModal'));
const PdfViewerModal = lazy(() => import('./components/modals/PdfViewerModal'));
const ImageLightbox = lazy(() => import('./components/modals/ImageLightbox'));

export default function App() {
  const sectionIds = useMemo(() => navigationItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);
  const [activePdf, setActivePdf] = useState(null);
  const [certificateLightboxIndex, setCertificateLightboxIndex] = useState(null);

  const certificateImages = useMemo(
    () =>
      certificates.map((cert) => ({
        src: cert.previewImageUrl,
        alt: `Sertifikat ${cert.name}`,
        caption: `${cert.name} (${cert.issuer})`,
      })),
    []
  );

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-cream text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream"
        >
          Lewati ke konten utama
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Experience />
          <Certificates onViewImage={setCertificateLightboxIndex} />
          <Projects onOpenProject={setSelectedProject} />
          <Contact />
        </main>

        <Footer />

        {selectedProject && (
          <Suspense fallback={null}>
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onOpenPdf={setActivePdf}
            />
          </Suspense>
        )}

        {activePdf && (
          <Suspense fallback={null}>
            <PdfViewerModal
              documentData={activePdf}
              onClose={() => setActivePdf(null)}
            />
          </Suspense>
        )}

        {certificateLightboxIndex !== null && (
          <Suspense fallback={null}>
            <ImageLightbox
              images={certificateImages}
              activeIndex={certificateLightboxIndex}
              onChangeIndex={setCertificateLightboxIndex}
              onClose={() => setCertificateLightboxIndex(null)}
            />
          </Suspense>
        )}
      </div>
    </LazyMotion>
  );
}
