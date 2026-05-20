import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/db'
import { TestimonialModel } from '@/lib/models'

export async function GET() {
  try {
    await connectDB()
    const testimonials = await TestimonialModel.find().sort({ createdAt: -1 }).lean()
    return NextResponse.json({ success: true, data: testimonials })
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })

  try {
    await connectDB()
    const data = await req.json()
    const testimonial = await TestimonialModel.create(data)
    return NextResponse.json({ success: true, data: testimonial }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}
