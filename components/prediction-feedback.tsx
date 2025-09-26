"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { mockDogBreeds } from "@/lib/mock-data"
import type { DetailedPredictionResult } from "@/lib/prediction-engine"
import { ThumbsUp, ThumbsDown, MessageSquare, Send, CheckCircle } from "lucide-react"

interface PredictionFeedbackProps {
  prediction: DetailedPredictionResult
  onFeedbackSubmit?: (feedback: FeedbackData) => void
}

export interface FeedbackData {
  predictionId: string
  isCorrect: boolean
  actualBreedId?: number
  feedbackText?: string
  rating: number
  improvementSuggestions?: string[]
}

export function PredictionFeedback({ prediction, onFeedbackSubmit }: PredictionFeedbackProps) {
  const [isCorrect, setIsCorrect] = useState<string>("")
  const [actualBreedId, setActualBreedId] = useState<string>("")
  const [feedbackText, setFeedbackText] = useState("")
  const [rating, setRating] = useState<string>("")
  const [improvementSuggestions, setImprovementSuggestions] = useState<string[]>([])
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSuggestionToggle = (suggestion: string) => {
    setImprovementSuggestions((prev) =>
      prev.includes(suggestion) ? prev.filter((s) => s !== suggestion) : [...prev, suggestion],
    )
  }

  const handleSubmit = async () => {
    if (!isCorrect || !rating) return

    setIsSubmitting(true)

    const feedbackData: FeedbackData = {
      predictionId: prediction.id,
      isCorrect: isCorrect === "correct",
      actualBreedId: actualBreedId ? Number.parseInt(actualBreedId) : undefined,
      feedbackText: feedbackText.trim() || undefined,
      rating: Number.parseInt(rating),
      improvementSuggestions: improvementSuggestions.length > 0 ? improvementSuggestions : undefined,
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    onFeedbackSubmit?.(feedbackData)
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  if (isSubmitted) {
    return (
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="p-6 text-center">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-green-900 mb-2">Thank You for Your Feedback!</h3>
          <p className="text-sm text-green-700">
            Your feedback helps improve our AI model accuracy for future predictions.
          </p>
        </CardContent>
      </Card>
    )
  }

  const suggestions = [
    "Better lighting detection",
    "Improve mixed breed recognition",
    "More puppy/young dog training",
    "Better angle/pose handling",
    "Improve similar breed distinction",
    "Add more breed variations",
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          Prediction Feedback
        </CardTitle>
        <CardDescription>Help us improve by providing feedback on this prediction</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Accuracy Feedback */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Was this prediction correct?</Label>
          <RadioGroup value={isCorrect} onValueChange={setIsCorrect}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="correct" id="correct" />
              <Label htmlFor="correct" className="flex items-center gap-2 cursor-pointer">
                <ThumbsUp className="h-4 w-4 text-green-600" />
                Yes, this is correct
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="incorrect" id="incorrect" />
              <Label htmlFor="incorrect" className="flex items-center gap-2 cursor-pointer">
                <ThumbsDown className="h-4 w-4 text-red-600" />
                No, this is incorrect
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Actual Breed Selection */}
        {isCorrect === "incorrect" && (
          <div className="space-y-3">
            <Label className="text-sm font-medium">What is the actual breed?</Label>
            <Select value={actualBreedId} onValueChange={setActualBreedId}>
              <SelectTrigger>
                <SelectValue placeholder="Select the correct breed" />
              </SelectTrigger>
              <SelectContent>
                {mockDogBreeds.map((breed) => (
                  <SelectItem key={breed.id} value={breed.id.toString()}>
                    {breed.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <Separator />

        {/* Rating */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Overall experience rating</Label>
          <RadioGroup value={rating} onValueChange={setRating}>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={num} className="flex items-center space-x-2">
                  <RadioGroupItem value={num.toString()} id={`rating-${num}`} />
                  <Label htmlFor={`rating-${num}`} className="cursor-pointer">
                    {num} ⭐
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Improvement Suggestions */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">What could be improved? (Optional)</Label>
          <div className="grid grid-cols-2 gap-2">
            {suggestions.map((suggestion) => (
              <div key={suggestion} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={suggestion}
                  checked={improvementSuggestions.includes(suggestion)}
                  onChange={() => handleSuggestionToggle(suggestion)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor={suggestion} className="text-xs cursor-pointer">
                  {suggestion}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Comments */}
        <div className="space-y-3">
          <Label htmlFor="feedback-text" className="text-sm font-medium">
            Additional comments (Optional)
          </Label>
          <Textarea
            id="feedback-text"
            placeholder="Share any additional thoughts about this prediction..."
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            rows={3}
          />
        </div>

        {/* Submit Button */}
        <Button onClick={handleSubmit} disabled={!isCorrect || !rating || isSubmitting} className="w-full">
          {isSubmitting ? (
            "Submitting..."
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Submit Feedback
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
