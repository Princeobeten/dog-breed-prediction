"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { PredictionFeedback, type FeedbackData } from "@/components/prediction-feedback"
import type { DetailedPredictionResult } from "@/lib/prediction-engine"
import { getBreedById } from "@/lib/mock-data"
import { Clock, Star, Eye, Zap, Award } from "lucide-react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface DetailedPredictionResultsProps {
  prediction: DetailedPredictionResult
}

export function DetailedPredictionResults({ prediction }: DetailedPredictionResultsProps) {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)
  const primaryBreed = getBreedById(prediction.primaryPrediction.breedId)

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case "excellent":
        return "text-green-600"
      case "good":
        return "text-blue-600"
      case "fair":
        return "text-yellow-600"
      case "poor":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const handleFeedbackSubmit = async (feedbackData: FeedbackData) => {
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(feedbackData),
      })

      if (response.ok) {
        setFeedbackSubmitted(true)
        console.log("Feedback submitted successfully")
      } else {
        console.error("Failed to submit feedback")
      }
    } catch (error) {
      console.error("Error submitting feedback:", error)
    }
  }

  return (
    <Tabs defaultValue="results" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="results">Results</TabsTrigger>
        <TabsTrigger value="feedback">Feedback</TabsTrigger>
      </TabsList>

      <TabsContent value="results" className="space-y-6 mt-6">
        {/* Primary Prediction */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Award className="h-6 w-6 text-primary" />
                  {primaryBreed?.name}
                </CardTitle>
                <CardDescription>
                  Primary prediction • {primaryBreed?.origin} • {primaryBreed?.sizeCategory}
                </CardDescription>
              </div>
              <Badge variant="default" className="text-lg px-4 py-2">
                {(prediction.primaryPrediction.confidence * 100).toFixed(1)}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed">{primaryBreed?.description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Temperament:</span>
                <p className="text-muted-foreground">{primaryBreed?.temperament}</p>
              </div>
              <div>
                <span className="font-medium">Life Span:</span>
                <p className="text-muted-foreground">{primaryBreed?.lifeSpan}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alternative Predictions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Alternative Predictions
            </CardTitle>
            <CardDescription>Other possible breeds identified by the AI model</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {prediction.alternativePredictions.map((alt, index) => {
              const breed = getBreedById(alt.breedId)
              return (
                <div key={alt.breedId} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{alt.breedName}</span>
                      <Badge variant="outline" className="text-xs">
                        #{index + 2}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{breed?.origin}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm">{(alt.confidence * 100).toFixed(1)}%</div>
                    <Progress value={alt.confidence * 100} className="w-20 h-2 mt-1" />
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Image Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Image Analysis
            </CardTitle>
            <CardDescription>Technical details about the uploaded image</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm font-medium">Image Quality:</span>
                <p className={`text-sm capitalize ${getQualityColor(prediction.imageAnalysis.imageQuality)}`}>
                  {prediction.imageAnalysis.imageQuality}
                </p>
              </div>
              <div>
                <span className="text-sm font-medium">Analysis Confidence:</span>
                <p className="text-sm">{(prediction.imageAnalysis.confidence * 100).toFixed(1)}%</p>
              </div>
            </div>

            <Separator />

            <div>
              <span className="text-sm font-medium mb-2 block">Detected Features:</span>
              <div className="flex flex-wrap gap-2">
                {prediction.imageAnalysis.detectedFeatures.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Details */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {prediction.processingTime}ms
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  {prediction.modelVersion}
                </div>
              </div>
              <div>ID: {prediction.id.slice(-8)}</div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="feedback" className="mt-6">
        <PredictionFeedback prediction={prediction} onFeedbackSubmit={handleFeedbackSubmit} />
      </TabsContent>
    </Tabs>
  )
}
