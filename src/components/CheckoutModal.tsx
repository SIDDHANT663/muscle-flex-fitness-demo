import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  MessageCircle,
  Smartphone,
  Store,
  X,
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl, MEMBERSHIP_PLANS } from '../data/siteData';
import {
  EDITORIAL_EASE,
  SQUASH_TAP,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { BrandLogo } from './BrandLogo';

type PaymentOption = 'upi' | 'card' | 'desk';

interface CheckoutModalProps {
  isOpen: boolean;
  planId: string;
  onClose: () => void;
}

const CORE_PLANS = MEMBERSHIP_PLANS.filter((p) => p.category === 'membership');

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  planId,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const [activePlanId, setActivePlanId] = useState<string>(planId);
  const [paymentMode, setPaymentMode] = useState<PaymentOption>('upi');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; mobile?: string; email?: string }>(
    {}
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActivePlanId(planId);
      setReceiptCode(null);
      setErrors({});
    }
  }, [isOpen, planId]);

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

  const selectedPlan = CORE_PLANS.find((p) => p.id === activePlanId) ?? CORE_PLANS[3];

  const validate = (): boolean => {
    const next: { fullName?: string; mobile?: string; email?: string } = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your name.';
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      setReceiptCode(`MF-PAY-${Math.floor(10000 + Math.random() * 89999)}`);
      setIsProcessing(false);
    }, 850);
  };

  const modeLabel =
    paymentMode === 'upi'
      ? 'UPI'
      : paymentMode === 'card'
        ? 'Card'
        : 'Pay at Club Desk';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: EDITORIAL_EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Membership Checkout Overlay"
          className="fixed inset-0 z-50 bg-[#111111]/86 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[680px] max-h-[90svh] overflow-y-auto rounded-2xl bg-[#171717] border border-[#343434] shadow-[0_32px_90px_rgba(0,0,0,0.78)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 bg-[#171717]/95 backdrop-blur-md border-b border-[#343434] px-6 sm:px-8 py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <BrandLogo size="xs" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E9DFC6]">
                    Simulated Checkout · {BUSINESS_INFO.brandShort}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F5F2EA] mt-0.5">
                    Membership Selection
                  </h2>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                transition={TACTILE_SPRING}
                onClick={onClose}
                aria-label="Close checkout overlay"
                className="h-10 w-10 rounded-full border border-[#343434] bg-[#222222] hover:border-[#E9DFC6]/50 flex items-center justify-center text-[#F5F2EA] transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {receiptCode ? (
                  <motion.div
                    key="checkout-done"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                    className="py-4 space-y-6 text-center"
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
                          transition={{ duration: 0.48, delay: 0.12, ease: EDITORIAL_EASE }}
                        />
                      </svg>
                    </motion.div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E9DFC6]">
                        Reference · {receiptCode}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#F5F2EA]">
                        ENROLLMENT READY.
                      </h3>
                      <p className="text-sm text-[#A6A19A] max-w-md mx-auto">
                        No payment was charged. Connect with {BUSINESS_INFO.brandFull} on
                        WhatsApp to confirm current rates and activate your membership.
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#111111] border border-[#343434] p-5 text-left space-y-2.5 text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-[#A6A19A]">Plan</span>
                        <span className="text-[#F5F2EA] font-medium">
                          {selectedPlan.name} ({selectedPlan.duration})
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#A6A19A]">Illustrative Rate</span>
                        <span className="text-[#E9DFC6] font-mono tabular-nums">
                          {selectedPlan.demoPriceFormatted}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#A6A19A]">Preferred Mode</span>
                        <span className="text-[#F5F2EA]">{modeLabel}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                      <motion.a
                        href={getWhatsAppUrl(
                          `Hello Muscle Flex Fitness Club, I selected the ${selectedPlan.name} membership (${receiptCode}). My name is ${fullName} and I would like to confirm official rates.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.13em] text-[#171717] transition-colors duration-200"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Confirm on WhatsApp</span>
                      </motion.a>
                      <motion.button
                        type="button"
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        onClick={onClose}
                        className="inline-flex items-center justify-center w-full sm:w-auto rounded-full border border-[#343434] hover:border-[#E9DFC6]/50 px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.13em] text-[#F5F2EA] transition-colors"
                      >
                        Close
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="checkout-active"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    {/* Plan Switcher */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {CORE_PLANS.map((plan) => {
                        const active = plan.id === selectedPlan.id;
                        return (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => setActivePlanId(plan.id)}
                            className={`relative rounded-xl p-3 text-left border transition-colors ${
                              active
                                ? 'border-[#E9DFC6] text-[#F5F2EA]'
                                : 'bg-[#111111] border-[#343434] text-[#A6A19A] hover:border-[#A6A19A]/50'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="checkout-modal-plan"
                                transition={TACTILE_SPRING}
                                className="absolute inset-0 rounded-xl bg-[#222222] border border-[#E9DFC6]"
                              />
                            )}
                            <div className="relative z-10">
                              <p className="font-display text-[11px] font-bold uppercase tracking-wide">
                                {plan.name}
                              </p>
                              <p className="font-mono text-xs text-[#E9DFC6] tabular-nums mt-0.5">
                                {plan.demoPriceFormatted}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Live Plan Summary Strip */}
                    <div className="rounded-xl bg-[#111111] border border-[#343434] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#A6A19A]">
                          {selectedPlan.duration} · Illustrative Rate
                        </p>
                        <p className="font-display text-lg font-bold uppercase text-[#F5F2EA] mt-0.5">
                          {selectedPlan.name} Membership
                        </p>
                      </div>
                      <div className="sm:text-right">
                        <p className="font-display text-2xl font-extrabold text-[#E9DFC6] tabular-nums">
                          {selectedPlan.demoPriceFormatted}
                        </p>
                        <p className="text-[11px] text-[#A6A19A]">
                          Final pricing confirmed at club
                        </p>
                      </div>
                    </div>

                    {/* Member Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="co-name"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="co-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="Enter full name"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] ${
                            errors.fullName ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="co-mobile"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="co-mobile"
                          type="tel"
                          value={mobile}
                          onChange={(e) => {
                            setMobile(e.target.value);
                            if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] tabular-nums ${
                            errors.mobile ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.mobile && (
                          <p className="mt-1 text-xs text-red-400">{errors.mobile}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="co-email"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="co-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className={`w-full rounded-lg bg-[#111111] border px-3.5 py-3 text-sm text-[#F5F2EA] placeholder:text-[#A6A19A]/50 focus:outline-none focus:border-[#E9DFC6] ${
                            errors.email ? 'border-red-400' : 'border-[#343434]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Preferred Payment Options */}
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A6A19A]">
                        Preferred Payment Mode
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {(
                          [
                            { id: 'upi', label: 'UPI', icon: <Smartphone className="h-4 w-4 text-[#E9DFC6]" /> },
                            { id: 'card', label: 'Card', icon: <CreditCard className="h-4 w-4 text-[#E9DFC6]" /> },
                            { id: 'desk', label: 'Club Desk', icon: <Store className="h-4 w-4 text-[#E9DFC6]" /> },
                          ] as const
                        ).map((opt) => {
                          const active = paymentMode === opt.id;
                          return (
                            <motion.button
                              key={opt.id}
                              type="button"
                              whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                              transition={TACTILE_SPRING}
                              onClick={() => setPaymentMode(opt.id)}
                              className={`rounded-lg p-3 border text-left transition-colors flex items-center justify-between gap-2 ${
                                active
                                  ? 'bg-[#222222] border-[#E9DFC6] text-[#F5F2EA]'
                                  : 'bg-[#111111] border-[#343434] text-[#A6A19A] hover:border-[#A6A19A]/50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                {opt.icon}
                                <span className="text-xs font-medium">{opt.label}</span>
                              </div>
                              {active && <Check className="h-3.5 w-3.5 text-[#E9DFC6]" />}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-1 space-y-3">
                      <motion.button
                        type="submit"
                        disabled={isProcessing}
                        whileTap={prefersReducedMotion ? undefined : SQUASH_TAP}
                        transition={TACTILE_SPRING}
                        className="group inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#E9DFC6] hover:bg-[#F3ECDA] disabled:opacity-75 py-3.5 px-6 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#171717] transition-colors duration-200"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>PROCESSING...</span>
                          </>
                        ) : (
                          <>
                            <span>CONTINUE ({selectedPlan.demoPriceFormatted})</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}
                      </motion.button>
                      <p className="text-[11px] text-[#A6A19A] text-center">
                        Simulated checkout overlay — no card information is collected and no
                        payment is processed.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
