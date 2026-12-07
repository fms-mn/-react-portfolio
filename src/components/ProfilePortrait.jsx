import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EDITORIAL_EASE } from './Motion'

const profile = {
  image: 'profile-portrait.webp?v=4',
  alt: 'Benedict Tanghal in a white shirt and black tie',
}

export default function ProfilePortrait() {
  const containerRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const imageUrl = `${import.meta.env.BASE_URL}${profile.image}`

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const frameY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-12, 22])

  return (
    <motion.div
      ref={containerRef}
      style={{ y: frameY }}
      className="relative mx-auto w-full max-w-[430px] lg:ml-auto lg:mr-0"
    >
      {/* Subtle architectural corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 -top-3 h-5 w-5 border-l border-t border-accent/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 h-5 w-5 border-b border-r border-accent/45"
      />

      {/* Soft recessed tonal plate behind the mat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 translate-x-3 translate-y-3 rounded-[14px] bg-accent-tint/90 dark:bg-accent/10"
      />

      {/* Matted monograph frame */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, y: 18, scale: 0.985 }
        }
        animate={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: 0.78, delay: 0.14, ease: EDITORIAL_EASE }}
        className="group relative rounded-[12px] bg-card p-3 shadow-[var(--shadow-lifted)] ring-1 ring-line/70 sm:p-4"
      >
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(0% 0% 100% 0% round 8px)' }
          }
          animate={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(0% 0% 0% 0% round 8px)' }
          }
          transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
          className="relative aspect-[4/4.2] overflow-hidden rounded-[8px] bg-[#fcfcfb]"
        >
          <motion.img
            src={imageUrl}
            alt={profile.alt}
            width="1254"
            height="1254"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.05, delay: 0.18, ease: EDITORIAL_EASE }}
            className="h-full w-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[8px] ring-1 ring-inset ring-black/[0.06]"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
