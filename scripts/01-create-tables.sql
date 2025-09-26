-- Create tables for the Dog Breed Prediction System

-- Dog breeds reference table
CREATE TABLE IF NOT EXISTS dog_breeds (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  origin VARCHAR(100),
  size_category VARCHAR(20) CHECK (size_category IN ('Small', 'Medium', 'Large', 'Giant')),
  temperament TEXT,
  life_span VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Predictions table to store all prediction results
CREATE TABLE IF NOT EXISTS predictions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  image_url TEXT NOT NULL,
  predicted_breed_id INTEGER REFERENCES dog_breeds(id),
  confidence_score DECIMAL(5,4) NOT NULL CHECK (confidence_score >= 0 AND confidence_score <= 1),
  processing_time_ms INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feedback table for user validation of predictions
CREATE TABLE IF NOT EXISTS prediction_feedback (
  id SERIAL PRIMARY KEY,
  prediction_id INTEGER REFERENCES predictions(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id),
  is_correct BOOLEAN NOT NULL,
  actual_breed_id INTEGER REFERENCES dog_breeds(id),
  feedback_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_predictions_user_id ON predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_predictions_created_at ON predictions(created_at);
CREATE INDEX IF NOT EXISTS idx_feedback_prediction_id ON prediction_feedback(prediction_id);
