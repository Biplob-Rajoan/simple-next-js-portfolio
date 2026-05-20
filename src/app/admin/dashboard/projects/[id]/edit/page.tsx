import { notFound } from 'next/navigation'
import connectDB from '@/lib/db'
import { ProjectModel } from '@/lib/models'
import ProjectForm from '@/components/admin/ProjectForm'

async function getProject(id: string) {
  try {
    await connectDB()
    const project = await ProjectModel.findById(id).lean()
    return project ? JSON.parse(JSON.stringify(project)) : null
  } catch {
    return null
  }
}

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = await getProject(id)
  if (!project) notFound()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Edit Project</h1>
        <p className="mt-1 text-sm text-text-muted">Update &quot;{project.title}&quot;</p>
      </div>
      <ProjectForm project={project} />
    </div>
  )
}
