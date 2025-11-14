"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { toast } from "sonner"

export default function NewArticlePage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [status, setStatus] = useState("draft")
  const [featuredImage, setFeaturedImage] = useState<File | null>(null)
  const [featuredImagePreview, setFeaturedImagePreview] = useState<string | null>(null)
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [storageError, setStorageError] = useState<string | null>(null)
  const router = useRouter()

  // Fetch categories when component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      const supabase = createClient()
      const { data, error } = await supabase.from("categories").select("id, name").order("name")
      
      if (!error && data) {
        setCategories(data)
      }
    }
    
    fetchCategories()
  }, [])

  // Handle image preview
  useEffect(() => {
    if (featuredImage) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFeaturedImagePreview(reader.result as string)
      }
      reader.readAsDataURL(featuredImage)
    } else {
      setFeaturedImagePreview(null)
    }
  }, [featuredImage])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFeaturedImage(e.target.files[0])
      setStorageError(null) // Clear any previous storage errors
    }
  }

  const uploadImage = async (file: File) => {
    const supabase = createClient()
    
    try {
      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      
      // Try to upload directly without checking if bucket exists first
      const { data, error } = await supabase.storage.from('media').upload(fileName, file)
      
      if (error) {
        // Handle specific error cases
        if (error.message.includes('not found') || error.message.includes('Bucket')) {
          setStorageError("Storage bucket 'media' not found or inaccessible.")
          throw new Error(`Storage bucket 'media' not found or inaccessible. Please verify:
1. The bucket named 'media' exists in your Supabase Storage
2. The bucket is set as public
3. Storage policies are properly configured (run scripts/005_setup_storage.sql)
4. You are logged in as an authenticated user with proper permissions`)
        }
        throw new Error(`Failed to upload image: ${error.message}`)
      }
      
      // Get public URL
      const { data: { publicUrl } } = supabase.storage.from('media').getPublicUrl(fileName)
      
      // Save to media table
      // Get the current user ID
      const { data: { user } } = await supabase.auth.getUser()
      
      const {
        data: mediaData,
        error: mediaError
      } = await supabase.from("media").insert({
        url: publicUrl,
        alt_text: title || "Article image",
        file_type: file.type,
        file_size: file.size,
        uploaded_by: user?.id // Add the uploaded_by field to satisfy RLS policy
      }).select().single()
      
      if (mediaError) {
        throw new Error(`Failed to save media record: ${mediaError.message}`)
      }
      
      return mediaData.id
    } catch (error) {
      toast.error("Upload failed: " + (error as Error).message)
      throw error
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)
    setStorageError(null)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      // Upload featured image if provided
      let featuredImageId = null
      if (featuredImage) {
        setIsUploading(true)
        try {
          featuredImageId = await uploadImage(featuredImage)
        } catch (uploadError) {
          // If upload fails, we'll still create the article without the image
          setError("Image upload failed, creating article without image. " + (uploadError as Error).message)
          toast.error("Image upload failed, creating article without image. " + (uploadError as Error).message)
        }
        setIsUploading(false)
      }

      // Generate slug from title
      const slug = title.toLowerCase().replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "article"

      // Generate excerpt from content (first 150 characters)
      const excerpt = content.substring(0, 150) + (content.length > 150 ? "..." : "")

      const { error: insertError } = await supabase.from("articles").insert({
        title,
        slug,
        excerpt,
        content,
        category_id: categoryId,
        featured_image_id: featuredImageId,
        author_id: user.id,
        status,
        published_at: status === "published" ? new Date().toISOString() : null,
      })

      if (insertError) throw insertError
      toast.success("Article created successfully")
      router.push("/admin/articles")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred")
      setIsUploading(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">Create Article</h1>
        <p className="text-foreground/70 mt-2">Write and publish a new article</p>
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
                <SelectTrigger className="select-enhanced-trigger bg-input">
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
              <Label htmlFor="featuredImage">Featured Image (Optional)</Label>
              <Input
                id="featuredImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {featuredImagePreview && (
                <div className="mt-2">
                  <img 
                    src={featuredImagePreview} 
                    alt="Preview" 
                    className="max-w-xs max-h-40 object-cover rounded-lg"
                  />
                </div>
              )}
              {storageError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Storage Setup Required</AlertTitle>
                  <AlertDescription>
                    {storageError}
                    <p className="mt-2 font-semibold">Troubleshooting steps:</p>
                    <ol className="list-decimal list-inside mt-1 space-y-1">
                      <li>Verify the bucket named "media" exists in your Supabase Storage</li>
                      <li>Ensure the bucket is set as public</li>
                      <li>Run the storage setup script at scripts/005_setup_storage.sql</li>
                      <li>Check that you're logged in as an authenticated user</li>
                      <li>Verify your Supabase project URL and API keys in .env.local</li>
                    </ol>
                    <p className="mt-2 font-semibold">If issues persist:</p>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Check your browser's developer console for detailed error messages</li>
                      <li>Try creating a new bucket with a different name and updating the code</li>
                      <li>Contact Supabase support with your project details</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your article content here..."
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

            {error && !error.includes("Image upload failed") && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {error && error.includes("Image upload failed") && (
              <Alert variant="default" className="border-yellow-500 bg-yellow-50 text-yellow-800">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  {error} The article will be created without an image.
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-4">
              <Button
                type="submit"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isLoading}
              >
                {isUploading ? "Uploading Image..." : isLoading ? "Creating..." : "Create Article"}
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