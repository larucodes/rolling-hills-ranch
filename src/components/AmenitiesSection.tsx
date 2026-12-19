import {
  Home,
  Route,
  ShieldCheck,
  Smile,
  Sprout,
  Trees,
  Waves,
} from 'lucide-react';
import { AMENITIES, AmenityItem, IMAGES } from '../data/projectData';
import { SafeImage } from './SafeImage';

function AmenityIcon({ icon }: { icon: AmenityItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-[#1E352B]';
  switch (icon) {
    case 'trees':
      return <Trees className={iconClass} strokeWidth={1.6} />;
    case 'home':
      return <Home className={iconClass} strokeWidth={1.6} />;
    case 'road':
      return <Route className={iconClass} strokeWidth={1.6} />;
    case 'sprout':
      return <Sprout className={iconClass} strokeWidth={1.6} />;
    case 'waves':
      return <Waves className={iconClass} strokeWidth={1.6} />;
    case 'playground':
      return <Smile className={iconClass} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className={iconClass} strokeWidth={1.6} />;
  }
}

const FEATURED_GALLERY = [
  {
    src: IMAGES.clubhousePool,
    alt: 'Eco-luxury terracotta-roofed clubhouse pavilion and swimming pool at Rolling Hills Ranch',
    title: 'Clubhouse & Swimming Pool',
    caption: 'Basalt stone deck · Open timber pavilion',
  },
  {
    src: IMAGES.fruitOrchard,
    alt: 'Sun-dappled walking trail through organic mango, guava, and sapota fruit orchards',
    title: '9 Varieties of Fruit-Bearing Trees',
    caption: 'Natural farming · Chemical-free canopy',
  },
  {
    src: IMAGES.kerbedRoad,
    alt: 'Wide tree-lined internal concrete-kerbed estate road across rolling green farmland',
    title: '30, 33 & 40 ft Internal Roads',
    caption: 'Concrete kerbing · Avenue plantation',
  },
] as const;

export function AmenitiesSection() {
  return (
    <section id="highlights" className="py-20 lg:py-28 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#B85C3E] mb-3">
              Project Highlights &amp; Amenities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E352B] leading-[1.2] tracking-tight">
              Infrastructure built to last across all 60 acres.
            </h2>
          </div>
          <p className="text-sm text-[#525E55] max-w-sm leading-relaxed">
            Essential civic infrastructure paired with orchard plantations and restful weekend
            spaces for multi-generational family living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {FEATURED_GALLERY.map((photo) => (
            <figure key={photo.title} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#EFECE4] mb-4">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className="font-serif text-lg font-semibold text-[#1E352B]">
                  {photo.title}
                </span>
                <span className="text-xs text-[#525E55]">{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DED9CE] border border-[#DED9CE] rounded-sm overflow-hidden">
          {AMENITIES.map((amenity, index) => {
            const isLastFeature = index === AMENITIES.length - 1;
            return (
              <div
                key={amenity.id}
                className={`bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:bg-[#FAF9F5] ${
                  isLastFeature ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-12' : ''
                }`}
              >
                <div className={isLastFeature ? 'lg:max-w-2xl' : ''}>
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 flex items-center justify-center bg-[#EFECE4] rounded-sm">
                      <AmenityIcon icon={amenity.icon} />
                    </span>
                    <span className="text-xs font-medium text-[#6B746D] tabular-nums">
                      {amenity.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#1E352B] leading-snug mb-2.5">
                    {amenity.title}
                  </h3>

                  <p className="text-sm text-[#4A554C] leading-relaxed">
                    {amenity.description}
                  </p>
                </div>

                <div
                  className={`text-xs font-medium text-[#B85C3E] ${
                    isLastFeature
                      ? 'mt-5 lg:mt-0 lg:shrink-0 lg:text-right pt-4 lg:pt-0 border-t lg:border-t-0 border-[#DED9CE]'
                      : 'mt-6 pt-4 border-t border-[#EFECE4]'
                  }`}
                >
                  {amenity.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
