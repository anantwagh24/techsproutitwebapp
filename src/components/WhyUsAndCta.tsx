import { motion } from 'framer-motion';
import { WHY_US } from '../data/siteData';

export function WhyUsAndCta() {
  return (
    <>
      <section id="why-us" className="bg-[#f5f5f7] py-24 md:py-28">
        <div className="mx-auto max-w-[1160px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-[640px]"
          >
            <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
              Why Tech Sprout
            </span>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] font-bold text-[#1d1d1f]">
              Designed for trust. Built to last.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHY_US.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="rounded-[20px] border border-black/8 bg-white p-9 shadow-xs"
              >
                <h3 className="mb-2.5 text-[21px] font-bold text-[#1d1d1f]">{item.title}</h3>
                <p className="text-[15.5px] leading-relaxed text-[#6e6e73]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#1d1d1f] via-[#0b0c10] to-[#3a1a0c] py-24 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[680px] px-6"
        >
          <h2 className="mb-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-bold">
            Let’s build something extraordinary together.
          </h2>
          <p className="mb-8 text-[17px] text-[#d1d1d6]">
            Whether you need custom software, resilient infrastructure, managed operations, or
            technical training—we’re ready.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1d1d1f] transition hover:-translate-y-0.5 hover:bg-[#f5f5f7]"
          >
            Schedule a Consultation
          </a>
        </motion.div>
      </section>
    </>
  );
}
