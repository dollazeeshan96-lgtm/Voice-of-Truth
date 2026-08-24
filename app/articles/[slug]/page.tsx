import { getArticleBySlug } from "@/lib/api/articles"
import { formatDate } from "@/lib/utils"
import { notFound } from "next/navigation"
import { ArticleViewTracker } from "@/components/article-view-tracker"
import Link from "next/link"

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  return (
    <article className="min-h-screen">

      <ArticleViewTracker articleId={article.id} />

      {/* Article Header */}
      <div className="bg-input border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

          <div className="space-y-4">

            {/* Category */}
            {article.category?.slug && article.category?.name && (
              <Link
                href={`/categories/${article.category.slug}`}
                className="text-accent hover:text-accent/80"
              >
                {article.category.name}
              </Link>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-balance">
              {article.title}
            </h1>

            {/* Metadata */}
            <div className="flex items-center gap-4 text-foreground/70">

              <time dateTime={article.published_at}>
                {formatDate(article.published_at)}
              </time>

            </div>

          </div>

        </div>
      </div>

      {/* Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Featured Image */}
        {article.image_url && (
          <div className="mb-10 overflow-hidden rounded-lg">

            <img
              src={article.image_url}
              alt={article.image_alt || article.title}
              className="w-full h-auto object-cover"
            />

          </div>
        )}

        {/* Excerpt */}
        {article.excerpt && (
          <p className="text-xl text-foreground/80 mb-8">
            {article.excerpt}
          </p>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="whitespace-pre-wrap text-foreground/90 leading-relaxed">
            {article.content}
          </div>
        </div>

      </div>

    </article>
  )
}