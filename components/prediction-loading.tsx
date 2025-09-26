"use client"

import { cn } from "@/lib/utils"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Brain, Zap, Search } from "lucide-react"
import { useEffect, useState } from "react"

interface PredictionLoadingProps {
  processingTime?: number
}

export function PredictionLoading({ processingTime = 2000 }: PredictionLoadingProps) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { icon: Search, label: "Analyzing image...", duration: 30 },
    { icon: Brain, label: "Processing with AI model...", duration: 50 },
    { icon: Zap, label: "Generating prediction...", duration: 20 },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 100 / (processingTime / 50)

        // Update current step based on progress
        if (newProgress < 30) setCurrentStep(0)
        else if (newProgress < 80) setCurrentStep(1)
        else setCurrentStep(2)

        return Math.min(newProgress, 100)
      })
    }, 50)

    return () => clearInterval(interval)
  }, [processingTime])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary animate-pulse" />
          AI Analysis in Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Progress value={progress} className="w-full" />

        <div className="space-y-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index === currentStep
            const isCompleted = index < currentStep

            return (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg transition-colors",
                  isActive && "bg-primary/5 border border-primary/20",
                  isCompleted && "text-muted-foreground",
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isActive && "text-primary animate-pulse",
                    isCompleted && "text-muted-foreground",
                  )}
                />
                <span className={cn("text-sm font-medium", isActive && "text-primary")}>{step.label}</span>
                {isCompleted && <div className="ml-auto h-2 w-2 rounded-full bg-green-500" />}
              </div>
            )
          })}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Using advanced CNN models for accurate breed identification</p>
        </div>
      </CardContent>
    </Card>
  )
}
