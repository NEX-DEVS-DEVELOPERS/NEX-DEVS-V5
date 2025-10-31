'use client'

import { motion } from 'framer-motion'
import { audiowide } from '@/frontend/utils/fonts'
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/solid'

interface CompetitorFeature {
  feature: string
  nexDevs: boolean | string
  competitors: {
    name: string
    value: boolean | string
  }[]
}

interface CompetitorTableProps {
  title?: string
  subtitle?: string
  features: CompetitorFeature[]
}

export default function CompetitorTable({
  title = 'Feature Comparison',
  subtitle = 'See how NEX-DEVS stacks up against the competition',
  features
}: CompetitorTableProps) {
  const competitorNames = features[0]?.competitors.map(c => c.name) || []

  const renderValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <CheckIcon className="w-6 h-6 text-green-500 mx-auto" />
      ) : (
        <XMarkIcon className="w-6 h-6 text-red-500 mx-auto" />
      )
    }
    return <span className="text-gray-300 text-sm">{value}</span>
  }

  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className={`text-3xl md:text-4xl font-bold text-white mb-4 ${audiowide.className}`}>
            {title}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-[32px] border border-purple-500/30 bg-black/60 shadow-[0_0_45px_rgba(88,28,135,0.35)] backdrop-blur">
              <table className="min-w-full divide-y divide-purple-500/20">
                <thead className="bg-black">
                  <tr>
                    <th scope="col" className="py-5 px-6 text-left text-xs font-semibold text-purple-100 uppercase tracking-[0.3em]">
                      Feature
                    </th>
                    <th scope="col" className="py-5 px-6 text-center text-xs font-semibold text-purple-200 uppercase tracking-[0.3em] bg-purple-500/10">
                      NEX-DEVS
                    </th>
                    {competitorNames.map((name) => (
                      <th key={name} scope="col" className="py-5 px-6 text-center text-xs font-semibold text-gray-300 uppercase tracking-[0.25em]">
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-500/15">
                  {features.map((row, index) => (
                    <tr
                      key={index}
                      className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-black/40' : 'bg-black/60'} hover:bg-purple-500/10`}
                    >
                      <td className="py-5 px-6 text-sm text-white font-medium">
                        {row.feature}
                      </td>
                      <td className="py-5 px-6 text-center bg-purple-500/10/">
                        {renderValue(row.nexDevs)}
                      </td>
                      {row.competitors.map((competitor) => (
                        <td key={competitor.name} className="py-5 px-6 text-center">
                          {renderValue(competitor.value)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <CheckIcon className="w-5 h-5 text-green-500" />
            <span>Included</span>
          </div>
          <div className="flex items-center gap-2">
            <XMarkIcon className="w-5 h-5 text-red-500" />
            <span>Not Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border border-gray-600 rounded flex items-center justify-center">
              <span className="text-xs">$</span>
            </div>
            <span>Additional Cost</span>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-300 mb-6">
            See why businesses choose NEX-DEVS for their AI solutions
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 hover:shadow-[0_0_25px_rgba(129,140,248,0.55)] text-white rounded-full font-medium transition-all"
          >
            Get Started Today
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

