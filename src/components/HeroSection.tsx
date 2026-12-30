import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  type BookingTypeId,
  BUSINESS_INFO,
  getWhatsAppUrl,
  IMAGES,
} from '../data/siteData';
import { BrandLogo } from './BrandLogo';
import {
  AccentRule,
  EDITORIAL_EASE,
  MaskedText,
  SQUASH_TAP,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { HeroImageSkeleton } from './Skeletons';

interface HeroSectionProps {
  onOpenBooking: (type?: BookingTypeId) => void;
}

const HERO_DISCIPLINES = [
  {
    id: 'strength',
    title: 'Strength Training',
    detail: 'Free weights & compound lifts',
    action: 'scroll' as const,
    targetId: 'facilities',
  },
  {
    id: 'cardio',
    title: 'Cardio Conditioning',
    detail: 'Endurance & stamina output',
    action: 'scroll' as const,
    targetId: 'facilities',
  },
  {
    id: 'personal',
    title: 'Personal Training',
    detail: '1-on-1 guided coaching',
    action: 'booking' as const,
    bookingType: 'personal-training' as BookingTypeId,
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  const heroRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const img = heroImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setHeroLoaded(true);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Restrained multi-plane scroll parallax
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const disciplineParallaxY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const clubCardParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const headlineParallaxY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleExploreMemberships = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('memberships');
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Muscle Flex Fitness Club Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#111111] flex flex-col justify-between pt-24 pb-12 lg:pt-28 lg:pb-14"
    >
      {/* Genuine Hero Image Skeleton while decoding — zero layout shift */}
      {!heroLoaded && <HeroImageSkeleton className="z-0" />}

      {/* Full-bleed Cinematic Background Photograph with Mask Reveal + Subtle Background Zoom */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0.25, clipPath: 'inset(4% 0% 0% 0%)' }
        }
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.15, ease: EDITORIAL_EASE }}
        className="absolute inset-0 z-0 will-change-[transform,clip-path]"
      >
        <motion.div
          initial={prefersReducedMotion ? { scale: 1.02 } : { scale: 1.08 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.6, ease: EDITORIAL_EASE }}
          className="h-full w-full will-change-transform"
        >
          <img
            ref={heroImgRef}
            src={IMAGES.heroAthlete}
            alt="Athlete executing an explosive barbell lift inside a dark architectural gym"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            onLoad={() => setHeroLoaded(true)}
            className={`h-full w-full object-cover object-[58%_22%] sm:object-[54%_24%] lg:object-center transition-opacity duration-700 ${
              heroLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </motion.div>

        {/* Heritage Charcoal & Deep Black Atmospheric Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/88 via-[#171717]/42 to-[#111111]/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/32 to-[#111111]/52" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_36%,transparent_22%,rgba(17,17,17,0.72)_92%)]" />
      </motion.div>

      {/* Asymmetrical Editorial Foreground */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 lg:gap-8">
        {/* Top Row: Oversized Left Headline + Interactive Club Disciplines Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2 lg:pt-4">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: headlineParallaxY }}
            className="lg:col-span-7 will-change-transform"
          >
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: EDITORIAL_EASE }}
              className="text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase text-[#A6A19A] mb-3"
            >
              {BUSINESS_INFO.neighborhood}
            </motion.p>

            <MaskedText
              text="TRAIN."
              as="h1"
              mode="mount"
              delay={0.2}
              duration={0.95}
              className="font-display font-extrabold uppercase text-[#F5F2EA] tracking-[-0.04em] leading-[0.88] text-[clamp(3.75rem,13vw,8.8rem)] select-none"
            />
          </motion.div>

          {/* Interactive Club Disciplines Index (Top-Right Editorial Slot) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: disciplineParallaxY }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.88, delay: 0.44, ease: EDITORIAL_EASE }}
            className="hidden lg:flex lg:col-span-5 flex-col items-end pt-3 will-change-transform"
          >
            <div className="w-full max-w-[368px] space-y-2.5">
              <div className="flex items-center justify-between px-1 pb-0.5">
                <p className="text-xs font-medium text-[#E9DFC6]/90">
                  Core Training Disciplines
                </p>
                <span className="text-[11px] text-[#A6A19A]">Explore or Book</span>
              </div>

              {HERO_DISCIPLINES.map((discipline, idx) => {
                const offsetX = idx * 8;
                return (
                  <motion.button
                    key={discipline.id}
                    type="button"
                    onClick={() =>
                      discipline.action === 'booking'
                        ? onOpenBooking(discipline.bookingType)
                        : scrollToSection(discipline.targetId)
                    }
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, x: offsetX }
                        : { opacity: 0, x: offsetX + 18 }
                    }
                    animate={{ opacity: 1, x: offsetX }}
                    whileHover={prefersReducedMotion ? undefined : { x: offsetX - 4 }}
                    whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                    transition={{
                      duration: 0.65,
                      delay: 0.52 + idx * 0.08,
                      ease: EDITORIAL_EASE,
                    }}
                    className="group w-full glass-strip rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-left transition-colors duration-200 hover:border-[#E9DFC6]/50 hover:bg-[#343434]/50"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[#F5F2EA] group-hover:text-[#E9DFC6] transition-colors duration-200 truncate">
                        {discipline.title}
                      </p>
                      <p className="text-[11px] text-[#A6A19A] mt-0.5 truncate">
                        {discipline.detail}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#A6A19A] group-hover:text-[#E9DFC6] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Direct Club Access Card (Left) + Secondary Display Headline & Two CTAs (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-1">
          {/* Verified Prabhadevi Club Access Card (Desktop Bottom-Left Slot) */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: clubCardParallaxY }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease: EDITORIAL_EASE }}
            className="hidden lg:block lg:col-span-4 will-change-transform"
          >
            <div className="glass-panel rounded-2xl p-5 max-w-[316px] space-y-4 transition-colors duration-300 hover:border-[#E9DFC6]/40">
              {/* Emblem + Verified Club Identity */}
              <div className="flex items-center gap-3.5">
                <BrandLogo size="xs" priority />
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[#F5F2EA] truncate">
                    {BUSINESS_INFO.brandFull}
                  </p>
                  <p className="text-xs text-[#A6A19A] truncate mt-0.5">
                    S.K. Bole Road · Agar Bazar
                  </p>
                </div>
              </div>

              {/* Verified Club Location Line */}
              <div className="pt-3.5 border-t border-[#A6A19A]/18">
                <p className="text-[11px] text-[#A6A19A]">
                  Prabhadevi, Mumbai · Ground Floor
                </p>
              </div>

              {/* One-Tap Direct Utility Actions */}
              <div className="pt-3.5 border-t border-[#A6A19A]/18 flex items-center justify-between gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F2EA] hover:text-[#E9DFC6] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E9DFC6] shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    aria-label="Jump to interactive Google Map"
                    title="View live map"
                    className="h-8 w-8 rounded-lg border border-[#A6A19A]/25 bg-[#343434]/35 hover:border-[#E9DFC6]/60 hover:text-[#E9DFC6] text-[#F5F2EA] flex items-center justify-center transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message Muscle Flex on WhatsApp"
                    title="WhatsApp enquiry"
                    className="h-8 w-8 rounded-lg border border-[#A6A19A]/25 bg-[#343434]/35 hover:border-[#E9DFC6]/60 hover:text-[#E9DFC6] text-[#F5F2EA] flex items-center justify-center transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Lower-Right Oversized Headline, Supporting Line & Two CTAs */}
          <div className="lg:col-span-8 lg:pl-8 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <AccentRule
                  mode="mount"
                  delay={0.32}
                  className="h-[1.5px] w-9 bg-[#E9DFC6] shrink-0"
                />
                <MaskedText
                  text="BUILT THROUGH DISCIPLINE."
                  as="p"
                  mode="mount"
                  delay={0.38}
                  stagger={0.05}
                  duration={0.75}
                  className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#E9DFC6]"
                />
              </div>

              <MaskedText
                text="YOUR LIMITS."
                as="h2"
                mode="mount"
                delay={0.3}
                stagger={0.09}
                duration={0.95}
                className="font-display font-extrabold uppercase text-[#F5F2EA] tracking-[-0.035em] leading-[0.9] text-[clamp(2.8rem,8.5vw,6rem)] text-balance"
              />
            </div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.52, ease: EDITORIAL_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                transition={TACTILE_SPRING}
                onClick={() => onOpenBooking('free-trial')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-7 py-4 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200 shadow-[0_14px_34px_rgba(0,0,0,0.42)] whitespace-nowrap"
              >
                <span>START YOUR JOURNEY</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </motion.button>

              <motion.a
                href="#memberships"
                onClick={handleExploreMemberships}
                whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                transition={TACTILE_SPRING}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#A6A19A]/35 bg-[#343434]/30 hover:bg-[#343434]/55 hover:border-[#E9DFC6]/65 backdrop-blur-md px-7 py-4 font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.13em] text-[#F5F2EA] transition-colors duration-200 whitespace-nowrap"
              >
                <span>EXPLORE MEMBERSHIPS</span>
                <ArrowUpRight className="h-4 w-4 text-[#E9DFC6] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>

            {/* Compact Prabhadevi Club Access Bar on Mobile */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.62, ease: EDITORIAL_EASE }}
              className="pt-3 lg:hidden"
            >
              <div className="glass-panel rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 max-w-md">
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.06em] text-[#F5F2EA] truncate">
                    Agar Bazar · Prabhadevi
                  </p>
                  <p className="text-[11px] text-[#E9DFC6]/90 truncate mt-0.5">
                    AC · Water Cooler · Wi-Fi
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    aria-label="Call Muscle Flex Fitness Club"
                    className="h-10 w-10 rounded-lg border border-[#A6A19A]/25 bg-[#343434]/40 text-[#E9DFC6] flex items-center justify-center transition-colors active:scale-95"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    aria-label="View club location map"
                    className="h-10 w-10 rounded-lg border border-[#A6A19A]/25 bg-[#343434]/40 text-[#E9DFC6] flex items-center justify-center transition-colors active:scale-95"
                  >
                    <MapPin className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
