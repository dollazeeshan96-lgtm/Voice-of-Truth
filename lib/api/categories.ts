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
  try {
    const supabase = await createServerClient()

    // First get the category ID by slug
    const { data: categoryData, error: categoryError } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .single()

    if (categoryError) {
      console.error("[v0] Error fetching category by slug:", categoryError)
      return { articles: [], total: 0 }
    }

    const categoryId = categoryData?.id
    if (!categoryId) {
      console.error("[v0] Category not found for slug:", categorySlug)
      return { articles: [], total: 0 }
    }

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
        categories (
          name,
          slug
        ),
        media (
          url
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
      return { articles: [], total: 0 }
    }
    
    // Fetch author profiles separately
    const authorIds = (data as any[])?.map((article: any) => article.author_id) || []
    let profiles: Record<string, { full_name: string }> = {}
    if (authorIds.length > 0) {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", authorIds)
      
      if (!profileError && profileData) {
        profiles = profileData.reduce((acc: Record<string, { full_name: string }>, profile: any) => {
          acc[profile.id] = profile
          return acc
        }, {})
      }
    }
    
    // Format the data to match the ArticleCardProps interface
    const formattedArticles = (data || []).map((article: any) => ({
      ...article,
      featured_image_url: article.media?.url || null,
      category: article.categories,
      author: profiles[article.author_id] || null
    }))
    
    return { articles: formattedArticles, total: count || 0 }
  } catch (err) {
    console.error("[v0] Unexpected error in getArticlesByCategory:", err)
    return { articles: [], total: 0 }
  }
}