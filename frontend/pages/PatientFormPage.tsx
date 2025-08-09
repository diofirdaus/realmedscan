import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, User } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function PatientFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const screeningType = location.state?.screeningType;

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.age || !formData.gender) {
      toast({
        title: "Data Tidak Lengkap",
        description: "Mohon lengkapi semua field yang diperlukan",
        variant: "destructive"
      });
      return;
    }

    if (parseInt(formData.age) < 1 || parseInt(formData.age) > 120) {
      toast({
        title: "Umur Tidak Valid",
        description: "Mohon masukkan umur yang valid (1-120 tahun)",
        variant: "destructive"
      });
      return;
    }

    navigate('/camera', {
      state: {
        screeningType,
        patientData: {
          name: formData.name,
          age: parseInt(formData.age),
          gender: formData.gender
        }
      }
    });
  };

  const getScreeningTitle = () => {
    switch (screeningType) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/screening-mode')}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Data Pasien</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Input Data Pasien
          </h2>
          <p className="text-lg text-gray-600">
            Screening: <span className="font-semibold text-[#3A90C3]">{getScreeningTitle()}</span>
          </p>
        </div>

        <Card className="p-8 shadow-lg border-0">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                Nama Lengkap *
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Masukkan nama lengkap"
                className="h-12 border-gray-300 focus:border-[#5CA556] focus:ring-[#5CA556]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="age" className="text-sm font-medium text-gray-700">
                Umur *
              </Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Masukkan umur"
                min="1"
                max="120"
                className="h-12 border-gray-300 focus:border-[#5CA556] focus:ring-[#5CA556]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender" className="text-sm font-medium text-gray-700">
                Jenis Kelamin *
              </Label>
              <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                <SelectTrigger className="h-12 border-gray-300 focus:border-[#5CA556] focus:ring-[#5CA556]">
                  <SelectValue placeholder="Pilih jenis kelamin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Laki-laki</SelectItem>
                  <SelectItem value="female">Perempuan</SelectItem>
                  <SelectItem value="other">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-6">
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Lanjut ke Kamera
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}
