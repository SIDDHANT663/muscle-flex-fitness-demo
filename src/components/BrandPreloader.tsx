import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { BUSINESS_INFO } from '../data/siteData';

/**
 * Brief, refined branded loading transition showcasing the original Muscle Flex emblem
 * before parting smoothly to reveal the hero. Automatically skipped under reduced motion.
 */
export const BrandPreloader: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 920);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.56, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#171717] flex flex-col items-center justify-center px-6 pointer-events-auto"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <BrandLogo size="xl" priority />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
              className="flex flex-col items-center gap-3"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-[#E9DFC6]">
                {BUSINESS_INFO.brandFull}
              </p>

              <div className="w-36 h-[1.5px] bg-[#343434] overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.78, delay: 0.08, ease: EDITORIAL_EASE }}
                  className="h-full w-full bg-[#E9DFC6] origin-left"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
