import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';

export function Industries() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];

  return (
    <section id="industries" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-[640px]"
        >
          <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
            Industries We Serve
          </span>
          <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-bold text-[#1d1d1f]">
            Domain fluency across sectors.
          </h2>
        </motion.div>

        {/* Interactive Sector Pills */}
        <div className="mb-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Industries">
          {INDUSTRIES.map((ind) => {
            const isSelected = ind.id === selectedId;
            return (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(ind.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isSelected
                    ? 'bg-[#1d1d1f] text-white shadow-sm'
                    : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#ebebef] hover:text-[#1d1d1f]'
                }`}
              >
                <span className="mr-1.5 text-xs opacity-60">{ind.code}</span>
                {ind.name}
              </button>
            );
          })}
        </div>

        {/* Active Industry Spotlight Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-black/8 bg-[#f5f5f7] p-8 md:grid-cols-12 md:p-11"
          >
            <div className="md:col-span-7">
              <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
                Sector {activeIndustry.code}
              </span>
              <h3 className="mb-3 text-3xl font-bold text-[#1d1d1f]">{activeIndustry.name}</h3>
              <p className="text-[16.5px] leading-relaxed text-[#6e6e73]">
                {activeIndustry.summary}
              </p>
            </div>

            <div className="space-y-3 rounded-2xl bg-white p-6 shadow-xs md:col-span-5">
              <span className="block text-xs font-bold tracking-wider text-[#86868b] uppercase">
                Key Capabilities
              </span>
              {activeIndustry.capabilities.map((cap) => (
                <div key={cap} className="flex items-center gap-2.5 text-sm font-medium text-[#1d1d1f]">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f26522]/12 text-[#f26522]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
