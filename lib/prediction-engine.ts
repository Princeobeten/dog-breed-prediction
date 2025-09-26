// Enhanced AI Prediction Engine with more sophisticated mock logic

export interface PredictionConfidence {
  breedId: number
  breedName: string
  confidence: number
}

export interface DetailedPredictionResult {
  id: string
  primaryPrediction: PredictionConfidence
  alternativePredictions: PredictionConfidence[]
  imageUrl: string
  processingTime: number
  timestamp: Date
  modelVersion: string
  imageAnalysis: {
    imageQuality: "excellent" | "good" | "fair" | "poor"
    detectedFeatures: string[]
    confidence: number
  }
}

// Simulate image analysis based on filename or random characteristics
function analyzeImageFeatures(imageFile: File): {
  imageQuality: "excellent" | "good" | "fair" | "poor"
  detectedFeatures: string[]
  confidence: number
} {
  const fileName = imageFile.name.toLowerCase()
  const fileSize = imageFile.size

  // Simulate quality based on file size and name
  let imageQuality: "excellent" | "good" | "fair" | "poor" = "good"
  if (fileSize > 2000000) imageQuality = "excellent"
  else if (fileSize < 500000) imageQuality = "fair"

  // Simulate feature detection based on filename hints
  const detectedFeatures: string[] = []
  if (fileName.includes("golden") || fileName.includes("retriever")) {
    detectedFeatures.push("Long coat", "Floppy ears", "Medium-large size")
  } else if (fileName.includes("german") || fileName.includes("shepherd")) {
    detectedFeatures.push("Pointed ears", "Double coat", "Large size")
  } else if (fileName.includes("beagle")) {
    detectedFeatures.push("Short coat", "Compact size", "Tri-color pattern")
  } else {
    // Random features for other images
    const allFeatures = [
      "Pointed ears",
      "Floppy ears",
      "Short coat",
      "Long coat",
      "Curly coat",
      "Small size",
      "Medium size",
      "Large size",
      "Compact build",
      "Athletic build",
      "Dark eyes",
      "Light eyes",
      "Black nose",
      "Brown nose",
      "Tail up",
      "Tail down",
    ]
    const numFeatures = Math.floor(Math.random() * 4) + 2
    for (let i = 0; i < numFeatures; i++) {
      const feature = allFeatures[Math.floor(Math.random() * allFeatures.length)]
      if (!detectedFeatures.includes(feature)) {
        detectedFeatures.push(feature)
      }
    }
  }

  const confidence = Math.random() * 0.3 + 0.7 // 70-100%

  return { imageQuality, detectedFeatures, confidence }
}

// Enhanced prediction with multiple breed suggestions
export async function enhancedPredictBreed(imageFile: File): Promise<DetailedPredictionResult> {
  return new Promise((resolve) => {
    const processingTime = Math.random() * 2000 + 800 // 800-2800ms

    setTimeout(() => {
      const imageAnalysis = analyzeImageFeatures(imageFile)
      const fileName = imageFile.name.toLowerCase()

      // Simulate more intelligent breed prediction based on filename
      let primaryBreedId: number
      let primaryConfidence: number

      if (fileName.includes("golden")) {
        primaryBreedId = 1 // Golden Retriever
        primaryConfidence = Math.random() * 0.15 + 0.85 // 85-100%
      } else if (fileName.includes("german")) {
        primaryBreedId = 3 // German Shepherd
        primaryConfidence = Math.random() * 0.15 + 0.85
      } else if (fileName.includes("beagle")) {
        primaryBreedId = 6 // Beagle
        primaryConfidence = Math.random() * 0.15 + 0.85
      } else if (fileName.includes("lab")) {
        primaryBreedId = 2 // Labrador
        primaryConfidence = Math.random() * 0.15 + 0.85
      } else {
        // Random prediction for other images
        primaryBreedId = Math.floor(Math.random() * 8) + 1
        primaryConfidence = Math.random() * 0.4 + 0.6 // 60-100%
      }

      // Generate alternative predictions
      const alternativePredictions: PredictionConfidence[] = []
      const usedIds = new Set([primaryBreedId])

      for (let i = 0; i < 3; i++) {
        let altBreedId: number
        do {
          altBreedId = Math.floor(Math.random() * 8) + 1
        } while (usedIds.has(altBreedId))

        usedIds.add(altBreedId)
        const altBreed = mockDogBreeds.find((b) => b.id === altBreedId)!

        alternativePredictions.push({
          breedId: altBreedId,
          breedName: altBreed.name,
          confidence: Math.random() * (primaryConfidence - 0.1) * 0.8,
        })
      }

      // Sort alternatives by confidence
      alternativePredictions.sort((a, b) => b.confidence - a.confidence)

      const primaryBreed = mockDogBreeds.find((b) => b.id === primaryBreedId)!

      const result: DetailedPredictionResult = {
        id: `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        primaryPrediction: {
          breedId: primaryBreedId,
          breedName: primaryBreed.name,
          confidence: Math.round(primaryConfidence * 10000) / 10000,
        },
        alternativePredictions,
        imageUrl: URL.createObjectURL(imageFile),
        processingTime: Math.round(processingTime),
        timestamp: new Date(),
        modelVersion: "BreedVision-CNN-v2.1.0",
        imageAnalysis,
      }

      resolve(result)
    }, processingTime)
  })
}

// Import existing mock data
import { mockDogBreeds } from "./mock-data"
