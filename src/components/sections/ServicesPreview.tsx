import Link from 'next/link'
import { ArrowRight, Code2, Palette, Server, Smartphone, BarChart, Shield } from 'lucide-react'
import Reveal from '@/components/ui/Reveal'
import connectDB from '@/lib/db'
import { ServiceModel } from '@/lib/models'

const iconMap: Record<string, any> = {
  Code2, Palette, Server, Smartphone, BarChart, Shield,
}

async function getServices() {
  try {
    await connectDB()
    const services = await ServiceModel.find({ status: 'active' }).sort({ order: 1 }).limit(6).lean()
    return JSON.parse(JSON.stringify(services))
  } catch {
    return []
  }
}

export default async function ServicesPreview() {
  const services = await getServices()

  return (
    <section className="section-padding border-t border-border bg-surface-subtle">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-14">
          <div>
            <Reveal>
              <p className="section-label mb-4">What I Do</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-text-primary">
                Services
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link href="/services" className="hidden sm:flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors group">
              All Services
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {services.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-text-muted text-sm">No services added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service: any, i: number) => {
              const Icon = iconMap[service.icon] || Code2
              return (
                <Reveal key={service._id} delay={i * 0.08}>
                  <div className="p-6 rounded-2xl bg-surface border border-border hover:border-text-muted transition-all duration-300 hover:-translate-y-1 group">
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-elevated mb-4 group-hover:bg-accent group-hover:text-surface transition-all duration-300">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-lg font-medium text-text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
