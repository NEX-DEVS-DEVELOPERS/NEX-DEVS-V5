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
import RetroHero from '../components/RetroHero'
import ProcessBentoGrid from '../components/ProcessBentoGrid'

export default function AIModelDevelopmentPage() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const heroBullets = [
    "Fine-tune GPT, Claude, Gemini, and open-source models for your domain",
    "End-to-end delivery: data preparation, training, deployment, monitoring",
    "Enterprise-grade security, compliance, and model governance built-in"
  ]

  const heroStats = [
    { label: "Models Delivered", value: "120+", detail: "Across vision, NLP, predictive AI" },
    { label: "Accuracy Lift", value: "up to 40%", detail: "Improvements versus baseline" },
    { label: "Launch Timeline", value: "4-8 weeks", detail: "From prototype to production" }
  ]

  const heroIcons = [
    { src: '/icons/analytics-chart.svg', alt: 'Analytics icon', className: 'top-12 left-10 float-slower', size: 88 },
    { src: '/icons/automation.svg', alt: 'Automation icon', className: 'bottom-20 left-[32%]', size: 72 },
    { src: '/icons/consulting.svg', alt: 'Consulting icon', className: 'top-[35%] right-12 float-simple', size: 72 }
  ]

  const modelTypes = [
    {
      title: "GPT Fine-Tuning",
      description: "Custom language models trained on your data",
      features: ["Domain-specific knowledge", "Brand voice consistency", "Context understanding", "Cost optimization"],
      icon: "/icons/chatbot.svg"
    },
    {
      title: "Vision AI Models",
      description: "Image and video analysis with custom training",
      features: ["Object detection", "Quality control", "Facial recognition", "OCR & document processing"],
      icon: "/icons/design.svg"
    },
    {
      title: "Predictive Models",
      description: "ML models for forecasting and decision support",
      features: ["Sales forecasting", "Churn prediction", "Demand planning", "Risk assessment"],
      icon: "/icons/analytics-chart.svg"
    },
    {
      title: "NLP Models",
      description: "Natural language processing for text analysis",
      features: ["Sentiment analysis", "Entity extraction", "Topic modeling", "Text classification"],
      icon: "/icons/ai-business.svg"
    },
    {
      title: "Recommendation Systems",
      description: "Personalized recommendation engines",
      features: ["Product recommendations", "Content suggestions", "User matching", "Dynamic pricing"],
      icon: "/icons/ecommerce.svg"
    },
    {
      title: "Custom Architectures",
      description: "Bespoke AI solutions for unique challenges",
      features: ["Novel architectures", "Multi-modal models", "Edge deployment", "Real-time inference"],
      icon: "/icons/integration.svg"
    }
  ]

  const techStack = [
    { name: "OpenAI", desc: "GPT-4, GPT-3.5 fine-tuning" },
    { name: "Anthropic", desc: "Claude model optimization" },
    { name: "Google AI", desc: "Gemini, PaLM integration" },
    { name: "Hugging Face", desc: "Open-source model hub" },
    { name: "PyTorch", desc: "Deep learning framework" },
    { name: "TensorFlow", desc: "Production ML platform" },
    { name: "LangChain", desc: "LLM application framework" },
    { name: "Pinecone", desc: "Vector database" }
  ]

  const trainingProcess = [
    {
      title: "Discovery & Assessment",
      description: "Deep-dive workshops to define goals, constraints, and success metrics",
      icon: '/icons/consulting.svg',
      layout: 'md:col-span-2'
    },
    {
      title: "Data Engineering",
      description: "Audit, clean, and label datasets with human-in-the-loop QA",
      icon: '/icons/analytics-chart.svg',
      layout: 'md:col-span-1 md:row-span-2'
    },
    {
      title: "Model Architecture",
      description: "Select or design the optimal base models and training strategy",
      icon: '/icons/design.svg',
      layout: 'md:col-span-1'
    },
    {
      title: "Training & Fine-tuning",
      description: "Iterative experimentation with automated evaluation pipelines",
      icon: '/icons/automation.svg',
      layout: 'md:col-span-2'
    },
    {
      title: "Validation & Hardening",
      description: "Stress-test against edge cases, bias checks, and regression suites",
      icon: '/icons/training.svg',
      layout: 'md:col-span-1'
    },
    {
      title: "Deployment & MLOps",
      description: "Launch with monitoring, retraining triggers, and compliance controls",
      icon: '/icons/integration.svg',
      layout: 'md:col-span-1'
    }
  ]

  // Comparison Data - NEX-DEVS Custom AI Solutions vs DIY Approaches
  const comparisonData = [
    {
      label: "Model Customization & Fine-tuning",
      nexDevs: 95,
      competitors: [
        { name: "DIY with APIs", value: 35 },
        { name: "Generic AI Agencies", value: 55 },
        { name: "In-house Teams", value: 60 }
      ]
    },
    {
      label: "Training Data Optimization",
      nexDevs: 92,
      competitors: [
        { name: "DIY with APIs", value: 25 },
        { name: "Generic AI Agencies", value: 50 },
        { name: "In-house Teams", value: 65 }
      ]
    },
    {
      label: "Performance Tuning & Accuracy",
      nexDevs: 93,
      competitors: [
        { name: "DIY with APIs", value: 40 },
        { name: "Generic AI Agencies", value: 60 },
        { name: "In-house Teams", value: 55 }
      ]
    },
    {
      label: "Integration & Deployment Support",
      nexDevs: 90,
      competitors: [
        { name: "DIY with APIs", value: 30 },
        { name: "Generic AI Agencies", value: 55 },
        { name: "In-house Teams", value: 50 }
      ]
    },
    {
      label: "Ongoing Improvement & Retraining",
      nexDevs: 94,
      competitors: [
        { name: "DIY with APIs", value: 20 },
        { name: "Generic AI Agencies", value: 45 },
        { name: "In-house Teams", value: 70 }
      ]
    }
  ]

  const competitorFeatures = [
    {
      feature: "Custom Model Training",
      nexDevs: true,
      competitors: [
        { name: "IBM Watson", value: "Limited" },
        { name: "Google AI", value: true },
        { name: "Azure AI", value: "Limited" }
      ]
    },
    {
      feature: "Multi-Platform Deployment",
      nexDevs: true,
      competitors: [
        { name: "IBM Watson", value: "IBM Cloud Only" },
        { name: "Google AI", value: "GCP Preferred" },
        { name: "Azure AI", value: "Azure Only" }
      ]
    },
    {
      feature: "Data Privacy Controls",
      nexDevs: "Full Control",
      competitors: [
        { name: "IBM Watson", value: "Limited" },
        { name: "Google AI", value: "Limited" },
        { name: "Azure AI", value: "Limited" }
      ]
    },
    {
      feature: "Ongoing Optimization",
      nexDevs: "Included",
      competitors: [
        { name: "IBM Watson", value: "Extra Cost" },
        { name: "Google AI", value: "Extra Cost" },
        { name: "Azure AI", value: "Extra Cost" }
      ]
    },
    {
      feature: "Custom Architectures",
      nexDevs: true,
      competitors: [
        { name: "IBM Watson", value: false },
        { name: "Google AI", value: "Limited" },
        { name: "Azure AI", value: false }
      ]
    }
  ]

  const pricingTiers = [
    {
      name: "Starter",
      price: "$5,000",
      description: "Fine-tuning existing models for your use case",
      features: [
        "Pre-trained model fine-tuning",
        "Up to 10k training examples",
        "Basic deployment setup",
        "30 days support",
        "Performance documentation"
      ],
      cta: "Get Started",
      ctaLink: "/contact"
    },
    {
      name: "Professional",
      price: "$15,000 - $50,000",
      description: "Custom model development with advanced capabilities",
      features: [
        "Custom architecture design",
        "Unlimited training data",
        "Advanced optimization",
        "Multi-platform deployment",
        "90 days priority support",
        "Ongoing retraining setup",
        "Performance monitoring dashboard"
      ],
      cta: "Schedule Call",
      ctaLink: "/discovery-call",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Large-scale AI solutions with dedicated support",
      features: [
        "Everything in Professional",
        "Multi-model systems",
        "24/7 dedicated support",
        "On-premise deployment",
        "SLA guarantees",
        "Continuous optimization",
        "Team training program"
      ],
      cta: "Contact Sales",
      ctaLink: "/contact"
    }
  ]

  const useCases = [
    {
      title: "Customer Service AI",
      desc: "Fine-tuned models for intelligent customer support",
      results: "80% automation rate, 4.5/5 satisfaction",
      icon: "/icons/chatbot.svg"
    },
    {
      title: "Document Intelligence",
      desc: "Extract insights from contracts, invoices, and reports",
      results: "95% accuracy, 10x faster processing",
      icon: "/icons/design.svg"
    },
    {
      title: "Fraud Detection",
      desc: "Real-time anomaly detection in transactions",
      results: "99.2% accuracy, $2M saved annually",
      icon: "/icons/analytics-chart.svg"
    },
    {
      title: "Content Generation",
      desc: "Brand-aligned content creation at scale",
      results: "5x content output, consistent quality",
      icon: "/icons/web-dev.svg"
    }
  ]

  const faqs = [
    {
      question: "What's the difference between fine-tuning and building from scratch?",
      answer: "Fine-tuning adapts pre-trained models to your specific use case with your data, which is faster and more cost-effective. Building from scratch creates a completely custom architecture for unique requirements. We'll recommend the best approach during the discovery phase."
    },
    {
      question: "How much training data do I need?",
      answer: "It varies by use case. Fine-tuning can work with as little as 100 examples, while custom models may need 10,000+. We can work with your available data and use data augmentation techniques to maximize results."
    },
    {
      question: "Can you work with sensitive or proprietary data?",
      answer: "Absolutely. We offer secure on-premise training, strict NDAs, and can work within your data governance frameworks. Your data never leaves your control unless you choose cloud-based solutions."
    },
    {
      question: "How long does model development take?",
      answer: "Fine-tuning projects typically take 2-4 weeks. Custom model development ranges from 8-16 weeks depending on complexity. We provide detailed timelines during the scoping phase."
    },
    {
      question: "What if the model doesn't perform as expected?",
      answer: "We iterate until performance meets agreed-upon benchmarks. All projects include multiple training cycles and optimization rounds. If targets aren't met, we don't consider the project complete."
    },
    {
      question: "Do you provide ongoing model maintenance?",
      answer: "Yes! All packages include initial support, and we offer maintenance contracts for continuous monitoring, retraining on new data, and performance optimization as your needs evolve."
    }
  ]

  return (
    <main className="min-h-screen bg-black text-white">
      <RetroHero
        badge="AI Model Lab"
        title={(
          <>
            <span className="block">Custom AI</span>
            <span className="block text-blue-700">Model Development</span>
          </>
        )}
        description="Build bespoke AI models fine-tuned for your specific use case. From GPT customization to computer vision, we create AI that truly understands your business and drives measurable outcomes."
        primaryCta={{ label: 'Schedule Discovery Call', href: '/discovery-call' }}
        secondaryCta={{ label: 'View Pricing', href: '#pricing' }}
        bullets={heroBullets}
        stats={heroStats}
        floatingIcons={heroIcons}
      />

      {/* Overview */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className={`text-3xl md:text-4xl font-bold mb-6 text-white ${audiowide.className}`}>What We Build</h2>
              <p className="text-gray-300 text-lg mb-6">
                NEX-DEVS specializes in creating custom AI models that go beyond off-the-shelf solutions. We fine-tune state-of-the-art models and build novel architectures tailored to your unique requirements.
              </p>
              <ul className="space-y-4">
                {[
                  "GPT-4 & Claude fine-tuning for domain expertise",
                  "Computer vision models for image/video analysis",
                  "Predictive models for forecasting and optimization",
                  "NLP models for text understanding and generation",
                  "Recommendation systems and personalization engines"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 h-4 w-4 rounded-sm bg-yellow-300 border border-black shadow-[2px_2px_0_#000]" />
                    <span className="text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-black border-2 border-purple-500/40 rounded-[24px] p-8 shadow-[0_0_35px_rgba(168,85,247,0.25)]">
              <h3 className="text-2xl font-bold mb-6">Our Approach</h3>
              <div className="space-y-4">
                <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                  <h4 className="font-semibold mb-2 text-purple-300">Data-Driven</h4>
                  <p className="text-sm text-gray-300">We start with your data to ensure models learn from real-world patterns</p>
                </div>
                <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                  <h4 className="font-semibold mb-2 text-blue-300">Iterative Optimization</h4>
                  <p className="text-sm text-gray-300">Continuous testing and refinement until performance targets are met</p>
                </div>
                <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                  <h4 className="font-semibold mb-2 text-green-300">Production-Ready</h4>
                  <p className="text-sm text-gray-300">Models optimized for inference speed, cost, and scalability</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Model Types */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Model Types We Build</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Comprehensive AI solutions for every business need</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modelTypes.map((model, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-black border-2 border-purple-500/30 rounded-[22px] p-6 transition-all group shadow-[0_0_25px_rgba(168,85,247,0.18)] hover:shadow-[0_0_35px_rgba(168,85,247,0.28)] hover:-translate-y-1"
              >
                <div className="mb-4">
                  <Image src={model.icon} alt={model.title} width={48} height={48} className="group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{model.title}</h3>
                <p className="text-gray-400 mb-4">{model.description}</p>
                <ul className="space-y-2">
                  {model.features.map((feature, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-center gap-2">
                      <span className="w-2 h-2 bg-purple-400 rounded-sm shadow-[2px_2px_0_rgba(168,85,247,0.6)]"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Technology Stack</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {techStack.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-black border-2 border-blue-500/30 rounded-[20px] p-6 text-center shadow-[0_0_25px_rgba(59,130,246,0.18)] hover:shadow-[0_0_30px_rgba(59,130,246,0.28)] transition-all"
              >
                <h3 className="text-lg font-bold mb-2 text-white">{tech.name}</h3>
                <p className="text-sm text-gray-300">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <ProjectsShowcase serviceTags={SERVICE_TAGS.aiModels} title="AI Projects We've Built" limit={3} />

      {/* Comparison Chart */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <ComparisonChart 
            type="radar" 
            title="NEX-DEVS Custom AI Solutions vs DIY Approaches" 
            data={comparisonData}
            explanatoryText="We use cutting-edge platforms from OpenAI, Anthropic, Google AI, and Hugging Face to build custom AI models tailored to your specific needs—delivering solutions that generic APIs and DIY approaches can't match. Our expertise in model fine-tuning, training data optimization, and deployment ensures 40% better accuracy and 60% faster time-to-production."
          />
        </div>
      </section>

      {/* Competitor Table */}
      <CompetitorTable title="Platform Comparison" subtitle="See why developers choose NEX-DEVS for custom AI" features={competitorFeatures} />

      {/* Training Process */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Our Development Process</h2>
            <p className="text-gray-400 text-lg">From concept to production in 6 proven steps</p>
          </motion.div>

          <ProcessBentoGrid steps={trainingProcess} />
        </div>
      </section>

      {/* Pricing */}
      <div id="pricing">
        <PricingTable tiers={pricingTiers} hourlyRate="$200-$300/hour" />
      </div>

      {/* Use Cases */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Industry Use Cases</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-black border-2 border-purple-500/30 rounded-[24px] p-8 shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-all"
              >
                <div className="flex items-start gap-4">
                  <Image src={useCase.icon} alt={useCase.title} width={48} height={48} />
                  <div>
                    <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
                    <p className="text-gray-400 mb-3">{useCase.desc}</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
                      <span className="text-sm text-green-400 font-medium">{useCase.results}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${audiowide.className}`}>Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-black border-2 border-white/10 rounded-[20px] overflow-hidden shadow-[0_0_25px_rgba(255,255,255,0.05)]"
              >
                <button onClick={() => setActiveFAQ(activeFAQ === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors">
                  <span className="font-semibold">{faq.question}</span>
                  <svg className={`w-5 h-5 text-purple-300 transition-transform ${activeFAQ === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeFAQ === i && (
                  <div className="px-6 py-4 bg-black border-t border-white/10">
                    <p className="text-gray-300">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[32px] border-2 border-purple-500/30 bg-gradient-to-br from-gray-950 to-black p-12 shadow-[0_0_45px_rgba(168,85,247,0.25)]"
          >
            <div className="absolute -top-16 -left-12 h-32 w-32 rounded-full bg-purple-500/40 blur-2xl" />
            <div className="absolute -bottom-20 right-0 h-40 w-40 rounded-full bg-blue-500/30 blur-2xl" />

            <div className="relative z-10 text-center space-y-8">
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-white text-black uppercase tracking-[0.3em] text-xs rounded-full shadow-[6px_6px_0_#111827]">
                <span>Next Step</span>
              </div>
              <h2 className={`text-3xl md:text-5xl font-bold text-white ${audiowide.className}`}>
                Ready to Build Your Custom AI Model?
              </h2>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                Let's architect a production-ready AI system that delivers measurable impact. Share your goals and we'll map the fastest path from prototype to deployment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/discovery-call"
                  className="px-8 py-4 bg-white text-black border-2 border-black rounded-full font-semibold tracking-wide shadow-[6px_6px_0_#111827] transition-transform duration-200 hover:-translate-y-1"
                >
                  Schedule Discovery Call
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-black text-white border-2 border-white/20 rounded-full font-semibold tracking-wide shadow-[6px_6px_0_rgba(255,255,255,0.15)] transition-transform duration-200 hover:-translate-y-1"
                >
                  Get a Project Estimate
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
