"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function NewCategoryPage() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [slug, setSlug] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Generate slug from name if not provided
      const categorySlug = slug || name.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "category"
      
      // Check if a category with this name already exists
      const { data: nameCheck, error: nameCheckError } = await supabase
        .from("categories")
        .select("id")
        .eq("name", name)
      
      if (nameCheckError) {
        throw nameCheckError
      }
      
      if (nameCheck && nameCheck.length > 0) {
        throw new Error("A category with this name already exists")
      }
      
      // Check if a category with this slug already exists
      const { data: slugCheck, error: slugCheckError } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", categorySlug)
      
      if (slugCheckError) {
        throw slugCheckError
      }
      
      if (slugCheck && slugCheck.length > 0) {
        throw new Error("A category with this slug already exists")
      }

      const { error: insertError } = await supabase.from("categories").insert({
        name,
        slug: categorySlug,
        description
      })

      if (insertError) throw insertError
      router.push("/admin/categories")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while creating the category")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">New Category</h1>
        <p className="text-foreground/70 mt-2">Create a new article category</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Category Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Category name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug (Optional)</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="category-slug"
              />
              <p className="text-sm text-foreground/70">If left blank, will be auto-generated from name</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Category description"
                className="min-h-[100px]"
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4">
              <Button
                type="submit"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isLoading}
              >
                {isLoading ? "Creating..." : "Create Category"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}