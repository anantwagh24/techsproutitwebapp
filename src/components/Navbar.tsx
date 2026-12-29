import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Industries', href: '#industries' },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-black/8 bg-white/85 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-white/65 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-6">
          <a href="#home" className="flex shrink-0 items-center gap-2.5">
            {!logoError ? (
              <img
                src={COMPANY_INFO.logoUrl}
                alt="Tech Sprout Logo"
                className="h-8.5 w-8.5 rounded-[9px] object-cover"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="grid h-8.5 w-8.5 place-items-center rounded-[9px] bg-gradient-to-br from-[#f26522] to-[#ff944d] font-[var(--font-display)] text-xs font-extrabold text-white">
                TS
              </span>
            )}
            <span className="font-[var(--font-display)] text-[17px] font-bold tracking-tight text-[#1d1d1f]">
              {COMPANY_INFO.name}{' '}
              <span className="hidden font-medium text-[#6e6e73] sm:inline">IT Pvt Ltd</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Quick search"
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-black/8 bg-[#f5f5f7] px-3 py-1.5 text-xs font-medium text-[#6e6e73] transition hover:border-black/15 hover:text-[#1d1d1f] lg:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Quick Jump</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] text-[#86868b] shadow-2xs">
                ⌘K
              </kbd>
            </button>

            <a
              href="#contact"
              className="hidden rounded-full bg-[#1d1d1f] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#333336] md:inline-flex"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="grid h-9 w-9 place-items-center rounded-full text-[#1d1d1f] transition hover:bg-black/5 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/35 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 w-[min(300px,82vw)] bg-white p-7 pt-24 shadow-2xl md:hidden"
              aria-label="Mobile Navigation"
            >
              <div className="flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-[var(--font-display)] text-xl font-semibold text-[#1d1d1f]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-[#f26522] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#f26522]/25"
                >
                  Contact Us
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
