import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import Reveal from '@/components/ui/Reveal'
import { Download, MapPin, Mail, Calendar } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about my background, experience, and what drives me as a developer.',
}

const timeline = [
  { year: '2024', role: 'Senior Full Stack Developer', company: 'Tech Company', description: 'Leading development of scalable web applications serving 100k+ users.' },
  { year: '2022', role: 'Full Stack Developer', company: 'Startup Co.', description: 'Built and launched core product from scratch using Next.js and Node.js.' },
  { year: '2020', role: 'Frontend Developer', company: 'Agency Name', description: 'Delivered 20+ client projects with focus on performance and accessibility.' },
  { year: '2019', role: 'Computer Science Degree', company: 'University Name', description: 'Graduated with honors. Specialized in software engineering and algorithms.' },
]

export default function AboutPage() {
  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          {/* Header */}
          <div className="max-w-3xl mb-20">
            <Reveal>
              <p className="section-label mb-4">About Me</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-medium text-text-primary leading-tight">
                Building the web,
                <br />
                <span className="italic text-text-muted">one line at a time</span>
              </h1>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Bio */}
            <div className="lg:col-span-2">
              <Reveal>
                <div className="space-y-5 text-text-secondary leading-relaxed">
                  <p>
                    I&apos;m a full-stack developer with over 5 years of experience building digital products
                    that people love. My focus is on creating clean, performant, and accessible web applications
                    using modern technologies.
                  </p>
                  <p>
                    I believe great software is born from the intersection of technical excellence and empathetic
                    design. Every component, API, and database schema I write is shaped by how it will ultimately
                    impact the end user.
                  </p>
                  <p>
                    When I&apos;m not writing code, I&apos;m exploring design systems, contributing to open-source,
                    or writing about the craft of software development on my blog.
                  </p>
                </div>
              </Reveal>

              {/* Timeline */}
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-3xl font-medium text-text-primary mb-10">Experience</h2>
                </Reveal>
                <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-border">
                  {timeline.map((item, i) => (
                    <Reveal key={i} delay={i * 0.1}>
                      <div className="pl-8 relative">
                        <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-text-muted bg-surface" />
                        <div className="flex items-center gap-3 mb-1">
                          <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{item.year}</p>
                        </div>
                        <h3 className="font-medium text-text-primary">{item.role}</h3>
                        <p className="text-sm text-text-muted mb-1">{item.company}</p>
                        <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick info */}
              <Reveal>
                <div className="bg-surface-subtle border border-border rounded-2xl p-5 space-y-3">
                  <p className="section-label mb-4">Quick Info</p>
                  {[
                    { icon: MapPin, label: 'Location', value: 'Your City, Country' },
                    { icon: Mail, label: 'Email', value: 'hello@example.com' },
                    { icon: Calendar, label: 'Available', value: 'Open to opportunities' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-surface-elevated flex items-center justify-center shrink-0">
                        <Icon size={14} className="text-text-muted" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted">{label}</p>
                        <p className="text-sm text-text-primary">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Resume */}
              <Reveal delay={0.1}>
                <div className="bg-surface-subtle border border-border rounded-2xl p-5">
                  <p className="section-label mb-3">Resume</p>
                  <p className="text-sm text-text-muted mb-4">Download my full resume with detailed work history and skills.</p>
                  <a href="/resume.pdf" download className="btn-primary w-full justify-center">
                    <Download size={15} />
                    Download CV
                  </a>
                </div>
              </Reveal>

              {/* Interests */}
              <Reveal delay={0.2}>
                <div className="bg-surface-subtle border border-border rounded-2xl p-5">
                  <p className="section-label mb-4">Interests</p>
                  <div className="flex flex-wrap gap-2">
                    {['Open Source', 'Design Systems', 'Performance', 'Accessibility', 'TypeScript', 'Architecture', 'Writing'].map((interest) => (
                      <span key={interest} className="badge">{interest}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
