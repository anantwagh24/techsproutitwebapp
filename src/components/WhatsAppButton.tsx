import { COMPANY_INFO } from '../data/siteData';

const WHATSAPP_HREF = `https://wa.me/918482950195?text=${encodeURIComponent(
  `Hello ${COMPANY_INFO.legalName}, I would like to discuss a project.`
)}`;

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tech Sprout on WhatsApp"
      className="group fixed top-1/2 right-4 z-40 flex -translate-y-1/2 items-center gap-2.5 md:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-black/8 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1d1d1f] opacity-0 shadow-lg backdrop-blur-md transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block">
        Chat on WhatsApp
      </span>

      <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 transition duration-300 group-hover:scale-110">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-45"
        />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.76 12.76 0 0 0 6.33 1.68h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2Zm7.45 18.2c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.17-1.25-.41-2.15-.8-3.78-1.63-6.24-5.44-6.43-5.69-.19-.25-1.53-2.04-1.53-3.89s.97-2.76 1.31-3.13c.34-.38.75-.47 1-.47h.72c.23 0 .54-.09.84.64.31.75 1.06 2.58 1.15 2.77.1.19.16.41.03.66-.12.25-.19.41-.38.63-.19.22-.39.49-.56.66-.19.19-.38.39-.16.77.22.38.97 1.6 2.08 2.59 1.43 1.27 2.63 1.67 3.01 1.85.38.19.6.16.82-.1.22-.25.94-1.1 1.19-1.47.25-.38.5-.31.84-.19.34.13 2.19 1.03 2.57 1.22.38.19.63.28.72.44.09.16.09.91-.22 1.79Z" />
        </svg>
      </span>
    </a>
  );
}
