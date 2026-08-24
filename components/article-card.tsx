import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface ArticleCardProps {
  id: string
  title: string
  slug: string
  excerpt?: string | null
  featured_image_id?: string | null
  image_url?: string | null
  image_alt?: string | null
  category_id?: string | null
  author_id?: string | null
  published_at: string
  view_count?: number
  category?: {
    id?: string
    name?: string
    slug?: string
    description?: string
  } | null
}

export function ArticleCard({
  title,
  slug,
  excerpt,
  published_at,
  image_url,
  image_alt,
  category,
}: ArticleCardProps) {
  return (
    <article className="article-card hover-lift overflow-hidden">

      {/* Featured Image */}
      {image_url && (
        <Link
          href={`/articles/${slug}`}
          className="block mb-6 overflow-hidden rounded-lg"
        >
          <img
            src={image_url}
            alt={image_alt || title}
            className="w-full aspect-video object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
      )}

      <div className="space-y-4">

        {/* Category + Date */}
        <div className="flex items-center gap-3 text-sm">

          {category?.slug && category?.name && (
            <>
              <Link
                href={`/categories/${category.slug}`}
                className="text-accent hover:text-accent/80 font-medium"
              >
                {category.name}
              </Link>

              <span className="text-muted">•</span>
            </>
          )}

          <time
            dateTime={published_at}
            className="text-muted"
          >
            {formatDate(published_at)}
          </time>

        </div>

        {/* Title */}
        <Link href={`/articles/${slug}`}>
          <h2 className="text-2xl md:text-3xl font-bold hover:text-accent transition-colors line-clamp-2">
            {title}
          </h2>
        </Link>

        {/* Excerpt */}
        {excerpt && (
          <p className="text-foreground/70 leading-relaxed line-clamp-3">
            {excerpt}
          </p>
        )}

        {/* Read More */}
        <div className="flex items-center justify-end pt-4 border-t border-border">
          <Link
            href={`/articles/${slug}`}
            className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-semibold transition-colors"
          >
            Read More

            <ArrowRight className="w-4 h-4 transition-transform hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </article>
  )
}