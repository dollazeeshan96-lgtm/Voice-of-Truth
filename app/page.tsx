import { getPublishedArticles } from "@/lib/api/articles"
import { getCategories } from "@/lib/api/categories"
import { ArticleCard } from "@/components/article-card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function HomePage() {
  const [{ articles }, categories] = await Promise.all([getPublishedArticles(6), getCategories()])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-balance">Voice of Truth</h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl">
            In-depth reporting and analysis on the stories that shape our world.
          </p>
          <div className="flex gap-4">
            <Link href="/categories">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Explore Categories</Button>
            </Link>
            <Link href="/search">
              <Button variant="outline">Search Articles</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-serif font-bold mb-8">Featured Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.slice(0, 3).map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="p-6 border border-border rounded-lg hover:border-accent hover:bg-input transition-all"
            >
              <h3 className="text-xl font-serif font-bold mb-2">{category.name}</h3>
              <p className="text-foreground/70">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-serif font-bold mb-8">Latest Articles</h2>
        <div className="space-y-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/archive">
            <Button variant="outline" size="lg">
              View All Articles
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
