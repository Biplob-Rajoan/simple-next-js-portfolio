import Link from 'next/link'
import { Plus } from 'lucide-react'
import connectDB from '@/lib/db'
import { BlogModel } from '@/lib/models'
import BlogsTable from '@/components/admin/BlogsTable'

async function getBlogs() {
  try {
    await connectDB()
    const blogs = await BlogModel.find().sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(blogs))
  } catch {
    return []
  }
}

export default async function AdminBlogs() {
  const blogs = await getBlogs()
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-medium text-text-primary">Blog Posts</h1>
          <p className="mt-1 text-sm text-text-muted">{blogs.length} total posts</p>
        </div>
        <Link href="/admin/dashboard/blogs/new" className="btn-primary">
          <Plus size={15} />
          New Post
        </Link>
      </div>
      <BlogsTable initialBlogs={blogs} />
    </div>
  )
}
