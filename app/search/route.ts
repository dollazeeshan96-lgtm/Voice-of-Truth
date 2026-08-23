import { NextRequest, NextResponse } from "next/server"
import { searchArticles } from "@/lib/api/articles"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const query = searchParams.get("q") || ""
    const limit = Number(searchParams.get("limit") || "20")
    const offset = Number(searchParams.get("offset") || "0")

    if (!query.trim()) {
      return NextResponse.json({
        articles: [],
        total: 0,
      })
    }

    const result = await searchArticles(
      query.trim(),
      Math.min(limit, 50),
      Math.max(offset, 0)
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Search API error:", error)

    return NextResponse.json(
      {
        articles: [],
        total: 0,
        error: "Failed to search articles",
      },
      { status: 500 }
    )
  }
}