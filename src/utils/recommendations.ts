import { LifestyleData } from '../types';

export const generateRecommendations = (
  lifestyleData: LifestyleData,
  stage: string
): string[] => {
  const recommendations: string[] = [];

  // Age-based recommendations
  if (lifestyleData.age >= 65) {
    recommendations.push(
      "Consider regular cognitive assessments and brain-healthy activities to maintain mental acuity."
    );
  }

  // Exercise recommendations
  if (lifestyleData.exerciseFrequency < 3) {
    recommendations.push(
      "Increase physical activity to at least 150 minutes of moderate exercise per week. Regular exercise improves blood flow to the brain and may reduce cognitive decline risk."
    );
  } else if (lifestyleData.exerciseFrequency >= 5) {
    recommendations.push(
      "Excellent exercise routine! Continue your current physical activity level as it supports brain health and cognitive function."
    );
  }

  // Sleep recommendations
  if (lifestyleData.sleepHours < 7) {
    recommendations.push(
      "Aim for 7-9 hours of quality sleep per night. Poor sleep may increase amyloid-beta accumulation in the brain, which is associated with Alzheimer's disease."
    );
  } else if (lifestyleData.sleepHours > 9) {
    recommendations.push(
      "While adequate sleep is important, excessive sleep (>9 hours) may also be a concern. Maintain consistent sleep patterns and consult a doctor if you feel excessively tired."
    );
  }

  // Smoking recommendations
  if (lifestyleData.smoking) {
    recommendations.push(
      "Smoking significantly increases the risk of cognitive decline and dementia. Consider joining a smoking cessation program or consulting your healthcare provider for support."
    );
  }

  // Diet recommendations
  switch (lifestyleData.diet) {
    case 'poor':
      recommendations.push(
        "Adopt a brain-healthy diet rich in omega-3 fatty acids, antioxidants, and anti-inflammatory foods. Consider the Mediterranean diet, which has been linked to reduced dementia risk."
      );
      break;
    case 'fair':
      recommendations.push(
        "Improve your diet by incorporating more fish, leafy greens, berries, and nuts. These foods support brain health and may help prevent cognitive decline."
      );
      break;
    case 'excellent':
      recommendations.push(
        "Maintain your excellent dietary habits! A nutritious diet is one of the best ways to support long-term brain health."
      );
      break;
  }

  // Social activity recommendations
  if (lifestyleData.socialActivity < 5) {
    recommendations.push(
      "Increase social engagement through community activities, volunteering, or regular social interactions. Social connections are crucial for maintaining cognitive health."
    );
  } else if (lifestyleData.socialActivity >= 10) {
    recommendations.push(
      "Your active social life is beneficial for cognitive health. Continue engaging with others and participating in meaningful activities."
    );
  }

  // Stage-specific recommendations
  if (stage.toLowerCase() !== 'normal') {
    recommendations.push(
      "Engage in cognitive stimulation activities such as reading, puzzles, learning new skills, or playing musical instruments to help maintain cognitive function."
    );
    
    if (stage.toLowerCase().includes('moderate') || stage.toLowerCase().includes('severe')) {
      recommendations.push(
        "Consider discussing with your doctor about creating a comprehensive care plan and exploring available treatment options and support resources."
      );
    }
  }

  // General brain health recommendations
  recommendations.push(
    "Stay mentally active with challenging activities, manage stress through relaxation techniques, and maintain regular medical check-ups to monitor your overall health."
  );

  return recommendations.slice(0, 6); // Return max 6 recommendations
};