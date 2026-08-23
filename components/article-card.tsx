import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface ArticleCardProps {
  id: string
  title: string
  slug: string
  excerpt: string
  category?: {
    name: string
    slug: string
  } | null
  author?: {
    full_name: string
  } | null
  published_at: string
  view_count: number
}

export function ArticleCard({
  title,
  slug,
  excerpt,
  category,
  author,
  published_at,
}: ArticleCardProps) {
  return (
    <article className="article-card hover-lift">
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="badge"
            >
              {category.name}
            </Link>
          )}

          <time
            dateTime={published_at}
            className="text-muted"
          >
            {formatDate(published_at)}
          </time>
        </div>

        <Link href={`/articles/${slug}`}>
          <h2 className="text-2xl md:text-3xl font-bold hover:text-accent transition-colors line-clamp-2">
            {title}
          </h2>
        </Link>

        <p className="text-foreground/70 leading-relaxed line-clamp-3">
          {excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-sm text-muted font-medium">
            By {author?.full_name || "Voice of Truth"}
          </span>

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