import { ArrowRight } from 'lucide-react';
import { FRUIT_VARIETIES, IMAGES, PROJECT_INFO } from '../data/projectData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onExplorePlots: () => void;
}

export function AboutSection({ onExplorePlots }: AboutSectionProps) {
  return (
    <section id="overview" className="py-20 lg:py-28 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 relative">
            <div className="w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-full overflow-hidden rounded-sm bg-[#EFECE4]">
              <SafeImage
                src={IMAGES.aboutVilla}
                alt="Sustainable weekend farm villa with sloped terracotta clay roofing and shaded timber verandah"
                fallbackTitle="Weekend Farm Villas"
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#B85C3E] mb-3">
              About Rolling Hills Ranch
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E352B] leading-[1.2] tracking-tight mb-6">
              Sixty acres shaped around soil health, orchard shade, and slower weekends.
            </h2>

            <div className="space-y-4 text-[#455047] text-base leading-relaxed mb-8">
              <p>
                Developed by <strong className="font-semibold text-[#1C241E]">{PROJECT_INFO.brand}</strong>,
                Rolling Hills Ranch brings together the enduring value of clear-title land and the
                quiet comfort of a gated weekend farm villa community. Across 60 contiguous acres
                near Srisailam Highway, plots are laid out to preserve natural topography, water
                flow, and open sky.
              </p>
              <p>
                Every farm villa pairs classic sloped terracotta clay roofing with breathable stone
                and plaster walls, thoughtful interiors, and landscaped gardens — giving families a
                ready sanctuary grounded in natural farming rather than concrete density.
              </p>
            </div>

            <div className="border-t border-b border-[#DED9CE] py-6 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                <div>
                  <div className="text-xs font-medium text-[#525E55] mb-1">
                    Title & Legal Assurance
                  </div>
                  <div className="text-sm font-semibold text-[#1E352B]">
                    100% Clear Title & Spot Registration
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#525E55] mb-1">
                    Master Plan Orientation
                  </div>
                  <div className="text-sm font-semibold text-[#1E352B]">
                    100% Vastu Compliant Layouts
                  </div>
                </div>
                <div className="sm:col-span-2 pt-2">
                  <div className="text-xs font-medium text-[#525E55] mb-1.5">
                    9 Fruit-Bearing Tree Varieties Cultivated Across the Estate
                  </div>
                  <p className="text-sm text-[#3A463D] leading-relaxed">
                    {FRUIT_VARIETIES.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onExplorePlots}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E352B] hover:text-[#B85C3E] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] rounded-sm py-1"
              >
                <span>Compare 2, 3, 4 &amp; 5 Gunta Plot Sizes</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
