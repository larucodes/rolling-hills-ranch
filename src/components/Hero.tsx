import { ArrowRight, Download } from 'lucide-react';
import { IMAGES, PROJECT_INFO } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookVisit: () => void;
  onDownloadBrochure: () => void;
}

export function Hero({ onBookVisit, onDownloadBrochure }: HeroProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[620px] lg:min-h-[700px] flex items-end overflow-hidden bg-[#14251E]"
    >
      <SafeImage
        src={IMAGES.heroAerial}
        alt="Golden-hour aerial view of Rolling Hills Ranch 60-acre gated farmland and weekend farm villas near Hyderabad"
        loading="eager"
        fallbackTitle="Rolling Hills Ranch — 60 Acres"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#101C16]/90 via-[#101C16]/50 to-[#101C16]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101C16]/75 via-[#101C16]/25 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-[#E7DED0] mb-5">
            {PROJECT_INFO.brand}
            <span aria-hidden="true" className="mx-2.5 text-[#D2BFA8]">
              ·
            </span>
            {PROJECT_INFO.location}
          </p>

          <h1
            className="font-serif font-semibold text-[#FFFFFF] leading-[1.12] tracking-[-0.015em] mb-6"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
          >
            Where Nature Meets Investment — 60 Acres of Gated Farm Living
          </h1>

          <p className="text-base sm:text-lg text-[#E6EAE7] leading-relaxed max-w-2xl mb-9">
            A serene natural farming community and weekend farm villa sanctuary crafted for lasting
            land value, organic orchards, and unhurried family retreats south of Hyderabad.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
            <button
              type="button"
              onClick={onBookVisit}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#B85C3E] hover:bg-[#9A4A30] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14251E]"
            >
              <span>Book a Site Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadBrochure}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F7F5F0] bg-[#1E352B]/70 hover:bg-[#1E352B] border border-[#F7F5F0]/40 backdrop-blur-sm rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14251E]"
            >
              <Download className="w-4 h-4" />
              <span>Download Brochure</span>
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#D5DED8] tracking-wide">
            {PROJECT_INFO.compliance}
          </p>
        </div>
      </div>
    </section>
  );
}
