import { type NextRequest, NextResponse } from "next/server"
import { getBreedById } from "@/lib/mock-data"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const breedId = Number.parseInt(params.id)

    if (isNaN(breedId)) {
      return NextResponse.json({ error: "Invalid breed ID" }, { status: 400 })
    }

    const breed = getBreedById(breedId)

    if (!breed) {
      return NextResponse.json({ error: "Breed not found" }, { status: 404 })
    }

    return NextResponse.json(breed)
  } catch (error) {
    console.error("Breed API error:", error)
    return NextResponse.json({ error: "Failed to fetch breed details" }, { status: 500 })
  }
}
