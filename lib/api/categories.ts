import { createClient as createServerClient } from "@/lib/supabase/server"

export async function getCategories() {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .order("name", { ascending: true })

  if (error) {
    console.error("[v0] Error fetching categories:", error)
    return []
  }
  return data || []
}

export async function getCategoryBySlug(slug: string) {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .eq("slug", slug)
    .single()

  if (error) {
    console.error("[v0] Error fetching category:", error)
    return null
  }
  return data
}

export async function getArticlesByCategory(categorySlug: string, limit = 10, offset = 0) {
  const supabase = await createServerClient()

  const { data, error, count } = await supabase
    .from("articles")
    .select(
      `
      id,
      title,
      slug,
      excerpt,
      featured_image_id,
      category_id,
      author_id,
      published_at,
      view_count,
      created_at
      `,
      { count: "exact" },
    )
    .eq("status", "published")
    .eq("category_id", categorySlug)
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error fetching articles by category:", error)
    return { articles: [], total: 0 }
  }
  return { articles: data || [], total: count || 0 }
}
