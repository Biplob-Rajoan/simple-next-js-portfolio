import Reveal from '@/components/ui/Reveal'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '10+', label: 'Open Source' },
]

export default function AboutSection() {
  return (
    <section className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <Reveal>
              <p className="section-label mb-4">About Me</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-text-primary leading-tight">
                Turning complexity
                <br />
                <span className="italic text-text-muted">into simplicity</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-text-secondary leading-relaxed">
                I&apos;m a full-stack developer with a passion for building products that make a
                difference. I work across the entire stack — from database architecture to pixel-perfect
                UI — ensuring every layer of an application is thoughtfully crafted.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-4 text-text-secondary leading-relaxed">
                When I&apos;m not coding, you&apos;ll find me exploring design systems, contributing to
                open source, or writing about the intersections of technology and user experience.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <Link href="/about" className="btn-outline mt-8 inline-flex group">
                More About Me
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>

          {/* Right: Stats */}
          <div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <div className="p-6 rounded-2xl bg-surface-subtle border border-border hover:border-text-muted transition-colors">
                    <p className="font-display text-4xl font-medium text-text-primary">{stat.value}</p>
                    <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
