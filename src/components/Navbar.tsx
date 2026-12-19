import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookVisit: () => void;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Plot Sizes', href: '#plot-sizes' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar({ onBookVisit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#DED9CE]'
          : 'bg-[#F7F5F0] border-b border-[#DED9CE]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#1E352B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] rounded-sm"
        >
          Laharika Green | Rolling Hills Ranch
        </a>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A554C]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-[#1E352B] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B85C3E] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookVisit}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#B85C3E] hover:bg-[#9A4A30] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E352B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0]"
          >
            Book Site Visit
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1E352B] hover:bg-[#EFECE4] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DED9CE] bg-[#F7F5F0]">
          <nav
            aria-label="Mobile"
            className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="py-3 px-2 text-base font-medium text-[#1C241E] hover:text-[#B85C3E] border-b border-[#DED9CE]/60 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookVisit();
              }}
              className="mt-3 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-[#B85C3E] hover:bg-[#9A4A30] rounded-sm transition-colors cursor-pointer"
            >
              Book Site Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
