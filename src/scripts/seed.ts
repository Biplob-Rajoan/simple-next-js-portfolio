/**
 * Run this script once to create the admin user:
 * npx ts-node --skip-project src/scripts/seed.ts
 * OR via: node -e "require('./dist/scripts/seed.js')"
 *
 * More easily: create a /api/seed route (dev only) and visit it once.
 */

import connectDB from '../lib/db'
import { AdminModel, SiteConfigModel } from '../lib/models'
import bcrypt from 'bcryptjs'

async function seed() {
  await connectDB()

  // Create admin user
  const existing = await AdminModel.findOne({ email: process.env.ADMIN_EMAIL })
  if (!existing) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 12)
    await AdminModel.create({
      email: process.env.ADMIN_EMAIL,
      password: hashed,
      name: 'Admin',
    })
    console.log('✅ Admin user created:', process.env.ADMIN_EMAIL)
  } else {
    console.log('ℹ️  Admin user already exists')
  }

  // Create default site config
  const config = await SiteConfigModel.findOne()
  if (!config) {
    await SiteConfigModel.create({
      name: 'Your Name',
      title: 'Full Stack Developer',
      description: 'Building beautiful web experiences.',
      email: 'hello@example.com',
      location: 'Your City, Country',
      bio: 'I build digital products that make a difference.',
      longBio: 'Long bio content here.',
      social: {
        github: 'https://github.com/yourusername',
        linkedin: 'https://linkedin.com/in/yourusername',
        twitter: 'https://twitter.com/yourusername',
      },
    })
    console.log('✅ Site config created')
  }

  console.log('🌱 Seeding complete')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
