import { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { LOCATION_POINTS } from '../data/projectData';

type FilterMode = 'all' | 'mins' | 'kms';

const FILTER_OPTIONS: { id: FilterMode; label: string }[] = [
  { id: 'all', label: 'All Landmarks' },
  { id: 'mins', label: 'By Drive Time' },
  { id: 'kms', label: 'By Distance' },
];

export function LocationSection() {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visiblePoints = LOCATION_POINTS.filter((item) => {
    if (filter === 'all') return true;
    return item.unit === filter;
  });

  const getProgressWidth = (metric: number, unit: 'mins' | 'kms') => {
    const maxVal = unit === 'mins' ? 30 : 20;
    return Math.min(100, Math.max(16, Math.round((metric / maxVal) * 100)));
  };

  return (
    <section
      id="location"
      className="py-20 lg:py-28 bg-[#1E352B] text-[#F7F5F0]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E0A98F] mb-3">
              Location Connectivity
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-[1.2] tracking-tight mb-4">
              Quietly tucked off Srisailam Highway, connected to Hyderabad&apos;s southern growth corridor.
            </h2>
            <p className="text-sm sm:text-base text-[#CBD6CE] leading-relaxed">
              Easy weekend access from the city alongside strong proximity to Pharma City, ORR,
              RGIA Airport, Foxconn, and TCS Adibatla.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter location landmarks"
            className="inline-flex items-center gap-1 p-1 bg-[#14251E] border border-[#304D40] rounded-sm self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A98F] ${
                    isActive
                      ? 'bg-[#B85C3E] text-white'
                      : 'text-[#C8D4CC] hover:text-white hover:bg-[#233E32]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePoints.map((point) => (
            <article
              key={point.id}
              className="bg-[#182B22] border border-[#2D4A3D] rounded-sm p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#B85C3E]/80"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-xs text-[#C4D1C8]">
                    {point.unit === 'mins' ? (
                      <Clock className="w-3.5 h-3.5 text-[#E0A98F] shrink-0" />
                    ) : (
                      <MapPin className="w-3.5 h-3.5 text-[#E0A98F] shrink-0" />
                    )}
                    <span>{point.unit === 'mins' ? 'Drive time' : 'Distance'}</span>
                  </div>

                  <span className="font-serif text-2xl font-semibold text-white tabular-nums shrink-0 leading-none">
                    {point.value}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-semibold text-[#F7F5F0] leading-snug mb-2">
                  {point.place}
                </h3>

                <p className="text-xs text-[#B9C7BE] leading-relaxed">
                  {point.note}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#294337]">
                <div className="h-1 w-full bg-[#2B4639] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B85C3E] transition-all duration-300"
                    style={{ width: `${getProgressWidth(point.metric, point.unit)}%` }}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#A8B8AE]">
          Approximate drive times and road distances measured from Rolling Hills Ranch, Kandukuru
          corridor, Hyderabad under typical traffic conditions.
        </p>
      </div>
    </section>
  );
}
