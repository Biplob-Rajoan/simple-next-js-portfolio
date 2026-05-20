import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/db'
import { ServiceModel } from '@/lib/models'

export async function GET() {
  try {
    await connectDB()
    const services = await ServiceModel.find().sort({ order: 1 }).lean()
    return NextResponse.json({ success: true, data: services })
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
    const service = await ServiceModel.create(data)
    return NextResponse.json({ success: true, data: service }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}
