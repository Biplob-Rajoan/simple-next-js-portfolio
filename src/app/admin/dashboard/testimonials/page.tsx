import connectDB from '@/lib/db'
import { TestimonialModel } from '@/lib/models'
import TestimonialsManager from '@/components/admin/TestimonialsManager'

async function getTestimonials() {
  try {
    await connectDB()
    const testimonials = await TestimonialModel.find().sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(testimonials))
  } catch {
    return []
  }
}

export default async function AdminTestimonials() {
  const testimonials = await getTestimonials()
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Testimonials</h1>
        <p className="mt-1 text-sm text-text-muted">Manage client testimonials and reviews.</p>
      </div>
      <TestimonialsManager initialTestimonials={testimonials} />
    </div>
  )
}
