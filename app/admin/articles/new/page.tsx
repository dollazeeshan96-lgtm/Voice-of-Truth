"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

type Category = {
  id: string
  name: string
  slug: string
  description: string | null
}

export default function NewArticlePage() {
  const router = useRouter()

  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [content, setContent] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [status, setStatus] = useState("draft")

  const [categories, setCategories] = useState<Category[]>([])
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadCategories = async () => {
      const supabase = createClient()

      try {
        const { data, error } = await supabase
          .from("categories")
          .select("id, name, slug, description")
          .order("name", { ascending: true })

        if (error) {
          throw error
        }

        setCategories(data || [])
      } catch (err) {
        console.error("[admin] Error loading categories:", err)

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load categories",
        )
      } finally {
        setIsLoadingCategories(false)
      }
    }

    loadCategories()
  }, [])

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0] || null

    setImageFile(file)

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    if (file) {
      setImagePreview(URL.createObjectURL(file))
    } else {
      setImagePreview(null)
    }
  }

  const createSlug = (value: string) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
  }

  const handleTitleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value

    setTitle(value)

    if (!slug) {
      setSlug(createSlug(value))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const supabase = createClient()

    setIsLoading(true)
    setError(null)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        throw new Error("You are not authenticated.")
      }

      if (!categoryId) {
        throw new Error("Please select a category.")
      }

      if (!title.trim()) {
        throw new Error("Please enter an article title.")
      }

      if (!content.trim()) {
        throw new Error("Please enter article content.")
      }

      let featuredImageId: string | null = null

      /*
       * Upload featured image if one was selected.
       */
      if (imageFile) {
        const fileExtension =
          imageFile.name.split(".").pop()?.toLowerCase() || "jpg"

        const safeName = imageFile.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[^a-zA-Z0-9-_]/g, "-")
          .toLowerCase()

        const filePath =
          `${user.id}/${Date.now()}-${safeName}.${fileExtension}`

        const { error: uploadError } = await supabase.storage
          .from("media")
          .upload(filePath, imageFile, {
            cacheControl: "3600",
            upsert: false,
            contentType: imageFile.type,
          })

        if (uploadError) {
          throw new Error(
            `Image upload failed: ${uploadError.message}`,
          )
        }

        const { data: publicUrlData } = supabase.storage
          .from("media")
          .getPublicUrl(filePath)

        const imageUrl = publicUrlData.publicUrl

        const { data: media, error: mediaError } = await supabase
          .from("media")
          .insert({
            url: imageUrl,
            alt_text: title,
            file_type: imageFile.type,
            file_size: imageFile.size,
            uploaded_by: user.id,
          })
          .select("id")
          .single()

        if (mediaError) {
          throw new Error(
            `Could not save image information: ${mediaError.message}`,
          )
        }

        featuredImageId = media.id
      }

      /*
       * Create article.
       */
      const finalSlug = slug.trim() || createSlug(title)

      const { error: insertError } = await supabase
        .from("articles")
        .insert({
          title: title.trim(),
          slug: finalSlug,
          excerpt: excerpt.trim(),
          content: content.trim(),
          category_id: categoryId,
          author_id: user.id,
          featured_image_id: featuredImageId,
          status,
          published_at:
            status === "published"
              ? new Date().toISOString()
              : null,
        })

      if (insertError) {
        throw new Error(
          `Could not create article: ${insertError.message}`,
        )
      }

      router.push("/admin/articles")
      router.refresh()
    } catch (err: unknown) {
      console.error("[admin] Error creating article:", err)

      setError(
        err instanceof Error
          ? err.message
          : "An error occurred while creating the article.",
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-4xl font-serif font-bold">
          Create Article
        </h1>

        <p className="text-foreground/70 mt-2">
          Write and publish a new article
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Article Details</CardTitle>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">
                Title
              </Label>

              <Input
                id="title"
                value={title}
                onChange={handleTitleChange}
                placeholder="Article title"
                required
              />
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <Label htmlFor="slug">
                Slug
              </Label>

              <Input
                id="slug"
                value={slug}
                onChange={(e) =>
                  setSlug(createSlug(e.target.value))
                }
                placeholder="article-slug"
              />

              <p className="text-xs text-foreground/60">
                URL: /articles/{slug || "article-slug"}
              </p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">
                Category
              </Label>

              <select
                id="category"
                value={categoryId}
                onChange={(e) =>
                  setCategoryId(e.target.value)
                }
                disabled={isLoadingCategories}
                required
                className="w-full p-3 border border-border rounded-lg bg-input"
              >
                <option value="">
                  {isLoadingCategories
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {categories.map((category) => (
                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {category.name}
                  </option>
                ))}
              </select>

              {!isLoadingCategories &&
                categories.length === 0 && (
                  <p className="text-sm text-destructive">
                    No categories found.
                  </p>
                )}
            </div>

            {/* Featured Image */}
            <div className="space-y-3">
              <Label htmlFor="featured-image">
                Featured Image
              </Label>

              <Input
                id="featured-image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
              />

              <p className="text-xs text-foreground/60">
                JPG, PNG, WEBP or GIF.
              </p>

              {imagePreview && (
                <div className="mt-4 overflow-hidden rounded-lg border border-border">
                  <img
                    src={imagePreview}
                    alt="Featured image preview"
                    className="w-full max-h-96 object-cover"
                  />
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div className="space-y-2">
              <Label htmlFor="excerpt">
                Excerpt
              </Label>

              <textarea
                id="excerpt"
                value={excerpt}
                onChange={(e) =>
                  setExcerpt(e.target.value)
                }
                placeholder="Brief summary of the article"
                className="w-full min-h-24 p-3 border border-border rounded-lg bg-input"
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="content">
                Content
              </Label>

              <textarea
                id="content"
                value={content}
                onChange={(e) =>
                  setContent(e.target.value)
                }
                placeholder="Article content"
                className="w-full h-64 p-3 border border-border rounded-lg bg-input"
                required
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status">
                Status
              </Label>

              <select
                id="status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
                className="w-full p-3 border border-border rounded-lg bg-input"
              >
                <option value="draft">
                  Draft
                </option>

                <option value="published">
                  Published
                </option>
              </select>
            </div>

            {/* Error */}
            {error && (
              <div className="p-4 border border-destructive/30 bg-destructive/10 rounded-lg">
                <p className="text-sm text-destructive">
                  {error}
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              <Button
                type="submit"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={
                  isLoading ||
                  isLoadingCategories ||
                  !categoryId
                }
              >
                {isLoading
                  ? "Creating..."
                  : "Create Article"}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
