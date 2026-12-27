import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Laptop,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/siteData';

const PRODUCT_ICONS: Record<string, typeof Palette> = {
  magicslate: Palette,
  bingemeter: Brain,
  warkariai: Sparkles,
  jijaucomputers: Laptop,
};

type FilterType = 'All' | 'Mobile App' | 'Live Web';

export function ProductsShowcase() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const filtered =
    filter === 'All' ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter);

  return (
    <section id="products" className="relative overflow-hidden bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-[600px]"
          >
            <span className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#f26522] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Product Lab &amp; Live Work</span>
            </span>
            <h2 className="mb-3 text-[clamp(2rem,3.8vw,3rem)] font-bold text-[#1d1d1f]">
              Apps &amp; platforms we’ve shipped.
            </h2>
            <p className="text-[17px] text-[#6e6e73]">
              From offline-first mobile apps to production e-commerce—crafted with modern
              architectures and real-world polish.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="inline-flex w-fit rounded-full border border-black/8 bg-[#f5f5f7] p-1">
            {(['All', 'Mobile App', 'Live Web'] as FilterType[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#1d1d1f] text-white shadow-xs'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, idx) => {
              const Icon = PRODUCT_ICONS[product.id] ?? Sparkles;
              return (
                <motion.article
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  onClick={() => setActiveProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProduct(product);
                    }
                  }}
                  className="group relative flex cursor-pointer flex-col justify-between gap-6 overflow-hidden rounded-[28px] border border-black/8 bg-[#f9f9fb] p-8 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-xs ring-1 ring-black/6"
                        style={{ color: product.accentColor }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[11px] font-medium text-[#6e6e73]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: product.accentColor }}
                          />
                          {product.category} · {product.status}
                        </span>
                        <h3 className="text-2xl font-bold text-[#1d1d1f]">{product.name}</h3>
                      </div>
                    </div>

                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/8 bg-white text-[#6e6e73] transition group-hover:border-black/15 group-hover:text-[#1d1d1f]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative">
                    <p className="mb-1.5 text-sm font-semibold text-[#1d1d1f]">
                      {product.subtitle}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#6e6e73]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="relative flex flex-wrap gap-2">
                    {product.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/8 bg-white/90 px-3 py-1 font-[var(--font-mono)] text-[11.5px] font-medium text-[#1d1d1f]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[28px] bg-white p-8 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product details"
                className="absolute top-6 right-6 grid h-9 w-9 place-items-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e8e8ed]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <span
                className="mb-2 inline-block font-[var(--font-mono)] text-xs font-semibold uppercase"
                style={{ color: activeProduct.accentColor }}
              >
                {activeProduct.category} · {activeProduct.status}
              </span>
              <h3 id="product-modal-title" className="mb-1 text-3xl font-bold text-[#1d1d1f]">
                {activeProduct.name}
              </h3>
              <p className="mb-4 text-sm font-semibold text-[#6e6e73]">{activeProduct.subtitle}</p>
              <p className="mb-6 text-[15.5px] leading-relaxed text-[#6e6e73]">
                {activeProduct.fullDescription}
              </p>

              <div className="mb-6 space-y-2.5 rounded-2xl bg-[#f5f5f7] p-5">
                {activeProduct.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#1d1d1f]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: activeProduct.accentColor }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {activeProduct.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-black/8 bg-[#f9f9fb] px-3 py-1 font-[var(--font-mono)] text-xs font-medium text-[#1d1d1f]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setActiveProduct(null)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#1d1d1f] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#333336]"
              >
                Build a Similar Product with Tech Sprout
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
