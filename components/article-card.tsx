import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface ArticleCardProps {
  id: string
  title: string
  slug?: string | null
  excerpt?: string | null
  category?: { name: string; slug: string } | null
  author?: { full_name: string } | null
  published_at: string
  view_count: number
  featured_image_url?: string | null
}

export function ArticleCard({ title, slug, excerpt, category, author, published_at, featured_image_url }: ArticleCardProps) {
  // Use title as fallback for slug if not provided
  const articleSlug = slug || title.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "article"
  
  // Generate excerpt from title if not provided
  const articleExcerpt = excerpt || title.substring(0, 150) + (title.length > 150 ? "..." : "")

  return (
    <article className="article-card hover-lift">
      <div className="space-y-4">
        {featured_image_url && (
          <div className="rounded-lg overflow-hidden">
            <img 
              src={featured_image_url} 
              alt={title} 
              className="w-full h-48 object-cover"
            />
          </div>
        )}
        
        <div className="flex items-center gap-3 text-sm">
          {category && category.name && category.slug ? (
            <Link href={`/categories/${category.slug}`} className="badge">
              {category.name}
            </Link>
          ) : (
            <span className="badge">Uncategorized</span>
          )}
          <time dateTime={published_at} className="text-muted">
            {formatDate(published_at)}
          </time>
        </div>

        <Link href={`/articles/${articleSlug}`}>
          <h2 className="text-2xl md:text-3xl font-bold hover:text-accent transition-colors line-clamp-2">{title}</h2>
        </Link>

        <p className="text-foreground/70 leading-relaxed line-clamp-3">{articleExcerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-sm text-muted font-medium">By {author?.full_name ?? 'Unknown Author'}</span>
          <Link
            href={`/articles/${articleSlug}`}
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