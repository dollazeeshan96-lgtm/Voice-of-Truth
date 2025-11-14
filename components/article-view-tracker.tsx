"use client"

import { useEffect } from "react"

interface ArticleViewTrackerProps {
  articleId: string
}

export function ArticleViewTracker({ articleId }: ArticleViewTrackerProps) {
  useEffect(() => {
    // Track view after a short delay to ensure user is actually reading
    const timer = setTimeout(() => {
      fetch(`/api/articles/${articleId}/view`, {
        method: "POST",
      }).catch((error) => console.error("Failed to track view:", error))
    }, 3000)

    return () => clearTimeout(timer)
  }, [articleId])

  return null
}
