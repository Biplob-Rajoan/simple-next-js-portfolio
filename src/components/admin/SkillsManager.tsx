'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Plus, Trash2, Pencil, Check, X, Loader2 } from 'lucide-react'

const schema = z.object({
  name: z.string().min(1, 'Required'),
  category: z.string().min(1, 'Required'),
  level: z.number().min(0).max(100),
  order: z.number(),
})
type FormData = z.infer<typeof schema>

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Tools', 'Design', 'Other']

export default function SkillsManager({ initialSkills }: { initialSkills: any[] }) {
  const [skills, setSkills] = useState(initialSkills)
  const [showAdd, setShowAdd] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', category: 'Frontend', level: 80, order: 0 },
  })

  const onAdd = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        setSkills([...skills, json.data])
        toast.success('Skill added')
        reset()
        setShowAdd(false)
      } else {
        toast.error(json.error || 'Failed to add skill')
      }
    } finally {
      setLoading(false)
    }
  }

  const onEdit = async (id: string) => {
    try {
      const res = await fetch(`/api/skills/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      })
      const json = await res.json()
      if (json.success) {
        setSkills(skills.map((s) => s._id === id ? json.data : s))
        toast.success('Skill updated')
        setEditingId(null)
      } else {
        toast.error('Failed to update')
      }
    } catch {
      toast.error('Error updating skill')
    }
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this skill?')) return
    setDeleteId(id)
    try {
      const res = await fetch(`/api/skills/${id}`, { method: 'DELETE' })
      const json = await res.json()
      if (json.success) {
        setSkills(skills.filter((s) => s._id !== id))
        toast.success('Skill deleted')
      } else {
        toast.error('Failed to delete')
      }
    } finally {
      setDeleteId(null)
    }
  }

  const grouped = skills.reduce((acc: Record<string, any[]>, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Add skill button */}
      <div className="flex justify-end">
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary">
          <Plus size={15} />
          Add Skill
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-surface border border-border rounded-2xl p-5">
          <h3 className="font-medium text-text-primary mb-4">New Skill</h3>
          <form onSubmit={handleSubmit(onAdd)} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label className="label">Skill Name</label>
              <input {...register('name')} placeholder="React" className="input-field" />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="label">Category</label>
              <select {...register('category')} className="input-field">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Level ({'{'}level{'}'}%)</label>
              <input {...register('level', { valueAsNumber: true })} type="range" min="0" max="100" className="w-full accent-text-primary" />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />}
                Save
              </button>
              <button type="button" onClick={() => setShowAdd(false)} className="btn-outline px-3">
                <X size={14} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Skills by category */}
      {Object.keys(grouped).length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-16 text-center">
          <p className="text-text-muted">No skills yet. Add your first skill above.</p>
        </div>
      ) : (
        Object.entries(grouped).map(([category, categorySkills]) => (
          <div key={category} className="bg-surface border border-border rounded-2xl overflow-hidden">
            <div className="px-5 py-3 border-b border-border bg-surface-subtle">
              <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{category}</p>
            </div>
            <div className="divide-y divide-border">
              {(categorySkills as any[]).map((skill) => (
                <div key={skill._id} className="px-5 py-3 flex items-center gap-4">
                  {editingId === skill._id ? (
                    <>
                      <input
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="input-field flex-1"
                      />
                      <select
                        value={editData.category}
                        onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                        className="input-field w-36"
                      >
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <div className="flex items-center gap-2 w-40">
                        <input
                          type="range" min="0" max="100"
                          value={editData.level}
                          onChange={(e) => setEditData({ ...editData, level: Number(e.target.value) })}
                          className="flex-1 accent-text-primary"
                        />
                        <span className="text-xs text-text-muted w-8">{editData.level}%</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => onEdit(skill._id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-accent text-surface hover:opacity-80 transition-opacity">
                          <Check size={13} />
                        </button>
                        <button onClick={() => setEditingId(null)} className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-text-muted hover:text-text-primary transition-colors">
                          <X size={13} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-sm font-medium text-text-primary flex-1">{skill.name}</span>
                      <div className="flex items-center gap-2 w-48">
                        <div className="flex-1 h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                          <div
                            className="h-full bg-text-primary rounded-full transition-all"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-muted w-8">{skill.level}%</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { setEditingId(skill._id); setEditData({ name: skill.name, category: skill.category, level: skill.level }) }}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => onDelete(skill._id)}
                          disabled={deleteId === skill._id}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all disabled:opacity-50"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
