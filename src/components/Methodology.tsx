import { useState } from 'react';
import { motion } from 'framer-motion';
import { METHODOLOGY_STEPS } from '../data/siteData';

export function Methodology() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="methodology" className="bg-[#0b0c10] py-24 text-white md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-[640px]"
        >
          <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#ff944d] uppercase">
            Our Methodology
          </span>
          <h2 className="mb-4 text-[clamp(2rem,3.8vw,3rem)] font-bold">
            Precision at every step.
          </h2>
          <p className="text-[17px] text-[#a1a1aa]">
            We deliver solutions through collaboration, innovation, and engineering rigor—building
            strong foundations for long-term growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {METHODOLOGY_STEPS.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`rounded-[20px] border p-8 text-left transition duration-300 ${
                  isActive
                    ? 'border-[#f26522]/70 bg-[#1a1d24] shadow-lg shadow-[#f26522]/10'
                    : 'border-white/12 bg-[#14161c] hover:border-white/25'
                }`}
              >
                <span className="mb-5 inline-block font-[var(--font-display)] text-sm font-bold text-[#ff944d]">
                  {item.step}
                </span>
                <h3 className="mb-3 text-[22px] font-bold">{item.title}</h3>
                <p className="mb-5 text-[15px] leading-relaxed text-[#a1a1aa]">
                  {item.description}
                </p>
                <span className="inline-block rounded-full bg-white/8 px-3 py-1 text-xs font-medium text-white/85">
                  {item.deliverable}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
