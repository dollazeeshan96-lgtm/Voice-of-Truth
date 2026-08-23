import { createClient as createServerClient } from "@/lib/supabase/server"

export async function getPublishedArticles(limit = 10, offset = 0) {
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
      created_at,
      category:categories (
        name,
        slug
      ),
      author:profiles (
        full_name
      )
      `,
      { count: "exact" },
    )
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error fetching articles:", error)
    return { articles: [], total: 0 }
  }

  return { articles: data || [], total: count || 0 }
}

export async function getArticleBySlug(slug: string) {
  const supabase = await createServerClient()

  const { data, error } = await supabase
    .from("articles")
    .select(
      `
      id,
      title,
      slug,
      content,
      excerpt,
      featured_image_id,
      category_id,
      author_id,
      published_at,
      view_count,
      created_at,
      updated_at,
      category:categories (
        name,
        slug
      ),
      author:profiles (
        full_name
      )
      `,
    )
    .eq("slug", slug)
    .eq("status", "published")
    .single()

  if (error) {
    console.error("[v0] Error fetching article:", error)
    return null
  }

  return data
}

export async function getArticlesByCategory(
  categorySlug: string,
  limit = 10,
  offset = 0,
) {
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
      created_at,
      category:categories (
        name,
        slug
      ),
      author:profiles (
        full_name
      )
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

export async function searchArticles(
  query: string,
  limit = 10,
  offset = 0,
) {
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
      created_at,
      category:categories (
        name,
        slug
      ),
      author:profiles (
        full_name
      )
      `,
      { count: "exact" },
    )
    .eq("status", "published")
    .or(
      `title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`,
    )
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error searching articles:", error)
    return { articles: [], total: 0 }
  }

  return { articles: data || [], total: count || 0 }
}

export async function incrementArticleViews(articleId: string) {
  const supabase = await createServerClient()

  const { error } = await supabase
    .from("articles")
    .update({
      view_count: supabase.rpc("increment_views", {
        article_id: articleId,
      }),
    })
    .eq("id", articleId)

  if (error) {
    console.error("[v0] Error incrementing views:", error)
  }
}