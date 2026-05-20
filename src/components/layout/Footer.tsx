import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display text-2xl font-medium text-text-primary">
              Your Name<span className="text-text-muted">.</span>
            </Link>
            <p className="mt-3 text-sm text-text-muted leading-relaxed max-w-xs">
              Building thoughtful digital experiences with clean code and intentional design.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="section-label mb-4">Navigation</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="section-label mb-4">Connect</p>
            <div className="flex flex-col gap-2">
              {[
                { icon: Github, label: 'GitHub', href: 'https://github.com/yourusername' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/yourusername' },
                { icon: Twitter, label: 'Twitter', href: 'https://twitter.com/yourusername' },
                { icon: Mail, label: 'Email', href: 'mailto:hello@example.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors group"
                >
                  <Icon size={14} />
                  {label}
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {year} Your Name. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
