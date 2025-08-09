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

## Flow Aplikasi

1. **Homepage** - Landing page dengan informasi fitur
2. **Pilih Mode** - Pilih jenis screening (retinopathy/anemia/malnutrition)
3. **Input Data** - Form data pasien (nama, umur, jenis kelamin)
4. **Camera** - Capture foto sesuai instruksi
5. **Results** - Tampilkan hasil analisis AI dengan rekomendasi
6. **History** - Lihat riwayat screening dengan filter dan search

## Fitur Utama

### 🔍 Screening Types
- **Diabetic Retinopathy**: Deteksi melalui citra retina
- **Anemia**: Screening melalui analisis warna kuku
- **Malnutrition**: Deteksi melalui analisis citra wajah

### 📊 Features
- Real-time camera capture
- AI-powered analysis (mock implementation)
- Confidence scoring
- Medical recommendations
- Download reports (JSON format)
- Search and filter history
- Responsive design
- Modern animations

### 🎨 UI/UX
- Clean, medical-grade interface
- Intuitive navigation flow
- Accessibility compliant
- Mobile-first responsive design
- Smooth transitions and animations

## Disclaimer

⚠️ **Penting**: Hasil screening ini adalah analisis awal menggunakan AI dan tidak menggantikan diagnosis medis profesional. Konsultasikan dengan dokter untuk evaluasi lebih lanjut.

## Development

### Prerequisites
- Node.js 18+
- Encore.ts CLI
- Modern browser with camera support

### Local Development
```bash
# Install Encore CLI
npm install -g @encore/cli

# Run development server
encore run

# Run tests
encore test
```

### Deployment
Project ini dapat di-deploy menggunakan Encore Cloud atau platform lain yang mendukung Encore.ts.

## Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License - lihat file LICENSE untuk detail lengkap.

---

**MEDSCAN** - Democratizing healthcare through AI-powered screening technology.
