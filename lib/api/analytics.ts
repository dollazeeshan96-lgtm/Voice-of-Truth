import { createClient as createServerClient } from "@/lib/supabase/server"

export async function trackArticleView(articleId: string, userAgent?: string, ipAddress?: string) {
  const supabase = await createServerClient()

  try {
    const { error } = await supabase.from("analytics").insert({
      article_id: articleId,
      event_type: "view",
      user_agent: userAgent,
      ip_address: ipAddress,
    })

    if (error) console.error("Analytics tracking error:", error)
  } catch (error) {
    console.error("Failed to track article view:", error)
  }
}

export async function trackArticleShare(articleId: string) {
  const supabase = await createServerClient()

  try {
    const { error } = await supabase.from("analytics").insert({
      article_id: articleId,
      event_type: "share",
    })

    if (error) console.error("Analytics tracking error:", error)
  } catch (error) {
    console.error("Failed to track article share:", error)
  }
}

export async function getArticleStats(articleId: string) {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("analytics")
    .select("event_type", { count: "exact" })
    .eq("article_id", articleId)

  if (error) {
    console.error("[v0] Error fetching article stats:", error)
    return { views: 0, shares: 0 }
  }

  return {
    views: data?.filter((a) => a.event_type === "view").length || 0,
    shares: data?.filter((a) => a.event_type === "share").length || 0,
  }
}
