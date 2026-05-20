'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Pencil, Trash2, Eye, EyeOff, Clock } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'

export default function BlogsTable({ initialBlogs }: { initialBlogs: any[] }) {
  const [blogs, setBlogs] = useState(initialBlogs)
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setBlogs(blogs.filter((b) => b._id !== id))
        toast.success('Post deleted')
      } else {
        toast.error('Failed to delete')
      }
    } finally {
      setDeleting(null)
    }
  }

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'published' ? 'draft' : 'published'
    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const data = await res.json()
      if (data.success) {
        setBlogs(blogs.map((b) => b._id === id ? { ...b, status: newStatus } : b))
        toast.success(`Post ${newStatus}`)
      }
    } catch {
      toast.error('Failed to update')
    }
  }

  if (blogs.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-2xl p-16 text-center">
        <p className="text-text-muted mb-4">No blog posts yet.</p>
        <Link href="/admin/dashboard/blogs/new" className="btn-primary">
          Write your first post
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
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider">Title</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden sm:table-cell">Category</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden md:table-cell">Status</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden lg:table-cell">Read Time</th>
              <th className="text-left px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider hidden lg:table-cell">Date</th>
              <th className="text-right px-5 py-3.5 text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {blogs.map((blog) => (
              <tr key={blog._id} className="hover:bg-surface-subtle transition-colors">
                <td className="px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{blog.title}</p>
                    <p className="text-xs text-text-muted mt-0.5 truncate max-w-[260px]">{blog.excerpt}</p>
                  </div>
                </td>
                <td className="px-5 py-4 hidden sm:table-cell">
                  <span className="badge text-xs">{blog.category || '—'}</span>
                </td>
                <td className="px-5 py-4 hidden md:table-cell">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    blog.status === 'published'
                      ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400'
                      : 'bg-surface-elevated text-text-muted'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${blog.status === 'published' ? 'bg-green-500' : 'bg-text-muted'}`} />
                    {blog.status}
                  </span>
                </td>
                <td className="px-5 py-4 hidden lg:table-cell">
                  <span className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Clock size={12} />
                    {blog.readTime} min
                  </span>
                </td>
                <td className="px-5 py-4 text-xs text-text-muted hidden lg:table-cell">
                  {formatDate(blog.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => toggleStatus(blog._id, blog.status)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                      title={blog.status === 'published' ? 'Unpublish' : 'Publish'}
                    >
                      {blog.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <Link
                      href={`/admin/dashboard/blogs/${blog._id}/edit`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                    >
                      <Pencil size={14} />
                    </Link>
                    <button
                      onClick={() => handleDelete(blog._id)}
                      disabled={deleting === blog._id}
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
