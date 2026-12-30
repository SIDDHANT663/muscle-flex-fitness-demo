import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const ORIGINAL_LOGO_SRC = '/assets/aistudio/image_6bf5e7e4.png';

type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface BrandLogoProps {
  size?: LogoSize;
  animateEntrance?: boolean;
  delay?: number;
  className?: string;
  priority?: boolean;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
  xs: 'h-8 w-8',
  sm: 'h-10 w-10 sm:h-11 sm:w-11',
  md: 'h-14 w-14',
  lg: 'h-20 w-20 sm:h-24 sm:w-24',
  xl: 'h-28 w-28 sm:h-36 sm:w-36',
};

/**
 * Displays the exact uploaded Muscle Flex Fitness Club circular emblem untouched,
 * framed precisely to its circular ivory rim so zero background wall bleeds through.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'sm',
  animateEntrance = false,
  delay = 0,
  className = '',
  priority = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const innerFrame = (
    <div
      className={`relative aspect-square rounded-full overflow-hidden bg-[#171717] ring-1 ring-[#E9DFC6]/25 shadow-[0_8px_24px_rgba(0,0,0,0.45)] shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={ORIGINAL_LOGO_SRC}
        alt="Muscle Flex Fitness Club Emblem"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        draggable={false}
        className="absolute max-w-none w-[122.4%] h-[110.4%] -left-[15.2%] -top-[6.7%] pointer-events-none"
      />
    </div>
  );

  if (!animateEntrance || prefersReducedMotion) {
    return innerFrame;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      className="inline-flex shrink-0 will-change-transform"
    >
      {innerFrame}
    </motion.div>
  );
};
