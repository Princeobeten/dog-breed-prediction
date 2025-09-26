"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, RefreshCw, TrendingUp, Users, Star, MessageSquare } from "lucide-react"
import { FeedbackAnalytics } from "@/components/feedback-analytics"

interface FeedbackStats {
  totalFeedback: number
  accuracyRate: number
  averageRating: number
  topSuggestions: Array<{ suggestion: string; count: number }>
  recentFeedback: Array<any>
}

export default function AdminPage() {
  const [feedbackStats, setFeedbackStats] = useState<FeedbackStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchFeedbackStats = async () => {
    try {
      const response = await fetch("/api/feedback")
      if (response.ok) {
        const data = await response.json()
        setFeedbackStats(data)
      }
    } catch (error) {
      console.error("Failed to fetch feedback stats:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFeedbackStats()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground">BreedVision System Management</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={fetchFeedbackStats} disabled={isLoading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : feedbackStats ? (
          <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Feedback</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{feedbackStats.totalFeedback}</div>
                  <p className="text-xs text-muted-foreground">User submissions received</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Accuracy Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{feedbackStats.accuracyRate}%</div>
                  <p className="text-xs text-muted-foreground">Correct predictions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{feedbackStats.averageRating}/5</div>
                  <p className="text-xs text-muted-foreground">User satisfaction</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>

            {/* Top Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle>Top User Suggestions</CardTitle>
                <CardDescription>Most frequently requested improvements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {feedbackStats.topSuggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{suggestion.suggestion}</span>
                      <Badge variant="secondary">{suggestion.count} requests</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Feedback Analytics */}
            <FeedbackAnalytics />

            {/* Recent Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Feedback</CardTitle>
                <CardDescription>Latest user submissions and corrections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feedbackStats.recentFeedback.slice(0, 5).map((feedback, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg border">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={feedback.isCorrect ? "default" : "destructive"}>
                            {feedback.isCorrect ? "Correct" : "Incorrect"}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(feedback.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">
                          Predicted: <strong>{feedback.predictedBreed}</strong>
                          {feedback.actualBreed && (
                            <span>
                              {" "}
                              | Actual: <strong>{feedback.actualBreed}</strong>
                            </span>
                          )}
                        </p>
                        {feedback.comments && (
                          <p className="text-sm text-muted-foreground mt-1">"{feedback.comments}"</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No feedback data available</p>
          </div>
        )}
      </main>
    </div>
  )
}
