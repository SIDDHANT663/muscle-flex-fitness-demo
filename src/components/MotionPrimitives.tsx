import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from 'framer-motion';

// Editorial deceleration easing — decisive start, weighted luxury settle, zero cartoon bounce
export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const SHARP_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Controlled spring physics for tactile micro-interactions (squash-and-stretch press, selection pills)
export const TACTILE_SPRING: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
  mass: 0.72,
};

export const SQUASH_TAP = {
  scaleX: 1.02,
  scaleY: 0.96,
} as const;

export const PRESS_SCALE = {
  scale: 0.975,
} as const;

// Timing system tokens
export const MICRO_TRANSITION: Transition = {
  duration: 0.2,
  ease: SHARP_EASE,
};

export const CARD_TRANSITION: Transition = {
  duration: 0.34,
  ease: EDITORIAL_EASE,
};

export const SECTION_TRANSITION: Transition = {
  duration: 0.7,
  ease: EDITORIAL_EASE,
};

export const HERO_TRANSITION: Transition = {
  duration: 0.95,
  ease: EDITORIAL_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16,
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (stagger = 0.08) => ({
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.04,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: EDITORIAL_EASE,
    },
  },
};

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  duration?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  yOffset = 22,
  duration = 0.66,
  className = '',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: prefersReducedMotion ? 0.01 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface MaskedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  mode?: 'inView' | 'mount';
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.055,
  duration = 0.72,
  mode = 'inView',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const containerProps =
    mode === 'mount'
      ? {
          initial: 'hidden',
          animate: 'visible',
        }
      : {
          initial: 'hidden',
          whileInView: 'visible',
          viewport: VIEWPORT_CONFIG,
        };

  return (
    <Tag className={className}>
      <motion.span
        {...containerProps}
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <motion.span
                variants={{
                  hidden: { y: '108%', opacity: 0.01 },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    transition: {
                      duration,
                      ease: EDITORIAL_EASE,
                    },
                  },
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </motion.span>
    </Tag>
  );
};

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'left' | 'right';
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.82,
  direction = 'up',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 10% 0% 0%)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 10%)'
        : 'inset(8% 0% 0% 0%)';

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: hiddenClip, opacity: 0.35 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={`will-change-[clip-path,opacity] ${className}`}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: duration + 0.18,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface AccentRuleProps {
  className?: string;
  delay?: number;
  mode?: 'inView' | 'mount';
}

export const AccentRule: React.FC<AccentRuleProps> = ({
  className = 'h-[1.5px] w-10 bg-[#E9DFC6]',
  delay = 0,
  mode = 'inView',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={`block ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      {...(mode === 'mount'
        ? { animate: { scaleX: 1, opacity: 1 } }
        : { whileInView: { scaleX: 1, opacity: 1 }, viewport: VIEWPORT_CONFIG })}
      transition={{
        duration: 0.62,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={`block origin-left will-change-transform ${className}`}
    />
  );
};

interface StaggerGroupProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  stagger = 0.08,
  className = '',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      custom={stagger}
      variants={staggerContainerVariants}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={staggerItemVariants} className={className} {...rest}>
      {children}
    </motion.div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  offset = 24,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
