import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/db'
import { ProjectModel, BlogModel, SkillModel, ServiceModel, TestimonialModel, ContactModel } from '@/lib/models'
import { FolderOpen, FileText, Zap, Briefcase, MessageSquare, Mail } from 'lucide-react'
import Link from 'next/link'

async function getStats() {
  try {
    await connectDB()
    const [projects, blogs, skills, services, testimonials, messages, unreadMessages] = await Promise.all([
      ProjectModel.countDocuments(),
      BlogModel.countDocuments(),
      SkillModel.countDocuments(),
      ServiceModel.countDocuments(),
      TestimonialModel.countDocuments(),
      ContactModel.countDocuments(),
      ContactModel.countDocuments({ read: false }),
    ])
    return { projects, blogs, skills, services, testimonials, messages, unreadMessages }
  } catch {
    return { projects: 0, blogs: 0, skills: 0, services: 0, testimonials: 0, messages: 0, unreadMessages: 0 }
  }
}

async function getRecentMessages() {
  try {
    await connectDB()
    const messages = await ContactModel.find().sort({ createdAt: -1 }).limit(5).lean()
    return JSON.parse(JSON.stringify(messages))
  } catch {
    return []
  }
}

export default async function DashboardOverview() {
  const session = await getServerSession(authOptions)
  const stats = await getStats()
  const recentMessages = await getRecentMessages()

  const statCards = [
    { label: 'Projects', value: stats.projects, icon: FolderOpen, href: '/admin/dashboard/projects', color: 'text-blue-500' },
    { label: 'Blog Posts', value: stats.blogs, icon: FileText, href: '/admin/dashboard/blogs', color: 'text-purple-500' },
    { label: 'Skills', value: stats.skills, icon: Zap, href: '/admin/dashboard/skills', color: 'text-yellow-500' },
    { label: 'Services', value: stats.services, icon: Briefcase, href: '/admin/dashboard/services', color: 'text-green-500' },
    { label: 'Testimonials', value: stats.testimonials, icon: MessageSquare, href: '/admin/dashboard/testimonials', color: 'text-pink-500' },
    { label: 'Messages', value: stats.messages, icon: Mail, href: '/admin/dashboard/messages', color: 'text-orange-500', badge: stats.unreadMessages },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">
          Welcome back, {session?.user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-text-muted">Here&apos;s an overview of your portfolio content.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, href, color, badge }) => (
          <Link key={label} href={href}
            className="bg-surface border border-border rounded-2xl p-5 hover:border-text-muted transition-all hover:-translate-y-0.5 group">
            <div className="flex items-start justify-between mb-3">
              <div className={`${color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                <Icon size={20} />
              </div>
              {badge ? (
                <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-medium">
                  {badge} new
                </span>
              ) : null}
            </div>
            <p className="font-display text-3xl font-medium text-text-primary">{value}</p>
            <p className="mt-0.5 text-sm text-text-muted">{label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <div className="bg-surface border border-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-text-primary">Recent Messages</h2>
            <Link href="/admin/dashboard/messages" className="text-xs text-text-muted hover:text-text-primary transition-colors">
              View all
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <p className="text-sm text-text-muted py-6 text-center">No messages yet.</p>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((msg: any) => (
                <div key={msg._id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-subtle transition-colors">
                  <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center shrink-0 text-xs font-medium text-text-secondary">
                    {msg.name[0].toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary truncate">{msg.name}</p>
                      {!msg.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />}
                    </div>
                    <p className="text-xs text-text-muted truncate">{msg.subject}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-surface border border-border rounded-2xl p-5">
          <h2 className="font-medium text-text-primary mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Add Project', href: '/admin/dashboard/projects/new', icon: FolderOpen },
              { label: 'Write Post', href: '/admin/dashboard/blogs/new', icon: FileText },
              { label: 'Add Skill', href: '/admin/dashboard/skills', icon: Zap },
              { label: 'Add Service', href: '/admin/dashboard/services', icon: Briefcase },
            ].map(({ label, href, icon: Icon }) => (
              <Link key={label} href={href}
                className="flex items-center gap-2.5 p-3 rounded-xl border border-border hover:bg-surface-subtle hover:border-text-muted transition-all text-sm text-text-secondary hover:text-text-primary">
                <Icon size={15} className="text-text-muted" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
