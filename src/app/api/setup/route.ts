import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import { AdminModel } from '@/lib/models'
import bcrypt from 'bcryptjs'

// IMPORTANT: Delete or protect this route after first use!
// This is a convenience endpoint for initial setup only.
export async function GET() {
  // Safety: only allow if no admin exists yet
  await connectDB()
  const existingAdmin = await AdminModel.findOne()
  if (existingAdmin) {
    return NextResponse.json({
      success: false,
      message: 'Admin already exists. Delete this route from your codebase.',
    }, { status: 403 })
  }

  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.NEXT_PUBLIC_SITE_NAME || 'Admin'

  if (!email || !password) {
    return NextResponse.json({
      success: false,
      error: 'Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first.',
    }, { status: 400 })
  }

  const hashed = await bcrypt.hash(password, 12)
  await AdminModel.create({ email, password: hashed, name })

  return NextResponse.json({
    success: true,
    message: `Admin created: ${email}. NOW DELETE THIS ROUTE (/api/setup) from your codebase!`,
  })
}
