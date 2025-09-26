"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, X, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  isProcessing?: boolean
  className?: string
}

export function ImageUpload({ onImageSelect, isProcessing = false, className }: ImageUploadProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (file) {
        setSelectedImage(file)
        const url = URL.createObjectURL(file)
        setPreviewUrl(url)
        onImageSelect(file)
      }
    },
    [onImageSelect],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    maxFiles: 1,
    disabled: isProcessing,
  })

  const clearImage = () => {
    setSelectedImage(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
    }
  }

  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="p-6">
        {!selectedImage ? (
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
              isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
              isProcessing && "opacity-50 cursor-not-allowed",
            )}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-full bg-muted">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Upload Dog Image</h3>
                <p className="text-sm text-muted-foreground">
                  {isDragActive ? "Drop the image here..." : "Drag & drop an image here, or click to select"}
                </p>
                <p className="text-xs text-muted-foreground">Supports JPG, PNG, WebP (max 10MB)</p>
              </div>
              <Button variant="outline" disabled={isProcessing}>
                <ImageIcon className="h-4 w-4 mr-2" />
                Choose Image
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <img
                src={previewUrl! || "/placeholder.svg"}
                alt="Selected dog"
                className="w-full h-64 object-cover rounded-lg"
              />
              {!isProcessing && (
                <Button variant="destructive" size="sm" className="absolute top-2 right-2" onClick={clearImage}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                <p className="font-medium">{selectedImage.name}</p>
                <p>{(selectedImage.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!isProcessing && (
                <Button variant="outline" onClick={clearImage}>
                  Change Image
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
