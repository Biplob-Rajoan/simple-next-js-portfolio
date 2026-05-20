import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/db'
import { BlogModel } from '@/lib/models'
import { createSlug } from '@/lib/utils'

export async function GET(req: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const query: Record<string, any> = {}
    if (status) query.status = status

    const blogs = await BlogModel.find(query).sort({ createdAt: -1 }).lean()
    return NextResponse.json({ success: true, data: blogs })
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
    if (!data.slug) data.slug = createSlug(data.title)
    const blog = await BlogModel.create(data)
    return NextResponse.json({ success: true, data: blog }, { status: 201 })
  } catch (err: any) {
    if (err.code === 11000) {
      return NextResponse.json({ success: false, error: 'Slug already exists' }, { status: 400 })
    }
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}
