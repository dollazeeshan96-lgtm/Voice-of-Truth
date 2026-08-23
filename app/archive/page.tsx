"use client"

import { ArticleCard } from "@/components/article-card"
import { useState, useEffect } from "react"

export default function ArchivePage() {
  const [articles, setArticles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true)

      try {
        const response = await fetch(
          `/api/articles/archive?limit=20&offset=${page * 20}`
        )

        if (!response.ok) {
          throw new Error("Failed to load articles")
        }

        const data = await response.json()

        const newArticles = data.articles || []
        const total = data.total || 0

        setArticles((prev) =>
          page === 0 ? newArticles : [...prev, ...newArticles]
        )

        setHasMore((page + 1) * 20 < total)
      } catch (error) {
        console.error("[v0] Error loading articles:", error)

        if (page === 0) {
          setArticles([])
        }

        setHasMore(false)
      } finally {
        setLoading(false)
      }
    }

    loadArticles()
  }, [page])

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12">
          Article Archive
        </h1>

        {loading && articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-foreground/70">Loading articles...</p>
          </div>
        ) : articles.length > 0 ? (
          <>
            <div className="space-y-8">
              {articles.map((article) => (
                <ArticleCard key={article.id} {...article} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={loading}
                  className="px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg disabled:opacity-50"
                >
                  {loading ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-foreground/70">No articles found.</p>
          </div>
        )}
      </div>
    </div>
  )
}