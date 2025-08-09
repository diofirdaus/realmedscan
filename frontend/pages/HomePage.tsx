import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, Eye, Heart, User, History } from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Eye,
      title: "Diabetic Retinopathy",
      description: "Deteksi dini retinopati diabetik melalui analisis citra retina",
      color: "text-[#3A90C3]"
    },
    {
      icon: Heart,
      title: "Anemia Detection",
      description: "Screening anemia melalui analisis warna kuku",
      color: "text-[#5CA556]"
    },
    {
      icon: User,
      title: "Malnutrition Screening",
      description: "Deteksi malnutrisi melalui analisis citra wajah",
      color: "text-[#3A90C3]"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">MEDSCAN</h1>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate('/history')}
              className="border-[#3A90C3] text-[#3A90C3] hover:bg-[#3A90C3] hover:text-white"
            >
              <History className="w-4 h-4 mr-2" />
              Riwayat
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Screening Kesehatan
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#5CA556] to-[#3A90C3]">
              Berbasis AI
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Platform screening medis canggih yang menggunakan teknologi AI untuk deteksi dini 
            berbagai kondisi kesehatan melalui analisis citra medis
          </p>
          <Button 
            onClick={() => navigate('/screening-mode')}
            size="lg"
            className="bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Mulai Screening
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center ${feature.color}`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* How it Works */}
        <div className={`bg-white rounded-2xl shadow-lg p-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '600ms' }}>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Cara Kerja</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Pilih Mode", desc: "Pilih jenis screening yang diinginkan" },
              { step: "2", title: "Input Data", desc: "Masukkan data pasien" },
              { step: "3", title: "Capture", desc: "Ambil foto sesuai panduan" },
              { step: "4", title: "Hasil", desc: "Dapatkan hasil analisis AI" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
