import { NextRequest, NextResponse } from "next/server"
import { getPublishedArticles } from "@/lib/api/articles"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const limit = Number(searchParams.get("limit") || "20")
    const offset = Number(searchParams.get("offset") || "0")

    const result = await getPublishedArticles(
      Math.min(limit, 50),
      Math.max(offset, 0)
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Archive API error:", error)

    return NextResponse.json(
      {
        articles: [],
        total: 0,
        error: "Failed to load articles",
      },
      { status: 500 }
    )
  }
}