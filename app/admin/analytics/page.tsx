import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  const { data: analytics } = await supabase
    .from("analytics")
    .select(
      `
      id,
      event_type,
      created_at,
      articles(title)
      `,
    )
    .order("created_at", { ascending: false })
    .limit(50)

  const eventCounts = {
    view: analytics?.filter((a: any) => a.event_type === "view").length || 0,
    share: analytics?.filter((a: any) => a.event_type === "share").length || 0,
    comment: analytics?.filter((a: any) => a.event_type === "comment").length || 0,
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Analytics</h1>
        <p className="text-foreground/70 mt-2">Track article performance and user engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventCounts.view}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Shares</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventCounts.share}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Comments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{eventCounts.comment}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {analytics && analytics.length > 0 ? (
            <div className="space-y-3">
              {analytics.slice(0, 20).map((event: any) => (
                <div key={event.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-semibold text-sm">{event.articles?.title}</p>
                    <p className="text-xs text-foreground/70">{event.event_type}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-foreground/70 text-center py-8">No analytics data yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
