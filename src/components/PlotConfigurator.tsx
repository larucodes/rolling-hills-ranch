import { ArrowRight, Ruler, Trees, Home } from 'lucide-react';
import { PLOT_OPTIONS, PlotOption } from '../data/projectData';

interface PlotConfiguratorProps {
  selectedGuntas: number;
  onSelectGuntas: (guntas: number) => void;
  onEnquireForPrice: (guntas: number) => void;
}

export function PlotConfigurator({
  selectedGuntas,
  onSelectGuntas,
  onEnquireForPrice,
}: PlotConfiguratorProps) {
  const activePlot: PlotOption =
    PLOT_OPTIONS.find((item) => item.guntas === selectedGuntas) ?? PLOT_OPTIONS[1];

  // Visual proportional footprint ratio relative to max 5-Gunta plot
  const footprintPercent = Math.round((activePlot.guntas / 5) * 100);
  const scaleSide = Math.round(Math.sqrt(activePlot.guntas / 5) * 100);

  return (
    <section
      id="plot-sizes"
      className="py-20 lg:py-28 bg-[#EFECE4] border-y border-[#DED9CE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#B85C3E] mb-3">
            Plot Size &amp; Unit Converter
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E352B] leading-[1.2] tracking-tight mb-4">
            Choose a farmland parcel built for your weekend villa.
          </h2>
          <p className="text-base text-[#455047] leading-relaxed">
            Every parcel within our 60-acre gated community is offered in clear, Vastu-compliant
            configurations from 2 to 5 Guntas. Conversion benchmark: 1 Gunta = 121 Sq. Yds. / 1,089
            Sq. Ft.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#DED9CE] rounded-sm overflow-hidden">
          <div className="border-b border-[#DED9CE] px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#FAF9F5]">
            <span className="text-sm font-medium text-[#1E352B]">
              Select Plot Configuration
            </span>

            <div
              role="tablist"
              aria-label="Select plot size in Guntas"
              className="inline-flex items-center gap-1 p-1 bg-[#EFECE4] rounded-sm self-start sm:self-auto"
            >
              {PLOT_OPTIONS.map((option) => {
                const isActive = option.guntas === activePlot.guntas;
                return (
                  <button
                    key={option.guntas}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onSelectGuntas(option.guntas)}
                    className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] tabular-nums ${
                      isActive
                        ? 'bg-[#1E352B] text-white'
                        : 'text-[#3F4B42] hover:text-[#1E352B] hover:bg-[#E5E0D5]'
                    }`}
                  >
                    {option.guntas} Guntas
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DED9CE]">
              <div>
                <div className="text-sm text-[#525E55] mb-2">
                  Selected Parcel
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {activePlot.acresShare} share of the 60-acre estate
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-[#DED9CE]">
                  <div>
                    <div className="text-xs font-medium text-[#525E55] mb-1">Guntas</div>
                    <div className="font-serif text-4xl font-semibold text-[#1E352B] tabular-nums">
                      {activePlot.guntas}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#525E55] mb-1">Sq. Yards</div>
                    <div className="font-serif text-4xl font-semibold text-[#1E352B] tabular-nums">
                      {activePlot.sqYards.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#525E55] mb-1">Sq. Feet</div>
                    <div className="font-serif text-4xl font-semibold text-[#B85C3E] tabular-nums">
                      {activePlot.sqFeet.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1E352B]">
                      <Home className="w-4 h-4 text-[#B85C3E]" strokeWidth={1.75} />
                      <span>Suggested Villa</span>
                    </div>
                    <p className="text-sm text-[#4A554C] leading-relaxed">
                      {activePlot.villaFootprint}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1E352B]">
                      <Trees className="w-4 h-4 text-[#3B5B46]" strokeWidth={1.75} />
                      <span>Orchard Plan</span>
                    </div>
                    <p className="text-sm text-[#4A554C] leading-relaxed">
                      {activePlot.orchardTrees}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1E352B]">
                      <Ruler className="w-4 h-4 text-[#525E55]" strokeWidth={1.75} />
                      <span>Ideal Usage</span>
                    </div>
                    <p className="text-sm text-[#4A554C] leading-relaxed">
                      {activePlot.idealFor}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#DED9CE]">
                <div className="text-xs text-[#525E55]">
                  {activePlot.dimensionsNote} · Clear Title &amp; Spot Registration
                </div>

                <button
                  type="button"
                  onClick={() => onEnquireForPrice(activePlot.guntas)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B85C3E] hover:bg-[#9A4A30] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E352B] focus-visible:ring-offset-2"
                >
                  <span>Enquire for Price</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#FAF9F5] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-[#525E55] mb-4">
                  <span>Proportional Footprint Comparison</span>
                  <span className="tabular-nums">{footprintPercent}% of 5-Gunta parcel</span>
                </div>

                <div className="relative aspect-square max-w-[280px] mx-auto my-4 border border-dashed border-[#B9B2A3] bg-[#F2EFE7] flex items-end justify-start p-3">
                  <span className="absolute top-2.5 right-2.5 text-[11px] font-medium text-[#6B746D] tabular-nums">
                    5 Guntas (605 sq. yds.)
                  </span>

                  <div
                    className="bg-[#1E352B] text-[#F7F5F0] border border-[#14251E] transition-all duration-300 ease-out flex flex-col justify-between p-3.5 relative"
                    style={{
                      width: `${scaleSide}%`,
                      height: `${scaleSide}%`,
                    }}
                  >
                    <div className="text-[11px] text-[#C8D4CC] font-medium tabular-nums">
                      {activePlot.guntas} {activePlot.guntas === 1 ? 'Gunta' : 'Guntas'}
                    </div>
                    <div>
                      <div className="font-serif text-lg sm:text-xl font-semibold text-white tabular-nums leading-none">
                        {activePlot.sqYards}
                      </div>
                      <div className="text-[11px] text-[#D5DED8] mt-1">sq. yards</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DED9CE]">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-[#525E55] border-b border-[#DED9CE]">
                      <th className="text-left font-medium pb-2">Size</th>
                      <th className="text-right font-medium pb-2">Sq. Yds.</th>
                      <th className="text-right font-medium pb-2">Sq. Ft.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DED9CE]/60">
                    {PLOT_OPTIONS.map((row) => {
                      const active = row.guntas === activePlot.guntas;
                      return (
                        <tr
                          key={row.guntas}
                          onClick={() => onSelectGuntas(row.guntas)}
                          className={`cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#EFECE4] text-[#1E352B] font-semibold'
                              : 'text-[#4A554C] hover:bg-[#F2EFE7]'
                          }`}
                        >
                          <td className="py-2 pl-1.5 tabular-nums">{row.guntas} Guntas</td>
                          <td className="py-2 text-right tabular-nums">
                            {row.sqYards.toLocaleString('en-IN')}
                          </td>
                          <td className="py-2 pr-1.5 text-right tabular-nums">
                            {row.sqFeet.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
