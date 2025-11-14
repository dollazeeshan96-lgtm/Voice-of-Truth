import { getArticleBySlug } from "@/lib/api/articles"
import { formatDate } from "@/lib/utils"
import { notFound } from "next/navigation"
import { ArticleViewTracker } from "@/components/article-view-tracker"

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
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
              {article.category && (
                <a href={`/categories/${article.category.slug}`} className="text-accent hover:text-accent/80">
                  {article.category.name}
                </a>
              )}
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-balance">{article.title}</h1>
              <div className="flex items-center gap-4 text-foreground/70">
                <span>By {article.author?.full_name || 'Unknown Author'}</span>
                <span>•</span>
                <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
              </div>
            </div>
          </div>
        </div>

        {/* Article Featured Image */}
        {article.featured_image_url && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="rounded-lg overflow-hidden">
              <img 
                src={article.featured_image_url} 
                alt={article.title} 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-foreground/80 mb-8">{article.excerpt}</p>
            <div className="whitespace-pre-wrap text-foreground/90 leading-relaxed">{article.content}</div>
          </div>
        </div>
      </article>
    )
  } catch (error) {
    notFound()
  }
}