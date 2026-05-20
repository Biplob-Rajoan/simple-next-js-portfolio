import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import Reveal from '@/components/ui/Reveal'
import { Code2, Palette, Server, Smartphone, BarChart, Shield } from 'lucide-react'
import connectDB from '@/lib/db'
import { ServiceModel } from '@/lib/models'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description: 'What I offer — from full-stack development to UI/UX design and consulting.',
}

const iconMap: Record<string, any> = { Code2, Palette, Server, Smartphone, BarChart, Shield }

async function getServices() {
  try {
    await connectDB()
    const services = await ServiceModel.find({ status: 'active' }).sort({ order: 1 }).lean()
    return JSON.parse(JSON.stringify(services))
  } catch {
    return []
  }
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <p className="section-label mb-4">What I Offer</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-medium text-text-primary">Services</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-text-secondary leading-relaxed">
                I help businesses and individuals build exceptional digital products.
                Whether you need a complete web application or just need help with a specific part, I&apos;ve got you covered.
              </p>
            </Reveal>
          </div>

          {services.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-text-muted">No services listed yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
              {services.map((service: any, i: number) => {
                const Icon = iconMap[service.icon] || Code2
                return (
                  <Reveal key={service._id} delay={i * 0.1}>
                    <div className="p-8 rounded-2xl border border-border hover:border-text-muted transition-all duration-300 group hover:-translate-y-1">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-elevated mb-5 group-hover:bg-accent group-hover:text-surface transition-all duration-300">
                        <Icon size={22} />
                      </div>
                      <h2 className="font-display text-2xl font-medium text-text-primary mb-3">
                        {service.title}
                      </h2>
                      <p className="text-text-secondary leading-relaxed mb-4">{service.description}</p>
                      {service.features?.length > 0 && (
                        <ul className="space-y-1.5">
                          {service.features.map((f: string, j: number) => (
                            <li key={j} className="flex items-center gap-2 text-sm text-text-muted">
                              <span className="w-1 h-1 rounded-full bg-text-muted shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                )
              })}
            </div>
          )}

          {/* CTA */}
          <Reveal>
            <div className="bg-surface-subtle border border-border rounded-3xl p-10 text-center">
              <h2 className="font-display text-3xl font-medium text-text-primary mb-3">
                Ready to work together?
              </h2>
              <p className="text-text-muted mb-6 max-w-md mx-auto">
                Let&apos;s discuss your project and figure out how I can help you achieve your goals.
              </p>
              <Link href="/contact" className="btn-primary">
                Get In Touch
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  )
}
