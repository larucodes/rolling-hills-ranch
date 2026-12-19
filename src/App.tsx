import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MetricsBar } from './components/MetricsBar';
import { Navbar } from './components/Navbar';
import { PlotConfigurator } from './components/PlotConfigurator';
import { SiteVisitForm } from './components/SiteVisitForm';
import { Toast } from './components/Toast';
import { downloadProjectBrochure } from './utils/brochureDownload';

export default function App() {
  const [selectedGuntas, setSelectedGuntas] = useState<number>(3);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookVisit = useCallback(() => {
    scrollToSection('contact');
    window.setTimeout(() => {
      const nameInput = document.getElementById('visitor-name');
      nameInput?.focus({ preventScroll: true });
    }, 450);
  }, [scrollToSection]);

  const handleEnquireForPrice = useCallback(
    (guntas: number) => {
      setSelectedGuntas(guntas);
      scrollToSection('contact');
      showToast(`Selected ${guntas} Guntas parcel. Enter your details below to receive pricing.`);
    },
    [scrollToSection, showToast]
  );

  const handleDownloadBrochure = useCallback(() => {
    downloadProjectBrochure();
    showToast('Downloading Rolling Hills Ranch 60-acre brochure.');
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1C241E]">
      <Navbar onBookVisit={handleBookVisit} />

      <main className="flex-1">
        <Hero
          onBookVisit={handleBookVisit}
          onDownloadBrochure={handleDownloadBrochure}
        />

        <MetricsBar />

        <AboutSection onExplorePlots={() => scrollToSection('plot-sizes')} />

        <PlotConfigurator
          selectedGuntas={selectedGuntas}
          onSelectGuntas={setSelectedGuntas}
          onEnquireForPrice={handleEnquireForPrice}
        />

        <AmenitiesSection />

        <LocationSection />

        <SiteVisitForm
          preferredGuntas={selectedGuntas}
          onPreferredGuntasChange={setSelectedGuntas}
          onSubmitSuccess={showToast}
          onDownloadBrochure={handleDownloadBrochure}
        />
      </main>

      <Footer />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
