import { api } from "encore.dev/api";
import { screeningDB } from "./db";
import type { ScreeningResult } from "./types";

interface HistoryResponse {
  results: ScreeningResult[];
}

// Retrieves screening history
export const getHistory = api<void, HistoryResponse>(
  { expose: true, method: "GET", path: "/screening/history" },
  async () => {
    const rows = await screeningDB.queryAll<{
      id: string;
      patient_name: string;
      patient_age: number;
      patient_gender: string;
      screening_type: string;
      result: string;
      confidence: number;
      recommendations: string;
      created_at: Date;
    }>`
      SELECT * FROM screening_results 
      ORDER BY created_at DESC 
      LIMIT 50
    `;

    const results: ScreeningResult[] = rows.map(row => ({
      id: row.id,
      patientData: {
        name: row.patient_name,
        age: row.patient_age,
        gender: row.patient_gender as "male" | "female" | "other"
      },
      screeningType: row.screening_type as any,
      result: row.result,
      confidence: row.confidence,
      recommendations: JSON.parse(row.recommendations),
      createdAt: row.created_at
    }));

    return { results };
  }
);
