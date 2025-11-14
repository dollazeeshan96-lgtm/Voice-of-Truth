import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from("settings").select("*")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Settings</h1>
        <p className="text-foreground/70 mt-2">Configure your news portal</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Site Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Site Title</label>
            <input
              type="text"
              defaultValue="Voice of Truth"
              className="w-full p-2 border border-border rounded-lg bg-input"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Site Description</label>
            <textarea
              defaultValue="Quality journalism for the modern world"
              className="w-full h-24 p-2 border border-border rounded-lg bg-input"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Contact Email</label>
            <input
              type="email"
              defaultValue="hello@voiceoftruth.com"
              className="w-full p-2 border border-border rounded-lg bg-input"
            />
          </div>

          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  )
}
