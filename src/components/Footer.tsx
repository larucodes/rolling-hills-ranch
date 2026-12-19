import { PROJECT_INFO } from '../data/projectData';

export function Footer() {
  return (
    <footer className="bg-[#14251E] text-[#D5DED8] border-t border-[#263F34]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#263F34]">
          <div className="md:col-span-5">
            <div className="font-serif text-xl font-semibold text-white mb-2">
              {PROJECT_INFO.name}
            </div>
            <p className="text-sm text-[#B8C6BC] leading-relaxed max-w-sm">
              A 60-acre gated natural farming community and weekend farm villa sanctuary by{' '}
              {PROJECT_INFO.brand}, situated near Srisailam Highway, Hyderabad.
            </p>
            <p className="mt-4 text-xs text-[#98A99E]">{PROJECT_INFO.compliance}</p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold text-[#E7DED0] mb-4">Quick Links</div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#overview" className="hover:text-white transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#highlights" className="hover:text-white transition-colors">
                  Highlights
                </a>
              </li>
              <li>
                <a href="#plot-sizes" className="hover:text-white transition-colors">
                  Plot Sizes
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Location
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book Site Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold text-[#E7DED0] mb-4">Corporate Office</div>
            <div className="space-y-2 text-sm text-[#CBD6CE]">
              <div className="font-medium text-white">{PROJECT_INFO.brand}</div>
              <div>
                Phone:{' '}
                <a
                  href={PROJECT_INFO.phoneHref}
                  className="hover:text-white underline decoration-[#4F6E5F] underline-offset-4 tabular-nums transition-colors"
                >
                  {PROJECT_INFO.phone}
                </a>
              </div>
              <div>
                Email:{' '}
                <a
                  href={PROJECT_INFO.emailHref}
                  className="hover:text-white underline decoration-[#4F6E5F] underline-offset-4 transition-colors"
                >
                  {PROJECT_INFO.email}
                </a>
              </div>
              <div className="pt-1 text-xs text-[#98A99E]">
                60 Acres Total Extent · 2–5 Gunta Plots
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#98A99E]">
          <div>&copy; {PROJECT_INFO.brand}. All rights reserved.</div>
          <div>
            {PROJECT_INFO.name} · {PROJECT_INFO.totalExtent} · Hyderabad
          </div>
        </div>
      </div>
    </footer>
  );
}
