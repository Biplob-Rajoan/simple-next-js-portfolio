import mongoose, { Schema, models } from 'mongoose'

// Project Model
const ProjectSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  content: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  images: [{ type: String }],
  tags: [{ type: String }],
  category: { type: String, default: 'Web Development' },
  liveUrl: { type: String },
  githubUrl: { type: String },
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  order: { type: Number, default: 0 },
}, { timestamps: true })

// Blog Model
const BlogSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, required: true },
  content: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  tags: [{ type: String }],
  category: { type: String, default: 'General' },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  readTime: { type: Number, default: 5 },
}, { timestamps: true })

// Skill Model
const SkillSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  level: { type: Number, min: 0, max: 100, default: 80 },
  icon: { type: String, default: '' },
  order: { type: Number, default: 0 },
})

// Service Model
const ServiceSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  features: [{ type: String }],
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
})

// Testimonial Model
const TestimonialSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  avatar: { type: String, default: '' },
  content: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
}, { timestamps: true })

// Contact Message Model
const ContactSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
}, { timestamps: true })

// Admin User Model
const AdminSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
}, { timestamps: true })

// Site Config Model
const SiteConfigSchema = new Schema({
  name: { type: String, default: 'Your Name' },
  title: { type: String, default: 'Full Stack Developer' },
  description: { type: String, default: 'Building beautiful web experiences.' },
  email: { type: String, default: 'hello@example.com' },
  phone: { type: String, default: '' },
  location: { type: String, default: 'Your City, Country' },
  bio: { type: String, default: 'Short bio here.' },
  longBio: { type: String, default: 'Long bio here.' },
  avatar: { type: String, default: '' },
  resume: { type: String, default: '' },
  social: {
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    youtube: { type: String, default: '' },
  },
  seo: {
    keywords: [{ type: String }],
    ogImage: { type: String, default: '' },
  },
}, { timestamps: true })

export const ProjectModel = models.Project || mongoose.model('Project', ProjectSchema)
export const BlogModel = models.Blog || mongoose.model('Blog', BlogSchema)
export const SkillModel = models.Skill || mongoose.model('Skill', SkillSchema)
export const ServiceModel = models.Service || mongoose.model('Service', ServiceSchema)
export const TestimonialModel = models.Testimonial || mongoose.model('Testimonial', TestimonialSchema)
export const ContactModel = models.Contact || mongoose.model('Contact', ContactSchema)
export const AdminModel = models.Admin || mongoose.model('Admin', AdminSchema)
export const SiteConfigModel = models.SiteConfig || mongoose.model('SiteConfig', SiteConfigSchema)
