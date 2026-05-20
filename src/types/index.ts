export interface Project {
  _id?: string
  title: string
  slug: string
  description: string
  content: string
  coverImage: string
  images: string[]
  tags: string[]
  category: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  status: 'draft' | 'published'
  order: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Blog {
  _id?: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  tags: string[]
  category: string
  status: 'draft' | 'published'
  readTime: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Skill {
  _id?: string
  name: string
  category: string
  level: number // 0-100
  icon?: string
  order: number
}

export interface Service {
  _id?: string
  title: string
  description: string
  icon: string
  features: string[]
  order: number
  status: 'active' | 'inactive'
}

export interface Testimonial {
  _id?: string
  name: string
  role: string
  company: string
  avatar?: string
  content: string
  rating: number
  featured: boolean
  status: 'draft' | 'published'
  createdAt?: Date
}

export interface ContactMessage {
  _id?: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  createdAt?: Date
}

export interface SiteConfig {
  name: string
  title: string
  description: string
  email: string
  phone?: string
  location: string
  bio: string
  longBio: string
  avatar: string
  resume?: string
  social: {
    github?: string
    linkedin?: string
    twitter?: string
    instagram?: string
    youtube?: string
  }
  seo: {
    keywords: string[]
    ogImage: string
  }
}

export type ApiResponse<T> = {
  success: boolean
  data?: T
  message?: string
  error?: string
}
