import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, Globe, GraduationCap, Server, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

const ICON_MAP: Record<string, typeof Code2> = {
  software: Code2,
  hardware: Server,
  outsourcing: Globe,
  training: GraduationCap,
};

export function ServicesBento() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="services" className="bg-[#f5f5f7] py-24 md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-[640px]"
        >
          <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
            Our Services
          </span>
          <h2 className="mb-4 text-[clamp(2rem,3.8vw,3rem)] font-bold text-[#1d1d1f]">
            Built for every layer of your stack.
          </h2>
          <p className="text-[17px] text-[#6e6e73]">
            Focused capabilities designed to work together seamlessly. Click any card to explore deliverables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id] ?? Code2;
            const colSpan = service.featured ? 'md:col-span-7' : 'md:col-span-5';
            const surfaceClass = service.dark
              ? 'bg-gradient-to-br from-[#1d1d1f] to-[#2c2c30] text-white border-transparent'
              : 'bg-white text-[#1d1d1f] border-black/8';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseMove={handleMouseMove}
                onClick={() => setSelectedService(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                className={`${colSpan} ${surfaceClass} group relative flex cursor-pointer flex-col justify-between gap-7 overflow-hidden rounded-[28px] border p-8 shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-9`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(242, 101, 34, 0.1), transparent 60%)',
                  }}
                />

                <div className="relative flex items-start justify-between">
                  <div
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${
                      service.dark
                        ? 'bg-white/12 text-[#ff944d]'
                        : 'bg-[#f26522]/10 text-[#f26522]'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full border transition ${
                      service.dark
                        ? 'border-white/15 text-white/70 group-hover:bg-white/10 group-hover:text-white'
                        : 'border-black/8 text-[#6e6e73] group-hover:bg-black/5 group-hover:text-[#1d1d1f]'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative">
                  <h3 className="mb-2.5 text-2xl font-bold">{service.title}</h3>
                  <p
                    className={`text-[15.5px] leading-relaxed ${
                      service.dark ? 'text-[#c7c7cc]' : 'text-[#6e6e73]'
                    }`}
                  >
                    {service.shortDesc}
                  </p>
                </div>

                <span
                  className={`relative text-xs font-semibold tracking-wide ${
                    service.dark ? 'text-[#ff944d]' : 'text-[#86868b]'
                  }`}
                >
                  {service.tag}
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[28px] bg-white p-8 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-6 right-6 grid h-9 w-9 place-items-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e8e8ed]"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <span className="mb-2 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
                {selectedService.tag}
              </span>
              <h3 id="service-modal-title" className="mb-3 text-2xl font-bold text-[#1d1d1f]">
                {selectedService.title}
              </h3>
              <p className="mb-6 text-[15.5px] leading-relaxed text-[#6e6e73]">
                {selectedService.fullDesc}
              </p>

              <div className="mb-7 space-y-2.5 rounded-2xl bg-[#f5f5f7] p-5">
                {selectedService.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#1d1d1f]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f26522]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#f26522] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e05312]"
              >
                Inquire about {selectedService.title}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
