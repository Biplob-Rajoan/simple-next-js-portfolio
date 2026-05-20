'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink, Github, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ProjectsClient({ initialProjects }: { initialProjects: any[] }) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(initialProjects.map((p) => p.category).filter(Boolean))]
    return cats
  }, [initialProjects])

  const filtered = useMemo(() => {
    return initialProjects.filter((p) => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags?.some((t: string) => t.toLowerCase().includes(search.toLowerCase()))
      const matchCat = activeCategory === 'All' || p.category === activeCategory
      return matchSearch && matchCat
    })
  }, [initialProjects, search, activeCategory])

  if (initialProjects.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-text-muted">No projects published yet.</p>
      </div>
    )
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-full text-sm transition-all',
                activeCategory === cat
                  ? 'bg-accent text-surface'
                  : 'border border-border text-text-muted hover:text-text-primary hover:border-text-muted'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-text-muted">No projects match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article key={project._id} className="card group">
              <div className="aspect-video bg-surface-elevated relative overflow-hidden">
                {project.coverImage ? (
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-surface-elevated">
                    <span className="font-display text-5xl text-border">{project.title[0]}</span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags?.slice(0, 3).map((tag: string) => (
                    <span key={tag} className="badge">{tag}</span>
                  ))}
                </div>
                <h3 className="font-display text-xl font-medium text-text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm text-text-primary font-medium inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
                  >
                    View Project
                    <ArrowRight size={14} />
                  </Link>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="text-text-muted hover:text-text-primary transition-colors">
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                        className="text-text-muted hover:text-text-primary transition-colors">
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
