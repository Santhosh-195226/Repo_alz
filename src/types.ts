export interface LifestyleData {
  age: number;
  exerciseFrequency: number;
  smoking: boolean;
  sleepHours: number;
  diet: string;
  socialActivity: number;
}

export interface DiagnosisResult {
  stage: string;
  confidence: number;
  recommendations: string[];
}

export interface HuggingFaceResponse {
  label: string;
  score: number;
}