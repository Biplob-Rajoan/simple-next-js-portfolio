'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import {
  LayoutDashboard, FolderOpen, FileText, Zap, Briefcase,
  MessageSquare, Mail, LogOut, ExternalLink, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const navItems = [
  { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/dashboard/projects', label: 'Projects', icon: FolderOpen },
  { href: '/admin/dashboard/blogs', label: 'Blog Posts', icon: FileText },
  { href: '/admin/dashboard/skills', label: 'Skills', icon: Zap },
  { href: '/admin/dashboard/services', label: 'Services', icon: Briefcase },
  { href: '/admin/dashboard/testimonials', label: 'Testimonials', icon: MessageSquare },
  { href: '/admin/dashboard/messages', label: 'Messages', icon: Mail },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={cn(
      'border-r border-border bg-surface flex flex-col transition-all duration-300',
      collapsed ? 'w-16' : 'w-60'
    )}>
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <Link href="/admin/dashboard" className="font-display text-lg font-medium text-text-primary">
            Dashboard
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-7 h-7 flex items-center justify-center rounded-lg hover:bg-surface-elevated transition-all text-text-muted hover:text-text-primary',
            collapsed && 'mx-auto'
          )}
        >
          <ChevronRight size={15} className={cn('transition-transform', !collapsed && 'rotate-180')} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all',
                active
                  ? 'bg-accent text-surface'
                  : 'text-text-muted hover:text-text-primary hover:bg-surface-elevated',
                collapsed && 'justify-center'
              )}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border space-y-1">
        <a
          href="/"
          target="_blank"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-all',
            collapsed && 'justify-center'
          )}
        >
          <ExternalLink size={16} className="shrink-0" />
          {!collapsed && <span>View Site</span>}
        </a>
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all',
            collapsed && 'justify-center'
          )}
        >
          <LogOut size={16} className="shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  )
}
