'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Pencil, Trash2, ExternalLink, Star, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'

export default function ProjectsTable({ initialProjects }: { initialProjects: any[] }) {
  const [projects, setProjects] = useState(initialProjects)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setProjects(projects.filter((p) => p._id !== id))
        toast.success('Project deleted')
      } else {
        toast.error(data.error || 'Failed to delete')
      }
    } finally {
      setDeleting(null)
    }
  }

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const data = await res.json()
      if (data.success) {
        setProjects(projects.map((p) => p._id === id ? { ...p, status: newStatus } : p))
        toast.success(`Project ${newStatus}`)
      }
    } catch {
      toast.error('Failed to update status')
    }
  }

  if (projects.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-2xl p-16 text-center">
        <p className="text-text-muted mb-4">No projects yet.</p>
        <Link href="/admin/dashboard/projects/new" className="btn-primary">
          Create your first project
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider">Project</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden sm:table-cell">Category</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden md:table-cell">Status</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden lg:table-cell">Created</th>
              <th className="text-right px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((project) => (
              <tr key={project._id} className="hover:bg-surface-subtle transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    {project.coverImage ? (
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 relative">
                        <Image src={project.coverImage} alt={project.title} fill className="object-cover" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-surface-elevated flex items-center justify-center shrink-0 text-sm font-display text-text-muted">
                        {project.title[0]}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{project.title}</p>
                      <p className="text-xs text-text-muted truncate max-w-[180px]">{project.description}</p>
                    </div>
                    {project.featured && (
                      <Star size={12} className="text-yellow-500 fill-yellow-500 shrink-0" />
                    )}
                  </div>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <span className="badge text-xs">{project.category || '—'}</span>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    project.status === 'published'
                      ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400'
                      : 'bg-surface-elevated text-text-muted'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'published' ? 'bg-green-500' : 'bg-text-muted'}`} />
                    {project.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm text-text-muted hidden lg:table-cell">
                  {formatDate(project.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => toggleStatus(project._id, project.status)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                      title={project.status === 'published' ? 'Unpublish' : 'Publish'}
                    >
                      {project.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <Link
                      href={`/admin/dashboard/projects/${project._id}/edit`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                    >
                      <Pencil size={14} />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button
                      onClick={() => handleDelete(project._id)}
                      disabled={deleting === project._id}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
