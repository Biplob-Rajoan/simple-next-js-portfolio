import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { ArrowRight, Mail } from 'lucide-react'

export default function ContactCTA() {
  return (
    <section className="section-padding border-t border-border bg-surface-subtle">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="section-label mb-6">Get In Touch</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl font-medium text-text-primary leading-tight">
              Let&apos;s build something
              <span className="italic text-text-muted"> great</span> together
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-text-secondary leading-relaxed">
              Whether you have a project in mind, want to collaborate, or just want to say hello —
              my inbox is always open.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary group">
                <Mail size={15} />
                Start a Conversation
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="mailto:hello@example.com" className="btn-outline">
                hello@example.com
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
