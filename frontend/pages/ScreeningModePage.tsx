import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Eye, Heart, User } from "lucide-react";

export default function ScreeningModePage() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<string>("");

  const screeningModes = [
    {
      id: "diabetic-retinopathy",
      title: "Diabetic Retinopathy",
      description: "Deteksi retinopati diabetik melalui analisis citra retina",
      icon: Eye,
      color: "border-[#3A90C3] bg-[#3A90C3]/5",
      iconColor: "text-[#3A90C3]",
      instructions: "Pastikan mata dalam kondisi terang dan fokus pada kamera"
    },
    {
      id: "anemia",
      title: "Anemia Detection",
      description: "Screening anemia melalui analisis warna kuku",
      icon: Heart,
      color: "border-[#5CA556] bg-[#5CA556]/5",
      iconColor: "text-[#5CA556]",
      instructions: "Letakkan kuku di bawah cahaya yang cukup dan stabil"
    },
    {
      id: "malnutrition",
      title: "Malnutrition Screening",
      description: "Deteksi malnutrisi melalui analisis citra wajah",
      icon: User,
      color: "border-[#3A90C3] bg-[#3A90C3]/5",
      iconColor: "text-[#3A90C3]",
      instructions: "Pastikan wajah terlihat jelas dengan pencahayaan yang baik"
    }
  ];

  const handleContinue = () => {
    if (selectedMode) {
      navigate('/patient-form', { state: { screeningType: selectedMode } });
    }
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
              onClick={() => navigate('/')}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Pilih Mode Screening</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pilih Jenis Screening
          </h2>
          <p className="text-lg text-gray-600">
            Pilih salah satu mode screening yang tersedia
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          {screeningModes.map((mode) => (
            <Card
              key={mode.id}
              className={`p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedMode === mode.id
                  ? `${mode.color} border-2 shadow-lg scale-105`
                  : 'border border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedMode(mode.id)}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center ${mode.iconColor}`}>
                  <mode.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {mode.title}
                  </h3>
                  <p className="text-gray-600 mb-3">{mode.description}</p>
                  <p className="text-sm text-gray-500 italic">
                    💡 {mode.instructions}
                  </p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedMode === mode.id
                    ? 'border-[#5CA556] bg-[#5CA556]'
                    : 'border-gray-300'
                }`}>
                  {selectedMode === mode.id && (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={handleContinue}
            disabled={!selectedMode}
            size="lg"
            className="bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Lanjutkan
          </Button>
        </div>
      </main>
    </div>
  );
}
