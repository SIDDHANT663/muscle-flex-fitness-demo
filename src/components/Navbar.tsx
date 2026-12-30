import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { type BookingTypeId, BUSINESS_INFO, getWhatsAppUrl } from '../data/siteData';
import {
  EDITORIAL_EASE,
  MICRO_TRANSITION,
  SQUASH_TAP,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

const SECTION_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'memberships', label: 'Memberships' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof SECTION_LINKS)[number]['id'];

interface NavbarProps {
  onOpenBooking: (type?: BookingTypeId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 32);

      const viewportOffset = window.innerHeight * 0.34;
      let current: SectionId = 'home';

      for (const item of SECTION_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportOffset) {
          current = item.id;
        }
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,padding,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || mobileOpen
            ? 'bg-[#171717]/90 backdrop-blur-xl border-b border-[#343434] py-3 shadow-[0_12px_32px_rgba(0,0,0,0.4)]'
            : 'bg-gradient-to-b from-[#111111]/78 via-[#111111]/25 to-transparent border-b border-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Original Circular Emblem + Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, 'home')}
            className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <BrandLogo
              size="sm"
              priority
              animateEntrance
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
            <span className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.18em] text-[#F5F2EA] group-hover:text-[#E9DFC6] transition-colors duration-200">
              {BUSINESS_INFO.brandShort}
            </span>
          </a>

          {/* Centered Desktop Anchor Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.04em]"
          >
            {SECTION_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#E9DFC6]'
                      : 'text-[#A6A19A] hover:text-[#F5F2EA]'
                  }`}
                >
                  <span>{item.label}</span>
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#A6A19A]/50 origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={TACTILE_SPRING}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E9DFC6]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Primary Warm Ivory CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
              transition={TACTILE_SPRING}
              onClick={() => onOpenBooking('free-trial')}
              className="group hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-5 py-2.5 text-xs font-display font-bold uppercase tracking-[0.12em] text-[#171717] whitespace-nowrap shrink-0 transition-colors duration-200 shadow-[0_8px_24px_rgba(0,0,0,0.32)]"
            >
              <span>Book a Session</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={TACTILE_SPRING}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-full border border-[#A6A19A]/25 bg-[#343434]/40 text-[#F5F2EA] hover:border-[#E9DFC6]/50 transition-colors duration-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 45 }}
                    transition={MICRO_TRANSITION}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, rotate: 45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -45 }}
                    transition={MICRO_TRANSITION}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Curtain Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 lg:hidden bg-[#171717]/98 backdrop-blur-2xl pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#343434]">
              {SECTION_LINKS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.045,
                      duration: 0.36,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleAnchorClick(e, item.id)}
                      className={`group flex items-center justify-between py-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-200 ${
                        isActive ? 'text-[#E9DFC6]' : 'text-[#F5F2EA] hover:text-[#E9DFC6]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-[#A6A19A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E9DFC6]" />
                    </a>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.28,
                duration: 0.36,
                ease: EDITORIAL_EASE,
              }}
              className="pt-8 space-y-4"
            >
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                transition={TACTILE_SPRING}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking('free-trial');
                }}
                className="flex items-center justify-center w-full rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#171717] transition-colors duration-200"
              >
                Book a Session
              </motion.button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#343434] text-xs font-medium text-[#F5F2EA] hover:border-[#A6A19A]/50 transition-colors duration-200"
                >
                  <Phone className="h-4 w-4 text-[#E9DFC6]" />
                  <span>Call Club</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-[#343434] text-xs font-medium text-[#F5F2EA] hover:border-[#A6A19A]/50 transition-colors duration-200"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E9DFC6]" />
                </a>
              </div>

              <p className="text-xs text-[#A6A19A] text-center pt-1">
                {BUSINESS_INFO.neighborhood}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
