import { useId, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/portfolioData'

const filterCategories = ['All', 'AI & ML', 'Full-Stack', 'IoT & Embedded']

function categorizeProject(p) {
  const allText = (p.title + ' ' + (p.tags || []).join(' ') + ' ' + (p.summary || '')).toLowerCase()
  const cats = ['All']
  if (allText.includes('ai') || allText.includes('ml') || allText.includes('whisper') || allText.includes('mediapipe') || allText.includes('yolo') || allText.includes('detection')) {
    cats.push('AI & ML')
  }
  if (allText.includes('react') || allText.includes('django') || allText.includes('flask') || allText.includes('full-stack') || allText.includes('web') || allText.includes('node')) {
    cats.push('Full-Stack')
  }
  if (allText.includes('iot') || allText.includes('embedded') || allText.includes('arduino') || allText.includes('esp32') || allText.includes('sensor') || allText.includes('c/c++')) {
    cats.push('IoT & Embedded')
  }
  return cats
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group rounded-xl bg-neutral-50 border border-neutral-200 hover:border-coral-300 overflow-hidden transition-all duration-300 hover:shadow-[0_10px_24px_rgba(20,27,45,0.08)] flex flex-col"
    >
      <div className="relative w-full aspect-[16/9] bg-[#f4f1ea] overflow-hidden border-b border-neutral-200 flex items-center justify-center p-2">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            if (!e.target.dataset.fallback) {
              e.target.dataset.fallback = 'true'
              e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'
            }
          }}
        />
      </div>

      <div className="p-2.5 sm:p-4">
        <div className="flex flex-col items-start gap-2">
          <h3 className="text-xs sm:text-sm font-bold text-neutral-900 leading-snug line-clamp-2 font-['Plus_Jakarta_Sans'] group-hover:text-coral-600 transition-colors">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            aria-label={`${expanded ? 'Hide' : 'View'} details for ${project.title}`}
            className="flex w-full min-w-0 items-center gap-2 py-1 text-left font-['Plus_Jakarta_Sans'] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
          >
            <span className="min-w-0 flex-1 truncate text-xs sm:text-sm font-medium text-coral-700 group-hover:text-coral-800">
              {project.hook}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-neutral-500">
              <span>{expanded ? 'Hide' : 'View'}</span>
              <i className={`ri-arrow-${expanded ? 'up' : 'right'}-s-line`} aria-hidden="true" />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={detailsId}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 space-y-3 overflow-hidden border-t border-neutral-200 pt-3"
            >
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                {project.summary || project.description}
              </p>

              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-medium bg-white text-neutral-700 border border-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {project.features?.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-1.5 font-['Plus_Jakarta_Sans']">
                    Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {project.features.slice(0, 2).map((feature) => (
                      <li key={feature} className="flex items-start gap-1.5 text-xs text-neutral-700">
                        <i className="ri-check-line text-coral-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.github && (
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 hover:bg-coral-600 text-white transition-colors cursor-pointer font-['Plus_Jakarta_Sans']"
                  >
                    <i className="ri-github-fill text-sm" aria-hidden="true" />
                    <span>Code</span>
                  </a>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    {project.tags?.[0] || 'Software'}
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return projects
    return projects.filter((p) => categorizeProject(p).includes(selectedFilter))
  }, [selectedFilter])

  return (
    <section id="projects" className="py-12 sm:py-16 bg-white text-neutral-900 relative scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4 tracking-tight font-['Plus_Jakarta_Sans']">
            Engineered Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-coral-600 to-coral-600 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto">
            Production-grade full-stack architectures, real-time AI pipelines, and embedded control systems.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {filterCategories.map((cat) => {
              const isActive = selectedFilter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer select-none font-['Plus_Jakarta_Sans'] ${
                    isActive
                      ? 'bg-coral-600 text-white shadow-[0_6px_18px_rgba(237,77,66,0.28)] border border-coral-600'
                      : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Responsive Grid (2 columns on mobile, 3 on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 max-w-6xl mx-auto">
          {filteredProjects.map((p) => (
            <ProjectCard
              key={p.title}
              project={p}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
