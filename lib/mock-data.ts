// Mock data for the Dog Breed Prediction System

export interface DogBreed {
  id: number
  name: string
  description: string
  origin: string
  sizeCategory: "Small" | "Medium" | "Large" | "Giant"
  temperament: string
  lifeSpan: string
}

export interface PredictionResult {
  id: string
  breedId: number
  breedName: string
  confidence: number
  imageUrl: string
  processingTime: number
  timestamp: Date
}

export const mockDogBreeds: DogBreed[] = [
  {
    id: 1,
    name: "Golden Retriever",
    description: "Friendly, intelligent, and devoted dogs that are excellent family pets.",
    origin: "Scotland",
    sizeCategory: "Large",
    temperament: "Friendly, Intelligent, Devoted",
    lifeSpan: "10-12 years",
  },
  {
    id: 2,
    name: "Labrador Retriever",
    description: "Outgoing, active dogs with excellent temperaments for families.",
    origin: "Canada",
    sizeCategory: "Large",
    temperament: "Outgoing, Active, Friendly",
    lifeSpan: "10-12 years",
  },
  {
    id: 3,
    name: "German Shepherd",
    description: "Confident, courageous, and smart working dogs that are versatile.",
    origin: "Germany",
    sizeCategory: "Large",
    temperament: "Confident, Courageous, Smart",
    lifeSpan: "9-13 years",
  },
  {
    id: 4,
    name: "Bulldog",
    description: "Calm, courageous, and friendly dogs with a distinctive appearance.",
    origin: "England",
    sizeCategory: "Medium",
    temperament: "Calm, Courageous, Friendly",
    lifeSpan: "8-10 years",
  },
  {
    id: 5,
    name: "Poodle",
    description: "Intelligent, active, and elegant dogs with hypoallergenic coats.",
    origin: "Germany/France",
    sizeCategory: "Medium",
    temperament: "Intelligent, Active, Alert",
    lifeSpan: "12-15 years",
  },
  {
    id: 6,
    name: "Beagle",
    description: "Friendly, curious, and merry hounds that make great companions.",
    origin: "England",
    sizeCategory: "Medium",
    temperament: "Friendly, Curious, Merry",
    lifeSpan: "12-15 years",
  },
  {
    id: 7,
    name: "Yorkshire Terrier",
    description: "Affectionate, sprightly, and tomboyish toy dogs.",
    origin: "England",
    sizeCategory: "Small",
    temperament: "Affectionate, Sprightly, Tomboyish",
    lifeSpan: "13-16 years",
  },
  {
    id: 8,
    name: "Siberian Husky",
    description: "Loyal, outgoing, and mischievous working dogs built for endurance.",
    origin: "Siberia",
    sizeCategory: "Large",
    temperament: "Loyal, Outgoing, Mischievous",
    lifeSpan: "12-15 years",
  },
]

// Mock AI prediction function
export function mockPredictBreed(imageFile: File): Promise<PredictionResult> {
  return new Promise((resolve) => {
    // Simulate processing time
    const processingTime = Math.random() * 2000 + 500 // 500-2500ms

    setTimeout(() => {
      // Randomly select a breed with weighted probabilities
      const randomBreed = mockDogBreeds[Math.floor(Math.random() * mockDogBreeds.length)]
      const confidence = Math.random() * 0.4 + 0.6 // 60-100% confidence

      const result: PredictionResult = {
        id: `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        breedId: randomBreed.id,
        breedName: randomBreed.name,
        confidence: Math.round(confidence * 10000) / 10000, // Round to 4 decimal places
        imageUrl: URL.createObjectURL(imageFile),
        processingTime: Math.round(processingTime),
        timestamp: new Date(),
      }

      resolve(result)
    }, processingTime)
  })
}

// Get breed details by ID
export function getBreedById(id: number): DogBreed | undefined {
  return mockDogBreeds.find((breed) => breed.id === id)
}

// Mock prediction history
export const mockPredictionHistory: PredictionResult[] = [
  {
    id: "pred_1",
    breedId: 1,
    breedName: "Golden Retriever",
    confidence: 0.9234,
    imageUrl: "/golden-retriever.png",
    processingTime: 1250,
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
  },
  {
    id: "pred_2",
    breedId: 3,
    breedName: "German Shepherd",
    confidence: 0.8756,
    imageUrl: "/german-shepherd.png",
    processingTime: 980,
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
  },
  {
    id: "pred_3",
    breedId: 6,
    breedName: "Beagle",
    confidence: 0.7891,
    imageUrl: "/beagle-dog.png",
    processingTime: 1450,
    timestamp: new Date(Date.now() - 259200000), // 3 days ago
  },
]
