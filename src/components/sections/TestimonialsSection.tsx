import Reveal from '@/components/ui/Reveal'
import { Star } from 'lucide-react'
import connectDB from '@/lib/db'
import { TestimonialModel } from '@/lib/models'
import { getInitials } from '@/lib/utils'

async function getTestimonials() {
  try {
    await connectDB()
    const testimonials = await TestimonialModel.find({ featured: true, status: 'published' })
      .sort({ createdAt: -1 })
      .limit(4)
      .lean()
    return JSON.parse(JSON.stringify(testimonials))
  } catch {
    return []
  }
}

export default async function TestimonialsSection() {
  const testimonials = await getTestimonials()

  if (testimonials.length === 0) return null

  return (
    <section className="section-padding border-t border-border">
      <div className="container-custom">
        <div className="text-center mb-14">
          <Reveal>
            <p className="section-label mb-4">Testimonials</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-text-primary">
              What clients say
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t: any, i: number) => (
            <Reveal key={t._id} delay={i * 0.1}>
              <div className="p-6 rounded-2xl bg-surface-subtle border border-border h-full">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-text-primary text-text-primary" />
                  ))}
                </div>

                <blockquote className="text-text-secondary text-sm leading-relaxed mb-6">
                  &ldquo;{t.content}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-elevated flex items-center justify-center border border-border text-xs font-medium text-text-secondary">
                    {getInitials(t.name)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-muted">{t.role} @ {t.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
