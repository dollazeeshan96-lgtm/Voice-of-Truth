import { getCategoryBySlug } from "@/lib/api/categories"
import { getArticlesByCategory } from "@/lib/api/articles"
import { ArticleCard } from "@/components/article-card"
import { notFound } from "next/navigation"

interface Article {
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

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const [category, articlesData] = await Promise.all([
      getCategoryBySlug(slug),
      getArticlesByCategory(slug, 20),
    ])

    if (!category) {
      notFound()
    }

    const { articles } = articlesData;

    return (
      <div className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{category.name}</h1>
            <p className="text-lg text-foreground/70">{category.description}</p>
          </div>

          {articles.length > 0 ? (
            <div className="space-y-8">
              {articles.map((article: Article) => (
                <ArticleCard key={article.id} {...article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-foreground/70">No articles found in this category yet.</p>
            </div>
          )}
        </div>
      </div>
    )
  } catch (error) {
    notFound()
  }
}