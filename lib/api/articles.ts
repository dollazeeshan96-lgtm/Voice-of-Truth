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
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error fetching articles:", error)

    return {
      articles: [],
      total: 0,
    }
  }

  const articles = (data || []).map((article: any) => ({
    ...article,

    image_url: article.image?.url || null,

    image_alt:
      article.image?.alt_text ||
      article.title ||
      "Article image",

    category: article.category || null,

    author: null,
  }))

  return {
    articles,
    total: count || 0,
  }
}


/**
 * Get a single published article by its slug.
 */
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
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle()

  if (error) {
    console.error("[v0] Error fetching article:", error)

    return null
  }

  if (!data) {
    return null
  }

  return {
    ...data,

    image_url: (data as any).image?.url || null,

    image_alt:
      (data as any).image?.alt_text ||
      (data as any).title ||
      "Article image",

    category: (data as any).category || null,

    author: null,

    article_tags: [],
  }
}


/**
 * Get published articles belonging to a category UUID.
 */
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
    console.error(
      "[v0] Error fetching articles by category:",
      error,
    )

    return {
      articles: [],
      total: 0,
    }
  }

  const articles = (data || []).map((article: any) => ({
    ...article,

    image_url: article.image?.url || null,

    image_alt:
      article.image?.alt_text ||
      article.title ||
      "Article image",

    category: article.category || null,

    author: null,
  }))

  return {
    articles,
    total: count || 0,
  }
}


/**
 * Search published articles.
 */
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
    .or(
      `title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`,
    )
    .order("published_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("[v0] Error searching articles:", error)

    return {
      articles: [],
      total: 0,
    }
  }

  const articles = (data || []).map((article: any) => ({
    ...article,

    image_url: article.image?.url || null,

    image_alt:
      article.image?.alt_text ||
      article.title ||
      "Article image",

    category: article.category || null,

    author: null,
  }))

  return {
    articles,
    total: count || 0,
  }
}


/**
 * Increment article view count.
 */
export async function incrementArticleViews(articleId: string) {
  const supabase = await createServerClient()

  const { error } = await supabase.rpc("increment_views", {
    article_id: articleId,
  })

  if (error) {
    console.error(
      "[v0] Error incrementing views:",
      error,
    )
  }
}