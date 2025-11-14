import { getPublishedArticles } from "@/lib/api/articles"
import { ArticleCard } from "@/components/article-card"
import type { ArticleCardProps } from "@/components/article-card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function HomePage() {
  const { articles } = await getPublishedArticles(6)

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
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-serif font-bold mb-8">Latest Articles</h2>
        <div className="space-y-8">
          {articles.map((article: ArticleCardProps) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/categories">
            <Button variant="outline" size="lg">
              View All Categories
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}