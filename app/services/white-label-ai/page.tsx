'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { audiowide } from '@/frontend/utils/fonts'
import ComparisonChart from '../components/ComparisonChart'
import ProjectsShowcase from '../components/ProjectsShowcase'
import PricingTable from '../components/PricingTable'
import CompetitorTable from '../components/CompetitorTable'
import { SERVICE_TAGS } from '../utils/projectFilter'

export default function WhiteLabelAIPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const solutions = [
    {
      title: "White-label Chatbots",
      description: "Branded AI chatbots you can resell to your clients",
      features: ["Custom branding", "Multi-language", "CRM integration", "Analytics dashboard"],
      icon: "/icons/chatbot.svg"
    },
    {
      title: "AI Dashboards",
      description: "Analytics and reporting tools with your brand",
      features: ["Custom UI/UX", "Real-time data", "Export capabilities", "Client management"],
      icon: "/icons/analytics-chart.svg"
    },
    {
      title: "Automation Platforms",
      description: "Workflow automation tools branded for your agency",
      features: ["Visual builder", "Template library", "White-label docs", "Support portal"],
      icon: "/icons/automation.svg"
    },
    {
      title: "AI APIs",
      description: "RESTful APIs you can brand and monetize",
      features: ["API gateway", "Usage tracking", "Tiered pricing", "Documentation"],
      icon: "/icons/integration.svg"
    },
    {
      title: "Content Generation Tools",
      description: "AI writing assistants with your branding",
      features: ["Blog posts", "Social media", "Email copy", "SEO optimization"],
      icon: "/icons/web-dev.svg"
    },
    {
      title: "Customer Support AI",
      description: "Help desk automation for your clients",
      features: ["Ticket routing", "Knowledge base", "Multi-channel", "Reporting"],
      icon: "/icons/design.svg"
    }
  ]

  const partnerBenefits = [
    { title: "Revenue Sharing", desc: "20-40% recurring revenue on all client subscriptions", icon: "💰" },
    { title: "Full Branding", desc: "Your logo, colors, and domain on all client-facing materials", icon: "🎨" },
    { title: "Technical Support", desc: "We handle all backend infrastructure and maintenance", icon: "🛠️" },
    { title: "Sales Materials", desc: "Complete pitch decks, demos, and marketing assets", icon: "📊" },
    { title: "Training Program", desc: "Onboarding for your team on selling and supporting AI", icon: "🎓" },
    { title: "Priority Features", desc: "Request custom features for your clients", icon: "⚡" }
  ]

  // Comparison Data - NEX-DEVS White-label Solutions vs DIY Approaches
  const comparisonData = [
    {
      label: "Branding Flexibility & Customization",
      nexDevs: 96,
      competitors: [
        { name: "Off-the-Shelf SaaS", value: 30 },
        { name: "Generic Agencies", value: 55 },
        { name: "Building In-house", value: 50 }
      ]
    },
    {
      label: "Revenue Share Model",
      nexDevs: 92,
      competitors: [
        { name: "Off-the-Shelf SaaS", value: 40 },
        { name: "Generic Agencies", value: 60 },
        { name: "Building In-house", value: 45 }
      ]
    },
    {
      label: "Technical Support & Maintenance",
      nexDevs: 95,
      competitors: [
        { name: "Off-the-Shelf SaaS", value: 50 },
        { name: "Generic Agencies", value: 65 },
        { name: "Building In-house", value: 70 }
      ]
    },
    {
      label: "Feature Customization",
      nexDevs: 94,
      competitors: [
        { name: "Off-the-Shelf SaaS", value: 35 },
        { name: "Generic Agencies", value: 60 },
        { name: "Building In-house", value: 55 }
      ]
    },
    {
      label: "Time to Market",
      nexDevs: 90,
      competitors: [
        { name: "Off-the-Shelf SaaS", value: 70 },
        { name: "Generic Agencies", value: 55 },
        { name: "Building In-house", value: 30 }
      ]
    }
  ]

  const competitorFeatures = [
    {
      feature: "Full White-label",
      nexDevs: true,
      competitors: [{ name: "Botpress", value: "Limited" }, { name: "Landbot", value: "Paid Only" }, { name: "Tidio", value: "Enterprise Only" }]
    },
    {
      feature: "Revenue Sharing",
      nexDevs: "20-40%",
      competitors: [{ name: "Botpress", value: "10-20%" }, { name: "Landbot", value: "15%" }, { name: "Tidio", value: "10%" }]
    },
    {
      feature: "Custom Features",
      nexDevs: true,
      competitors: [{ name: "Botpress", value: "Extra Cost" }, { name: "Landbot", value: false }, { name: "Tidio", value: false }]
    },
    {
      feature: "Technical Support",
      nexDevs: "24/7",
      competitors: [{ name: "Botpress", value: "Business Hours" }, { name: "Landbot", value: "Email Only" }, { name: "Tidio", value: "Business Hours" }]
    }
  ]

  const pricingTiers = [
    {
      name: "Agency Starter",
      price: "$4,000",
      description: "Perfect for agencies testing the waters",
      features: ["1 white-label product", "Up to 10 clients", "Custom branding", "Basic analytics", "30 days support", "20% revenue share"],
      cta: "Get Started",
      ctaLink: "/contact"
    },
    {
      name: "Agency Pro",
      price: "$12,000 - $35,000",
      description: "For established agencies scaling AI offerings",
      features: ["3+ white-label products", "Unlimited clients", "Full customization", "Advanced analytics", "Priority support", "30% revenue share", "Sales training", "Marketing materials"],
      cta: "Schedule Call",
      ctaLink: "/discovery-call",
      popular: true
    },
    {
      name: "Enterprise Partner",
      price: "Custom",
      description: "For agencies building AI as core offering",
      features: ["Everything in Pro", "Custom product development", "Dedicated account manager", "40% revenue share", "Co-marketing opportunities", "API access", "White-label infrastructure"],
      cta: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  const faqs = [
    {
      question: "How does revenue sharing work?",
      answer: "You charge your clients monthly/annually and keep 20-40% of revenue depending on your package. We handle billing, infrastructure, and support while you focus on client relationships and sales."
    },
    {
      question: "Can clients tell it's not our product?",
      answer: "No. Full white-labeling includes your branding, domain, and documentation. Clients interact entirely with your brand. We remain invisible as the backend provider."
    },
    {
      question: "What technical knowledge do we need?",
      answer: "None! We provide complete training on using, selling, and supporting the products. Your team will be equipped to demo, onboard, and support clients without technical expertise."
    },
    {
      question: "How long does setup take?",
      answer: "Initial white-label setup takes 2-3 weeks. You'll have a fully branded demo environment to show prospects while we finalize production systems."
    },
    {
      question: "Can we request custom features for clients?",
      answer: "Yes! Pro and Enterprise partners can request features. We prioritize based on potential revenue impact and development complexity."
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Image src="/icons/white-label.svg" alt="White-label" width={80} height={80} />
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${audiowide.className}`}>
              White-label <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">AI Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
              Launch AI products under your brand without building from scratch. Revenue sharing, full branding, and technical support included.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2">
                Become a Partner
              </Link>
              <Link href="#pricing" className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-full font-medium transition-all border border-gray-700">
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>White-label Products</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-black border border-gray-800 hover:border-purple-500/50 rounded-xl p-6 transition-all group">
                <div className="mb-4">
                  <Image src={solution.icon} alt={solution.title} width={48} height={48} className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{solution.title}</h3>
                <p className="text-gray-400 mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, j) => (
                    <li key={j} className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Partner Benefits</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerBenefits.map((benefit, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsShowcase serviceTags={SERVICE_TAGS.whiteLabel} title="White-label Projects" limit={3} />

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <ComparisonChart 
            type="bar" 
            title="NEX-DEVS White-label Solutions vs Off-the-Shelf Platforms" 
            data={comparisonData}
            explanatoryText="We build fully customizable white-label AI solutions that you can brand and resell to your clients—going far beyond off-the-shelf SaaS platforms. Our flexible revenue-sharing model (20-40%), complete branding control, and priority feature development help our partners achieve 3x higher client retention and 200% ROI within 12 months."
          />
        </div>
      </section>

      <CompetitorTable title="Platform Comparison" features={competitorFeatures} />

      <div id="pricing">
        <PricingTable tiers={pricingTiers} hourlyRate="Custom partnership model" title="Partnership Packages" subtitle="Choose the level that fits your agency's growth plans" />
      </div>

      <section className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>FAQ</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <button onClick={() => setActiveFAQ(activeFAQ === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors">
                  <span className="font-semibold">{faq.question}</span>
                  <svg className={`w-5 h-5 text-purple-400 transition-transform ${activeFAQ === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeFAQ === i && (
                  <div className="px-6 py-4 bg-black border-t border-gray-800">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${audiowide.className}`}>Ready to Partner?</h2>
            <p className="text-xl text-gray-400 mb-8">Schedule a call to discuss partnership opportunities and revenue potential</p>
            <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all inline-flex items-center justify-center gap-2">
              Become a Partner
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
