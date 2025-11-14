import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { DeleteArticleButton } from "./delete-button"

interface Profile {
  id: string
  full_name: string
}

interface Article {
  id: string
  title: string
  slug: string
  status: string
  published_at: string
  created_at: string
  categories: {
    name: string
  } | null
  author_id: string
}

export default async function ArticlesPage() {
  const supabase = await createClient()
  
  // First get the current user and their role
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()
  }
  
  // Get all articles (without joining profiles directly due to foreign key issues)
  const { data: articlesData, error } = await supabase
    .from("articles")
    .select(
      `
      id,
      title,
      slug,
      status,
      published_at,
      created_at,
      categories(name),
      author_id
      `,
    )
    .order("created_at", { ascending: false })
  
  const articles = articlesData as Article[] | null;
  
  // If we have articles, fetch author names separately
  let authors: Record<string, { full_name: string }> = {}
  if (articles && articles.length > 0) {
    const authorIds = articles.map((article: Article) => article.author_id)
    const { data: authorData, error: authorError } = await supabase
      .from("profiles")
      .select("id, full_name")
      .in("id", authorIds)
    
    if (!authorError && authorData) {
      authors = authorData.reduce((acc: Record<string, Profile>, profile: Profile) => {
        acc[profile.id] = profile
        return acc
      }, {} as Record<string, Profile>)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-serif font-bold">All Articles</h1>
          <p className="text-foreground/70 mt-2">Manage all published and draft articles</p>
        </div>
        <Link href="/admin/articles/new">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">New Article</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Articles Management</CardTitle>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="text-red-500 mb-4">
              Error loading articles: {error.message}
            </div>
          )}
          
          {articles && articles.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Title</th>
                    <th className="text-left py-3 px-4 font-semibold">Author</th>
                    <th className="text-left py-3 px-4 font-semibold">Category</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                    <th className="text-left py-3 px-4 font-semibold">Published</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((article: Article) => (
                    <tr key={article.id} className="border-b border-border hover:bg-input transition-colors">
                      <td className="py-3 px-4">{article.title}</td>
                      <td className="py-3 px-4">{authors[article.author_id]?.full_name || 'Unknown'}</td>
                      <td className="py-3 px-4">{article.categories?.name || 'Uncategorized'}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            article.status === "published"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {article.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">{article.published_at ? formatDate(article.published_at) : "-"}</td>
                      <td className="py-3 px-4 flex gap-2">
                        <Link href={`/admin/articles/${article.id}`}>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                        <DeleteArticleButton articleId={article.id} articleTitle={article.title} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-foreground/70 text-center py-8">No articles found.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}