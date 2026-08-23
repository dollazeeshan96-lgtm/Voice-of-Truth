import { getArticleBySlug } from "@/lib/api/articles"
import { formatDate } from "@/lib/utils"
import { notFound } from "next/navigation"
import { ArticleViewTracker } from "@/components/article-view-tracker"

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  try {
    const article = await getArticleBySlug(params.slug)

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
              <a href={`/categories/${article.categories.slug}`} className="text-accent hover:text-accent/80">
                {article.categories.name}
              </a>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-balance">{article.title}</h1>
              <div className="flex items-center gap-4 text-foreground/70">
                <span>By {article.profiles.full_name}</span>
                <span>•</span>
                <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-foreground/80 mb-8">{article.excerpt}</p>
            <div className="whitespace-pre-wrap text-foreground/90 leading-relaxed">{article.content}</div>
          </div>

          {/* Tags */}
          {article.article_tags && article.article_tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {article.article_tags.map((at) => (
                  <a
                    key={at.tags.id}
                    href={`/search?tag=${at.tags.slug}`}
                    className="px-3 py-1 bg-input border border-border rounded-full text-sm hover:border-accent transition-colors"
                  >
                    {at.tags.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    )
  } catch (error) {
    notFound()
  }
}
