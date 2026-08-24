import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Users, Eye } from "lucide-react"

export default async function AdminDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  const [
    articlesResult,
    usersResult,
    analyticsResult,
  ] = await Promise.all([
    supabase
      .from("articles")
      .select("id", { count: "exact" })
      .eq("status", "published"),

    supabase
      .from("profiles")
      .select("id", { count: "exact" }),

    supabase
      .from("analytics")
      .select("id", { count: "exact" }),
  ])

  const stats = [
    {
      title: "Published Articles",
      value: articlesResult.count || 0,
      icon: FileText,
      color: "text-accent",
    },
    {
      title: "Total Users",
      value: usersResult.count || 0,
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Total Views",
      value: analyticsResult.count || 0,
      icon: Eye,
      color: "text-green-500",
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">
          Dashboard
        </h1>

        <p className="text-foreground/70 mt-2">
          Welcome to the Voice of Truth admin panel
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>

                <Icon
                  className={`w-4 h-4 ${stat.color}`}
                />
              </CardHeader>

              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <a
            href="/admin/articles/new"
            className="block px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
          >
            Create New Article
          </a>

          <a
            href="/admin/categories"
            className="block px-4 py-2 border border-border rounded-lg hover:bg-input transition-colors"
          >
            Manage Categories
          </a>

          <a
            href="/admin/media"
            className="block px-4 py-2 border border-border rounded-lg hover:bg-input transition-colors"
          >
            Upload Media
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
