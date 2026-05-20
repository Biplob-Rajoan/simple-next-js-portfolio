'use client'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Upload, X, Loader2, Plus, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import RichTextEditor from './RichTextEditor'

const schema = z.object({
  title: z.string().min(2, 'Title required'),
  description: z.string().min(10, 'Description required'),
  category: z.string().min(1, 'Category required'),
  liveUrl: z.string().url().optional().or(z.literal('')),
  githubUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean(),
  status: z.enum(['draft', 'published']),
  order: z.number(),
})

type FormData = z.infer<typeof schema>

interface ProjectFormProps {
  project?: any
}

export default function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [coverImage, setCoverImage] = useState(project?.coverImage || '')
  const [uploading, setUploading] = useState(false)
  const [tags, setTags] = useState<string[]>(project?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [content, setContent] = useState(project?.content || '')
  const fileRef = useRef<HTMLInputElement>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: project?.title || '',
      description: project?.description || '',
      category: project?.category || 'Web Development',
      liveUrl: project?.liveUrl || '',
      githubUrl: project?.githubUrl || '',
      featured: project?.featured || false,
      status: project?.status || 'draft',
      order: project?.order || 0,
    },
  })

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.success) {
        setCoverImage(data.data.url)
        toast.success('Image uploaded')
      } else {
        toast.error(data.error || 'Upload failed')
      }
    } finally {
      setUploading(false)
    }
  }

  const addTag = () => {
    const t = tagInput.trim()
    if (t && !tags.includes(t)) {
      setTags([...tags, t])
      setTagInput('')
    }
  }

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag))

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const payload = { ...data, coverImage, tags, content }
      const url = project ? `/api/projects/${project._id}` : '/api/projects'
      const method = project ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()

      if (json.success) {
        toast.success(project ? 'Project updated!' : 'Project created!')
        router.push('/admin/dashboard/projects')
        router.refresh()
      } else {
        toast.error(json.error || 'Something went wrong')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Back */}
      <Link href="/admin/dashboard/projects" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors">
        <ArrowLeft size={14} />
        Back to Projects
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Cover image */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Cover Image</label>
            {coverImage ? (
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image src={coverImage} alt="Cover" fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => setCoverImage('')}
                  className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="w-full aspect-video rounded-xl border-2 border-dashed border-border hover:border-text-muted transition-colors flex flex-col items-center justify-center gap-3 text-text-muted hover:text-text-secondary"
              >
                {uploading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    <Upload size={20} />
                    <span className="text-sm">Click to upload image</span>
                    <span className="text-xs">PNG, JPG up to 5MB</span>
                  </>
                )}
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </div>

          {/* Title & Description */}
          <div className="bg-surface border border-border rounded-2xl p-5 space-y-4">
            <div>
              <label className="label">Project Title *</label>
              <input {...register('title')} placeholder="My Awesome Project" className="input-field" />
              {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
            </div>
            <div>
              <label className="label">Short Description *</label>
              <textarea {...register('description')} rows={3} placeholder="Brief description..." className="input-field resize-none" />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
            </div>
          </div>

          {/* Rich text content */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Full Description / Case Study</label>
            <RichTextEditor content={content} onChange={setContent} />
          </div>

          {/* Tags */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Tags / Technologies</label>
            <div className="flex gap-2 mb-3">
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                placeholder="React, TypeScript..."
                className="input-field flex-1"
              />
              <button type="button" onClick={addTag} className="btn-outline px-3">
                <Plus size={15} />
              </button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="badge gap-1.5">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500 transition-colors">
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar settings */}
        <div className="space-y-5">
          {/* Publish */}
          <div className="bg-surface border border-border rounded-2xl p-5 space-y-4">
            <h3 className="font-medium text-text-primary text-sm">Publish Settings</h3>
            <div>
              <label className="label">Status</label>
              <select {...register('status')} className="input-field">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="label">Display Order</label>
              <input {...register('order', { valueAsNumber: true })} type="number" className="input-field" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input {...register('featured')} type="checkbox" className="w-4 h-4 rounded" />
              <span className="text-sm text-text-secondary">Featured on homepage</span>
            </label>

            <div className="flex gap-2 pt-2">
              <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                {loading ? <Loader2 size={14} className="animate-spin" /> : null}
                {project ? 'Update' : 'Create'}
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="bg-surface border border-border rounded-2xl p-5 space-y-4">
            <h3 className="font-medium text-text-primary text-sm">Project Links</h3>
            <div>
              <label className="label">Live URL</label>
              <input {...register('liveUrl')} placeholder="https://example.com" className="input-field" />
              {errors.liveUrl && <p className="mt-1 text-xs text-red-500">Invalid URL</p>}
            </div>
            <div>
              <label className="label">GitHub URL</label>
              <input {...register('githubUrl')} placeholder="https://github.com/..." className="input-field" />
              {errors.githubUrl && <p className="mt-1 text-xs text-red-500">Invalid URL</p>}
            </div>
          </div>

          {/* Category */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Category</label>
            <select {...register('category')} className="input-field">
              {['Web Development', 'Mobile App', 'UI/UX Design', 'Backend', 'Open Source', 'Other'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </form>
  )
}
