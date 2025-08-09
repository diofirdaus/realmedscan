import { api } from "encore.dev/api";
import { screeningDB } from "./db";
import type { ScreeningRequest, ScreeningResult } from "./types";

// Processes a medical screening image and returns results
export const processScreening = api<ScreeningRequest, ScreeningResult>(
  { expose: true, method: "POST", path: "/screening/process" },
  async (req) => {
    // Simulate AI processing with mock results
    const mockResults = getMockResults(req.screeningType);
    
    const id = generateId();
    const result: ScreeningResult = {
      id,
      patientData: req.patientData,
      screeningType: req.screeningType,
      result: mockResults.result,
      confidence: mockResults.confidence,
      recommendations: mockResults.recommendations,
      createdAt: new Date(),
    };

    // Save to database
    await screeningDB.exec`
      INSERT INTO screening_results (
        id, patient_name, patient_age, patient_gender, 
        screening_type, result, confidence, recommendations, created_at
      ) VALUES (
        ${id}, ${req.patientData.name}, ${req.patientData.age}, ${req.patientData.gender},
        ${req.screeningType}, ${result.result}, ${result.confidence}, 
        ${JSON.stringify(result.recommendations)}, ${result.createdAt}
      )
    `;

    return result;
  }
);

function getMockResults(screeningType: string) {
  switch (screeningType) {
    case "diabetic-retinopathy":
      return {
        result: "No Diabetic Retinopathy Detected",
        confidence: 0.92,
        recommendations: [
          "Continue regular eye examinations",
          "Maintain good blood sugar control",
          "Follow up with ophthalmologist annually"
        ]
      };
    case "anemia":
      return {
        result: "Mild Anemia Indicators",
        confidence: 0.78,
        recommendations: [
          "Consult with healthcare provider",
          "Consider iron-rich diet",
          "Blood test recommended for confirmation"
        ]
      };
    case "malnutrition":
      return {
        result: "Normal Nutritional Status",
        confidence: 0.85,
        recommendations: [
          "Maintain balanced diet",
          "Regular health check-ups",
          "Stay hydrated"
        ]
      };
    default:
      return {
        result: "Analysis Complete",
        confidence: 0.80,
        recommendations: ["Consult with healthcare provider"]
      };
  }
}

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}
