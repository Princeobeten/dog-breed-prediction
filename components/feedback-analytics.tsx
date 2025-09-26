"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, Star, Target, MessageSquare } from "lucide-react"

interface FeedbackAnalyticsProps {
  className?: string
}

// Mock feedback data for demonstration
const mockFeedbackStats = {
  totalFeedback: 1247,
  accuracyRate: 87.3,
  averageRating: 4.2,
  responseRate: 34.6,
  topImprovements: [
    { suggestion: "Better lighting detection", count: 89 },
    { suggestion: "Improve mixed breed recognition", count: 76 },
    { suggestion: "More puppy/young dog training", count: 64 },
    { suggestion: "Better angle/pose handling", count: 52 },
    { suggestion: "Improve similar breed distinction", count: 41 },
  ],
  recentTrends: {
    accuracyImprovement: 2.1,
    ratingImprovement: 0.3,
    feedbackIncrease: 15.2,
  },
}

export function FeedbackAnalytics({ className }: FeedbackAnalyticsProps) {
  return (
    <div className={className}>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Key Metrics */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium">Total Feedback</span>
            </div>
            <div className="text-2xl font-bold">{mockFeedbackStats.totalFeedback.toLocaleString()}</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />+{mockFeedbackStats.recentTrends.feedbackIncrease}% this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium">Accuracy Rate</span>
            </div>
            <div className="text-2xl font-bold">{mockFeedbackStats.accuracyRate}%</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />+{mockFeedbackStats.recentTrends.accuracyImprovement}% improvement
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-yellow-600" />
              <span className="text-sm font-medium">Avg Rating</span>
            </div>
            <div className="text-2xl font-bold">{mockFeedbackStats.averageRating}/5</div>
            <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />+{mockFeedbackStats.recentTrends.ratingImprovement} this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium">Response Rate</span>
            </div>
            <div className="text-2xl font-bold">{mockFeedbackStats.responseRate}%</div>
            <div className="text-xs text-muted-foreground mt-1">Users providing feedback</div>
          </CardContent>
        </Card>
      </div>

      {/* Top Improvement Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Top Improvement Requests
          </CardTitle>
          <CardDescription>Most frequently requested improvements from user feedback</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockFeedbackStats.topImprovements.map((item, index) => {
              const percentage = (item.count / mockFeedbackStats.totalFeedback) * 100
              return (
                <div key={item.suggestion} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        #{index + 1}
                      </Badge>
                      <span className="font-medium text-sm">{item.suggestion}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{item.count} requests</span>
                      <span className="text-xs text-muted-foreground">({percentage.toFixed(1)}%)</span>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
