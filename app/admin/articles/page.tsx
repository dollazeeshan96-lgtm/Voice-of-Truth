import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { formatDate } from "@/lib/utils"

export default async function ArticlesPage() {
  const supabase = await createClient()

  const { data: articles, error } = await supabase
    .from("articles")
    .select(`
      id,
      title,
      slug,
      status,
      published_at,
      created_at,
      category:categories (
        id,
        name,
        slug
      )
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[admin] Error fetching articles:", error)
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-serif font-bold">Articles</h1>
          <p className="text-foreground/70 mt-2">
            Manage your published and draft articles
          </p>
        </div>

        <Link href="/admin/articles/new">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            New Article
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Articles</CardTitle>
        </CardHeader>

        <CardContent>
          {articles && articles.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">
                      Title
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Category
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Published
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {articles.map((article: any) => (
                    <tr
                      key={article.id}
                      className="border-b border-border hover:bg-input transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium">
                          {article.title}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        {article.category?.name || "Uncategorized"}
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            article.status === "published"
                              ? "bg-green-100 text-green-800"
                              : article.status === "archived"
                                ? "bg-gray-100 text-gray-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {article.status}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        {article.published_at
                          ? formatDate(article.published_at)
                          : "-"}
                      </td>

                      <td className="py-3 px-4">
                        <Link href={`/admin/articles/${article.id}`}>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-foreground/70">
                No articles found.
              </p>

              {error && (
                <p className="text-sm text-destructive mt-2">
                  Unable to load articles. Check the server console.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
