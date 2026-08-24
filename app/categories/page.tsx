import { getCategories } from "@/lib/api/categories"
import Link from "next/link"

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12">
          Explore Categories
        </h1>

        {categories.length === 0 ? (
          <p>No categories found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="p-8 border border-border rounded-lg hover:border-accent hover:bg-input transition-all"
              >
                <h2 className="text-2xl font-serif font-bold mb-3">
                  {category.name}
                </h2>

                <p className="text-foreground/70 mb-4">
                  {category.description}
                </p>

                <p className="text-sm text-accent">
                  /categories/{category.slug}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
