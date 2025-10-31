"use client"

import { motion, AnimatePresence, Variants } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useMemo, useCallback, useEffect, useRef, memo } from 'react'
import type { CSSProperties } from 'react'
import { useIsMobile } from '@/frontend/utils/deviceDetection'
import NeuralNetwork from '@/frontend/components/animations/NeuralNetwork'
import { audiowide, vt323 } from '@/frontend/utils/fonts'
import dynamic from 'next/dynamic'

// Dynamically import heavy components
const DynamicTechStackSection = dynamic(() => import('@/frontend/components/sections/TechStackSection'), {
  loading: () => <div className="h-20 bg-transparent" />,
  ssr: false // Skip SSR for better performance
})

// Type definitions
interface Skill {
  name: string;
  level: number;
  icon: string;
  description?: string;
}

interface SkillSet {
  category: string;
  icon?: string;
  skills: Skill[];
}

interface Expertise {
    title: string;
    description: string;
    imageUrl: string;
    isNew: boolean;
}

interface FunFact {
    icon: string;
    title: string;
    fact: string;
}

interface WorkProcess {
    step: string;
    title: string;
    description: string;
    icon: string;
    aiFeature: string;
}

interface HeroClientProps {
    expertise: Expertise[];
    funFacts: FunFact[];
    aiSkills: SkillSet[];
    workProcess: WorkProcess[];
}

// Ultra-optimized 60fps Animation Variants
const fadeInUpVariant: Variants = {
  hidden: { opacity: 0, y: 8, transform: 'translateZ(0)' },
  visible: {
    opacity: 1,
    y: 0,
    transform: 'translateZ(0)',
    transition: {
      duration: 0.2, // Ultra-fast for 60fps
      ease: [0.25, 0.46, 0.45, 0.94], // Optimized easing
      staggerChildren: 0.03
    }
  }
}

const staggeredFadeInVariant: Variants = {
  hidden: { opacity: 0, y: 4, transform: 'translateZ(0)' },
  visible: {
    opacity: 1,
    y: 0,
    transform: 'translateZ(0)',
    transition: {
      duration: 0.15, // Even faster
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

const scaleInVariant: Variants = {
  hidden: { opacity: 0, scale: 0.98, transform: 'translateZ(0)' },
  visible: {
    opacity: 1,
    scale: 1,
    transform: 'translateZ(0)',
    transition: {
      duration: 0.2,
      ease: [0.25, 0.46, 0.45, 0.94],
      staggerChildren: 0.02
    }
  }
}

// Minimal code animation - 60fps optimized
const leakyCodeVariants: Variants = {
    hidden: { opacity: 0, transform: 'translateZ(0)' },
    visible: {
      opacity: 0.6,
      transform: 'translateZ(0)',
      transition: {
        duration: 0.3, // Faster for smooth performance
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
}

// Memoized HeroClient for better performance
const HeroClient = memo(function HeroClient({ expertise, funFacts, aiSkills, workProcess }: HeroClientProps) {
  const [showSecretPanel, setShowSecretPanel] = useState(false)
  const isMobile = useIsMobile()
  const [funFactIndex, setFunFactIndex] = useState(0)
  const [activeSkillSet, setActiveSkillSet] = useState(0)
  const [isAutoAnimating, setIsAutoAnimating] = useState(true)

  const heroSectionRef = useRef<HTMLDivElement>(null)
  const neuralLineRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [svgPath, setSvgPath] = useState('');

  // Optimized effects initialization - no reload effects
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Static hero optimization - no reload effects
      const heroContainer = heroSectionRef.current;
      if (heroContainer) {
        heroContainer.classList.add('hero-optimized', 'smooth-60fps');
        heroContainer.style.transform = 'translateZ(0)';
        heroContainer.style.backfaceVisibility = 'hidden';
        heroContainer.style.contain = 'layout style paint';
      }
    }
  }, []);

  // Simplified 60fps event handlers
  useEffect(() => {
    const handleToggleProgress = (event: CustomEvent) => {
      const { progress } = event.detail;
      if (pathRef.current && pathLength > 0) {
        const offset = pathLength - (pathLength * progress);
        // Use transform for better performance
        pathRef.current.style.transform = `translateZ(0)`;
        pathRef.current.style.strokeDashoffset = offset.toString();
      }
    };

    const handleToggleFinished = (event: CustomEvent) => {
      const { hero } = event.detail;
      const targetProgress = hero === 'business' ? 1 : 0;
      if (pathRef.current && pathLength > 0) {
        const offset = pathLength - (pathLength * targetProgress);
        pathRef.current.style.transform = `translateZ(0)`;
        pathRef.current.style.strokeDashoffset = offset.toString();
      }
    };

    // Static animation state - no reload effects
    const handleBarbaLeave = () => setIsAutoAnimating(false);
    const handleBarbaEnter = () => {
      requestAnimationFrame(() => setIsAutoAnimating(true));
    };

    window.addEventListener('heroToggleProgress', handleToggleProgress as EventListener);
    window.addEventListener('heroToggleFinished', handleToggleFinished as EventListener);
    window.addEventListener('barbaLeave', handleBarbaLeave);
    window.addEventListener('barbaEnter', handleBarbaEnter);

    return () => {
      window.removeEventListener('heroToggleProgress', handleToggleProgress as EventListener);
      window.removeEventListener('heroToggleFinished', handleToggleFinished as EventListener);
      window.removeEventListener('barbaLeave', handleBarbaLeave);
      window.removeEventListener('barbaEnter', handleBarbaEnter);
    };
  }, [pathLength, isAutoAnimating]);

  // 60fps optimized path calculation
  useEffect(() => {
    const updatePath = () => {
      if (neuralLineRef.current) {
        const { offsetWidth: width, offsetHeight: height } = neuralLineRef.current;
        const d = `M 2,${height - 2} L 2,22 C 2,10 12,2 22,2 L ${width - 22},2 C ${width - 12},2 ${width - 2},10 ${width - 2},22 L ${width - 2},${height - 2}`;
        setSvgPath(d);
      }
    };

    // 60fps throttled resize observer
    let resizeTimer: number;
    const throttledUpdate = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        requestAnimationFrame(updatePath);
      }, 16); // 60fps timing
    };

    updatePath();
    const resizeObserver = new ResizeObserver(throttledUpdate);
    if (neuralLineRef.current) {
      resizeObserver.observe(neuralLineRef.current);
    }
    return () => {
      resizeObserver.disconnect();
      clearTimeout(resizeTimer);
    };
  }, []);

  useEffect(() => {
    if (pathRef.current && svgPath) {
      const length = pathRef.current.getTotalLength();
      setPathLength(length);
      pathRef.current.style.strokeDasharray = `${length} ${length}`;
      pathRef.current.style.strokeDashoffset = length.toString();
    }
  }, [svgPath]);

  const nextFunFact = useCallback(() => setFunFactIndex((p) => (p + 1) % funFacts.length), [funFacts.length])
  const toggleSecretPanel = useCallback(() => setShowSecretPanel(p => !p), [])
  const nextSkillSet = useCallback(() => setActiveSkillSet((p) => (p + 1) % aiSkills.length), [aiSkills.length])
  const prevSkillSet = useCallback(() => setActiveSkillSet((p) => (p - 1 + aiSkills.length) % aiSkills.length), [aiSkills.length])
  const toggleAutoAnimation = useCallback(() => setIsAutoAnimating(p => !p), [])
  
  // Static auto-animation - no reload effects
  useEffect(() => {
    if (!isAutoAnimating) return;
    const intervalId = setInterval(() => {
      if (document.visibilityState === 'visible') {
        requestAnimationFrame(() => {
          nextSkillSet();
        });
      }
    }, 3500); // Slightly faster for smoother feel
    return () => clearInterval(intervalId);
  }, [isAutoAnimating, nextSkillSet]);

  const currentFunFact = useMemo(() => funFacts[funFactIndex], [funFactIndex, funFacts])
  const currentSkillSet: SkillSet = useMemo(() => aiSkills[activeSkillSet], [activeSkillSet, aiSkills])

  return (
    <motion.section
      ref={heroSectionRef}
      data-barba="container"
      data-barba-namespace="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative min-h-screen flex flex-col justify-start items-center py-8 px-6 mt-8 sm:mt-10 bg-black hero-optimized smooth-60fps"
      style={{
        contain: 'layout style paint',
        willChange: 'auto',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden'
      }}
    >
      {/* Animated Neural Line Border */}
      {!isMobile && (
        <div
          ref={neuralLineRef}
          className="absolute inset-x-4 inset-y-4 sm:inset-x-8 sm:inset-y-8 pointer-events-none z-10"
          style={{ '--glow-intensity': '0.3' } as CSSProperties}
        >
          <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="purple-line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="1" />
                <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="1" />
              </linearGradient>
              <filter id="purple-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <path
              ref={pathRef}
              d={svgPath}
              stroke="url(#purple-line-gradient)"
              strokeWidth="3"
              fill="none"
              style={{
                transition: 'none', // Remove transition for immediate response
                filter: 'url(#purple-glow)',
                opacity: 'var(--glow-intensity)',
              }}
            />
          </svg>
        </div>
      )}

      <div className="absolute inset-0 z-[-2] bg-[#020202]" />
      <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
        <div className="absolute inset-[-20%] bg-[radial-gradient(circle_at_top,_rgba(147,51,234,0.18)_0%,_rgba(12,10,24,0)_60%)] blur-[120px]" />
        <div className="absolute inset-[-10%] bg-[radial-gradient(circle_at_bottom,_rgba(59,130,246,0.14)_0%,_rgba(12,10,24,0)_65%)] blur-[140px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/80" />
      </div>

      {!isMobile && (
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <NeuralNetwork
            color="#a855f7"
            lineColor="#7c3aed"
            pointCount={68}
            connectionRadius={220}
            speed={0.2}
            containerBounds={true}
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 relative z-[1] overflow-x-hidden content-stable">
        <motion.div 
          className="space-y-8 sm:space-y-10 mt-8 md:mt-0 px-2 sm:px-4"
          variants={fadeInUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="space-y-4 sm:space-y-6" variants={staggeredFadeInVariant}>
            <motion.div 
              className="text-sm font-medium text-purple-500 uppercase tracking-wider inline-block"
              style={{ textShadow: '0 0 10px rgba(168, 85, 247, 0.3)' }}
              variants={staggeredFadeInVariant}
            >
              <span className="relative inline-block">
                <span className="relative z-10">Hello, I am</span>
                <motion.span 
                  className="absolute -bottom-0.5 left-0 right-0 h-[1px] bg-purple-500/50"
                  initial={{ width: 0 }}
                  animate={{ width: '100%', transition: { duration: 0.8, delay: 0.5, ease: "easeOut" } }}
                />
              </span>
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight"
              variants={staggeredFadeInVariant}
            >
              <motion.div 
                className="text-white cursor-pointer relative group inline-block"
                onClick={toggleSecretPanel}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute -top-8 left-[75%] transform -translate-x-1/2 text-sm text-purple-400 whitespace-nowrap flex items-center gap-2">
                  <motion.span 
                    className="text-base rotate-[180deg]"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "loop", ease: "linear" }}
                  >
                    👆
                  </motion.span>
                  <span className="text-xs font-medium bg-black/80 px-2 py-1 rounded-full border border-purple-500/30">
                    Click for fun fact!
                  </span>
                </div>
                <span className={audiowide.className}>ALI</span> <span className={`bg-white text-black px-2 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 ${audiowide.className}`}>HASNAAT</span>
              </motion.div>
            </motion.h1>

            <motion.div 
              className="mt-6"
              variants={staggeredFadeInVariant}
            >
              <span className={`border-2 border-white text-white px-4 sm:px-6 py-2 rounded-lg text-sm sm:text-base tracking-widest hover:bg-white hover:text-black transition-all duration-300 cursor-default inline-block ${audiowide.className}`}>
                FULLSTACK & AI SYSTEMS DEVELOPER
              </span>
            </motion.div>

            <motion.div 
              className="flex items-center gap-6 mt-6"
              variants={staggeredFadeInVariant}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-green-400 text-sm font-medium">Available for new projects</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-300 text-sm">Based in Pakistan</span>
            </motion.div>

            <motion.div 
              className="space-y-8 md:space-y-6 mt-6 md:mt-2 px-2 py-4"
              variants={staggeredFadeInVariant}
            >
              <div className="space-y-6">
                <div className={`relative text-[1.2rem] sm:text-[1.3rem] text-gray-400 max-w-xl leading-relaxed ${vt323.className} p-4`}>
                  {/* Top-left corner bracket */}
                  <div className="absolute top-0 left-0 w-8 h-8">
                    <div className="absolute top-0 left-0 w-[3px] h-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] glow-effect"></div>
                    <div className="absolute top-0 left-0 w-8 h-[3px] bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] glow-effect"></div>
                  </div>
                  
                  {/* Bottom-right corner bracket */}
                  <div className="absolute bottom-2 right-2 w-8 h-8">
                    <div className="absolute bottom-0 right-0 w-[3px] h-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] glow-effect"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-[3px] bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] glow-effect"></div>
                  </div>

                  Building cutting-edge digital solutions with <span className="text-purple-400 font-semibold">AI-POWERED</span> technologies. Specializing in <span className="text-emerald-400 font-semibold">FULL-STACK</span> development, advanced <span className="text-sky-300 font-semibold">AI INTEGRATIONS</span>, and intelligent <span className="text-green-400 font-semibold">AUTOMATION SYSTEMS</span>. Expert in creating scalable web applications, chatbots with <span className="text-cyan-400 font-semibold">RAG</span> & vector databases, and enterprise solutions using <span className="text-blue-400 font-semibold">LANGCHAIN</span>, <span className="text-orange-300 font-semibold">Claude 4-Opus,4 Sonnet</span>, and modern cloud architecture. Transforming businesses through innovative technology.
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="space-y-2 sm:space-y-4 mt-6 sm:mt-10"
            variants={staggeredFadeInVariant}
          >
            <h3 className="text-lg sm:text-xl font-semibold text-white/90 px-1 mb-2 sm:mb-4 flex items-center gap-2">
              How We Work
              <span className="text-xs text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/30">AI-Enhanced</span>
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {workProcess.map((process, index) => (
                <motion.div
                  key={process.step}
                  variants={fadeInUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.18, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex items-start gap-3 rounded-xl border border-white/10 bg-black/35 p-4 transition-colors duration-300 hover:border-purple-400/40 hover:bg-black/45"
                >
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] group-hover:border-purple-400/50">
                    <Image src={process.icon} alt={`${process.title} icon`} width={28} height={28} className="h-6 w-6 sm:h-7 sm:w-7 object-contain" loading="lazy" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-purple-300/80">{process.step}</span>
                        <h4 className="font-medium text-sm sm:text-base text-white/90">{process.title}</h4>
                      </div>
                      <span className="hidden sm:inline-flex items-center rounded-full border border-purple-400/30 bg-purple-500/10 px-2 py-0.5 text-[11px] text-purple-200">{process.aiFeature}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">{process.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8"
            variants={staggeredFadeInVariant}
          >
            <Link href="/contact" className="bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-gray-100 transition group flex items-center gap-2 text-sm sm:text-base">
              Let's Talk 
              <motion.span className="inline-block" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
            </Link>
            <Link href="/projects" className="border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium hover:bg-white hover:text-black transition flex items-center gap-2 text-sm sm:text-base whitespace-nowrap">
              View Projects
              <motion.span className="inline-block" animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}>→</motion.span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          variants={scaleInVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 sm:gap-6"
        >
          <div className="text-center space-y-2 pt-2">
            <div className="mb-12 relative">
              <motion.div 
                variants={leakyCodeVariants}
                initial="hidden"
                animate="visible"
                className="absolute -top-10 left-0 right-0 overflow-hidden select-none pointer-events-none text-[10px] sm:text-xs font-mono text-purple-400/90 text-left px-2 z-20"
                style={{ marginTop: "-20px" }}
              >
                <div className="overflow-x-auto scrollbar-none whitespace-nowrap bg-black/40 p-2 rounded-md border border-purple-500/20">
                  <span className="text-purple-300/90">// AI Model Configuration</span><br />
                  <span className="text-purple-500/90">const</span> <span className="text-purple-300/90">proModeSettings</span> = {'{'}
                  <span className="text-emerald-400/90"> model: </span><span className="text-amber-300/90">'claude4opus'</span>,
                  <span className="text-emerald-400/90"> temperature: </span><span className="text-purple-300/90">0.6</span>,
                  <span className="text-emerald-400/90"> maxTokens: </span><span className="text-purple-300/90">6000</span>,
                  <span className="text-emerald-400/90"> topP: </span><span className="text-purple-300/90">0.8</span>,
                  <span className="text-emerald-400/90"> presencePenalty: </span><span className="text-purple-300/90">0</span>,
                  <span className="text-emerald-400/90"> frequencyPenalty: </span><span className="text-purple-300/90">0.1</span>,
                  <span className="text-emerald-400/90"> timeout: </span><span className="text-purple-300/90">15000</span>,
                  <span className="text-emerald-400/90"> thinkingTime: </span><span className="text-purple-300/90">800</span> {'}'}
                </div>
              </motion.div>
              <div className="mt-10 mb-0 flex flex-col items-center">
                <h2 className={`text-base sm:text-lg font-semibold tracking-wider bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 text-transparent bg-clip-text uppercase ${audiowide.className}`}>
                  NEX-DEVS ADVANCED AI CAPABILITIES
                </h2>
                <div className={`font-mono text-[10px] sm:text-xs text-purple-300/80 mt-1 flex items-center gap-1.5 ${vt323.className}`}>
                  <span className="text-purple-500/90">import</span> {'{'}
                  <span className="text-amber-300/90">optimizeModels</span>,
                  <span className="text-amber-300/90">enhanceCapabilities</span>,
                  <span className="text-amber-300/90">deployAI</span> {'}'}
                  <span className="text-purple-500/90">from</span>
                  <span className="text-green-400/90">'@nexdevs/ai-core'</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[230px] sm:h-[270px] w-[95%] mx-auto group overflow-hidden rounded-xl sm:rounded-2xl content-stable">
              <div className="absolute inset-0 bg-transparent"></div>
              <div className="absolute inset-0 bg-black/5"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-purple-500/70"></div>
              <div className="absolute top-0 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent"></div>
              <div className="absolute bottom-0 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-transparent via-purple-400/80 to-transparent"></div>
              
              <div className="h-full w-full p-3 sm:p-5 relative z-10">
                <div className="h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2 sm:mb-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      {currentSkillSet.icon && (
                        <Image
                          src={currentSkillSet.icon}
                          alt={`${currentSkillSet.category} icon`}
                          width={24}
                          height={24}
                          className="h-5 w-5 sm:h-6 sm:w-6 object-contain opacity-80"
                          loading="lazy"
                        />
                      )}
                      <h3 className="text-sm sm:text-base font-medium text-white/90">{currentSkillSet.category}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <div className="flex items-center gap-1">
                        <motion.button
                          onClick={toggleAutoAnimation}
                          className={`relative flex h-[14px] w-[26px] items-center rounded-full border transition-colors duration-200 focus:outline-none ${isAutoAnimating ? 'border-purple-400/50 bg-purple-500/15' : 'border-white/20 bg-white/5'}`}
                          aria-pressed={isAutoAnimating}
                          title={isAutoAnimating ? "Auto rotation enabled" : "Manual control"}
                        >
                          <motion.span
                            initial={false}
                            animate={{
                              x: isAutoAnimating ? 13 : 1.5,
                              backgroundColor: isAutoAnimating ? 'rgba(168,85,247,0.9)' : 'rgba(226,232,240,0.85)'
                            }}
                            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                            className="inline-flex h-[9px] w-[9px] rounded-full"
                          />
                          <span className="sr-only">Toggle auto rotation</span>
                        </motion.button>
                      </div>
                      <div className="flex gap-0.5 sm:gap-1">
                        <motion.button onClick={prevSkillSet} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-1 rounded border border-white/10 bg-white/5 hover:border-purple-400/30 hover:bg-white/8 transition-colors duration-150" aria-label="Previous skill set">
                          <span className="text-[11px] text-white/70">←</span>
                        </motion.button>
                        <motion.button onClick={nextSkillSet} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="p-1 rounded border border-white/10 bg-white/5 hover:border-purple-400/30 hover:bg-white/8 transition-colors duration-150" aria-label="Next skill set">
                          <span className="text-[11px] text-white/70">→</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div 
                        key={activeSkillSet}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="h-full"
                      >
                        <div className="grid auto-rows-min gap-1.5 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/20 scrollbar-track-transparent pr-1 py-0.5">
                          {currentSkillSet.skills.map((skill: Skill, idx: number) => (
                            <div key={skill.name} className="skill-item flex items-center gap-2 p-1.5 rounded-lg h-[42px]">
                              <div className={`skill-icon ${typeof skill.icon === 'string' && skill.icon.startsWith('http') ? 'w-10 h-10 bg-white' : 'w-10 h-10 bg-black/10'} flex items-center justify-center rounded-md border border-purple-500/30 transition-colors duration-200 p-1`}>
                                {typeof skill.icon === 'string' && skill.icon.startsWith('http') ? (
                                  <img src={skill.icon} alt={skill.name} className="w-8 h-8 object-contain" loading="lazy" />
                                ) : typeof skill.icon === 'string' && skill.icon.startsWith('/icons') ? (
                                  <Image src={skill.icon} alt={skill.name} width={20} height={20} className="w-5 h-5 object-contain invert opacity-80" loading="lazy" />
                                ) : (
                                  <span className="text-lg">{skill.icon}</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-white/90 text-xs font-medium transition-colors">{skill.name}</span>
                                    <span className="text-[10px] text-white/80 font-medium tabular-nums bg-black/20 px-1.5 py-0.5 rounded-full border border-purple-500/30">{skill.level}%</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <div className="h-1 flex-1 bg-black/20 rounded-full overflow-hidden">
                                    <motion.div
                                      className="h-full rounded-full relative"
                                      style={{ background: "linear-gradient(90deg, rgba(139,92,246,0.6) 0%, rgba(168,85,247,0.7) 100%)" }}
                                      initial={{ width: 0 }}
                                      animate={{ width: `${skill.level}%`, transition: { duration: 0.3, delay: idx * 0.01, ease: "easeOut" } }}
                                    >
                                      <div className="absolute right-0 top-0 h-full w-[1px] bg-purple-300/80"></div>
                                    </motion.div>
                                  </div>
                                  <div className="text-[8px] text-white/50 hidden sm:block">
                                    {skill.description && (
                                      <span className="whitespace-nowrap text-[8px] sm:text-[9px] text-white/50 truncate max-w-[100px] sm:max-w-[140px] block">{skill.description}</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex justify-center gap-1.5 pt-1.5 mt-1">
                    {aiSkills.map((set, idx: number) => {
                      const isActive = idx === activeSkillSet;
                      return (
                        <button
                          key={set.category}
                          onClick={() => setActiveSkillSet(idx)}
                          className={`h-1.5 w-1.5 rounded-full border transition-all duration-150 focus:outline-none ${isActive ? 'border-purple-400/80 bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.4)]' : 'border-white/20 bg-white/10 hover:border-purple-400/50 hover:bg-purple-500/20'}`}
                          aria-label={`View ${set.category}`}
                          aria-pressed={isActive}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 px-2">
            <motion.div className="neon-border-purple-base p-5 sm:p-6 rounded-xl bg-black/30">
              <h4 className={`text-2xl sm:text-3xl font-bold text-white mb-2 ${audiowide.className}`}>950+</h4>
              <p className={`text-xs sm:text-sm text-gray-400 ${vt323.className}`}>Projects Completed</p>
            </motion.div>
            <motion.div className="neon-border-blue-base p-5 sm:p-6 rounded-xl bg-black/30">
              <h4 className={`text-2xl sm:text-3xl font-bold text-white mb-2 ${audiowide.className}`}>4+</h4>
              <p className={`text-xs sm:text-sm text-gray-400 ${vt323.className}`}>Years Experience</p>
            </motion.div>
          </div>

          <motion.div className="space-y-3">
            <h4 className={`text-lg font-semibold text-white mb-3 text-center ${audiowide.className}`}>Skills & Expertise</h4>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-fr">
              {expertise.map((skill, index) => (
                <div
                  key={skill.title}
                  className={`relative p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 group min-h-[100px] flex items-center justify-center ${
                    index % 6 === 0 ? 'neon-border-green-base' :
                    index % 6 === 1 ? 'neon-border-pink-base' :
                    index % 6 === 2 ? 'neon-border-cyan-base' :
                    index % 6 === 3 ? 'neon-border-orange-base' :
                    index % 6 === 4 ? 'neon-border-yellow-base' :
                    'neon-border-violet-base'
                  }`}
                >
                  {skill.isNew && (
                    <div className="absolute -top-1 -right-1 z-10">
                      <span className="bg-white/20 border border-white/30 text-white text-[8px] font-medium px-1 py-0.5 rounded-full">NEW</span>
                    </div>
                  )}
                  <div className="flex flex-col items-center text-center space-y-2 w-full">
                    <div className="w-12 h-12 bg-gradient-to-b from-white to-gray-100 rounded-lg border border-purple-500/30 flex items-center justify-center mb-2 overflow-hidden transition-shadow duration-300 p-0">
                      {skill.imageUrl ? (
                        <Image src={skill.imageUrl} alt={skill.title} width={36} height={36} className="w-10 h-10 object-contain transition-transform duration-300" unoptimized={skill.imageUrl.startsWith('http')} loading="lazy" />
                      ) : (
                        <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center">
                          <div className="w-6 h-6 bg-purple-500/20 rounded-md" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <h5 className={`text-white text-sm font-semibold leading-tight ${audiowide.className}`}>{skill.title}</h5>
                      <p className={`text-gray-400 text-xs leading-tight opacity-80 ${vt323.className}`}>{skill.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUpVariant}
        className="w-full mt-12 sm:mt-16 max-w-7xl mx-auto relative"
      >
        <DynamicTechStackSection />
      </motion.div>

      <AnimatePresence mode="wait">
        {showSecretPanel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 sm:fixed sm:top-1/2 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:-translate-y-1/2 bg-black/95 sm:rounded-xl border-t border-purple-500/50 sm:border w-full sm:w-[90%] sm:max-w-md mx-auto"
          >
            <div className="relative p-6">
              <button onClick={toggleSecretPanel} className="absolute right-4 top-4 sm:-top-3 sm:-right-3 w-8 h-8 bg-black/80 rounded-full flex items-center justify-center text-white hover:bg-purple-500/40 transition-colors border-2 border-purple-500/50 text-lg">
                ×
              </button>
              <motion.div
                key={funFactIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-4 pt-2"
              >
                <div className="bg-gradient-to-r from-purple-500/20 via-purple-400/20 to-purple-500/20 p-5 rounded-lg border border-purple-500/30">
                  <span className="text-4xl sm:text-5xl block mb-2">{currentFunFact.icon}</span>
                  <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">{currentFunFact.title}</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-300 px-2 leading-relaxed">{currentFunFact.fact}</p>
                <button
                  onClick={nextFunFact}
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-500/20 to-purple-600/20 rounded-lg hover:from-purple-500/30 hover:to-purple-600/30 transition-all duration-300 text-white text-sm font-medium border-2 border-purple-500/30 hover:border-purple-500/50 active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Next Fun Fact</span>
                  <span className="text-lg">→</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
})

export default HeroClient
