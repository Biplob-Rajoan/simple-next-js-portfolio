import { notFound } from 'next/navigation'
import connectDB from '@/lib/db'
import { BlogModel } from '@/lib/models'
import BlogForm from '@/components/admin/BlogForm'

async function getBlog(id: string) {
  try {
    await connectDB()
    const blog = await BlogModel.findById(id).lean()
    return blog ? JSON.parse(JSON.stringify(blog)) : null
  } catch {
    return null
  }
}

export default async function EditBlog({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const blog = await getBlog(id)
  if (!blog) notFound()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">Edit Post</h1>
        <p className="mt-1 text-sm text-text-muted">Editing &quot;{blog.title}&quot;</p>
      </div>
      <BlogForm blog={blog} />
    </div>
  )
}
