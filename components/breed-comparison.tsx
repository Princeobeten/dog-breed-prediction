"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { PredictionConfidence } from "@/lib/prediction-engine"
import { getBreedById } from "@/lib/mock-data"
import { TrendingUp, Award, Target } from "lucide-react"

interface BreedComparisonProps {
  predictions: PredictionConfidence[]
  title?: string
}

export function BreedComparison({ predictions, title = "Breed Comparison" }: BreedComparisonProps) {
  const maxConfidence = Math.max(...predictions.map((p) => p.confidence))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {predictions.map((prediction, index) => {
          const breed = getBreedById(prediction.breedId)
          const isTop = index === 0
          const confidencePercent = prediction.confidence * 100

          return (
            <div key={prediction.breedId} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isTop && <Award className="h-4 w-4 text-yellow-500" />}
                  <span className="font-medium">{prediction.breedName}</span>
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{confidencePercent.toFixed(1)}%</span>
                  {prediction.confidence === maxConfidence && <Target className="h-3 w-3 text-green-500" />}
                </div>
              </div>

              <Progress value={confidencePercent} className="h-2" />

              {breed && (
                <div className="text-xs text-muted-foreground">
                  {breed.origin} • {breed.sizeCategory} • {breed.temperament.split(",")[0]}
                </div>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
