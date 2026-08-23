"use client"

import { ArticleCard } from "@/components/article-card"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [query, setQuery] = useState(initialQuery)
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setArticles([])
        return
      }

      setLoading(true)

      try {
        const response = await fetch(
          `/api/articles/search?q=${encodeURIComponent(query)}&limit=20`
        )

        if (!response.ok) {
          throw new Error("Failed to search articles")
        }

        const data = await response.json()

        setArticles(data.articles || [])
      } catch (error) {
        console.error("[v0] Search error:", error)
        setArticles([])
      } finally {
        setLoading(false)
      }
    }

    const timer = setTimeout(performSearch, 300)

    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-8">
          Search Articles
        </h1>

        <div className="flex gap-2 mb-12">
          <Input
            type="text"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1"
          />

          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Search
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-foreground/70">Searching...</p>
          </div>
        ) : articles.length > 0 ? (
          <div className="space-y-8">
            <p className="text-foreground/70 mb-8">
              Found {articles.length} articles
            </p>

            {articles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12">
            <p className="text-foreground/70">
              No articles found for "{query}"
            </p>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-foreground/70">
              Enter a search term to find articles
            </p>
          </div>
        )}
      </div>
    </div>
  )
}