import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function CategoriesPage() {
  const supabase = await createClient()
  const { data: categories } = await supabase.from("categories").select("*").order("name")

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-serif font-bold">Categories</h1>
          <p className="text-foreground/70 mt-2">Manage article categories</p>
        </div>
        <Link href="/admin/categories/new">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">New Category</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Categories</CardTitle>
        </CardHeader>
        <CardContent>
          {categories && categories.length > 0 ? (
            <div className="space-y-3">
              {categories.map((category: any) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div>
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-sm text-foreground/70">{category.description}</p>
                  </div>
                  <Link href={`/admin/categories/${category.id}`}>
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-foreground/70 text-center py-8">No categories yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
