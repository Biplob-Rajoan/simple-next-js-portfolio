import Link from 'next/link'
import { Plus } from 'lucide-react'
import connectDB from '@/lib/db'
import { ProjectModel } from '@/lib/models'
import ProjectsTable from '@/components/admin/ProjectsTable'

async function getProjects() {
  try {
    await connectDB()
    const projects = await ProjectModel.find().sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(projects))
  } catch {
    return []
  }
}

export default async function AdminProjects() {
  const projects = await getProjects()

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-medium text-text-primary">Projects</h1>
          <p className="mt-1 text-sm text-text-muted">{projects.length} total projects</p>
        </div>
        <Link href="/admin/dashboard/projects/new" className="btn-primary">
          <Plus size={15} />
          New Project
        </Link>
      </div>
      <ProjectsTable initialProjects={projects} />
    </div>
  )
}
