import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import ProjectsClient from '@/components/sections/ProjectsClient'
import connectDB from '@/lib/db'
import { ProjectModel } from '@/lib/models'
import Reveal from '@/components/ui/Reveal'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore my portfolio of web development projects and case studies.',
}

async function getProjects() {
  try {
    await connectDB()
    const projects = await ProjectModel.find({ status: 'published' }).sort({ order: 1, createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(projects))
  } catch {
    return []
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-14">
            <Reveal>
              <p className="section-label mb-4">Portfolio</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-medium text-text-primary">
                Projects
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-text-secondary max-w-xl">
                A collection of my work spanning web applications, open source contributions, and side experiments.
              </p>
            </Reveal>
          </div>
          <ProjectsClient initialProjects={projects} />
        </div>
      </section>
    </PublicLayout>
  )
}
