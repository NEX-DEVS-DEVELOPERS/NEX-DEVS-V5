import Link from 'next/link'
import Image from 'next/image'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { audiowide } from '@/frontend/utils/fonts'
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  viewport,
  staggerContainer,
  staggerItem,
  scaleIn
} from '../utils/animations'

interface HeroCta {
  label: string
  href: string
}

interface HeroStat {
  label: string
  value: string
  detail?: string
}

interface FloatingIcon {
  src: string
  alt: string
  className: string
  size?: number
}

interface RetroHeroProps {
  badge?: string
  title: ReactNode
  description: string
  primaryCta: HeroCta
  secondaryCta?: HeroCta
  bullets?: string[]
  stats?: HeroStat[]
  floatingIcons?: FloatingIcon[]
}

export default function RetroHero({
  badge = 'Specialized AI Service',
  title,
  description,
  primaryCta,
  secondaryCta,
  bullets = [],
  stats = [],
  floatingIcons = []
}: RetroHeroProps) {
  return (
    <section className="relative overflow-hidden bg-black text-gray-100">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-black" />
        {floatingIcons.map(({ src, alt, className, size = 72 }, index) => (
          <div key={`${alt}-${index}`} className={`absolute opacity-45 ${className}`}>
            <Image
              src={src}
              alt={alt}
              width={size}
              height={size}
              className="float-slower filter brightness-0 invert"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={viewport}
          className="grid lg:grid-cols-[1.35fr,0.75fr] gap-16 items-center"
        >
          <motion.div variants={fadeInLeft} className="space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-purple-500/20 text-purple-200 uppercase tracking-[0.3em] text-xs rounded-full border border-purple-500/40 shadow-[6px_6px_0_rgba(124,58,237,0.35)]">
              <span>{badge}</span>
            </div>

            <div className="p-8 md:p-10 bg-white/5 border border-purple-500/30 rounded-[26px] backdrop-blur shadow-[12px_12px_0_rgba(99,102,241,0.25)]">
              <motion.h1
                variants={fadeInUp}
                className={`text-4xl md:text-5xl leading-tight font-bold text-white ${audiowide.className}`}
              >
                {title}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="mt-6 text-lg md:text-xl text-gray-300 leading-relaxed"
              >
                {description}
              </motion.p>

              {bullets.length > 0 && (
                <motion.ul
                  variants={fadeInUp}
                  className="mt-6 grid gap-3 text-base text-gray-200"
                >
                  {bullets.map((bullet, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-1 h-3 w-3 rounded-full bg-gradient-to-br from-purple-400 via-fuchsia-400 to-indigo-400 border border-white/40 shadow-[0_0_8px_rgba(192,132,252,0.45)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              <motion.div
                variants={fadeInUp}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href={primaryCta.href}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 text-white border border-transparent rounded-full font-semibold tracking-wide shadow-[6px_6px_0_rgba(124,58,237,0.25)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(99,102,241,0.35)]"
                >
                  {primaryCta.label}
                </Link>

                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className="px-6 py-3 bg-white/5 text-purple-200 border border-purple-500/40 rounded-full font-semibold tracking-wide shadow-[6px_6px_0_rgba(124,58,237,0.18)] transition-transform duration-200 hover:-translate-y-1 hover:bg-purple-500/10"
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={fadeInRight} className="relative">
            <div className="relative p-8 bg-white/5 text-white border border-purple-500/30 rounded-[26px] backdrop-blur shadow-[12px_12px_0_rgba(79,70,229,0.3)]">
              <div className="absolute -top-4 -left-4 h-10 w-10 bg-purple-400/70 border border-purple-200/60 rounded-full blur-[2px]" />
              <div className="absolute -bottom-6 -right-6 h-20 w-20 bg-indigo-500/40 border border-indigo-300/40 rounded-full blur-sm" />

              <h3 className={`text-lg tracking-[0.4em] uppercase text-purple-300 mb-6 ${audiowide.className}`}>
                Retro Metrics
              </h3>

              <motion.div
                variants={staggerContainer}
                className="grid gap-4 sm:grid-cols-2"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={staggerItem}
                    className="border border-purple-500/25 rounded-xl px-4 py-4 bg-gradient-to-br from-white/15 via-white/5 to-transparent backdrop-blur-md"
                  >
                    <p className="text-xs tracking-[0.3em] uppercase text-gray-400">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {stat.value}
                    </p>
                    {stat.detail && (
                      <p className="text-sm text-gray-400">{stat.detail}</p>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
