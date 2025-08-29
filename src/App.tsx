import React, { useState } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import LifestyleForm from './components/LifestyleForm';
import DiagnosisResults from './components/DiagnosisResults';
import { LifestyleData, DiagnosisResult } from './types';
import { classifyMRI } from './utils/huggingface';
import { generateRecommendations } from './utils/recommendations';
import { Brain, Loader } from 'lucide-react';

const initialLifestyleData: LifestyleData = {
  age: 45,
  exerciseFrequency: 3,
  smoking: false,
  sleepHours: 7,
  diet: 'good',
  socialActivity: 8,
};

function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [lifestyleData, setLifestyleData] = useState<LifestyleData>(initialLifestyleData);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setDiagnosisResult(null);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setDiagnosisResult(null);
  };

  const runDiagnosis = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const predictions = await classifyMRI(selectedImage);
      const topPrediction = predictions[0];
      
      const stage = topPrediction.label;
      const confidence = Math.round(topPrediction.score * 100);
      const recommendations = generateRecommendations(lifestyleData, stage);

      setDiagnosisResult({
        stage,
        confidence,
        recommendations,
      });
    } catch (error) {
      console.error('Error during diagnosis:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ImageUpload
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
            onRemoveImage={handleRemoveImage}
          />
          
          <LifestyleForm
            data={lifestyleData}
            onChange={setLifestyleData}
          />
        </div>

        <div className="text-center mb-8">
          <button
            onClick={runDiagnosis}
            disabled={!selectedImage || isAnalyzing}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
          >
            {isAnalyzing ? (
              <>
                <Loader className="w-5 h-5 mr-2 animate-spin" />
                Analyzing MRI Scan...
              </>
            ) : (
              <>
                <Brain className="w-5 h-5 mr-2" />
                Run Diagnosis
              </>
            )}
          </button>
        </div>

        {diagnosisResult && (
          <div className="animate-fade-in">
            <DiagnosisResults result={diagnosisResult} />
          </div>
        )}

        {!diagnosisResult && !isAnalyzing && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Brain className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">Upload an MRI scan and complete the lifestyle assessment to get started</p>
              <p className="text-sm mt-2">Our AI will analyze your scan and provide personalized recommendations</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-8 mt-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-600 mb-2">
            <strong>Disclaimer:</strong> This tool is for educational purposes only and should not replace professional medical advice.
          </p>
          <p className="text-sm text-gray-500">
            Always consult with qualified healthcare professionals for proper diagnosis and treatment.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;