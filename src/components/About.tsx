import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
              About Tech Sprout
            </span>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] leading-[1.1] font-bold text-[#1d1d1f]">
              Technology with purpose. Growth by design.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 md:col-span-7"
          >
            <p className="text-xl leading-relaxed font-medium text-[#1d1d1f]">
              We are business and technology consultants dedicated to driving measurable success. At
              Tech Sprout, we pair deep engineering craft with practical advisory so organizations
              and individuals thrive in the digital age.
            </p>
            <p className="text-base leading-relaxed text-[#6e6e73]">
              Our core expertise spans custom software development, IT services, hardware and
              networking infrastructure, outsourcing and managed services, education and training,
              and research and development.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
