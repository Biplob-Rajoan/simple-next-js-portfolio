'use client'
import { useState } from 'react'
import { Mail, MailOpen, Trash2, Reply } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

export default function MessagesClient({ initialMessages }: { initialMessages: any[] }) {
  const [messages, setMessages] = useState(initialMessages)
  const [selected, setSelected] = useState<any | null>(null)

  const markRead = async (id: string) => {
    try {
      await fetch(`/api/contact/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true }),
      })
      setMessages(messages.map((m) => m._id === id ? { ...m, read: true } : m))
    } catch { /* silent */ }
  }

  const handleSelect = (msg: any) => {
    setSelected(msg)
    if (!msg.read) markRead(msg._id)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return
    try {
      const res = await fetch(`/api/contact/messages/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        setMessages(messages.filter((m) => m._id !== id))
        if (selected?._id === id) setSelected(null)
        toast.success('Message deleted')
      }
    } catch {
      toast.error('Failed to delete')
    }
  }

  if (messages.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-2xl p-16 text-center">
        <Mail size={32} className="text-border mx-auto mb-3" />
        <p className="text-text-muted">No messages yet.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 h-[calc(100vh-220px)]">
      {/* Message list */}
      <div className="lg:col-span-2 bg-surface border border-border rounded-2xl overflow-hidden flex flex-col">
        <div className="p-3 border-b border-border bg-surface-subtle">
          <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Inbox</p>
        </div>
        <div className="overflow-y-auto flex-1">
          {messages.map((msg) => (
            <button
              key={msg._id}
              onClick={() => handleSelect(msg)}
              className={cn(
                'w-full text-left p-4 border-b border-border transition-colors hover:bg-surface-subtle',
                selected?._id === msg._id && 'bg-surface-elevated',
                !msg.read && 'bg-blue-50/50 dark:bg-blue-950/10'
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  {!msg.read ? (
                    <Mail size={12} className="text-blue-500 shrink-0" />
                  ) : (
                    <MailOpen size={12} className="text-text-muted shrink-0" />
                  )}
                  <p className={cn('text-sm truncate', !msg.read ? 'font-semibold text-text-primary' : 'font-medium text-text-secondary')}>
                    {msg.name}
                  </p>
                </div>
                <p className="text-xs text-text-muted shrink-0">{formatDate(msg.createdAt)}</p>
              </div>
              <p className="text-xs text-text-muted truncate">{msg.subject}</p>
              <p className="text-xs text-text-muted truncate mt-0.5 opacity-70">{msg.message}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Message detail */}
      <div className="lg:col-span-3 bg-surface border border-border rounded-2xl overflow-hidden flex flex-col">
        {selected ? (
          <>
            <div className="p-5 border-b border-border">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-medium text-text-primary">{selected.subject}</h2>
                  <p className="text-sm text-text-muted mt-0.5">
                    From <span className="text-text-secondary">{selected.name}</span> · {selected.email}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">{formatDate(selected.createdAt)}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                    className="btn-outline py-1.5 px-3 text-xs"
                  >
                    <Reply size={12} />
                    Reply
                  </a>
                  <button
                    onClick={() => handleDelete(selected._id)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 flex-1 overflow-y-auto">
              <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </p>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MailOpen size={32} className="text-border mx-auto mb-3" />
              <p className="text-sm text-text-muted">Select a message to read</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
