import { KEY_METRICS } from '../data/projectData';

export function MetricsBar() {
  return (
    <section
      aria-label="Key project specifications"
      className="w-full bg-[#1E352B] text-[#F7F5F0] border-b border-[#14251E]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-[#335042]/70 lg:divide-y-0 lg:divide-x">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 sm:py-8 px-2 sm:px-6 first:pl-0 lg:first:pl-2">
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-white tabular-nums tracking-tight">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-[#E7DED0]">{metric.label}</div>
              <div className="mt-0.5 text-xs text-[#C2CFC6]">{metric.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
