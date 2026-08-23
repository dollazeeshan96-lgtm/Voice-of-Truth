"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter, useParams } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function EditCategoryPage() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [slug, setSlug] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const router = useRouter()
  const { id } = useParams()
  const supabase = createClient()

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const { data, error } = await supabase.from("categories").select("*").eq("id", id).single()
        
        if (error) throw error
        if (!data) throw new Error("Category not found")
        
        setName(data.name)
        setDescription(data.description || "")
        setSlug(data.slug)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred while fetching the category")
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchCategory()
    }
  }, [id, supabase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setError(null)

    try {
      // Check if another category already has this name
      const { data: nameCheck, error: nameCheckError } = await supabase
        .from("categories")
        .select("id")
        .neq("id", id) // Not the current category
        .eq("name", name)
      
      if (nameCheckError) {
        throw nameCheckError
      }
      
      if (nameCheck && nameCheck.length > 0) {
        throw new Error("A category with this name already exists")
      }
      
      // Check if another category already has this slug
      const { data: slugCheck, error: slugCheckError } = await supabase
        .from("categories")
        .select("id")
        .neq("id", id) // Not the current category
        .eq("slug", slug)
      
      if (slugCheckError) {
        throw slugCheckError
      }
      
      if (slugCheck && slugCheck.length > 0) {
        throw new Error("A category with this slug already exists")
      }
      
      const { error: updateError } = await supabase.from("categories").update({
        name,
        slug,
        description
      }).eq("id", id)

      if (updateError) throw updateError
      router.push("/admin/categories")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while updating the category")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    setError(null)

    try {
      // Check if there are articles in this category
      const { count, error: countError } = await supabase.from("articles").select("*", { count: "exact" }).eq("category_id", id)
      
      if (countError) throw countError
      
      if (count && count > 0) {
        throw new Error(`Cannot delete category with ${count} articles. Please move or delete articles first.`)
      }
      
      const { error: deleteError } = await supabase.from("categories").delete().eq("id", id)
      
      if (deleteError) throw deleteError
      router.push("/admin/categories")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while deleting the category")
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl space-y-8">
        <div>
          <h1 className="text-4xl font-serif font-bold">Edit Category</h1>
          <p className="text-foreground/70 mt-2">Loading category details...</p>
        </div>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Edit Category</h1>
        <p className="text-foreground/70 mt-2">Modify category details</p>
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
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="category-slug"
                required
              />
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

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
              <Button 
                type="button" 
                variant="destructive" 
                onClick={() => setShowDeleteDialog(true)}
                className="w-full sm:w-auto"
              >
                Delete Category
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Category</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this category? This action cannot be undone.
              Any articles in this category will need to be moved or deleted first.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}