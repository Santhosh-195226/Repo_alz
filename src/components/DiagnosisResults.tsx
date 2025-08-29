import React from 'react';
import { DiagnosisResult } from '../types';
import { AlertTriangle, CheckCircle, AlertCircle, XCircle, Heart, Lightbulb } from 'lucide-react';

interface DiagnosisResultsProps {
  result: DiagnosisResult;
}

const DiagnosisResults: React.FC<DiagnosisResultsProps> = ({ result }) => {
  const getStageIcon = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'normal':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'mild cognitive impairment':
      case 'mild':
        return <AlertCircle className="w-8 h-8 text-yellow-500" />;
      case 'moderate':
        return <AlertTriangle className="w-8 h-8 text-orange-500" />;
      case 'severe':
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <AlertCircle className="w-8 h-8 text-gray-500" />;
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage.toLowerCase()) {
      case 'normal':
        return 'bg-green-50 border-green-200';
      case 'mild cognitive impairment':
      case 'mild':
        return 'bg-yellow-50 border-yellow-200';
      case 'moderate':
        return 'bg-orange-50 border-orange-200';
      case 'severe':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Diagnosis Card */}
      <div className={`rounded-xl border-2 p-6 ${getStageColor(result.stage)}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            {getStageIcon(result.stage)}
            <div className="ml-4">
              <h3 className="text-2xl font-bold text-gray-800">Diagnosis Result</h3>
              <p className="text-gray-600">AI-based MRI analysis</p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getConfidenceColor(result.confidence)}`}>
              {result.confidence}%
            </div>
            <p className="text-sm text-gray-600">Confidence</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <p className="text-lg font-semibold text-gray-800 mb-2">Stage Classification:</p>
          <p className="text-2xl font-bold text-gray-900">{result.stage}</p>
        </div>

        {result.stage.toLowerCase() !== 'normal' && (
          <div className="mt-4 p-4 bg-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-center">
              <Heart className="w-5 h-5 text-blue-600 mr-2" />
              <p className="text-blue-800 font-medium">
                We recommend consulting with a neurologist for further evaluation and professional guidance.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Recommendations Card */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
          <Lightbulb className="w-6 h-6 mr-2 text-yellow-500" />
          Personalized Recommendations
        </h3>
        
        <div className="space-y-3">
          {result.recommendations.map((recommendation, index) => (
            <div
              key={index}
              className="flex items-start p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-100"
            >
              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                {index + 1}
              </div>
              <p className="text-gray-700 leading-relaxed">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiagnosisResults;