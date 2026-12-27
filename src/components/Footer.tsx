import { COMPANY_INFO } from '../data/siteData';

export function Footer() {
  return (
    <footer className="border-t border-black/8 bg-[#f5f5f7] py-10">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-5 px-6">
        <div className="flex flex-col gap-0.5">
          <strong className="font-[var(--font-display)] text-sm font-bold text-[#1d1d1f]">
            {COMPANY_INFO.legalName}
          </strong>
          <span className="text-[13px] text-[#6e6e73]">{COMPANY_INFO.tagline}</span>
        </div>

        <div className="flex flex-wrap gap-6 text-[13.5px] text-[#6e6e73]">
          <a href="#about" className="transition hover:text-[#1d1d1f]">
            About
          </a>
          <a href="#services" className="transition hover:text-[#1d1d1f]">
            Services
          </a>
          <a href="#products" className="transition hover:text-[#1d1d1f]">
            Products
          </a>
          <a href="#methodology" className="transition hover:text-[#1d1d1f]">
            Methodology
          </a>
          <a href="#industries" className="transition hover:text-[#1d1d1f]">
            Industries
          </a>
          <a href="#contact" className="transition hover:text-[#1d1d1f]">
            Contact
          </a>
        </div>

        <p className="text-[13px] text-[#86868b]">
          © 2026 {COMPANY_INFO.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
