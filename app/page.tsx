"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageUpload } from "@/components/image-upload"
import { PredictionLoading } from "@/components/prediction-loading"
import { DetailedPredictionResults } from "@/components/detailed-prediction-results"
import { PredictionHistory } from "@/components/prediction-history"
import { Navigation } from "@/components/navigation"
import { enhancedPredictBreed, type DetailedPredictionResult } from "@/lib/prediction-engine"
import { Brain, Zap, Shield, Users, History } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [prediction, setPrediction] = useState<DetailedPredictionResult | null>(null)
  const [predictionHistory, setPredictionHistory] = useState<DetailedPredictionResult[]>([])

  const handleImageSelect = (file: File) => {
    setSelectedFile(file)
    setPrediction(null)
  }

  const handlePredict = async () => {
    if (!selectedFile) return

    setIsProcessing(true)
    try {
      const result = await enhancedPredictBreed(selectedFile)
      setPrediction(result)
      setPredictionHistory((prev) => [result, ...prev.slice(0, 9)]) // Keep last 10 predictions
    } catch (error) {
      console.error("Prediction failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-balance mb-4">Advanced AI Dog Breed Identification</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-8">
            Upload a photo and let our deep learning models identify your dog's breed with professional-grade accuracy
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">95%+</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">200+</div>
              <div className="text-sm text-muted-foreground">Breeds</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">&lt;3s</div>
              <div className="text-sm text-muted-foreground">Processing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Predictions</div>
            </div>
          </div>
        </div>

        {/* Model Training Info */}
        <div className="mb-12">
          <Card className="max-w-4xl mx-auto border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-3 text-primary">Model Training Information</h3>
                <p className="text-muted-foreground mb-4">
                  Our AI model is specifically trained and optimized for high accuracy on these three popular dog breeds:
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg border">
                    <img src="/golden-retriever.png" alt="Golden Retriever" className="w-8 h-8 object-cover rounded" />
                    <span className="font-medium">Golden Retriever</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg border">
                    <img src="/german-shepherd.png" alt="German Shepherd" className="w-8 h-8 object-cover rounded" />
                    <span className="font-medium">German Shepherd</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg border">
                    <img src="/beagle-dog.png" alt="Beagle" className="w-8 h-8 object-cover rounded" />
                    <span className="font-medium">Beagle</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  For best results, upload images of these breeds. The model can also identify other breeds with varying accuracy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Upload Section */}
          <div className="space-y-6">
            <ImageUpload onImageSelect={handleImageSelect} isProcessing={isProcessing} />

            {selectedFile && !isProcessing && (
              <Button onClick={handlePredict} className="w-full" size="lg">
                <Brain className="h-4 w-4 mr-2" />
                Analyze Breed
              </Button>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {isProcessing && <PredictionLoading />}

            {prediction && (
              <Tabs defaultValue="results" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="results">Results</TabsTrigger>
                  <TabsTrigger value="history" disabled={predictionHistory.length === 0}>
                    <History className="h-4 w-4 mr-1" />
                    History ({predictionHistory.length})
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="results" className="mt-6">
                  <DetailedPredictionResults prediction={prediction} />
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                  <PredictionHistory predictions={predictionHistory} />
                </TabsContent>
              </Tabs>
            )}

            {!isProcessing && !prediction && (
              <Card className="border-dashed">
                <CardContent className="p-8 text-center">
                  <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Ready for Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload a dog image to get started with AI breed identification
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Professional Grade</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Trusted by veterinarians and breeders for accurate breed identification
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Lightning Fast</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get results in seconds with our optimized deep learning models
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Continuous Learning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Models improve over time with user feedback and new training data
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
