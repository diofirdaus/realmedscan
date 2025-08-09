#!/bin/bash

# MEDSCAN Project Setup Script
echo "🏥 Setting up MEDSCAN project..."

# Create directory structure
mkdir -p backend/screening/migrations
mkdir -p frontend/pages

echo "📁 Created directory structure"

# Create backend files
cat > backend/screening/encore.service.ts << 'EOF'
import { Service } from "encore.dev/service";

export default new Service("screening");
EOF

cat > backend/screening/types.ts << 'EOF'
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
EOF

cat > backend/screening/db.ts << 'EOF'
import { SQLDatabase } from "encore.dev/storage/sqldb";

export const screeningDB = new SQLDatabase("screening", {
  migrations: "./migrations",
});
EOF

cat > backend/screening/migrations/1_create_screening_table.up.sql << 'EOF'
CREATE TABLE screening_results (
  id TEXT PRIMARY KEY,
  patient_name TEXT NOT NULL,
  patient_age INTEGER NOT NULL,
  patient_gender TEXT NOT NULL,
  screening_type TEXT NOT NULL,
  result TEXT NOT NULL,
  confidence DOUBLE PRECISION NOT NULL,
  recommendations TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
EOF

echo "✅ Created backend files"

# Create README
cat > README.md << 'EOF'
# MEDSCAN - Medical Screening Platform

Platform screening medis berbasis AI untuk deteksi dini berbagai kondisi kesehatan.

## Fitur

- 🔍 **Diabetic Retinopathy Detection** - Analisis citra retina
- 🩸 **Anemia Screening** - Analisis warna kuku  
- 👤 **Malnutrition Detection** - Analisis citra wajah
- 📊 **History & Reports** - Riwayat dan laporan screening
- 📱 **Responsive Design** - Optimized untuk semua device

## Tech Stack

### Backend
- **Encore.ts** - TypeScript backend framework
- **PostgreSQL** - Database
- **REST API** - API endpoints

### Frontend  
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Navigation

## Setup

1. Clone repository ini
2. Install dependencies (otomatis di Leap environment)
3. Run development server
4. Akses aplikasi di browser

## Struktur Project

```
medscan-project/
├── backend/
│   └── screening/
│       ├── encore.service.ts     # Service definition
│       ├── types.ts              # TypeScript types
│       ├── db.ts                 # Database setup
│       ├── process.ts            # Screening processing
│       ├── history.ts            # History endpoints
│       └── migrations/           # Database migrations
└── frontend/
    ├── App.tsx                   # Main app component
    └── pages/                    # Page components
        ├── HomePage.tsx
        ├── ScreeningModePage.tsx
        ├── PatientFormPage.tsx
        ├── CameraPage.tsx
        ├── ResultsPage.tsx
        └── HistoryPage.tsx
```

## API Endpoints

- `POST /screening/process` - Process screening image
- `GET /screening/history` - Get screening history

## Design System

### Colors
- **Primary Green**: #5CA556
- **Primary Blue**: #3A90C3  
- **Background**: White with subtle gradients

### Features
- Modern, clean interface
- Smooth animations and transitions
- Mobile-responsive design
- Accessible UI components

## Disclaimer

Hasil screening ini adalah analisis awal menggunakan AI dan tidak menggantikan diagnosis medis profesional. Konsultasikan dengan dokter untuk evaluasi lebih lanjut.

## License

MIT License
EOF

echo "📝 Created README.md"

# Create package.json template
cat > package.json.template << 'EOF'
{
  "name": "medscan",
  "version": "1.0.0",
  "description": "Medical screening platform with AI-powered analysis",
  "scripts": {
    "dev": "encore run",
    "build": "encore build",
    "test": "encore test"
  },
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "react-router-dom": "^6.0.0",
    "@tanstack/react-query": "^5.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "typescript": "^5.0.0"
  }
}
EOF

echo "📦 Created package.json template"

echo ""
echo "🎉 MEDSCAN project setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Copy remaining frontend files from the artifact"
echo "2. Copy remaining backend files (process.ts, history.ts)"
echo "3. Deploy to Leap or run locally"
echo ""
echo "🚀 Happy coding!"
EOF

