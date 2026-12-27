import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Software Development');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'success'; text: string }>({
    type: 'idle',
    text: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please complete all required fields.' });
      return;
    }

    setStatus({
      type: 'success',
      text: `Thanks, ${name.trim()}! Opening your email client for ${interest}...`,
    });

    const subject = encodeURIComponent(`[Tech Sprout Inquiry] ${interest} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nInterest: ${interest}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-white py-24 md:py-28">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <span className="mb-3 inline-block text-xs font-bold tracking-widest text-[#f26522] uppercase">
              Contact Us
            </span>
            <h2 className="mb-4 text-[clamp(2rem,3.8vw,3rem)] font-bold text-[#1d1d1f]">
              Visit us in Pune or send a message.
            </h2>
            <p className="mb-9 text-base text-[#6e6e73]">
              We respond to all project inquiries and career applications within one business day.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#86868b] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#f26522]" />
                  <span>Address</span>
                </div>
                <p className="text-[15px] font-medium text-[#1d1d1f]">{COMPANY_INFO.address}</p>
              </div>

              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#86868b] uppercase">
                  <Mail className="h-3.5 w-3.5 text-[#f26522]" />
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[15px] font-medium text-[#1d1d1f] transition hover:text-[#f26522]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#86868b] uppercase">
                  <Phone className="h-3.5 w-3.5 text-[#f26522]" />
                  <span>Phone</span>
                </div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-[15px] font-medium text-[#1d1d1f] transition hover:text-[#f26522]"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#86868b] uppercase">
                  <Clock className="h-3.5 w-3.5 text-[#f26522]" />
                  <span>Office Hours</span>
                </div>
                <p className="text-[15px] font-medium text-[#1d1d1f]">{COMPANY_INFO.hours}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-black/8 bg-[#f5f5f7] p-7 md:col-span-7 md:p-9"
          >
            <div className="mb-4">
              <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold text-[#1d1d1f]">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Kulkarni"
                required
                className="w-full rounded-xl border border-black/12 bg-white px-3.5 py-3 text-[15px] text-[#1d1d1f] transition focus:border-[#f26522] focus:ring-3 focus:ring-[#f26522]/15 focus:outline-none"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold text-[#1d1d1f]">
                Work Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="w-full rounded-xl border border-black/12 bg-white px-3.5 py-3 text-[15px] text-[#1d1d1f] transition focus:border-[#f26522] focus:ring-3 focus:ring-[#f26522]/15 focus:outline-none"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="interest" className="mb-1.5 block text-[13px] font-semibold text-[#1d1d1f]">
                Area of Interest
              </label>
              <select
                id="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-white px-3.5 py-3 text-[15px] text-[#1d1d1f] transition focus:border-[#f26522] focus:ring-3 focus:ring-[#f26522]/15 focus:outline-none"
              >
                <option value="Software Development">Software Development</option>
                <option value="Hardware & Networking">Hardware &amp; Networking</option>
                <option value="Outsourcing & IT Services">Outsourcing &amp; IT-Enabled Services</option>
                <option value="Training & Consultancy">Training &amp; Consultancy</option>
                <option value="Careers">Careers at Tech Sprout</option>
              </select>
            </div>

            <div className="mb-5">
              <label htmlFor="message" className="mb-1.5 block text-[13px] font-semibold text-[#1d1d1f]">
                Project or Inquiry Details
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about what you're building..."
                required
                className="w-full rounded-xl border border-black/12 bg-white px-3.5 py-3 text-[15px] text-[#1d1d1f] transition focus:border-[#f26522] focus:ring-3 focus:ring-[#f26522]/15 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#f26522] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#f26522]/25 transition hover:bg-[#e05312]"
            >
              Send Message
            </button>

            {status.type !== 'idle' && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-3.5 flex items-center gap-2 text-sm font-medium ${
                  status.type === 'error' ? 'text-red-700' : 'text-emerald-700'
                }`}
              >
                {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{status.text}</span>
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
