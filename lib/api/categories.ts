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
    .maybeSingle()

  if (error) {
    console.error("[v0] Error fetching category:", error)
    return null
  }

  return data
}

export async function getArticlesByCategory(
  categoryId: string,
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
      updated_at,
      category:categories (
        id,
        name,
        slug,
        description
      ),
      image:media (
        id,
        url,
        alt_text,
        file_type
      )
      `,
      { count: "exact" },
    )
    .eq("status", "published")
    .eq("category_id", categoryId)
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error fetching articles by category:", error)

    return {
      articles: [],
      total: 0,
    }
  }

  const articles = (data || []).map((article: any) => ({
    ...article,
    image_url: article.image?.url || null,
    image_alt: article.image?.alt_text || article.title || "Article image",
    category: article.category || null,
    author: null,
  }))

  return {
    articles,
    total: count || 0,
  }
}
