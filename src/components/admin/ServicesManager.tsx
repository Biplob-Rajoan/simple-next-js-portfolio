'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Plus, Trash2, Pencil, Check, X, Loader2, Code2, Palette, Server, Smartphone, BarChart, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

const ICONS = ['Code2', 'Palette', 'Server', 'Smartphone', 'BarChart', 'Shield']
const iconMap: Record<string, any> = { Code2, Palette, Server, Smartphone, BarChart, Shield }

const schema = z.object({
  title: z.string().min(1, 'Required'),
  description: z.string().min(10, 'Description too short'),
  icon: z.string().min(1, 'Required'),
  status: z.enum(['active', 'inactive']),
  order: z.number(),
})
type FormData = z.infer<typeof schema>

export default function ServicesManager({ initialServices }: { initialServices: any[] }) {
  const [services, setServices] = useState(initialServices)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', description: '', icon: 'Code2', status: 'active', order: 0 },
  })

  const selectedIcon = watch('icon')

  const startEdit = (service: any) => {
    setEditingId(service._id)
    setValue('title', service.title)
    setValue('description', service.description)
    setValue('icon', service.icon)
    setValue('status', service.status)
    setValue('order', service.order)
    setShowForm(true)
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const url = editingId ? `/api/services/${editingId}` : '/api/services'
      const method = editingId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        if (editingId) {
          setServices(services.map((s) => s._id === editingId ? json.data : s))
          toast.success('Service updated')
        } else {
          setServices([...services, json.data])
          toast.success('Service added')
        }
        reset()
        setShowForm(false)
        setEditingId(null)
      } else {
        toast.error(json.error || 'Failed')
      }
    } finally {
      setLoading(false)
    }
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (json.success) {
        setServices(services.filter((s) => s._id !== id))
        toast.success('Service deleted')
      }
    } catch {
      toast.error('Error deleting')
    }
  }

  const cancel = () => {
    reset()
    setShowForm(false)
    setEditingId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button onClick={() => { cancel(); setShowForm(true) }} className="btn-primary">
          <Plus size={15} />
          Add Service
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-surface border border-border rounded-2xl p-6">
          <h3 className="font-medium text-text-primary mb-5">{editingId ? 'Edit Service' : 'New Service'}</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Title</label>
                <input {...register('title')} placeholder="Web Development" className="input-field" />
                {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>}
              </div>
              <div>
                <label className="label">Status</label>
                <select {...register('status')} className="input-field">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label">Description</label>
              <textarea {...register('description')} rows={3} placeholder="What this service entails..." className="input-field resize-none" />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="label">Icon</label>
              <div className="flex flex-wrap gap-2">
                {ICONS.map((iconName) => {
                  const Icon = iconMap[iconName]
                  return (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setValue('icon', iconName)}
                      className={cn(
                        'w-10 h-10 flex items-center justify-center rounded-xl border transition-all',
                        selectedIcon === iconName
                          ? 'bg-accent text-surface border-accent'
                          : 'border-border text-text-muted hover:border-text-muted hover:text-text-primary'
                      )}
                      title={iconName}
                    >
                      <Icon size={16} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                {editingId ? 'Update' : 'Create'} Service
              </button>
              <button type="button" onClick={cancel} className="btn-outline">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services grid */}
      {services.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-16 text-center">
          <p className="text-text-muted">No services yet. Add your first service above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Code2
            return (
              <div key={service._id} className="bg-surface border border-border rounded-2xl p-5 group hover:border-text-muted transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-elevated text-text-muted">
                    <Icon size={18} />
                  </div>
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => startEdit(service)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all">
                      <Pencil size={12} />
                    </button>
                    <button onClick={() => onDelete(service._id)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
                <h3 className="font-medium text-text-primary mb-1">{service.title}</h3>
                <p className="text-sm text-text-muted line-clamp-2">{service.description}</p>
                <div className="mt-3">
                  <span className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                    service.status === 'active'
                      ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400'
                      : 'bg-surface-elevated text-text-muted'
                  )}>
                    <span className={`w-1 h-1 rounded-full ${service.status === 'active' ? 'bg-green-500' : 'bg-text-muted'}`} />
                    {service.status}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
