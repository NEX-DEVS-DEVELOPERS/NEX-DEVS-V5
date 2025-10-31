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

export default function AIConsultingPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const services = [
    {
      title: "AI Readiness Assessment",
      description: "Evaluate your organization's AI maturity and opportunities",
      features: ["Current state analysis", "Data audit", "Infrastructure review", "Team capability assessment"],
      icon: "/icons/consulting.svg"
    },
    {
      title: "AI Strategy & Roadmap",
      description: "Create a comprehensive AI implementation plan",
      features: ["Strategic alignment", "Use case prioritization", "Resource planning", "Timeline development"],
      icon: "/icons/design.svg"
    },
    {
      title: "ROI Analysis",
      description: "Quantify the business value of AI investments",
      features: ["Cost-benefit analysis", "Risk assessment", "Success metrics", "Financial projections"],
      icon: "/icons/analytics-chart.svg"
    },
    {
      title: "Vendor Selection",
      description: "Choose the right AI tools and partners",
      features: ["Market research", "Vendor evaluation", "RFP management", "Contract negotiation"],
      icon: "/icons/ai-business.svg"
    },
    {
      title: "Change Management",
      description: "Guide your organization through AI adoption",
      features: ["Stakeholder alignment", "Training programs", "Process redesign", "Communication strategy"],
      icon: "/icons/chatbot.svg"
    },
    {
      title: "Implementation Support",
      description: "Hands-on guidance during deployment",
      features: ["Project oversight", "Quality assurance", "Risk mitigation", "Post-launch optimization"],
      icon: "/icons/integration.svg"
    }
  ]

  const process = [
    { step: "Discovery Workshop", desc: "Understand business goals and challenges", icon: "🎯" },
    { step: "Assessment", desc: "Evaluate current capabilities and opportunities", icon: "📊" },
    { step: "Strategy Development", desc: "Create tailored AI roadmap and business case", icon: "🗺️" },
    { step: "Presentation & Approval", desc: "Present recommendations to stakeholders", icon: "💼" },
    { step: "Implementation Planning", desc: "Detailed project plans and resource allocation", icon: "📋" },
    { step: "Ongoing Advisory", desc: "Continue support through execution phase", icon: "🤝" }
  ]

  // Comparison Data - NEX-DEVS AI Consulting vs DIY Approaches
  const comparisonData = [
    {
      label: "Strategic Planning & Roadmap",
      nexDevs: 94,
      competitors: [
        { name: "DIY Research", value: 35 },
        { name: "Large Consultancies", value: 75 },
        { name: "In-house Teams", value: 50 }
      ]
    },
    {
      label: "Hands-on Implementation Support",
      nexDevs: 96,
      competitors: [
        { name: "DIY Research", value: 20 },
        { name: "Large Consultancies", value: 55 },
        { name: "In-house Teams", value: 65 }
      ]
    },
    {
      label: "ROI Optimization & Measurement",
      nexDevs: 93,
      competitors: [
        { name: "DIY Research", value: 30 },
        { name: "Large Consultancies", value: 70 },
        { name: "In-house Teams", value: 55 }
      ]
    },
    {
      label: "Risk Assessment & Mitigation",
      nexDevs: 95,
      competitors: [
        { name: "DIY Research", value: 25 },
        { name: "Large Consultancies", value: 80 },
        { name: "In-house Teams", value: 60 }
      ]
    },
    {
      label: "Cost Efficiency & Value",
      nexDevs: 92,
      competitors: [
        { name: "DIY Research", value: 60 },
        { name: "Large Consultancies", value: 40 },
        { name: "In-house Teams", value: 55 }
      ]
    }
  ]

  const competitorFeatures = [
    {
      feature: "Hands-on Implementation",
      nexDevs: true,
      competitors: [{ name: "Accenture", value: "Extra Cost" }, { name: "Deloitte AI", value: "Extra Cost" }, { name: "McKinsey", value: false }]
    },
    {
      feature: "Post-Strategy Support",
      nexDevs: "Included",
      competitors: [{ name: "Accenture", value: "Extra Cost" }, { name: "Deloitte AI", value: "Limited" }, { name: "McKinsey", value: false }]
    },
    {
      feature: "Custom Development",
      nexDevs: true,
      competitors: [{ name: "Accenture", value: "Partners Only" }, { name: "Deloitte AI", value: "Partners Only" }, { name: "McKinsey", value: false }]
    },
    {
      feature: "Dedicated Team",
      nexDevs: true,
      competitors: [{ name: "Accenture", value: "Enterprise Only" }, { name: "Deloitte AI", value: "Enterprise Only" }, { name: "McKinsey", value: "Limited" }]
    }
  ]

  const pricingTiers = [
    {
      name: "Assessment",
      price: "$2,000",
      description: "Quick AI readiness evaluation",
      features: ["2-day assessment", "Current state analysis", "Opportunity identification", "Executive summary", "Recommendations deck"],
      cta: "Get Started",
      ctaLink: "/contact"
    },
    {
      name: "Strategy Package",
      price: "$8,000 - $20,000",
      description: "Comprehensive AI strategy and roadmap",
      features: ["Full assessment", "Strategic roadmap", "ROI analysis", "Implementation plan", "Vendor recommendations", "30 days advisory", "Stakeholder workshops"],
      cta: "Schedule Call",
      ctaLink: "/discovery-call",
      popular: true
    },
    {
      name: "Enterprise Advisory",
      price: "Custom",
      description: "Ongoing strategic partnership",
      features: ["Everything in Strategy", "Quarterly reviews", "Ongoing advisory", "Implementation support", "Change management", "Executive coaching", "Priority access"],
      cta: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  const faqs = [
    {
      question: "How is consulting different from implementation?",
      answer: "Consulting focuses on strategy, planning, and guidance. We help you make informed decisions about AI investments. Implementation is the actual building and deployment. We offer both - many clients start with consulting to define strategy, then move to implementation."
    },
    {
      question: "What if we're not sure AI is right for us?",
      answer: "That's exactly why the assessment exists! We'll objectively evaluate whether AI makes sense for your business, what use cases have the best ROI, and if now is the right time. Sometimes the best advice is to wait."
    },
    {
      question: "Do you work with specific industries?",
      answer: "We've worked across e-commerce, healthcare, finance, manufacturing, and professional services. Our consultants have both AI expertise and industry experience to provide relevant, actionable advice."
    },
    {
      question: "What happens after the strategy is delivered?",
      answer: "You get a complete roadmap with priorities, timelines, and budgets. Most clients either engage us for implementation or we provide oversight as you work with your internal team or other vendors."
    },
    {
      question: "How long does a typical engagement last?",
      answer: "Assessments are 1-2 weeks. Full strategy projects run 4-8 weeks. Enterprise advisory is typically 6-12 month engagements with quarterly reviews and ongoing support."
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Image src="/icons/consulting.svg" alt="Consulting" width={80} height={80} />
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${audiowide.className}`}>
              AI Consulting & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Strategy</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
              Make informed AI decisions with expert guidance. From readiness assessment to implementation oversight, we help you maximize AI ROI.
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
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Consulting Services</h2>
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
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Our Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-sm text-purple-400 mb-2">Step {i + 1}</div>
                <h3 className="text-xl font-bold mb-2">{step.step}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ProjectsShowcase serviceTags={SERVICE_TAGS.consulting} title="Consulting Engagements" limit={3} />

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <ComparisonChart 
            type="radar" 
            title="NEX-DEVS AI Consulting vs Other Approaches" 
            data={comparisonData}
            explanatoryText="We provide strategic AI consulting and hands-on implementation support that helps you avoid costly mistakes and accelerate time-to-value. Unlike large consultancies that charge premium rates for theoretical strategies, we deliver actionable roadmaps with ongoing implementation support—achieving 45% faster ROI at 60% lower cost."
          />
        </div>
      </section>

      <CompetitorTable title="Consultant Comparison" features={competitorFeatures} />

      <div id="pricing">
        <PricingTable tiers={pricingTiers} hourlyRate="$200-$350/hour" />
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
            <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${audiowide.className}`}>Start Your AI Journey</h2>
            <p className="text-xl text-gray-400 mb-8">Let's discuss your AI strategy and create a roadmap for success</p>
            <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all inline-flex items-center justify-center gap-2">
              Schedule Discovery Call
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
