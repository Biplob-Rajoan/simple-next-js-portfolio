import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import ContactForm from '@/components/sections/ContactForm'
import Reveal from '@/components/ui/Reveal'
import { Mail, MapPin, Github, Linkedin, Twitter } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch for project inquiries, collaborations, or just to say hello.',
}

export default function ContactPage() {
  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <div>
              <Reveal>
                <p className="section-label mb-4">Contact</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="font-display text-5xl md:text-6xl font-medium text-text-primary leading-tight">
                  Let&apos;s start a
                  <span className="italic text-text-muted"> conversation</span>
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-text-secondary leading-relaxed">
                  Have a project in mind, a question, or just want to connect? Fill out the form
                  and I&apos;ll get back to you within 24 hours.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10 space-y-4">
                  <a href="mailto:hello@example.com"
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-text-primary transition-colors group">
                    <div className="w-9 h-9 rounded-full bg-surface-elevated border border-border flex items-center justify-center group-hover:border-text-muted transition-colors">
                      <Mail size={15} />
                    </div>
                    hello@example.com
                  </a>
                  <div className="flex items-center gap-3 text-sm text-text-muted">
                    <div className="w-9 h-9 rounded-full bg-surface-elevated border border-border flex items-center justify-center">
                      <MapPin size={15} />
                    </div>
                    Your City, Country
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="mt-10">
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-4">Social</p>
                  <div className="flex gap-3">
                    {[
                      { icon: Github, href: 'https://github.com', label: 'GitHub' },
                      { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                      { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                    ].map(({ icon: Icon, href, label }) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                        className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-text-muted hover:text-text-primary hover:border-text-muted transition-all hover:-translate-y-0.5">
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Form */}
            <Reveal delay={0.2} direction="left">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
