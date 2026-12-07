import { motion, useReducedMotion } from 'framer-motion'

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1]
export const FAST_EASE = [0.22, 1, 0.36, 1]

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
}

/**
 * Editorial masked line reveal for display headlines and focal lines.
 * Keeps content immediately readable for reduced-motion users.
 */
export function MaskedLine({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion()

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={prefersReduced ? { opacity: 0 } : { y: '108%', opacity: 0.001 }}
        animate={prefersReduced ? { opacity: 1 } : { y: '0%', opacity: 1 }}
        transition={{
          duration: prefersReduced ? 0.2 : 0.72,
          delay: prefersReduced ? 0 : delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Scroll-aware reveal block that stays readable from an already-visible default
 * while providing a subtle upward settle as sections enter the viewport.
 */
export function Reveal({
  children,
  delay = 0,
  y = 12,
  className = '',
  as = 'div',
}) {
  const prefersReduced = useReducedMotion()
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      initial={prefersReduced ? false : { opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.48,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </Component>
  )
}
