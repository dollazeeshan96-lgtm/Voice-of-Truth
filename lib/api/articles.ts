import { createClient as createServerClient } from "@/lib/supabase/server"

interface ArticleData {
  id: string
  title: string
  slug: string
  excerpt: string
  featured_image_id: string | null
  category_id: string
  author_id: string
  published_at: string
  view_count: number
  created_at: string
  categories: {
    name: string
    slug: string
  } | null
  media: {
    url: string
  } | null
}

interface FormattedArticle {
  id: string
  title: string
  slug: string
  excerpt: string
  featured_image_id: string | null
  featured_image_url: string | null
  category_id: string
  author_id: string
  published_at: string
  view_count: number
  created_at: string
  category: {
    name: string
    slug: string
  } | null
  author: {
    full_name: string
  } | null
}

export async function getPublishedArticles(limit = 10, offset = 0) {
  try {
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
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      console.error("[v0] Error fetching articles:", error)
      console.error("[v0] Error details:", JSON.stringify(error, null, 2))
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
    console.error("[v0] Unexpected error in getPublishedArticles:", err)
    return { articles: [], total: 0 }
  }
}

export async function getArticleBySlug(slug: string) {
  try {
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
        categories (
          name,
          slug
        ),
        media (
          url
        )
        `,
      )
      .eq("slug", slug)
      .eq("status", "published")
      .single()

    if (error) {
      console.error("[v0] Error fetching article:", error)
      console.error("[v0] Error details:", JSON.stringify(error, null, 2))
      return null
    }
    
    // Fetch author profile separately
    let author = null
    if (data?.author_id) {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", data.author_id)
        .single()
      
      if (!profileError && profileData) {
        author = profileData
      }
    }
    
    // Format the data to match the ArticleCardProps interface
    if (data) {
      return {
        ...data,
        featured_image_url: data.media?.url || null,
        category: data.categories,
        author: author
      }
    }
    
    return data
  } catch (err) {
    console.error("[v0] Unexpected error in getArticleBySlug:", err)
    return null
  }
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
      console.error("[v0] Error details:", JSON.stringify(categoryError, null, 2))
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
      console.error("[v0] Error details:", JSON.stringify(error, null, 2))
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

export async function searchArticles(query: string, limit = 10, offset = 0) {
  try {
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
      .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      console.error("[v0] Error searching articles:", error)
      console.error("[v0] Error details:", JSON.stringify(error, null, 2))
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
    console.error("[v0] Unexpected error in searchArticles:", err)
    return { articles: [], total: 0 }
  }
}

export async function incrementArticleViews(articleId: string) {
  try {
    const supabase = await createServerClient()

    // First, get the current view count
    const { data, error: selectError } = await supabase
      .from("articles")
      .select("view_count")
      .eq("id", articleId)
      .single()

    if (selectError) {
      console.error("[v0] Error fetching article for view increment:", selectError)
      console.error("[v0] Error details:", JSON.stringify(selectError, null, 2))
      return
    }

    // Then update with incremented count
    const { error: updateError } = await supabase
      .from("articles")
      .update({ view_count: (data.view_count || 0) + 1 })
      .eq("id", articleId)

    if (updateError) {
      console.error("[v0] Error incrementing views:", updateError)
      console.error("[v0] Error details:", JSON.stringify(updateError, null, 2))
    }
  } catch (err) {
    console.error("[v0] Unexpected error in incrementArticleViews:", err)
  }
}