import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import { ArrowLeft, ExternalLink, Github, Calendar } from 'lucide-react'
import connectDB from '@/lib/db'
import { ProjectModel } from '@/lib/models'
import { formatDate } from '@/lib/utils'

async function getProject(slug: string) {
  try {
    await connectDB()
    const project = await ProjectModel.findOne({ slug, status: 'published' }).lean()
    return project ? JSON.parse(JSON.stringify(project)) : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: project.coverImage ? [project.coverImage] : [] },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  return (
    <PublicLayout>
      <article className="section-padding">
        <div className="container-custom">
          {/* Back */}
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-10">
            <ArrowLeft size={14} />
            All Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Cover image */}
              {project.coverImage && (
                <div className="aspect-video rounded-2xl overflow-hidden mb-8 relative">
                  <Image src={project.coverImage} alt={project.title} fill className="object-cover" priority />
                </div>
              )}

              <h1 className="font-display text-4xl md:text-5xl font-medium text-text-primary mb-4">
                {project.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">{project.description}</p>

              {project.content && (
                <div
                  className="prose-custom prose prose-neutral dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Links */}
              <div className="bg-surface-subtle border border-border rounded-2xl p-5 space-y-3">
                <p className="section-label">Project Links</p>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-accent text-surface hover:opacity-90 transition-opacity">
                    <ExternalLink size={16} />
                    <span className="text-sm font-medium">View Live</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-surface-elevated transition-colors">
                    <Github size={16} className="text-text-muted" />
                    <span className="text-sm text-text-secondary">View Source</span>
                  </a>
                )}
              </div>

              {/* Details */}
              <div className="bg-surface-subtle border border-border rounded-2xl p-5 space-y-4">
                <p className="section-label">Details</p>
                {project.category && (
                  <div>
                    <p className="text-xs text-text-muted mb-1">Category</p>
                    <span className="badge">{project.category}</span>
                  </div>
                )}
                {project.createdAt && (
                  <div>
                    <p className="text-xs text-text-muted mb-1 flex items-center gap-1">
                      <Calendar size={11} />
                      Date
                    </p>
                    <p className="text-sm text-text-secondary">{formatDate(project.createdAt)}</p>
                  </div>
                )}
              </div>

              {/* Tech stack */}
              {project.tags?.length > 0 && (
                <div className="bg-surface-subtle border border-border rounded-2xl p-5">
                  <p className="section-label mb-4">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="badge">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </PublicLayout>
  )
}
