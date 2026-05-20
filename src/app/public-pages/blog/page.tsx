import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import PublicLayout from '@/components/layout/PublicLayout'
import Reveal from '@/components/ui/Reveal'
import { ArrowRight, Clock } from 'lucide-react'
import connectDB from '@/lib/db'
import { BlogModel } from '@/lib/models'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on web development, design, and building software.',
}

async function getBlogs() {
  try {
    await connectDB()
    const blogs = await BlogModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(blogs))
  } catch {
    return []
  }
}

export default async function BlogPage() {
  const blogs = await getBlogs()

  return (
    <PublicLayout>
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-16">
            <Reveal>
              <p className="section-label mb-4">Writing</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-medium text-text-primary">Blog</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-text-secondary max-w-xl">
                Thoughts on development, design, and the craft of building software.
              </p>
            </Reveal>
          </div>

          {blogs.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-text-muted">No posts published yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((post: any, i: number) => (
                <Reveal key={post._id} delay={i * 0.08}>
                  <article className="card group">
                    {/* Cover */}
                    <div className="aspect-video bg-surface-elevated relative overflow-hidden">
                      {post.coverImage ? (
                        <Image src={post.coverImage} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-surface-elevated">
                          <span className="font-display text-4xl text-border">{post.title[0]}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        {post.category && <span className="badge">{post.category}</span>}
                        <span className="flex items-center gap-1 text-xs text-text-muted">
                          <Clock size={11} />
                          {post.readTime} min read
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-medium text-text-primary mb-2 line-clamp-2 leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-sm text-text-muted line-clamp-2 leading-relaxed">{post.excerpt}</p>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-xs text-text-muted">{formatDate(post.createdAt)}</p>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-sm text-text-primary inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
                        >
                          Read
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  )
}
