import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { PRODUCTS, SERVICES } from '../data/siteData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface QuickItem {
  id: string;
  label: string;
  category: string;
  href: string;
}

const ALL_ITEMS: QuickItem[] = [
  ...PRODUCTS.map((p) => ({
    id: `product-${p.id}`,
    label: `${p.name} — ${p.subtitle}`,
    category: p.category,
    href: '#products',
  })),
  ...SERVICES.map((s) => ({
    id: `service-${s.id}`,
    label: s.title,
    category: 'Service',
    href: '#services',
  })),
  { id: 'nav-about', label: 'About Tech Sprout', category: 'Section', href: '#about' },
  { id: 'nav-methodology', label: 'Our Methodology', category: 'Section', href: '#methodology' },
  { id: 'nav-industries', label: 'Industries We Serve', category: 'Section', href: '#industries' },
  { id: 'nav-contact', label: 'Contact & Pune Office', category: 'Section', href: '#contact' },
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const filtered = ALL_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
          >
            <div className="flex items-center gap-3 border-b border-black/8 px-5 py-4">
              <Search className="h-4.5 w-4.5 text-[#86868b]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to MagicSlate, BingeMeter, Warkari AI, Services..."
                className="w-full bg-transparent text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick search"
                className="rounded-full p-1 text-[#86868b] hover:bg-black/5 hover:text-[#1d1d1f]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#6e6e73]">
                  No matching products, services, or sections.
                </p>
              ) : (
                filtered.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm transition hover:bg-[#f5f5f7]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#f26522]" />
                      <span className="font-medium text-[#1d1d1f]">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-black/5 px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] text-[#6e6e73]">
                        {item.category}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#86868b]" />
                    </div>
                  </a>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
