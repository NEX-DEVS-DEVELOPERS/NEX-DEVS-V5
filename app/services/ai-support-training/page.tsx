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

export default function AISupportTrainingPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const services = [
    {
      title: "Technical Support",
      description: "24/7 expert assistance for your AI systems",
      features: ["Incident response", "Bug fixes", "Performance optimization", "System monitoring"],
      icon: "/icons/chatbot.svg"
    },
    {
      title: "System Maintenance",
      description: "Proactive monitoring and updates",
      features: ["Regular updates", "Security patches", "Performance tuning", "Health checks"],
      icon: "/icons/integration.svg"
    },
    {
      title: "Model Retraining",
      description: "Keep AI models accurate and up-to-date",
      features: ["Periodic retraining", "Data quality checks", "Performance tracking", "Version management"],
      icon: "/icons/ai-business.svg"
    },
    {
      title: "Team Training",
      description: "Upskill your team on AI technologies",
      features: ["Custom workshops", "Hands-on labs", "Best practices", "Certification paths"],
      icon: "/icons/training.svg"
    },
    {
      title: "Documentation",
      description: "Comprehensive guides and resources",
      features: ["User manuals", "API documentation", "Video tutorials", "Knowledge base"],
      icon: "/icons/design.svg"
    },
    {
      title: "Optimization Services",
      description: "Continuous improvement and enhancement",
      features: ["Performance analysis", "Cost optimization", "Feature enhancements", "Scalability planning"],
      icon: "/icons/analytics-chart.svg"
    }
  ]

  const trainingPrograms = [
    { title: "AI Fundamentals", duration: "2 days", desc: "Intro to AI/ML concepts for non-technical teams", icon: "🎓" },
    { title: "Prompt Engineering", duration: "1 day", desc: "Master effective AI prompt techniques", icon: "✍️" },
    { title: "AI for Developers", duration: "3 days", desc: "Hands-on training for technical teams", icon: "👨‍💻" },
    { title: "AI Project Management", duration: "2 days", desc: "Managing AI initiatives successfully", icon: "📋" },
    { title: "Custom Workshops", duration: "Flexible", desc: "Tailored training for specific needs", icon: "🎯" }
  ]

  const supportPackages = [
    {
      name: "24/7 Support",
      features: ["Round-the-clock coverage", "15-min response time", "Dedicated team", "Proactive monitoring"],
      icon: "🌐"
    },
    {
      name: "Business Hours",
      features: ["9-5 coverage", "2-hour response time", "Email & chat support", "Monthly reports"],
      icon: "⏰"
    },
    {
      name: "On-Demand",
      features: ["Pay-as-you-go", "Best-effort response", "Email support", "Knowledge base access"],
      icon: "📞"
    }
  ]

  // Comparison Data - NEX-DEVS Support & Training vs DIY Approaches
  const comparisonData = [
    {
      label: "Response Time & Availability",
      nexDevs: 96,
      competitors: [
        { name: "In-house Teams", value: 65 },
        { name: "Freelance Support", value: 50 },
        { name: "Community Forums", value: 30 }
      ]
    },
    {
      label: "Technical Expertise & Depth",
      nexDevs: 94,
      competitors: [
        { name: "In-house Teams", value: 70 },
        { name: "Freelance Support", value: 60 },
        { name: "Community Forums", value: 45 }
      ]
    },
    {
      label: "Training Quality & Comprehensiveness",
      nexDevs: 95,
      competitors: [
        { name: "In-house Teams", value: 55 },
        { name: "Freelance Support", value: 65 },
        { name: "Community Forums", value: 40 }
      ]
    },
    {
      label: "Documentation & Resources",
      nexDevs: 93,
      competitors: [
        { name: "In-house Teams", value: 60 },
        { name: "Freelance Support", value: 55 },
        { name: "Community Forums", value: 50 }
      ]
    },
    {
      label: "Proactive Monitoring & Maintenance",
      nexDevs: 96,
      competitors: [
        { name: "In-house Teams", value: 70 },
        { name: "Freelance Support", value: 45 },
        { name: "Community Forums", value: 20 }
      ]
    }
  ]

  const competitorFeatures = [
    {
      feature: "24/7 Availability",
      nexDevs: true,
      competitors: [{ name: "In-house", value: "Limited" }, { name: "Freelance", value: false }, { name: "Offshore", value: "Limited" }]
    },
    {
      feature: "AI Expertise",
      nexDevs: "Specialized",
      competitors: [{ name: "In-house", value: "General" }, { name: "Freelance", value: "Varies" }, { name: "Offshore", value: "Basic" }]
    },
    {
      feature: "Training Included",
      nexDevs: true,
      competitors: [{ name: "In-house", value: false }, { name: "Freelance", value: "Extra Cost" }, { name: "Offshore", value: false }]
    },
    {
      feature: "Proactive Monitoring",
      nexDevs: true,
      competitors: [{ name: "In-house", value: "If Setup" }, { name: "Freelance", value: false }, { name: "Offshore", value: "Limited" }]
    }
  ]

  const pricingTiers = [
    {
      name: "Essential",
      price: "$1,500/month",
      description: "Basic support for small teams",
      features: ["Business hours support", "Email & chat", "Monthly check-ins", "Knowledge base access", "2 training sessions/year"],
      cta: "Get Started",
      ctaLink: "/contact"
    },
    {
      name: "Professional",
      price: "$3,000 - $8,000/month",
      description: "Comprehensive support and training",
      features: ["24/7 support", "Priority response", "Quarterly retraining", "Monthly optimization", "4 training sessions/year", "Dedicated account manager", "Custom documentation"],
      cta: "Schedule Call",
      ctaLink: "/discovery-call",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "White-glove support for mission-critical systems",
      features: ["Everything in Professional", "Dedicated team", "On-site support options", "Unlimited training", "SLA guarantees", "24/7 emergency hotline", "Quarterly business reviews"],
      cta: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  const faqs = [
    {
      question: "What's included in support?",
      answer: "Support includes bug fixes, performance optimization, system monitoring, incident response, and general technical assistance. We handle everything from minor issues to critical emergencies based on your package."
    },
    {
      question: "How often do models need retraining?",
      answer: "It depends on your use case and data changes. Most models benefit from quarterly retraining, but high-velocity environments may need monthly updates. We monitor performance and recommend retraining when accuracy drops."
    },
    {
      question: "Can you train our existing team?",
      answer: "Absolutely! We offer custom training programs tailored to your team's skill level and needs. Training can be delivered on-site, remotely, or in hybrid format."
    },
    {
      question: "What if we need support outside business hours?",
      answer: "Professional and Enterprise packages include 24/7 support. Essential package users can upgrade for specific periods or purchase on-demand after-hours support."
    },
    {
      question: "Do you provide support for AI we didn't build?",
      answer: "Yes! We can take over support and maintenance for AI systems built by others. We'll start with a knowledge transfer period to understand your systems, then provide ongoing support."
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Image src="/icons/training.svg" alt="Support & Training" width={80} height={80} />
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${audiowide.className}`}>
              AI Support, Maintenance & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Training</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
              Keep your AI running smoothly with expert support and empower your team with comprehensive training programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2">
                Schedule Discovery Call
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
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Support Services</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-black border border-gray-800 hover:border-purple-500/50 rounded-xl p-6 transition-all group">
                <div className="mb-4">
                  <Image src={service.icon} alt={service.title} width={48} height={48} className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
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
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Training Programs</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="text-4xl mb-4">{program.icon}</div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{program.title}</h3>
                  <span className="text-sm text-purple-400">{program.duration}</span>
                </div>
                <p className="text-gray-400 text-sm">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Support Packages</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportPackages.map((pkg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-black border border-gray-800 rounded-xl p-8">
                <div className="text-5xl mb-4 text-center">{pkg.icon}</div>
                <h3 className="text-2xl font-bold text-center mb-6">{pkg.name}</h3>
                <ul className="space-y-3">
                  {pkg.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsShowcase serviceTags={SERVICE_TAGS.support} title="Support & Training Engagements" limit={3} />

      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <ComparisonChart 
            type="bar" 
            title="NEX-DEVS Support & Training vs DIY Approaches" 
            data={comparisonData}
            explanatoryText="We offer comprehensive 24/7 support, proactive monitoring, and specialized training services that ensure your AI solutions continue to deliver value long after deployment. Our AI-specific expertise, 4-hour average response time, and hands-on training programs achieve 99.5% uptime and 85% reduction in system issues compared to in-house teams."
          />
        </div>
      </section>

      <CompetitorTable title="Support Comparison" features={competitorFeatures} />

      <div id="pricing">
        <PricingTable tiers={pricingTiers} hourlyRate="On-demand: $150/hour" title="Monthly Support Plans" subtitle="Choose the level of support that fits your needs" />
      </div>

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>FAQ</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-black border border-gray-800 rounded-xl overflow-hidden">
                <button onClick={() => setActiveFAQ(activeFAQ === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-900 transition-colors">
                  <span className="font-semibold">{faq.question}</span>
                  <svg className={`w-5 h-5 text-purple-400 transition-transform ${activeFAQ === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeFAQ === i && (
                  <div className="px-6 py-4 bg-gray-900 border-t border-gray-800">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${audiowide.className}`}>Keep Your AI Running Smoothly</h2>
            <p className="text-xl text-gray-400 mb-8">Let's discuss your support and training needs</p>
            <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all inline-flex items-center justify-center gap-2">
              Schedule Discovery Call
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
