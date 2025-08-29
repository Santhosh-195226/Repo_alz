import React from 'react';
import { LifestyleData } from '../types';
import { Activity, Clock, Cigarette, Utensils, Users } from 'lucide-react';

interface LifestyleFormProps {
  data: LifestyleData;
  onChange: (data: LifestyleData) => void;
}

const LifestyleForm: React.FC<LifestyleFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof LifestyleData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
        <Activity className="w-6 h-6 mr-2 text-green-600" />
        Lifestyle Assessment
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age
          </label>
          <input
            type="number"
            min="18"
            max="120"
            value={data.age}
            onChange={(e) => handleChange('age', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="Enter your age"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Activity className="w-4 h-4 mr-1" />
            Exercise Frequency (days/week)
          </label>
          <input
            type="number"
            min="0"
            max="7"
            value={data.exerciseFrequency}
            onChange={(e) => handleChange('exerciseFrequency', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="0-7 days"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            Sleep Hours (per night)
          </label>
          <input
            type="number"
            min="1"
            max="24"
            step="0.5"
            value={data.sleepHours}
            onChange={(e) => handleChange('sleepHours', parseFloat(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="Hours per night"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Users className="w-4 h-4 mr-1" />
            Social Activity (hours/week)
          </label>
          <input
            type="number"
            min="0"
            max="168"
            value={data.socialActivity}
            onChange={(e) => handleChange('socialActivity', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            placeholder="Hours per week"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Cigarette className="w-4 h-4 mr-1" />
            Smoking Status
          </label>
          <select
            value={data.smoking.toString()}
            onChange={(e) => handleChange('smoking', e.target.value === 'true')}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="false">Non-smoker</option>
            <option value="true">Smoker</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Utensils className="w-4 h-4 mr-1" />
            Diet Quality
          </label>
          <select
            value={data.diet}
            onChange={(e) => handleChange('diet', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="poor">Poor</option>
            <option value="fair">Fair</option>
            <option value="good">Good</option>
            <option value="excellent">Excellent</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default LifestyleForm;