"use client"

import { ArticleCard } from "@/components/article-card"
import { useState, useEffect } from "react"
import { searchArticles } from "@/lib/api/articles"

export default function ArchivePage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const { articles: newArticles, total } = await searchArticles("", 20, page * 20)
        setArticles((prev) => (page === 0 ? newArticles : [...prev, ...newArticles]))
        setHasMore((page + 1) * 20 < (total || 0))
      } finally {
        setLoading(false)
      }
    }

    loadArticles()
  }, [page])

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12">Article Archive</h1>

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
                  className="px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg"
                >
                  Load More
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
