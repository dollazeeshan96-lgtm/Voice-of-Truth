import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

export default async function MediaPage() {
  const supabase = await createClient()
  const { data: media } = await supabase.from("media").select("*").order("created_at", { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Media Library</h1>
        <p className="text-foreground/70 mt-2">Manage uploaded images and files</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Media</CardTitle>
        </CardHeader>
        <CardContent>
          {media && media.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {media.map((item: any) => (
                <div key={item.id} className="border border-border rounded-lg overflow-hidden">
                  <div className="bg-input h-40 flex items-center justify-center">
                    <span className="text-foreground/50">{item.file_type}</span>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold truncate">{item.alt_text}</p>
                    <p className="text-xs text-foreground/70 mt-1">{formatDate(item.created_at)}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-foreground/70 text-center py-8">No media uploaded yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
