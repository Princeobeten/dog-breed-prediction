"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BreedComparison } from "@/components/breed-comparison"
import { mockDogBreeds, mockPredictionHistory } from "@/lib/mock-data"
import { Search, Filter, Calendar, TrendingUp, BarChart3 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ResultsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredHistory, setFilteredHistory] = useState(mockPredictionHistory)

  useEffect(() => {
    const filtered = mockPredictionHistory.filter((prediction) =>
      prediction.breedName.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredHistory(filtered)
  }, [searchTerm])

  // Calculate statistics
  const totalPredictions = mockPredictionHistory.length
  const avgConfidence = mockPredictionHistory.reduce((sum, p) => sum + p.confidence, 0) / totalPredictions
  const avgProcessingTime = mockPredictionHistory.reduce((sum, p) => sum + p.processingTime, 0) / totalPredictions

  // Most predicted breeds
  const breedCounts = mockPredictionHistory.reduce(
    (acc, prediction) => {
      acc[prediction.breedName] = (acc[prediction.breedName] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const topBreeds = Object.entries(breedCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }))

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Prediction Results</h1>
              <p className="text-muted-foreground">Analyze your breed prediction history and statistics</p>
            </div>
            <Button variant="outline" asChild>
              <a href="/">New Prediction</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Total Predictions</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">{totalPredictions}</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Avg Confidence</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">{(avgConfidence * 100).toFixed(1)}%</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Avg Processing</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">{Math.round(avgProcessingTime)}ms</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">Unique Breeds</span>
                  </div>
                  <div className="text-2xl font-bold mt-2">{Object.keys(breedCounts).length}</div>
                </CardContent>
              </Card>
            </div>

            {/* Top Breeds */}
            <Card>
              <CardHeader>
                <CardTitle>Most Predicted Breeds</CardTitle>
                <CardDescription>Breeds that appear most frequently in your predictions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topBreeds.map((breed, index) => (
                    <div key={breed.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">#{index + 1}</Badge>
                        <span className="font-medium">{breed.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{breed.count} predictions</span>
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(breed.count / totalPredictions) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            {/* Search */}
            <div className="flex items-center gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by breed name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Badge variant="outline">{filteredHistory.length} results</Badge>
            </div>

            {/* History List */}
            <div className="space-y-4">
              {filteredHistory.map((prediction) => (
                <Card key={prediction.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={prediction.imageUrl || "/placeholder.svg"}
                        alt="Predicted dog"
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium">{prediction.breedName}</h3>
                          <Badge>{(prediction.confidence * 100).toFixed(1)}%</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {prediction.timestamp.toLocaleDateString()} • {prediction.processingTime}ms
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <BreedComparison
                predictions={topBreeds.map((breed) => ({
                  breedId: mockDogBreeds.find((b) => b.name === breed.name)?.id || 1,
                  breedName: breed.name,
                  confidence: breed.count / totalPredictions,
                }))}
                title="Breed Distribution"
              />

              <Card>
                <CardHeader>
                  <CardTitle>Confidence Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {["90-100%", "80-90%", "70-80%", "60-70%", "Below 60%"].map((range, index) => {
                      const [min, max] = range.includes("Below")
                        ? [0, 0.6]
                        : range.split("-").map((r) => Number.parseFloat(r.replace("%", "")) / 100)

                      const count = mockPredictionHistory.filter((p) =>
                        range.includes("Below") ? p.confidence < 0.6 : p.confidence >= min && p.confidence < max,
                      ).length

                      const percentage = (count / totalPredictions) * 100

                      return (
                        <div key={range} className="flex items-center justify-between">
                          <span className="text-sm">{range}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{count}</span>
                            <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-primary rounded-full" style={{ width: `${percentage}%` }} />
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
