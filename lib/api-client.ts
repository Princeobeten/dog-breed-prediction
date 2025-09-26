// API client for making requests to the prediction engine

export class PredictionAPIError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message)
    this.name = "PredictionAPIError"
  }
}

export async function predictBreedAPI(imageFile: File) {
  const formData = new FormData()
  formData.append("image", imageFile)

  const response = await fetch("/api/predict", {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new PredictionAPIError(error.error || "Prediction failed", response.status)
  }

  return response.json()
}

export async function fetchBreeds() {
  const response = await fetch("/api/breeds")

  if (!response.ok) {
    throw new PredictionAPIError("Failed to fetch breeds", response.status)
  }

  return response.json()
}

export async function fetchBreedDetails(breedId: number) {
  const response = await fetch(`/api/breeds/${breedId}`)

  if (!response.ok) {
    throw new PredictionAPIError("Failed to fetch breed details", response.status)
  }

  return response.json()
}
