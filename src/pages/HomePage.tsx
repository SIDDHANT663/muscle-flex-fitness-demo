import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  type BookingTypeId,
  BUSINESS_INFO,
  getWhatsAppUrl,
  IMAGES,
  MEMBERSHIP_PLANS,
  TRAINING_OFFERINGS,
} from '../data/siteData';
import { HeroSection } from '../components/HeroSection';
import { EditorialImage } from '../components/EditorialImage';
import { ClubLocationMap } from '../components/ClubLocationMap';
import {
  CARD_TRANSITION,
  ImageReveal,
  MaskedText,
  ParallaxFrame,
  Reveal,
  SQUASH_TAP,
  StaggerGroup,
  StaggerItem,
  TACTILE_SPRING,
} from '../components/MotionPrimitives';
import { MembershipGridSkeleton } from '../components/Skeletons';

interface HomePageProps {
  onOpenBooking: (type?: BookingTypeId) => void;
  onSelectPlan: (planId: string) => void;
}

const CORE_PLANS = MEMBERSHIP_PLANS.filter((plan) => plan.category === 'membership');

export const HomePage: React.FC<HomePageProps> = ({
  onOpenBooking,
  onSelectPlan,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [strengthOffering, cardioOffering, personalOffering] = TRAINING_OFFERINGS;

  return (
    <div className="bg-[#171717] text-[#F5F2EA]">
      {/* SECTION A: FULL-SCREEN CINEMATIC HERO */}
      <HeroSection onOpenBooking={onOpenBooking} />

      {/* SECTION B: ABOUT — SHORT EDITORIAL INTRODUCTION */}
      <section
        id="about"
        aria-label="About Muscle Flex Fitness Club"
        className="relative bg-[#171717] py-24 sm:py-28 lg:py-36 border-t border-[#343434] scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Balanced Editorial Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Editorial Portrait Photograph */}
            <div className="lg:col-span-5">
              <ImageReveal
                direction="up"
                className="relative rounded-2xl overflow-hidden border border-[#343434] bg-[#111111]"
              >
                <ParallaxFrame offset={16} className="aspect-[4/5] w-full">
                  <EditorialImage
                    src={IMAGES.brandIntro}
                    alt="Athlete preparing hands with chalk beside matte black barbell plates"
                    loading="lazy"
                    className="h-full w-full object-cover object-[58%_25%] scale-[1.04]"
                  />
                </ParallaxFrame>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/72 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#A6A19A]">
                  <span>Prabhadevi, Mumbai</span>
                  <span className="text-[#E9DFC6]">Agar Bazar</span>
                </div>
              </ImageReveal>
            </div>

            {/* Minimal Editorial Copy & Verified Location Reference */}
            <div className="lg:col-span-7 lg:pl-6 space-y-8">
              <MaskedText
                text="MORE THAN A WORKOUT."
                as="h2"
                className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.96] text-[#E9DFC6] text-balance"
              />

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-[#F5F2EA]/80 leading-relaxed max-w-xl">
                  {BUSINESS_INFO.brandFull} is a focused training environment built for
                  consistency. Designed around structured strength training, dedicated
                  cardio conditioning, and individualized personal coaching — without
                  distraction, clutter, or compromise.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="pt-6 border-t border-[#343434] grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                  <div className="space-y-1.5">
                    <p className="font-mono uppercase tracking-[0.18em] text-[#A6A19A]">
                      Location
                    </p>
                    <p className="text-sm text-[#F5F2EA] font-medium">
                      S.K. Bole Road, Agar Bazar
                    </p>
                    <p className="text-[#A6A19A]">Prabhadevi, Mumbai 400028</p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono uppercase tracking-[0.18em] text-[#A6A19A]">
                      Club Essentials
                    </p>
                    <p className="text-sm text-[#F5F2EA] font-medium">
                      Air Conditioning · Water Cooler · Wi-Fi
                    </p>
                    <p className="text-[#A6A19A]">
                      Climate-controlled strength floor
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: FACILITIES — THREE ASYMMETRICAL VISUAL BLOCKS */}
      <section
        id="facilities"
        aria-label="Training Facilities"
        className="relative bg-[#111111] py-24 sm:py-28 lg:py-36 border-t border-[#343434] scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Editorial Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#343434]">
            <MaskedText
              text="BUILT FOR PERFORMANCE."
              as="h2"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.96] text-[#E9DFC6]"
            />

            <p className="text-sm text-[#A6A19A] max-w-sm leading-relaxed">
              Three core disciplines under one roof — calibrated for lifters, runners,
              and members committed to steady progression.
            </p>
          </div>

          {/* Precision 3-Column 4:3 Architectural Grid — Aligned Baselines & Natural L-to-R Eye Flow */}
          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-14 lg:pt-16"
          >
            {[
              {
                offering: strengthOffering,
                title: 'Strength Training',
                objectPos: 'object-center',
                ctaLabel: 'Book a Trial',
                bookingType: 'free-trial' as BookingTypeId,
              },
              {
                offering: cardioOffering,
                title: 'Cardio',
                objectPos: 'object-[52%_30%]',
                ctaLabel: 'Experience the Floor',
                bookingType: 'free-trial' as BookingTypeId,
              },
              {
                offering: personalOffering,
                title: 'Personal Training',
                objectPos: 'object-[46%_32%]',
                ctaLabel: 'Book Consultation',
                bookingType: 'personal-training' as BookingTypeId,
              },
            ].map((item, idx) => (
              <StaggerItem key={item.offering.id} className="h-full">
                <article className="group h-full flex flex-col justify-between rounded-2xl border border-[#343434] hover:border-[#E9DFC6]/45 bg-[#171717] overflow-hidden transition-colors duration-300">
                  <div>
                    {/* Uniform 4:3 Native Image Frame */}
                    <ImageReveal
                      direction="up"
                      delay={idx * 0.06}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]"
                    >
                      <EditorialImage
                        src={item.offering.image}
                        alt={item.offering.imageAlt}
                        loading="lazy"
                        className={`h-full w-full object-cover ${item.objectPos} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent" />
                    </ImageReveal>

                    {/* Aligned Editorial Content */}
                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#F5F2EA] group-hover:text-[#E9DFC6] transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#A6A19A] leading-relaxed">
                        {item.offering.description}
                      </p>
                    </div>
                  </div>

                  {/* Aligned Bottom Action Baseline */}
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2">
                    <div className="pt-4 border-t border-[#343434]">
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        onClick={() => onOpenBooking(item.bookingType)}
                        className="group/btn inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.15em] text-[#E9DFC6] hover:text-[#F5F2EA] transition-colors duration-200"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#E9DFC6] transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </motion.button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION D: MEMBERSHIPS — MINIMAL 4-OPTION SELECTION */}
      <section
        id="memberships"
        aria-label="Membership Plans"
        className="relative bg-[#171717] py-24 sm:py-28 lg:py-36 border-t border-[#343434] scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16 border-b border-[#343434]">
            <MaskedText
              text="INVEST IN YOUR STRENGTH."
              as="h2"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.96] text-[#E9DFC6]"
            />

            <p className="text-xs sm:text-sm text-[#A6A19A] max-w-sm leading-relaxed">
              Illustrative rates shown for preview. Official membership pricing and
              current offers are confirmed directly at the club.
            </p>
          </div>

          {/* 4-Option Minimal Plan Grid (Renders skeleton only if data is unavailable) */}
          {CORE_PLANS.length === 0 ? (
            <MembershipGridSkeleton />
          ) : (
            <StaggerGroup
              stagger={0.07}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 pt-14 lg:pt-16"
            >
              {CORE_PLANS.map((plan) => {
                const isHighlighted = Boolean(plan.featured);
                return (
                  <StaggerItem key={plan.id} className="h-full">
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                      transition={CARD_TRANSITION}
                      className={`group relative h-full overflow-hidden rounded-2xl p-7 flex flex-col justify-between transition-colors duration-300 ${
                        isHighlighted
                          ? 'bg-[#212121] border border-[#E9DFC6]/55 shadow-[0_24px_56px_rgba(0,0,0,0.45)]'
                          : 'bg-[#141414] border border-[#343434] hover:border-[#E9DFC6]/45'
                      }`}
                    >
                      {/* Top Warm Ivory Hairline */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 inset-x-0 h-[1.5px] bg-[#E9DFC6] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isHighlighted
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />

                      <div className="space-y-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A6A19A]">
                            {plan.duration}
                          </span>
                          {isHighlighted && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E9DFC6]">
                              Recommended
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#F5F2EA]">
                            {plan.name}
                          </h3>
                          <div className="flex items-baseline gap-2 pt-1">
                            <span className="font-display text-3xl sm:text-[2.15rem] font-extrabold text-[#E9DFC6] tabular-nums tracking-tight">
                              {plan.demoPriceFormatted}
                            </span>
                            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A6A19A]">
                              Illustrative
                            </span>
                          </div>
                          <p className="text-xs text-[#A6A19A] tabular-nums">
                            {plan.perMonthNote}
                          </p>
                        </div>

                        <ul className="space-y-2.5 pt-5 border-t border-[#343434] text-xs sm:text-[13px] text-[#F5F2EA]/78 leading-relaxed">
                          {plan.placeholderBenefits.slice(0, 3).map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-[1.5px] w-3 bg-[#E9DFC6]/80 shrink-0"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-8">
                        <motion.button
                          type="button"
                          whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                          transition={TACTILE_SPRING}
                          onClick={() => onSelectPlan(plan.id)}
                          className={`group/cta w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-5 font-display text-xs font-bold uppercase tracking-[0.13em] transition-colors duration-200 ${
                            isHighlighted
                              ? 'bg-[#E9DFC6] hover:bg-[#F3ECDA] text-[#171717]'
                              : 'border border-[#A6A19A]/30 bg-[#343434]/25 hover:bg-[#343434]/55 hover:border-[#E9DFC6]/65 text-[#F5F2EA]'
                          }`}
                        >
                          <span>Select Plan</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1" />
                        </motion.button>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          )}

          {/* Quiet Personal Training Consultation Prompt */}
          <Reveal
            delay={0.14}
            className="mt-10 pt-8 border-t border-[#343434] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p className="text-sm text-[#A6A19A]">
              Looking for dedicated one-on-one coaching? Personal training plans are
              tailored in person.
            </p>
            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
              transition={TACTILE_SPRING}
              onClick={() => onOpenBooking('personal-training')}
              className="group inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.15em] text-[#E9DFC6] hover:text-[#F5F2EA] transition-colors whitespace-nowrap"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* SECTION E: CONTACT — CLEAN LOCATION & DIRECT ENQUIRY */}
      <section
        id="contact"
        aria-label="Contact and Location"
        className="relative bg-[#111111] py-24 sm:py-28 lg:py-36 border-t border-[#343434] scroll-mt-16 overflow-hidden"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="pb-12 lg:pb-16 border-b border-[#343434]">
            <MaskedText
              text="VISIT MUSCLE FLEX."
              as="h2"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold uppercase tracking-[-0.03em] leading-[0.96] text-[#E9DFC6]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch pt-14 lg:pt-16">
            {/* Verified Club Address & Direct Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-10">
              <div className="space-y-8">
                <Reveal className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A19A]">
                    Club Address
                  </p>
                  <address className="not-italic text-base sm:text-lg text-[#F5F2EA] leading-relaxed max-w-lg">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                    <br />
                    {BUSINESS_INFO.addressLine3}
                  </address>
                </Reveal>

                <Reveal
                  delay={0.08}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#343434]"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A19A]">
                      Phone
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center gap-2 font-display text-lg font-bold text-[#F5F2EA] hover:text-[#E9DFC6] transition-colors tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-[#E9DFC6]" />
                      <span>{BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A6A19A]">
                      Timings
                    </p>
                    <p className="text-sm text-[#A6A19A] leading-relaxed">
                      {BUSINESS_INFO.hoursNotice}
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal
                delay={0.16}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
              >
                <motion.a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                  transition={TACTILE_SPRING}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200 whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Get Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>

                <motion.a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                  transition={TACTILE_SPRING}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#A6A19A]/30 bg-[#343434]/25 hover:bg-[#343434]/55 hover:border-[#E9DFC6]/65 px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.13em] text-[#F5F2EA] transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#E9DFC6]" />
                  <span>WhatsApp Enquiry</span>
                </motion.a>
              </Reveal>
            </div>

            {/* Interactive Dark-Themed Google Map */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <ClubLocationMap />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
