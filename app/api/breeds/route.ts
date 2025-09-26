import { NextResponse } from "next/server"
import { mockDogBreeds } from "@/lib/mock-data"

export async function GET() {
  try {
    return NextResponse.json({
      breeds: mockDogBreeds,
      total: mockDogBreeds.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Breeds API error:", error)
    return NextResponse.json({ error: "Failed to fetch breeds" }, { status: 500 })
  }
}
