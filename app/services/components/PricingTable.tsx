'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { audiowide } from '@/frontend/utils/fonts'
import { CheckIcon } from '@heroicons/react/24/solid'
import { fadeInUp, staggerContainer, staggerItem, viewport } from '../utils/animations'

interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  cta: string
  ctaLink: string
  popular?: boolean
}

interface PricingTableProps {
  tiers: PricingTier[]
  hourlyRate?: string
  title?: string
  subtitle?: string
}

export default function PricingTable({
  tiers,
  hourlyRate = '$150-$250/hour',
  title = 'Transparent Pricing',
  subtitle = 'Choose the package that fits your needs, or let us create a custom solution'
}: PricingTableProps) {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl md:text-4xl font-bold text-white mb-4 ${audiowide.className}`}>
            {title}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-6">
            {subtitle}
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/10 border border-blue-500/30 rounded-full">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-blue-400 font-medium">Hourly Rate: {hourlyRate}</span>
          </div>
        </motion.div>

        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={viewport}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
              className={`relative bg-black border-2 rounded-2xl p-8 ${
                tier.popular
                  ? 'border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                  : 'border-gray-800 shadow-[0_0_15px_rgba(107,114,128,0.1)]'
              } hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] transition-shadow duration-300`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-purple-600 text-white text-sm font-bold px-4 py-1 rounded-full border-2 border-black shadow-[4px_4px_0_rgba(17,24,39,0.8)]">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-2xl font-bold text-white mb-2 ${audiowide.className}`}>
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {!tier.price.includes('Custom') && !tier.price.includes('/') && (
                    <span className="text-gray-400">starting</span>
                  )}
                </div>
                <p className="text-gray-400 text-sm">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.ctaLink}
                className={`block w-full text-center py-3 rounded-lg font-medium transition-all ${
                  tier.popular
                    ? 'bg-purple-600 hover:bg-purple-700 text-white'
                    : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black/40 border border-purple-500/20 rounded-xl p-8 text-center"
        >
          <h3 className="text-xl font-bold text-white mb-4">Need a Custom Solution?</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Every business is unique. Schedule a discovery call to discuss your specific requirements 
            and get a tailored quote that fits your budget and timeline.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/discovery-call"
              className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Schedule Discovery Call
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full font-medium transition-colors border border-gray-700"
            >
              Get a Quote
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

