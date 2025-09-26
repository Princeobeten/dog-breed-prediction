"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { DetailedPredictionResult } from "@/lib/prediction-engine"
import { getBreedById } from "@/lib/mock-data"
import { Clock, Eye } from "lucide-react"
import { useState } from "react"

interface PredictionHistoryProps {
  predictions: DetailedPredictionResult[]
}

export function PredictionHistory({ predictions }: PredictionHistoryProps) {
  const [selectedPrediction, setSelectedPrediction] = useState<DetailedPredictionResult | null>(null)

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - timestamp.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return "Just now"
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    return `${diffDays}d ago`
  }

  if (predictions.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No Predictions Yet</h3>
          <p className="text-sm text-muted-foreground">
            Your prediction history will appear here after you analyze some images
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Predictions</h3>
        <Badge variant="outline">{predictions.length} total</Badge>
      </div>

      <div className="space-y-3">
        {predictions.map((prediction) => {
          const breed = getBreedById(prediction.primaryPrediction.breedId)
          return (
            <Card key={prediction.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <img
                    src={prediction.imageUrl || "/placeholder.svg"}
                    alt="Predicted dog"
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium truncate">{breed?.name}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {(prediction.primaryPrediction.confidence * 100).toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatTimeAgo(prediction.timestamp)}
                      </span>
                      <span>{prediction.processingTime}ms</span>
                      <span className="capitalize">{prediction.imageAnalysis.imageQuality}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setSelectedPrediction(prediction)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Detailed view modal-like card */}
      {selectedPrediction && (
        <Card className="border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Prediction Details</CardTitle>
              <Button variant="outline" size="sm" onClick={() => setSelectedPrediction(null)}>
                Close
              </Button>
            </div>
            <CardDescription>
              {formatTimeAgo(selectedPrediction.timestamp)} • ID: {selectedPrediction.id.slice(-8)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <img
                src={selectedPrediction.imageUrl || "/placeholder.svg"}
                alt="Analyzed dog"
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium mb-1">Primary Prediction</h4>
                  <div className="flex items-center gap-2">
                    <span>{getBreedById(selectedPrediction.primaryPrediction.breedId)?.name}</span>
                    <Badge>{(selectedPrediction.primaryPrediction.confidence * 100).toFixed(1)}%</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Alternatives</h4>
                  <div className="space-y-1">
                    {selectedPrediction.alternativePredictions.slice(0, 2).map((alt) => (
                      <div key={alt.breedId} className="flex items-center justify-between text-sm">
                        <span>{alt.breedName}</span>
                        <span className="text-muted-foreground">{(alt.confidence * 100).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
