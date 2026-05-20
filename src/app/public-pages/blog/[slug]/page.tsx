import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import PublicLayout from '@/components/layout/PublicLayout'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'
import connectDB from '@/lib/db'
import { BlogModel } from '@/lib/models'
import { formatDate } from '@/lib/utils'

async function getBlog(slug: string) {
  try {
    await connectDB()
    const blog = await BlogModel.findOne({ slug, status: 'published' }).lean()
    return blog ? JSON.parse(JSON.stringify(blog)) : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) return {}
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: { title: blog.title, description: blog.excerpt, images: blog.coverImage ? [blog.coverImage] : [] },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blog = await getBlog(slug)
  if (!blog) notFound()

  return (
    <PublicLayout>
      <article className="section-padding">
        <div className="container-custom max-w-3xl">
          {/* Back */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-10">
            <ArrowLeft size={14} />
            All Posts
          </Link>

          {/* Header */}
          <header className="mb-10">
            {blog.category && <span className="badge mb-4 inline-block">{blog.category}</span>}
            <h1 className="font-display text-4xl md:text-5xl font-medium text-text-primary leading-tight mb-4">
              {blog.title}
            </h1>
            <p className="text-lg text-text-muted leading-relaxed mb-6">{blog.excerpt}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted pb-6 border-b border-border">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {formatDate(blog.createdAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {blog.readTime} min read
              </span>
            </div>
          </header>

          {/* Cover image */}
          {blog.coverImage && (
            <div className="aspect-video rounded-2xl overflow-hidden mb-10 relative">
              <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" priority />
            </div>
          )}

          {/* Content */}
          <div
            className="prose-custom prose prose-neutral dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Tags */}
          {blog.tags?.length > 0 && (
            <div className="mt-10 pt-6 border-t border-border">
              <div className="flex flex-wrap gap-2">
                {blog.tags.map((tag: string) => (
                  <span key={tag} className="badge">{tag}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </PublicLayout>
  )
}
