'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Plus, Trash2, Pencil, Star, Check, X, Loader2 } from 'lucide-react'
import { getInitials, formatDate } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(1, 'Required'),
  role: z.string().min(1, 'Required'),
  company: z.string().min(1, 'Required'),
  content: z.string().min(20, 'Content too short'),
  rating: z.number().min(1).max(5),
  featured: z.boolean(),
  status: z.enum(['draft', 'published']),
})
type FormData = z.infer<typeof schema>

export default function TestimonialsManager({ initialTestimonials }: { initialTestimonials: any[] }) {
  const [testimonials, setTestimonials] = useState(initialTestimonials)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [hoverRating, setHoverRating] = useState(0)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', role: '', company: '', content: '', rating: 5, featured: false, status: 'published' },
  })

  const currentRating = watch('rating')

  const startEdit = (t: any) => {
    setEditingId(t._id)
    setValue('name', t.name)
    setValue('role', t.role)
    setValue('company', t.company)
    setValue('content', t.content)
    setValue('rating', t.rating)
    setValue('featured', t.featured)
    setValue('status', t.status)
    setShowForm(true)
  }

  const cancel = () => { reset(); setShowForm(false); setEditingId(null) }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const url = editingId ? `/api/testimonials/${editingId}` : '/api/testimonials'
      const method = editingId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        if (editingId) {
          setTestimonials(testimonials.map((t) => t._id === editingId ? json.data : t))
          toast.success('Testimonial updated')
        } else {
          setTestimonials([json.data, ...testimonials])
          toast.success('Testimonial added')
        }
        cancel()
      } else {
        toast.error(json.error || 'Failed')
      }
    } finally {
      setLoading(false)
    }
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (json.success) {
        setTestimonials(testimonials.filter((t) => t._id !== id))
        toast.success('Deleted')
      }
    } catch {
      toast.error('Error deleting')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button onClick={() => { cancel(); setShowForm(true) }} className="btn-primary">
          <Plus size={15} />
          Add Testimonial
        </button>
      </div>

      {showForm && (
        <div className="bg-surface border border-border rounded-2xl p-6">
          <h3 className="font-medium text-text-primary mb-5">{editingId ? 'Edit' : 'New'} Testimonial</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="label">Client Name</label>
                <input {...register('name')} placeholder="Jane Smith" className="input-field" />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="label">Role / Title</label>
                <input {...register('role')} placeholder="CEO" className="input-field" />
                {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role.message}</p>}
              </div>
              <div>
                <label className="label">Company</label>
                <input {...register('company')} placeholder="Acme Corp" className="input-field" />
                {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company.message}</p>}
              </div>
            </div>

            <div>
              <label className="label">Testimonial</label>
              <textarea {...register('content')} rows={4} placeholder="What did they say..." className="input-field resize-none" />
              {errors.content && <p className="text-xs text-red-500 mt-1">{errors.content.message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <label className="label">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star} type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setValue('rating', star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={20}
                        className={`transition-colors ${star <= (hoverRating || currentRating) ? 'fill-yellow-400 text-yellow-400' : 'text-border'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input {...register('featured')} type="checkbox" className="w-4 h-4 rounded" />
                  <span className="text-sm text-text-secondary">Featured</span>
                </label>
                <div>
                  <select {...register('status')} className="input-field py-2">
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                {editingId ? 'Update' : 'Add'} Testimonial
              </button>
              <button type="button" onClick={cancel} className="btn-outline">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {testimonials.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-16 text-center">
          <p className="text-text-muted">No testimonials yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t._id} className="bg-surface border border-border rounded-2xl p-5 group hover:border-text-muted transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className={i < t.rating ? 'fill-yellow-400 text-yellow-400' : 'text-border'} />
                  ))}
                </div>
                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.featured && <span className="badge text-xs">Featured</span>}
                  <button onClick={() => startEdit(t)} className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all">
                    <Pencil size={12} />
                  </button>
                  <button onClick={() => onDelete(t._id)} className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center text-xs font-medium text-text-secondary border border-border">
                  {getInitials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role} @ {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
