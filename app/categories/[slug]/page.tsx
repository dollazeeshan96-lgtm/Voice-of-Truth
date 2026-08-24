import { getArticlesByCategory, getCategoryBySlug } from "@/lib/api/categories"
import { ArticleCard } from "@/components/article-card"
import { notFound } from "next/navigation"

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const { articles } = await getArticlesByCategory(category.id, 20)

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            {category.name}
          </h1>

          <p className="text-lg text-foreground/70">
            {category.description}
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="space-y-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-foreground/70">
              No articles found in this category yet.
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
