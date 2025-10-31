/**
 * Project Filtering Utility for AI Service Pages
 * Filters projects by technologies and AI-specific tags with relevance scoring
 */

export interface Project {
  id: number
  title: string
  description: string
  detailedDescription?: string
  image: string
  category: string
  technologies: string[]
  link: string
  featured: boolean
  status?: string
}

/**
 * Calculate relevance score for a project based on tag matching
 */
export function calculateRelevanceScore(
  project: Project,
  targetTags: string[]
): number {
  let score = 0
  
  // Check technologies array for matches (case-insensitive)
  const projectTechs = project.technologies.map(t => t.toLowerCase())
  const targetTagsLower = targetTags.map(t => t.toLowerCase())
  
  targetTagsLower.forEach(tag => {
    // Exact match gets highest score
    if (projectTechs.includes(tag)) {
      score += 10
    }
    // Partial match gets lower score
    else if (projectTechs.some(tech => tech.includes(tag) || tag.includes(tech))) {
      score += 5
    }
  })
  
  // Bonus for featured projects
  if (project.featured) {
    score += 3
  }
  
  // Bonus for completed projects (no "In Development" status)
  if (!project.status || project.status !== 'In Development') {
    score += 2
  }
  
  return score
}

/**
 * Filter and sort projects by relevance to specified tags
 */
export function filterProjectsByTags(
  projects: Project[],
  tags: string[],
  limit: number = 3
): Project[] {
  // Calculate scores for all projects
  const projectsWithScores = projects.map(project => ({
    project,
    score: calculateRelevanceScore(project, tags)
  }))
  
  // Filter out projects with zero score
  const relevantProjects = projectsWithScores.filter(({ score }) => score > 0)
  
  // Sort by score (highest first), then by featured status, then by id (newest first)
  relevantProjects.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score
    }
    if (a.project.featured !== b.project.featured) {
      return a.project.featured ? -1 : 1
    }
    return b.project.id - a.project.id
  })
  
  // Return top N projects
  return relevantProjects.slice(0, limit).map(({ project }) => project)
}

/**
 * Fetch projects from API
 */
export async function fetchProjects(): Promise<Project[]> {
  try {
    const response = await fetch('/api/projects', {
      cache: 'no-store'
    })
    
    if (!response.ok) {
      throw new Error('Failed to fetch projects')
    }
    
    const data = await response.json()
    return data.projects || []
  } catch (error) {
    console.error('Error fetching projects:', error)
    return []
  }
}

/**
 * Get filtered projects for a specific service
 */
export async function getServiceProjects(
  serviceTags: string[],
  limit: number = 3
): Promise<Project[]> {
  const projects = await fetchProjects()
  return filterProjectsByTags(projects, serviceTags, limit)
}

/**
 * Predefined tag sets for each service
 */
export const SERVICE_TAGS = {
  automation: ['automation', 'n8n', 'workflow', 'zapier', 'rpa', 'ai', 'agent'],
  aiModels: ['ai', 'custom-ai', 'machine-learning', 'ml', 'nlp', 'gpt', 'openai', 'python'],
  integration: ['integration', 'api', 'migration', 'rest', 'graphql', 'webhook'],
  whiteLabel: ['chatbot', 'dashboard', 'white-label', 'ai', 'custom', 'saas'],
  analytics: ['analytics', 'reporting', 'dashboard', 'data', 'visualization', 'bi'],
  consulting: ['consulting', 'strategy', 'assessment', 'ai', 'planning'],
  support: ['training', 'support', 'maintenance', 'documentation', 'monitoring']
} as const

