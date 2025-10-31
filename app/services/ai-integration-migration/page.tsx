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

export default function AIIntegrationMigrationPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const integrationTypes = [
    {
      title: "API Integration",
      description: "Seamless connections between AI services and your systems",
      features: ["REST & GraphQL APIs", "Webhook automation", "Real-time sync", "Error handling"],
      icon: "/icons/integration.svg"
    },
    {
      title: "Data Pipeline Migration",
      description: "Transfer data workflows to AI-powered systems",
      features: ["ETL automation", "Data transformation", "Schema mapping", "Validation rules"],
      icon: "/icons/analytics-chart.svg"
    },
    {
      title: "Legacy System Integration",
      description: "Connect AI to existing enterprise software",
      features: ["ERP integration", "CRM connection", "Database bridging", "Custom adapters"],
      icon: "/icons/design.svg"
    },
    {
      title: "Cloud Migration",
      description: "Move AI workloads to cloud infrastructure",
      features: ["AWS/Azure/GCP", "Containerization", "Load balancing", "Cost optimization"],
      icon: "/icons/web-dev.svg"
    },
    {
      title: "Microservices Architecture",
      description: "Build scalable AI service ecosystems",
      features: ["Service mesh", "API gateway", "Event-driven", "Monitoring"],
      icon: "/icons/chatbot.svg"
    },
    {
      title: "Real-time Integrations",
      description: "Stream processing and live data sync",
      features: ["Kafka/RabbitMQ", "WebSocket connections", "Live updates", "Message queuing"],
      icon: "/icons/ai-business.svg"
    }
  ]

  const migrationProcess = [
    { step: "Assessment", desc: "Analyze existing systems and integration requirements", icon: "📋" },
    { step: "Planning", desc: "Design integration architecture and migration strategy", icon: "🎯" },
    { step: "Development", desc: "Build connectors, APIs, and migration scripts", icon: "⚙️" },
    { step: "Testing", desc: "Validate data integrity and system compatibility", icon: "✅" },
    { step: "Deployment", desc: "Execute migration with minimal downtime", icon: "🚀" },
    { step: "Optimization", desc: "Monitor performance and fine-tune integrations", icon: "📈" }
  ]

  // Comparison Data - NEX-DEVS Integration Solutions vs DIY Approaches
  const comparisonData = [
    {
      label: "Integration Complexity Handling",
      nexDevs: 94,
      competitors: [
        { name: "DIY with Tools", value: 40 },
        { name: "Generic Agencies", value: 60 },
        { name: "In-house Teams", value: 55 }
      ]
    },
    {
      label: "Data Migration Safety & Accuracy",
      nexDevs: 96,
      competitors: [
        { name: "DIY with Tools", value: 35 },
        { name: "Generic Agencies", value: 65 },
        { name: "In-house Teams", value: 70 }
      ]
    },
    {
      label: "API Customization & Flexibility",
      nexDevs: 93,
      competitors: [
        { name: "DIY with Tools", value: 50 },
        { name: "Generic Agencies", value: 55 },
        { name: "In-house Teams", value: 60 }
      ]
    },
    {
      label: "Error Handling & Rollback",
      nexDevs: 95,
      competitors: [
        { name: "DIY with Tools", value: 30 },
        { name: "Generic Agencies", value: 55 },
        { name: "In-house Teams", value: 65 }
      ]
    },
    {
      label: "Cross-Platform Compatibility",
      nexDevs: 92,
      competitors: [
        { name: "DIY with Tools", value: 45 },
        { name: "Generic Agencies", value: 60 },
        { name: "In-house Teams", value: 50 }
      ]
    }
  ]

  const competitorFeatures = [
    {
      feature: "Custom API Development",
      nexDevs: true,
      competitors: [{ name: "MuleSoft", value: "Limited" }, { name: "Dell Boomi", value: "Limited" }, { name: "Talend", value: true }]
    },
    {
      feature: "Zero Downtime Migration",
      nexDevs: true,
      competitors: [{ name: "MuleSoft", value: "Enterprise Only" }, { name: "Dell Boomi", value: false }, { name: "Talend", value: "Limited" }]
    },
    {
      feature: "AI-Specific Optimization",
      nexDevs: true,
      competitors: [{ name: "MuleSoft", value: false }, { name: "Dell Boomi", value: false }, { name: "Talend", value: "Limited" }]
    },
    {
      feature: "Post-Migration Support",
      nexDevs: "Included",
      competitors: [{ name: "MuleSoft", value: "Extra Cost" }, { name: "Dell Boomi", value: "Extra Cost" }, { name: "Talend", value: "Extra Cost" }]
    }
  ]

  const pricingTiers = [
    {
      name: "Starter",
      price: "$3,000",
      description: "Basic API integrations and data connections",
      features: ["Up to 3 system integrations", "API documentation", "Basic data mapping", "30 days support", "Performance monitoring"],
      cta: "Get Started",
      ctaLink: "/contact"
    },
    {
      name: "Professional",
      price: "$10,000 - $30,000",
      description: "Complex migrations and enterprise integrations",
      features: ["Unlimited integrations", "Custom API development", "Zero-downtime migration", "Data transformation", "90 days priority support", "Performance optimization", "Documentation & training"],
      cta: "Schedule Call",
      ctaLink: "/discovery-call",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Large-scale system migrations with dedicated support",
      features: ["Everything in Professional", "Multi-cloud deployment", "24/7 dedicated support", "SLA guarantees", "Ongoing optimization", "Team training", "Disaster recovery planning"],
      cta: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  const faqs = [
    {
      question: "How long does a typical integration project take?",
      answer: "Simple API integrations can be completed in 1-2 weeks. Complex enterprise migrations typically take 6-12 weeks. We provide detailed timelines based on your specific requirements during the discovery phase."
    },
    {
      question: "Will there be downtime during migration?",
      answer: "For Professional and Enterprise packages, we implement zero-downtime migration strategies using blue-green deployment, database replication, and phased rollouts. Any required downtime is scheduled during low-traffic periods."
    },
    {
      question: "Can you integrate with our legacy systems?",
      answer: "Yes! We specialize in connecting modern AI systems with legacy infrastructure. We can work with mainframes, on-premise databases, and proprietary systems through custom adapters and middleware."
    },
    {
      question: "What if something breaks after migration?",
      answer: "All packages include comprehensive testing and post-migration support. We maintain rollback capabilities and provide immediate issue resolution during the support period."
    },
    {
      question: "Do you handle data migration as well?",
      answer: "Absolutely. We provide complete data migration services including extraction, transformation, validation, and loading (ETL). We ensure data integrity throughout the process."
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Image src="/icons/integration.svg" alt="Integration" width={80} height={80} />
            </div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${audiowide.className}`}>
              AI System <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Integration & Migration</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
              Seamlessly integrate AI into your existing infrastructure. Zero downtime migrations, custom API development, and enterprise-grade reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2">
                Schedule Discovery Call
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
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
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${audiowide.className}`}>What We Offer</h2>
              <p className="text-gray-400 text-lg mb-6">
                NEX-DEVS provides end-to-end integration and migration services for AI systems. We ensure your AI solutions work seamlessly with your existing tech stack.
              </p>
              <ul className="space-y-4">
                {[
                  "Custom API development for any platform",
                  "Zero-downtime migration strategies",
                  "Legacy system integration with modern AI",
                  "Real-time data synchronization",
                  "Cloud migration and optimization"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-black border border-purple-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Common Integration Scenarios</h3>
              <div className="space-y-4">
                {[
                  { title: "CRM Integration", desc: "Connect AI to Salesforce, HubSpot, or custom CRM" },
                  { title: "E-commerce Platforms", desc: "Integrate AI with Shopify, WooCommerce, Magento" },
                  { title: "ERP Systems", desc: "Connect to SAP, Oracle, NetSuite" },
                  { title: "Data Warehouses", desc: "Sync with Snowflake, BigQuery, Redshift" }
                ].map((item, i) => (
                  <div key={i} className="border-l-2 border-purple-500 pl-4">
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Integration Types</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrationTypes.map((type, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-gray-900 border border-gray-800 hover:border-purple-500/50 rounded-xl p-6 transition-all group">
                <div className="mb-4">
                  <Image src={type.icon} alt={type.title} width={48} height={48} className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{type.title}</h3>
                <p className="text-gray-400 mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, j) => (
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

      <ProjectsShowcase serviceTags={SERVICE_TAGS.integration} title="Integration Projects" limit={3} />

      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <ComparisonChart 
            type="bar" 
            title="NEX-DEVS Integration Solutions vs DIY Approaches" 
            data={comparisonData}
            explanatoryText="We integrate with any platform using REST APIs, GraphQL, webhooks, and custom protocols to create seamless connections that DIY tools can't handle. Our expertise in data migration, error handling, and zero-downtime deployment ensures 95% data accuracy and 80% faster implementation compared to in-house teams."
          />
        </div>
      </section>

      <CompetitorTable title="Platform Comparison" features={competitorFeatures} />

      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Migration Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {migrationProcess.map((step, i) => (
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

      <div id="pricing">
        <PricingTable tiers={pricingTiers} hourlyRate="$175-$275/hour" />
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
            <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${audiowide.className}`}>Ready to Integrate AI?</h2>
            <p className="text-xl text-gray-400 mb-8">Let's discuss your integration needs and create a seamless solution</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/discovery-call" className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all inline-flex items-center justify-center gap-2">
                Schedule Discovery Call
              </Link>
              <Link href="/contact" className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-full font-medium transition-all border border-gray-700">
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
