import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  BOOKING_TIME_SLOTS,
  BOOKING_TYPES,
  type BookingTypeId,
  BUSINESS_INFO,
  FITNESS_GOALS,
  getWhatsAppUrl,
} from '../data/siteData';
import {
  EDITORIAL_EASE,
  SQUASH_TAP,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

const STEPS = [
  { num: 1, label: 'Session' },
  { num: 2, label: 'Date' },
  { num: 3, label: 'Time' },
  { num: 4, label: 'Details' },
  { num: 5, label: 'Review' },
  { num: 6, label: 'Done' },
] as const;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

interface BookingDetails {
  fullName: string;
  mobile: string;
  email: string;
  goal: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialType?: BookingTypeId;
  onClose: () => void;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatReadableDate(date: Date | null): string {
  if (!date) return 'Not selected';
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialType = 'free-trial',
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const today = useMemo(() => startOfDay(new Date()), []);
  const defaultTomorrow = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }, [today]);

  const [step, setStep] = useState<number>(1);
  const [stepDirection, setStepDirection] = useState<1 | -1>(1);
  const [bookingType, setBookingType] = useState<BookingTypeId>(initialType);
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(defaultTomorrow.getFullYear(), defaultTomorrow.getMonth(), 1)
  );
  const [monthDirection, setMonthDirection] = useState<1 | -1>(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(defaultTomorrow);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [details, setDetails] = useState<BookingDetails>({
    fullName: '',
    mobile: '',
    email: '',
    goal: FITNESS_GOALS[0],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingDetails | 'step', string>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setBookingType(initialType);
    }
  }, [isOpen, initialType]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const selectedBookingObj =
    BOOKING_TYPES.find((t) => t.id === bookingType) ?? BOOKING_TYPES[0];

  const monthKey = `${viewMonth.getFullYear()}-${viewMonth.getMonth()}`;

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewMonth]);

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    setMonthDirection(-1);
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    const maxDate = new Date(today.getFullYear(), today.getMonth() + 3, 1);
    const next = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
    if (next <= maxDate) {
      setMonthDirection(1);
      setViewMonth(next);
    }
  };

  const validateDetails = (): boolean => {
    const next: Partial<Record<keyof BookingDetails, string>> = {};
    if (details.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = details.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToStep = (target: number) => {
    setErrors({});
    setStepDirection(target >= step ? 1 : -1);
    setStep(target);
  };

  const handleNext = () => {
    setErrors({});
    if (step === 2 && !selectedDate) {
      setErrors({ step: 'Please select a preferred date.' });
      return;
    }
    if (step === 3 && !selectedSlot) {
      setErrors({ step: 'Please choose a preferred time slot.' });
      return;
    }
    if (step === 4 && !validateDetails()) return;
    setStepDirection(1);
    setStep((s) => Math.min(s + 1, 5));
  };

  const handleBack = () => {
    setErrors({});
    setStepDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    window.setTimeout(() => {
      setReferenceCode(`MF-${Math.floor(10000 + Math.random() * 89999)}`);
      setIsSubmitting(false);
      setStepDirection(1);
      setStep(6);
    }, 800);
  };

  const handleReset = () => {
    setStepDirection(-1);
    setStep(1);
    setSelectedSlot('');
    setSelectedDate(defaultTomorrow);
    setDetails({ fullName: '', mobile: '', email: '', goal: FITNESS_GOALS[0] });
    setErrors({});
    setReferenceCode('');
  };

  const stepVariants = {
    enter: (dir: 1 | -1) =>
      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: dir * 20 },
    center: { opacity: 1, x: 0 },
    exit: (dir: 1 | -1) =>
      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: dir * -20 },
  };

  const whatsappMessage = `Hello Muscle Flex Fitness Club, my booking reference is ${referenceCode}. Session: ${selectedBookingObj.title} on ${formatReadableDate(
    selectedDate
  )} at ${selectedSlot}. Name: ${details.fullName}, Goal: ${details.goal}.`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.25, ease: EDITORIAL_EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Book a Session at Muscle Flex Fitness Club"
          className="fixed inset-0 z-50 bg-[#111111]/86 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] max-h-[90svh] overflow-y-auto rounded-2xl bg-[#171717] border border-[#343434] shadow-[0_32px_90px_rgba(0,0,0,0.78)]"
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-20 bg-[#171717]/95 backdrop-blur-md border-b border-[#343434] px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <BrandLogo size="xs" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E9DFC6]">
                    Step 0{step} / 06 · {BUSINESS_INFO.brandShort}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F5F2EA] mt-0.5">
                    Book a Session
                  </h2>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                transition={TACTILE_SPRING}
                onClick={onClose}
                aria-label="Close booking overlay"
                className="h-10 w-10 rounded-full border border-[#343434] bg-[#222222] hover:border-[#E9DFC6]/50 flex items-center justify-center text-[#F5F2EA] transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Progress Track */}
            <div className="px-6 sm:px-8 pt-5">
              <div className="grid grid-cols-6 gap-1.5">
                {STEPS.map((item) => {
                  const filled = step >= item.num;
                  return (
                    <div key={item.num} className="space-y-1.5">
                      <div className="h-[2px] bg-[#343434] overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ scaleX: filled ? 1 : 0 }}
                          transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                          className="h-full w-full bg-[#E9DFC6] origin-left"
                        />
                      </div>
                      <span
                        className={`hidden sm:block text-[10px] uppercase tracking-[0.12em] transition-colors ${
                          step === item.num
                            ? 'text-[#E9DFC6] font-medium'
                            : filled
                              ? 'text-[#F5F2EA]/65'
                              : 'text-[#A6A19A]/50'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Step Content */}
            <div className="p-6 sm:p-8 overflow-hidden">
              <AnimatePresence mode="wait" custom={stepDirection}>
                {/* STEP 1: SESSION TYPE */}
                {step === 1 && (
                  <motion.div
                    key="modal-step-1"
                    custom={stepDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    <p className="text-sm text-[#A6A19A]">
                      Select the visit experience you would like to schedule at Agar Bazar,
                      Prabhadevi.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {BOOKING_TYPES.map((option) => {
                        const active = bookingType === option.id;
                        return (
                          <motion.button
                            key={option.id}
                            type="button"
                            whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                            transition={TACTILE_SPRING}
                            onClick={() => setBookingType(option.id)}
                            className={`relative overflow-hidden text-left rounded-xl p-5 border transition-colors duration-200 flex flex-col justify-between gap-5 ${
                              active
                                ? 'bg-[#222222] border-[#E9DFC6]'
                                : 'bg-[#141414] border-[#343434] hover:border-[#A6A19A]/50'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`absolute top-0 inset-x-0 h-[1.5px] bg-[#E9DFC6] origin-left transition-transform duration-300 ${
                                active ? 'scale-x-100' : 'scale-x-0'
                              }`}
                            />
                            <div className="space-y-2.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E9DFC6]">
                                  {option.duration}
                                </span>
                                <span
                                  className={`h-4 w-4 rounded-full border flex items-center justify-center transition-colors ${
                                    active
                                      ? 'border-[#E9DFC6] bg-[#E9DFC6] text-[#171717]'
                                      : 'border-[#A6A19A]/40'
                                  }`}
                                >
                                  {active && <Check className="h-2.5 w-2.5" />}
                                </span>
                              </div>
                              <h3 className="font-display text-base font-bold uppercase tracking-tight text-[#F5F2EA]">
                                {option.title}
                              </h3>
                              <p className="text-xs text-[#A6A19A] leading-relaxed">
                                {option.description}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: INTERACTIVE CALENDAR */}
                {step === 2 && (
                  <motion.div
                    key="modal-step-2"
                    custom={stepDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-[#A6A19A]">
                        Choose a preferred date for{' '}
                        <span className="text-[#F5F2EA] font-medium">
                          {selectedBookingObj.title}
                        </span>
                      </p>
                      <span className="text-xs font-mono text-[#E9DFC6] whitespace-nowrap">
                        {formatReadableDate(selectedDate)}
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#111111] border border-[#343434] p-5 overflow-hidden">
                      <div className="flex items-center justify-between mb-5">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          disabled={!canGoPrevMonth}
                          aria-label="Previous month"
                          className="h-9 w-9 rounded-full border border-[#343434] flex items-center justify-center text-[#F5F2EA] hover:border-[#E9DFC6] disabled:opacity-30 transition-colors"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>

                        <AnimatePresence mode="wait" initial={false}>
                          <motion.p
                            key={monthKey}
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, x: monthDirection * 12 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, x: monthDirection * -12 }
                            }
                            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                            className="font-display text-sm font-bold uppercase tracking-wider text-[#E9DFC6]"
                          >
                            {viewMonth.toLocaleDateString('en-IN', {
                              month: 'long',
                              year: 'numeric',
                            })}
                          </motion.p>
                        </AnimatePresence>

                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Next month"
                          className="h-9 w-9 rounded-full border border-[#343434] flex items-center justify-center text-[#F5F2EA] hover:border-[#E9DFC6] transition-colors"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                        {WEEKDAYS.map((day) => (
                          <div
                            key={day}
                            className="text-[10px] font-mono uppercase tracking-wider text-[#A6A19A] py-1"
                          >
                            {day}
                          </div>
                        ))}
                      </div>

                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={monthKey}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, x: monthDirection * 14 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: monthDirection * -14 }
                          }
                          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                          className="grid grid-cols-7 gap-1"
                        >
                          {calendarDays.map((cellDate, idx) => {
                            if (!cellDate) return <div key={`e-${idx}`} className="h-10" />;
                            const isPast = cellDate < today;
                            const isSelected =
                              selectedDate !== null && isSameDay(cellDate, selectedDate);
                            const isToday = isSameDay(cellDate, today);

                            return (
                              <motion.button
                                key={cellDate.toISOString()}
                                type="button"
                                disabled={isPast}
                                whileTap={
                                  isPast || prefersReducedMotion ? undefined : { scale: 0.9 }
                                }
                                transition={TACTILE_SPRING}
                                onClick={() => {
                                  setSelectedDate(cellDate);
                                  setErrors({});
                                }}
                                aria-pressed={isSelected}
                                className={`relative h-10 rounded-lg text-xs sm:text-sm font-medium tabular-nums flex items-center justify-center transition-colors ${
                                  isSelected
                                    ? 'text-[#171717] font-bold'
                                    : isPast
                                      ? 'text-[#A6A19A]/25 cursor-not-allowed'
                                      : isToday
                                        ? 'border border-[#E9DFC6]/50 text-[#F5F2EA] hover:bg-[#343434]/60'
                                        : 'text-[#F5F2EA]/85 hover:bg-[#343434]/60'
                                }`}
                              >
                                {isSelected && (
                                  <motion.span
                                    layoutId="modal-calendar-day"
                                    transition={TACTILE_SPRING}
                                    className="absolute inset-0 rounded-lg bg-[#E9DFC6]"
                                  />
                                )}
                                <span className="relative z-10">{cellDate.getDate()}</span>
                              </motion.button>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    {errors.step && <p className="text-xs text-red-400">{errors.step}</p>}
                  </motion.div>
                )}

                {/* STEP 3: TIME SLOT */}
                {step === 3 && (
                  <motion.div
                    key="modal-step-3"
                    custom={stepDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    <p className="text-sm text-[#A6A19A]">
                      Preferred time slots for{' '}
                      <span className="text-[#F5F2EA] font-medium">
                        {formatReadableDate(selectedDate)}
                      </span>
                    </p>

                    <div className="space-y-5">
                      {BOOKING_TIME_SLOTS.map((group) => (
                        <div key={group.group} className="space-y-2.5">
                          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A6A19A]">
                            {group.group}
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {group.slots.map((slot) => {
                              const active = selectedSlot === slot;
                              return (
                                <motion.button
                                  key={slot}
                                  type="button"
                                  whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                                  transition={TACTILE_SPRING}
                                  onClick={() => {
                                    setSelectedSlot(slot);
                                    setErrors({});
                                  }}
                                  aria-pressed={active}
                                  className={`relative py-3 px-3 rounded-lg border text-xs font-mono tabular-nums flex items-center justify-center gap-1.5 transition-colors ${
                                    active
                                      ? 'border-[#E9DFC6] text-[#171717] font-semibold'
                                      : 'bg-[#141414] border-[#343434] text-[#F5F2EA]/85 hover:border-[#A6A19A]/60'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="modal-time-slot"
                                      transition={TACTILE_SPRING}
                                      className="absolute inset-0 rounded-lg bg-[#E9DFC6]"
                                    />
                                  )}
                                  <Clock className="relative z-10 h-3 w-3 opacity-80" />
                                  <span className="relative z-10">{slot}</span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                    {errors.step && <p className="text-xs text-red-400">{errors.step}</p>}
                  </motion.div>
                )}

                {/* STEP 4: VISITOR DETAILS */}
                {step === 4 && (
                  <motion.div
                    key="modal-step-4"
                    custom={stepDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <p className="text-sm text-[#A6A19A]">
                      Enter your contact details so our team can confirm your session.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="modal-name"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="modal-name"
                          type="text"
                          value={details.fullName}
                          onChange={(e) => {
                            setDetails({ ...details, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="Enter your name"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] transition-colors ${
                            errors.fullName ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="modal-mobile"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="modal-mobile"
                          type="tel"
                          value={details.mobile}
                          onChange={(e) => {
                            setDetails({ ...details, mobile: e.target.value });
                            if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] transition-colors tabular-nums ${
                            errors.mobile ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-xs text-red-400">{errors.mobile}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="modal-email"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="modal-email"
                          type="email"
                          value={details.email}
                          onChange={(e) => {
                            setDetails({ ...details, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] transition-colors ${
                            errors.email ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="modal-goal"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Fitness Goal
                        </label>
                        <select
                          id="modal-goal"
                          value={details.goal}
                          onChange={(e) => setDetails({ ...details, goal: e.target.value })}
                          className="w-full rounded-lg bg-[#111111] border border-[#343434] px-3.5 py-3 text-sm text-[#F5F2EA] focus:outline-none focus:border-[#E9DFC6] transition-colors"
                        >
                          {FITNESS_GOALS.map((goal) => (
                            <option key={goal} value={goal} className="bg-[#171717]">
                              {goal}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 5: REVIEW SUMMARY */}
                {step === 5 && (
                  <motion.div
                    key="modal-step-5"
                    custom={stepDirection}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <p className="text-sm text-[#A6A19A]">
                      Review your booking details before confirming.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#111111] border border-[#343434] p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono uppercase tracking-[0.14em] text-[#E9DFC6]">
                            Schedule
                          </span>
                          <button
                            type="button"
                            onClick={() => goToStep(1)}
                            className="text-[#A6A19A] hover:text-[#F5F2EA] underline underline-offset-4"
                          >
                            Edit
                          </button>
                        </div>
                        <dl className="space-y-2 text-xs sm:text-sm">
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Session</dt>
                            <dd className="text-[#F5F2EA] font-medium text-right">
                              {selectedBookingObj.title}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Date</dt>
                            <dd className="text-[#F5F2EA] text-right">
                              {formatReadableDate(selectedDate)}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Time</dt>
                            <dd className="text-[#E9DFC6] font-mono tabular-nums text-right">
                              {selectedSlot}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="rounded-xl bg-[#111111] border border-[#343434] p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono uppercase tracking-[0.14em] text-[#E9DFC6]">
                            Member
                          </span>
                          <button
                            type="button"
                            onClick={() => goToStep(4)}
                            className="text-[#A6A19A] hover:text-[#F5F2EA] underline underline-offset-4"
                          >
                            Edit
                          </button>
                        </div>
                        <dl className="space-y-2 text-xs sm:text-sm">
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Name</dt>
                            <dd className="text-[#F5F2EA] font-medium text-right">
                              {details.fullName}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Mobile</dt>
                            <dd className="text-[#F5F2EA] font-mono tabular-nums text-right">
                              {details.mobile}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#A6A19A]">Goal</dt>
                            <dd className="text-[#F5F2EA] text-right truncate max-w-[160px]">
                              {details.goal}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <p className="text-xs text-[#A6A19A]">
                      Simulated booking preview — actual appointment confirmation is finalized
                      with {BUSINESS_INFO.brandFull}.
                    </p>
                  </motion.div>
                )}

                {/* STEP 6: CONFIRMATION */}
                {step === 6 && (
                  <motion.div
                    key="modal-step-6"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                    className="py-3 space-y-6 text-center"
                  >
                    <motion.div
                      initial={prefersReducedMotion ? { scale: 1 } : { scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={TACTILE_SPRING}
                      className="h-14 w-14 rounded-full bg-[#E9DFC6]/12 border border-[#E9DFC6]/55 flex items-center justify-center mx-auto"
                    >
                      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7" aria-hidden="true">
                        <motion.path
                          d="M6.5 14.5L11.5 19.5L21.5 9"
                          stroke="#E9DFC6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.48, delay: 0.14, ease: EDITORIAL_EASE }}
                        />
                      </svg>
                    </motion.div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E9DFC6]">
                        Reference · {referenceCode}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#F5F2EA]">
                        BOOKING CONFIRMED.
                      </h3>
                      <p className="text-sm text-[#A6A19A] max-w-md mx-auto">
                        Thank you, <span className="text-[#F5F2EA] font-medium">{details.fullName}</span>.
                        Your request is ready — send it directly via WhatsApp for immediate
                        confirmation from the club.
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#111111] border border-[#343434] p-4 grid grid-cols-2 gap-4 text-left text-xs">
                      <div className="flex items-start gap-2.5">
                        <CalendarIcon className="h-4 w-4 text-[#E9DFC6] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[#A6A19A] uppercase tracking-wider text-[10px]">
                            Date
                          </p>
                          <p className="text-[#F5F2EA] font-medium mt-0.5">
                            {formatReadableDate(selectedDate)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Clock className="h-4 w-4 text-[#E9DFC6] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[#A6A19A] uppercase tracking-wider text-[10px]">
                            Time · Session
                          </p>
                          <p className="text-[#F5F2EA] font-mono tabular-nums mt-0.5">
                            {selectedSlot} · {selectedBookingObj.title}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                      <motion.a
                        href={getWhatsAppUrl(whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </motion.a>
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full border border-[#343434] hover:border-[#E9DFC6]/50 px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.13em] text-[#F5F2EA] transition-colors duration-200"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Book Another</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step Action Footer */}
              {step < 6 && (
                <div className="mt-8 pt-5 border-t border-[#343434] flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                      transition={TACTILE_SPRING}
                      onClick={handleBack}
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-2 rounded-full border border-[#343434] hover:border-[#A6A19A]/60 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F2EA] transition-colors duration-200"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                      <span>Back</span>
                    </motion.button>
                  ) : (
                    <span className="text-xs text-[#A6A19A]">{BUSINESS_INFO.neighborhood}</span>
                  )}

                  {step < 5 ? (
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                      transition={TACTILE_SPRING}
                      onClick={handleNext}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                      transition={TACTILE_SPRING}
                      onClick={handleConfirm}
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] disabled:opacity-75 px-7 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>CONFIRMING...</span>
                        </>
                      ) : (
                        <>
                          <span>CONFIRM BOOKING</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </>
                      )}
                    </motion.button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
