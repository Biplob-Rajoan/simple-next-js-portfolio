import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import connectDB from '@/lib/db'
import { ProjectModel } from '@/lib/models'

async function getFeaturedProjects() {
  try {
    await connectDB()
    const projects = await ProjectModel.find({ featured: true, status: 'published' })
      .sort({ order: 1 })
      .limit(3)
      .lean()
    return JSON.parse(JSON.stringify(projects))
  } catch {
    return []
  }
}

export default async function FeaturedProjects() {
  const projects = await getFeaturedProjects()

  return (
    <section className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-14">
          <div>
            <Reveal>
              <p className="section-label mb-4">Selected Work</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-text-primary">
                Featured Projects
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link href="/projects" className="hidden sm:flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors group">
              View All
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {projects.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-text-muted text-sm">No featured projects yet.</p>
            <p className="text-text-muted text-xs mt-1">Add projects from the admin dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project: any, i: number) => (
              <Reveal key={project._id} delay={i * 0.1}>
                <article className="card group">
                  {/* Image */}
                  <div className="aspect-video bg-surface-elevated relative overflow-hidden">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-display text-4xl text-border">{project.title[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags?.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="badge text-xs">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-display text-xl font-medium text-text-primary mb-2 group-hover:text-text-secondary transition-colors">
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
                        View Details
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
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-10 sm:hidden text-center">
          <Link href="/projects" className="btn-outline">View All Projects</Link>
        </div>
      </div>
    </section>
  )
}
