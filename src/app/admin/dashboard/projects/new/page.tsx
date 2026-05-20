import ProjectForm from '@/components/admin/ProjectForm'

export default function NewProject() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">New Project</h1>
        <p className="mt-1 text-sm text-text-muted">Add a new project to your portfolio.</p>
      </div>
      <ProjectForm />
    </div>
  )
}
