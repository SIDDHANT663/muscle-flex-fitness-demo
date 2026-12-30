import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from './MotionPrimitives';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'memberships', label: 'Memberships' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer className="bg-[#111111] border-t border-[#343434] text-[#F5F2EA]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-12 border-b border-[#343434]">
          {/* Larger Original Emblem + Brand Identity */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <motion.a
              href="#home"
              onClick={(e) => handleAnchorClick(e, 'home')}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
              aria-label="Back to top"
              className="inline-flex shrink-0"
            >
              <BrandLogo
                size="lg"
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              />
            </motion.a>

            <div className="space-y-1.5">
              <a
                href="#home"
                onClick={(e) => handleAnchorClick(e, 'home')}
                className="inline-block font-display text-lg font-extrabold uppercase tracking-[0.18em] text-[#E9DFC6]"
              >
                {BUSINESS_INFO.brandShort}
              </a>
              <p className="text-xs text-[#A6A19A] leading-relaxed">
                {BUSINESS_INFO.brandFull} · {BUSINESS_INFO.neighborhood}
              </p>
              <p className="text-xs text-[#A6A19A]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#F5F2EA] hover:text-[#E9DFC6] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Anchor Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-medium uppercase tracking-[0.14em]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleAnchorClick(e, link.id)}
                className="text-[#A6A19A] hover:text-[#E9DFC6] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Quiet Attribution */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A6A19A]">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandFull}
          </span>
          <p className="text-[#A6A19A]/75">{BUSINESS_INFO.demoCredit}</p>
        </div>
      </div>
    </footer>
  );
};
