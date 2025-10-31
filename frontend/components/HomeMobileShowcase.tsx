'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { audiowide } from '@/frontend/utils/fonts'

type Project = {
  id: string | number
  title: string
  description: string
  image: string
  technologies: string[] | string
  link: string
  featured?: boolean
  category?: string
  display_type?: string
  showcase_location?: string
}

const isMobileProject = (project: Project) => {
  const haystack = `${project.category ?? ''} ${project.display_type ?? ''} ${project.title ?? ''} ${project.description ?? ''}`.toLowerCase()
  return (
    project.display_type?.toLowerCase().includes('mobile') ||
    project.showcase_location?.toLowerCase().includes('mobile') ||
    haystack.includes('mobile') ||
    haystack.includes('ios') ||
    haystack.includes('android') ||
    haystack.includes('app')
  )
}

export default function HomeMobileShowcase() {
  const [projects, setProjects] = useState<Project[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMobileProjects = async () => {
      try {
        const timestamp = Date.now()
        const response = await fetch(`/api/projects?featured=true&t=${timestamp}`, {
          cache: 'no-store'
        })

        if (!response.ok) {
          throw new Error('Failed to load featured projects')
        }

        const data: Project[] = await response.json()
        const filtered = data
          .filter((project) => project && project.image && project.title)
          .filter((project) => isMobileProject(project))

        setProjects(filtered)
        setCurrentIndex(0)
      } catch (err) {
        console.error('HomeMobileShowcase error:', err)
        setError('Unable to load featured mobile projects right now.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchMobileProjects()
  }, [])

  const currentProject = useMemo(() => projects[currentIndex] ?? null, [projects, currentIndex])

  const goToProject = (index: number) => {
    if (projects.length === 0) return
    const normalised = (index + projects.length) % projects.length
    setCurrentIndex(normalised)
  }

  const goToNext = () => goToProject(currentIndex + 1)
  const goToPrevious = () => goToProject(currentIndex - 1)

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 md:px-4 py-10 sm:py-12">
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs sm:text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]"></span>
          <span>Featured Mobile Projects</span>
        </div>
        <h2 className={`mt-4 text-2xl sm:text-3xl md:text-[32px] font-semibold text-white ${audiowide.className}`}>
          Seamless Mobile Experiences
        </h2>
        <p className="mt-3 text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
          A focused snapshot of mobile-first builds, optimised for performance and crafted for both iOS and Android users.
        </p>
      </div>

      <div className="relative">
        {isLoading ? (
          <div className="h-72 sm:h-80 rounded-2xl border border-white/10 bg-black/40 backdrop-blur flex items-center justify-center">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <div className="w-3 h-3 rounded-full bg-purple-500 animate-ping"></div>
              Loading featured mobile projects...
            </div>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-200">
            {error}
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-black/30 p-8 text-center text-gray-300">
            No featured mobile projects available right now.
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/10 to-white/5 p-4 sm:p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="grid md:grid-cols-2 gap-6 lg:gap-10 items-center">
              <div className="flex justify-center">
                <div className="relative w-44 sm:w-48 md:w-56 aspect-[9/19] rounded-[2rem] border border-white/20 bg-black/80 p-3 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 rounded-[2rem] border border-white/10"></div>
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/80 rounded-full border border-white/10"></div>
                  {currentProject?.image ? (
                    <Image
                      src={currentProject.image}
                      alt={currentProject.title}
                      fill
                      className="rounded-[1.6rem] object-cover"
                      sizes="(max-width: 768px) 60vw, 300px"
                    />
                  ) : (
                    <div className="w-full h-full rounded-[1.6rem] bg-gradient-to-br from-purple-500/20 to-blue-500/20" />
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 text-white/70 text-xs border border-white/10">
                  <span className="inline-flex items-center gap-1 text-green-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                    Live
                  </span>
                  <span>Mobile App</span>
                </div>

                <h3 className={`text-2xl sm:text-[26px] text-white font-semibold ${audiowide.className}`}>
                  {currentProject?.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {currentProject?.description}
                </p>

                {currentProject && (
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(currentProject.technologies)
                      ? currentProject.technologies.slice(0, 4)
                      : [currentProject.technologies]
                    ).map((tech, index) => (
                      tech ? (
                        <span
                          key={`${currentProject.id}-${tech}-${index}`}
                          className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs border border-white/20"
                        >
                          {tech}
                        </span>
                      ) : null
                    ))}
                    {Array.isArray(currentProject.technologies) && currentProject.technologies.length > 4 && (
                      <span className="px-3 py-1 rounded-full bg-black/30 text-gray-300 text-xs border border-white/10">
                        +{currentProject.technologies.length - 4}
                      </span>
                    )}
                  </div>
                )}

                {currentProject?.link && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href={`/projects/${currentProject.id}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white text-black text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      View Details
                      <span>→</span>
                    </Link>
                    <a
                      href={currentProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/30 text-white/80 text-sm hover:bg-white/10 transition"
                    >
                      Live Preview
                    </a>
                  </div>
                )}
              </div>
            </div>

            {projects.length > 1 && (
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPrevious}
                    className="rounded-full border border-white/20 text-white/80 p-2 hover:bg-white/10 transition"
                    aria-label="Previous mobile project"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={goToNext}
                    className="rounded-full border border-white/20 text-white/80 p-2 hover:bg-white/10 transition"
                    aria-label="Next mobile project"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {projects.map((_, index) => (
                    <button
                      key={`dot-${index}`}
                      onClick={() => goToProject(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        index === currentIndex ? 'bg-white scale-110' : 'bg-white/30 hover:bg-white/50'
                      }`}
                      aria-label={`View mobile project ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}



