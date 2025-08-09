export type ScreeningType = "diabetic-retinopathy" | "anemia" | "malnutrition";

export interface PatientData {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
}

export interface ScreeningRequest {
  patientData: PatientData;
  screeningType: ScreeningType;
  imageData: string; // base64 encoded image
}

export interface ScreeningResult {
  id: string;
  patientData: PatientData;
  screeningType: ScreeningType;
  result: string;
  confidence: number;
  recommendations: string[];
  createdAt: Date;
}
