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
import { calcReadTime } from '@/lib/utils'

const schema = z.object({
  title: z.string().min(2, 'Title required'),
  excerpt: z.string().min(10, 'Excerpt required'),
  category: z.string().min(1, 'Category required'),
  status: z.enum(['draft', 'published']),
})
type FormData = z.infer<typeof schema>

export default function BlogForm({ blog }: { blog?: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [coverImage, setCoverImage] = useState(blog?.coverImage || '')
  const [uploading, setUploading] = useState(false)
  const [tags, setTags] = useState<string[]>(blog?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [content, setContent] = useState(blog?.content || '')
  const fileRef = useRef<HTMLInputElement>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: blog?.title || '',
      excerpt: blog?.excerpt || '',
      category: blog?.category || 'General',
      status: blog?.status || 'draft',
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
    if (t && !tags.includes(t)) { setTags([...tags, t]); setTagInput('') }
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const readTime = calcReadTime(content)
      const payload = { ...data, coverImage, tags, content, readTime }
      const url = blog ? `/api/blogs/${blog._id}` : '/api/blogs'
      const method = blog ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (json.success) {
        toast.success(blog ? 'Post updated!' : 'Post created!')
        router.push('/admin/dashboard/blogs')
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
      <Link href="/admin/dashboard/blogs" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors">
        <ArrowLeft size={14} />
        Back to Posts
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Cover */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Cover Image</label>
            {coverImage ? (
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image src={coverImage} alt="Cover" fill className="object-cover" />
                <button type="button" onClick={() => setCoverImage('')}
                  className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors">
                  <X size={12} />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                className="w-full aspect-video rounded-xl border-2 border-dashed border-border hover:border-text-muted transition-colors flex flex-col items-center justify-center gap-3 text-text-muted">
                {uploading ? <Loader2 size={20} className="animate-spin" /> : (
                  <><Upload size={20} /><span className="text-sm">Upload cover image</span></>
                )}
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </div>

          {/* Title & Excerpt */}
          <div className="bg-surface border border-border rounded-2xl p-5 space-y-4">
            <div>
              <label className="label">Post Title *</label>
              <input {...register('title')} placeholder="My Thoughts on..." className="input-field" />
              {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title.message}</p>}
            </div>
            <div>
              <label className="label">Excerpt / Summary *</label>
              <textarea {...register('excerpt')} rows={3} placeholder="Brief summary of the post..." className="input-field resize-none" />
              {errors.excerpt && <p className="mt-1 text-xs text-red-500">{errors.excerpt.message}</p>}
            </div>
          </div>

          {/* Content */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Content</label>
            <RichTextEditor content={content} onChange={setContent} placeholder="Start writing..." />
          </div>

          {/* Tags */}
          <div className="bg-surface border border-border rounded-2xl p-5">
            <label className="label">Tags</label>
            <div className="flex gap-2 mb-3">
              <input value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                placeholder="Add tag..." className="input-field flex-1" />
              <button type="button" onClick={addTag} className="btn-outline px-3"><Plus size={15} /></button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="badge gap-1.5">
                    {tag}
                    <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))} className="hover:text-red-500"><X size={10} /></button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="bg-surface border border-border rounded-2xl p-5 space-y-4">
            <h3 className="font-medium text-text-primary text-sm">Publish</h3>
            <div>
              <label className="label">Status</label>
              <select {...register('status')} className="input-field">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <select {...register('category')} className="input-field">
                {['General', 'Tutorial', 'Opinion', 'Case Study', 'News', 'Tips'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? <Loader2 size={14} className="animate-spin" /> : null}
              {blog ? 'Update Post' : 'Publish Post'}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
