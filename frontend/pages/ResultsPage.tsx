import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, AlertCircle, Download, RotateCcw, Home } from "lucide-react";
import type { ScreeningResult } from "~backend/screening/types";

export default function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result as ScreeningResult;

  if (!result) {
    navigate('/');
    return null;
  }

  const getScreeningTitle = () => {
    switch (result.screeningType) {
      case "diabetic-retinopathy":
        return "Diabetic Retinopathy";
      case "anemia":
        return "Anemia Detection";
      case "malnutrition":
        return "Malnutrition Screening";
      default:
        return "Medical Screening";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "text-[#5CA556]";
    if (confidence >= 0.6) return "text-yellow-600";
    return "text-red-600";
  };

  const getResultIcon = () => {
    const isNormal = result.result.toLowerCase().includes('normal') || 
                    result.result.toLowerCase().includes('no') ||
                    result.result.toLowerCase().includes('tidak');
    
    return isNormal ? (
      <CheckCircle className="w-8 h-8 text-[#5CA556]" />
    ) : (
      <AlertCircle className="w-8 h-8 text-yellow-600" />
    );
  };

  const handleNewScreening = () => {
    navigate('/screening-mode');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const downloadReport = () => {
    const reportData = {
      patient: result.patientData,
      screening: getScreeningTitle(),
      result: result.result,
      confidence: result.confidence,
      recommendations: result.recommendations,
      date: result.createdAt
    };

    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `screening-report-${result.patientData.name}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/camera', { 
                state: { 
                  screeningType: result.screeningType, 
                  patientData: result.patientData 
                } 
              })}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Hasil Screening</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] rounded-full flex items-center justify-center mx-auto mb-4">
            {getResultIcon()}
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Hasil Screening Selesai
          </h2>
          <p className="text-lg text-gray-600">
            Analisis telah selesai untuk {result.patientData.name}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Results */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 shadow-lg border-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Hasil Analisis</h3>
                <Badge variant="outline" className="text-[#3A90C3] border-[#3A90C3]">
                  {getScreeningTitle()}
                </Badge>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center space-x-3 mb-2">
                  {getResultIcon()}
                  <h4 className="text-lg font-semibold text-gray-900">{result.result}</h4>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Confidence Level:</span>
                  <span className={`font-semibold ${getConfidenceColor(result.confidence)}`}>
                    {(result.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Rekomendasi:</h4>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-[#5CA556] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-6 shadow-lg border-0">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Informasi Penting</h3>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm">
                  ⚠️ <strong>Disclaimer:</strong> Hasil screening ini adalah analisis awal menggunakan AI dan tidak menggantikan 
                  diagnosis medis profesional. Konsultasikan dengan dokter untuk evaluasi lebih lanjut.
                </p>
              </div>
            </Card>
          </div>

          {/* Patient Info & Actions */}
          <div className="space-y-6">
            <Card className="p-6 shadow-lg border-0">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Data Pasien</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nama:</span>
                  <span className="font-medium">{result.patientData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Umur:</span>
                  <span className="font-medium">{result.patientData.age} tahun</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jenis Kelamin:</span>
                  <span className="font-medium">
                    {result.patientData.gender === 'male' ? 'Laki-laki' : 
                     result.patientData.gender === 'female' ? 'Perempuan' : 'Lainnya'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal:</span>
                  <span className="font-medium">
                    {new Date(result.createdAt).toLocaleDateString('id-ID')}
                  </span>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <Button
                onClick={downloadReport}
                variant="outline"
                className="w-full border-[#3A90C3] text-[#3A90C3] hover:bg-[#3A90C3] hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Laporan
              </Button>

              <Button
                onClick={handleNewScreening}
                className="w-full bg-[#5CA556] hover:bg-[#4a8f47] text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Screening Baru
              </Button>

              <Button
                onClick={handleBackToHome}
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Home className="w-4 h-4 mr-2" />
                Kembali ke Beranda
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
