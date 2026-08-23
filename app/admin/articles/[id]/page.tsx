"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useParams } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { toast } from "sonner"

export default function EditArticlePage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [status, setStatus] = useState("draft")
  const [featuredImage, setFeaturedImage] = useState<File | null>(null)
  const [featuredImagePreview, setFeaturedImagePreview] = useState<string | null>(null)
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null)
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const router = useRouter()
  const { id } = useParams()
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        const { data: categoriesData, error: categoriesError } = await supabase.from("categories").select("id, name").order("name")
        if (categoriesError) throw categoriesError
        setCategories(categoriesData || [])

        // Fetch article
        const { data: articleData, error: articleError } = await supabase
          .from("articles")
          .select(`
            id,
            title,
            content,
            excerpt,
            status,
            category_id,
            featured_image_id,
            media(url)
          `)
          .eq("id", id)
          .single()

        if (articleError) throw articleError
        if (!articleData) throw new Error("Article not found")

        setTitle(articleData.title)
        setContent(articleData.content)
        setExcerpt(articleData.excerpt || "")
        setStatus(articleData.status)
        setCategoryId(articleData.category_id)
        if (articleData.media && articleData.media.length > 0) {
          setExistingImageUrl(articleData.media[0].url)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred while fetching the article")
        toast.error("Failed to load article. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchData()
    }
  }, [id, supabase])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0])
      setExistingImageUrl(null) // Remove existing image if new one is selected
      const reader = new FileReader()
      reader.onloadend = () => {
        setFeaturedImagePreview(reader.result as string)
      }
      reader.readAsDataURL(e.target.files[0])
    }
  }

  const uploadImage = async (file: File) => {
    try {
      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      
      const { data, error } = await supabase.storage.from('media').upload(fileName, file)
      
      if (error) throw new Error(`Failed to upload image: ${error.message}`)
      
      // Get public URL
      const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(fileName)
      
      // Save to media table
      const {
        data: mediaData,
        error: mediaError
      } = await supabase.from("media").insert({
        url: publicUrl,
        alt_text: title || "Article image",
        file_type: file.type,
        file_size: file.size,
        uploaded_by: (await supabase.auth.getUser()).data.user?.id
      }).select().single()
      
      if (mediaError) throw new Error(`Failed to save media record: ${mediaError.message}`)
      
      return mediaData.id
    } catch (error) {
      throw error
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setError(null)

    try {
      let featuredImageId = null
      
      // Upload new image if provided
      if (featuredImage) {
        featuredImageId = await uploadImage(featuredImage)
      } else if (existingImageUrl) {
        // Keep existing image
        const { data: mediaData, error: mediaError } = await supabase
          .from("media")
          .select("id")
          .eq("url", existingImageUrl)
          .single()
        
        if (!mediaError && mediaData) {
          featuredImageId = mediaData.id
        }
      }

      // Update article
      const { error: updateError } = await supabase.from("articles").update({
        title,
        content,
        excerpt,
        category_id: categoryId,
        featured_image_id: featuredImageId,
        status,
        published_at: status === "published" && !existingImageUrl ? new Date().toISOString() : undefined
      }).eq("id", id)

      if (updateError) throw updateError
      toast.success("Article updated successfully")
      router.push("/admin/articles")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while updating the article")
      toast.error("Failed to update article. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    setError(null)

    try {
      const { error: deleteError } = await supabase.from("articles").delete().eq("id", id)
      
      if (deleteError) throw deleteError
      toast.success("Article deleted successfully")
      router.push("/admin/articles")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while deleting the article")
      toast.error("Failed to delete article. Please try again.")
      setIsDeleting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl space-y-8">
        <div>
          <h1 className="text-4xl font-serif font-bold">Edit Article</h1>
          <p className="text-foreground/70 mt-2">Loading article details...</p>
        </div>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Edit Article</h1>
        <p className="text-foreground/70 mt-2">Modify your article</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Article Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Article title"
                required
                className="placeholder-enhanced"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="categoryId">Category</Label>
              <Select value={categoryId} onValueChange={setCategoryId} required>
                <SelectTrigger className="select-enhanced-trigger">
                  <SelectValue placeholder="Select a category" className="select-enhanced-placeholder" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id} className="select-enhanced">
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="featuredImage">Featured Image</Label>
              <Input
                id="featuredImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {(existingImageUrl || featuredImagePreview) && (
                <div className="mt-2">
                  <img 
                    src={featuredImagePreview || existingImageUrl || ""} 
                    alt="Preview" 
                    className="max-w-xs max-h-40 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary of the article"
                className="min-h-[100px] placeholder-enhanced"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Article content"
                className="min-h-[300px] placeholder-enhanced"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="select-enhanced-trigger">
                  <SelectValue className="select-enhanced-value" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft" className="select-enhanced">Draft</SelectItem>
                  <SelectItem value="published" className="select-enhanced">Published</SelectItem>
                </SelectContent>
              </Select>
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
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button 
                type="button" 
                variant="destructive" 
                onClick={() => setShowDeleteDialog(true)}
                className="ml-auto"
              >
                Delete Article
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Article</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this article? This action cannot be undone.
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