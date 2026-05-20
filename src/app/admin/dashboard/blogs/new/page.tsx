import BlogForm from '@/components/admin/BlogForm'

export default function NewBlog() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-medium text-text-primary">New Post</h1>
        <p className="mt-1 text-sm text-text-muted">Write a new blog post.</p>
      </div>
      <BlogForm />
    </div>
  )
}
