import { type NextRequest, NextResponse } from "next/server"

export interface FeedbackSubmission {
  predictionId: string
  isCorrect: boolean
  actualBreedId?: number
  feedbackText?: string
  rating: number
  improvementSuggestions?: string[]
  timestamp: string
}

// Mock feedback storage (in a real app, this would be a database)
const feedbackStorage: FeedbackSubmission[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.predictionId || typeof body.isCorrect !== "boolean" || !body.rating) {
      return NextResponse.json({ error: "Missing required fields: predictionId, isCorrect, rating" }, { status: 400 })
    }

    // Validate rating range
    if (body.rating < 1 || body.rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 })
    }

    const feedback: FeedbackSubmission = {
      predictionId: body.predictionId,
      isCorrect: body.isCorrect,
      actualBreedId: body.actualBreedId,
      feedbackText: body.feedbackText,
      rating: body.rating,
      improvementSuggestions: body.improvementSuggestions,
      timestamp: new Date().toISOString(),
    }

    // Store feedback (in real app, save to database)
    feedbackStorage.push(feedback)

    return NextResponse.json({
      success: true,
      message: "Feedback submitted successfully",
      feedbackId: `fb_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    })
  } catch (error) {
    console.error("Feedback API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET() {
  try {
    // Calculate basic statistics
    const totalFeedback = feedbackStorage.length
    const correctPredictions = feedbackStorage.filter((f) => f.isCorrect).length
    const accuracyRate = totalFeedback > 0 ? (correctPredictions / totalFeedback) * 100 : 0
    const averageRating = totalFeedback > 0 ? feedbackStorage.reduce((sum, f) => sum + f.rating, 0) / totalFeedback : 0

    // Count improvement suggestions
    const suggestionCounts: Record<string, number> = {}
    feedbackStorage.forEach((feedback) => {
      feedback.improvementSuggestions?.forEach((suggestion) => {
        suggestionCounts[suggestion] = (suggestionCounts[suggestion] || 0) + 1
      })
    })

    const topSuggestions = Object.entries(suggestionCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([suggestion, count]) => ({ suggestion, count }))

    return NextResponse.json({
      totalFeedback,
      accuracyRate: Math.round(accuracyRate * 10) / 10,
      averageRating: Math.round(averageRating * 10) / 10,
      topSuggestions,
      recentFeedback: feedbackStorage.slice(-10).reverse(),
    })
  } catch (error) {
    console.error("Feedback stats API error:", error)
    return NextResponse.json({ error: "Failed to fetch feedback statistics" }, { status: 500 })
  }
}
