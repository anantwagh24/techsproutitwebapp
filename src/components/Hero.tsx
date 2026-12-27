import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const SHOWCASE_CARDS = [
  {
    icon: Code2,
    label: 'Software & AI',
    title: 'Custom Apps & Cloud',
    desc: 'End-to-end architecture, mobile apps, testing, and lifecycle delivery.',
  },
  {
    icon: Cpu,
    label: 'Infrastructure',
    title: 'Hardware & Networks',
    desc: 'Enterprise assembly, data centers, and zero-downtime ops.',
  },
  {
    icon: GraduationCap,
    label: 'Operations',
    title: 'Managed IT & Training',
    desc: '24/7 support, CRM workflows, and career-ready talent.',
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="bg-grid-pattern relative overflow-hidden bg-[#ffffff] pt-36 pb-24 md:pt-44 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(242,101,34,0.14),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.4)_0%,#f9f9fb_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,101,34,0.18),rgba(99,102,241,0.08)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto flex max-w-[1160px] flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/90 px-4 py-1.5 text-[13px] font-medium text-[#6e6e73] shadow-xs backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#f26522]" />
          <span>AI-Era Engineering · {COMPANY_INFO.tagline}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mb-6 max-w-[15ch] text-[clamp(2.6rem,6vw,4.75rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-[#1d1d1f]"
        >
          Engineering the{' '}
          <span className="bg-gradient-to-br from-[#f26522] via-[#ff8b3d] to-[#d9480f] bg-clip-text text-transparent">
            digital backbone
          </span>{' '}
          of ambitious businesses.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mb-9 max-w-[58ch] text-[clamp(1.05rem,1.8vw,1.25rem)] leading-relaxed text-[#6e6e73]"
        >
          From custom software, AI-ready mobile apps, and resilient infrastructure to managed IT
          operations and technical training—Tech Sprout builds systems that scale and teams that
          thrive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mb-16 flex flex-wrap justify-center gap-3.5"
        >
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-full bg-[#f26522] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#f26522]/25 transition hover:-translate-y-0.5 hover:bg-[#e05312] hover:shadow-xl hover:shadow-[#f26522]/30"
          >
            Explore Shipped Apps
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#1d1d1f] shadow-2xs transition hover:-translate-y-0.5 hover:bg-[#f5f5f7]"
          >
            Start a Conversation
          </a>
        </motion.div>

        <div className="grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3">
          {SHOWCASE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.08 }}
                className="rounded-[20px] border border-black/8 bg-white/88 p-6 shadow-xs backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-[var(--font-mono)] text-[11px] font-semibold tracking-wider text-[#f26522] uppercase">
                    {card.label}
                  </span>
                  <Icon className="h-4.5 w-4.5 text-[#86868b]" />
                </div>
                <strong className="mb-1.5 block font-[var(--font-display)] text-lg font-semibold text-[#1d1d1f]">
                  {card.title}
                </strong>
                <p className="text-sm text-[#6e6e73]">{card.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
