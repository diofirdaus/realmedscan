import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Eye, Heart, User, Calendar, CheckCircle, AlertCircle, Download } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import type { ScreeningResult } from "~backend/screening/types";

export default function HistoryPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [results, setResults] = useState<ScreeningResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<ScreeningResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    filterResults();
  }, [results, searchTerm, filterType]);

  const loadHistory = async () => {
    try {
      setIsLoading(true);
      const response = await backend.screening.getHistory();
      setResults(response.results);
    } catch (error) {
      console.error("Error loading history:", error);
      toast({
        title: "Error",
        description: "Gagal memuat riwayat screening",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const filterResults = () => {
    let filtered = results;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(result =>
        result.patientData.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by screening type
    if (filterType !== "all") {
      filtered = filtered.filter(result => result.screeningType === filterType);
    }

    setFilteredResults(filtered);
  };

  const getScreeningTitle = (type: string) => {
    switch (type) {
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

  const getScreeningIcon = (type: string) => {
    switch (type) {
      case "diabetic-retinopathy":
        return <Eye className="w-5 h-5 text-[#3A90C3]" />;
      case "anemia":
        return <Heart className="w-5 h-5 text-[#5CA556]" />;
      case "malnutrition":
        return <User className="w-5 h-5 text-[#3A90C3]" />;
      default:
        return <Eye className="w-5 h-5 text-gray-500" />;
    }
  };

  const getResultIcon = (result: string) => {
    const isNormal = result.toLowerCase().includes('normal') || 
                    result.toLowerCase().includes('no') ||
                    result.toLowerCase().includes('tidak');
    
    return isNormal ? (
      <CheckCircle className="w-5 h-5 text-[#5CA556]" />
    ) : (
      <AlertCircle className="w-5 h-5 text-yellow-600" />
    );
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "text-[#5CA556]";
    if (confidence >= 0.6) return "text-yellow-600";
    return "text-red-600";
  };

  const downloadReport = (result: ScreeningResult) => {
    const reportData = {
      patient: result.patientData,
      screening: getScreeningTitle(result.screeningType),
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
    link.download = `screening-report-${result.patientData.name}-${new Date(result.createdAt).toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const viewDetails = (result: ScreeningResult) => {
    navigate('/results', { state: { result } });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <p className="text-lg text-gray-600">Memuat riwayat...</p>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-900">Riwayat Screening</h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-[#5CA556] to-[#3A90C3] rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Riwayat Screening
          </h2>
          <p className="text-lg text-gray-600">
            Lihat semua hasil screening yang telah dilakukan
          </p>
        </div>

        {/* Filters */}
        <Card className="p-6 shadow-lg border-0 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Cari berdasarkan nama pasien..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-gray-300 focus:border-[#5CA556] focus:ring-[#5CA556]"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="h-12 border-gray-300 focus:border-[#5CA556] focus:ring-[#5CA556]">
                <SelectValue placeholder="Filter berdasarkan jenis screening" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Jenis</SelectItem>
                <SelectItem value="diabetic-retinopathy">Diabetic Retinopathy</SelectItem>
                <SelectItem value="anemia">Anemia Detection</SelectItem>
                <SelectItem value="malnutrition">Malnutrition Screening</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Results */}
        {filteredResults.length === 0 ? (
          <Card className="p-12 shadow-lg border-0 text-center">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {results.length === 0 ? "Belum Ada Riwayat" : "Tidak Ada Hasil"}
            </h3>
            <p className="text-gray-600 mb-6">
              {results.length === 0 
                ? "Belum ada screening yang dilakukan. Mulai screening pertama Anda!"
                : "Tidak ada hasil yang sesuai dengan filter yang dipilih."
              }
            </p>
            {results.length === 0 && (
              <Button
                onClick={() => navigate('/screening-mode')}
                className="bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white"
              >
                Mulai Screening
              </Button>
            )}
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredResults.map((result) => (
              <Card key={result.id} className="p-6 shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Patient Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center space-x-3 mb-3">
                      {getScreeningIcon(result.screeningType)}
                      <div>
                        <h3 className="font-semibold text-gray-900">{result.patientData.name}</h3>
                        <p className="text-sm text-gray-600">
                          {result.patientData.age} tahun • {result.patientData.gender === 'male' ? 'L' : result.patientData.gender === 'female' ? 'P' : 'Lainnya'}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[#3A90C3] border-[#3A90C3]">
                      {getScreeningTitle(result.screeningType)}
                    </Badge>
                  </div>

                  {/* Result Summary */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center space-x-3 mb-2">
                      {getResultIcon(result.result)}
                      <h4 className="font-semibold text-gray-900">{result.result}</h4>
                    </div>
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="text-sm text-gray-600">Confidence:</span>
                      <span className={`font-semibold ${getConfidenceColor(result.confidence)}`}>
                        {(result.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(result.createdAt).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-1 flex flex-col space-y-2">
                    <Button
                      onClick={() => viewDetails(result)}
                      variant="outline"
                      size="sm"
                      className="border-[#5CA556] text-[#5CA556] hover:bg-[#5CA556] hover:text-white"
                    >
                      Lihat Detail
                    </Button>
                    <Button
                      onClick={() => downloadReport(result)}
                      variant="outline"
                      size="sm"
                      className="border-[#3A90C3] text-[#3A90C3] hover:bg-[#3A90C3] hover:text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Summary Stats */}
        {results.length > 0 && (
          <Card className="p-6 shadow-lg border-0 mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Statistik</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#3A90C3]">{results.length}</div>
                <div className="text-sm text-gray-600">Total Screening</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#5CA556]">
                  {results.filter(r => r.screeningType === 'diabetic-retinopathy').length}
                </div>
                <div className="text-sm text-gray-600">Retinopathy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#5CA556]">
                  {results.filter(r => r.screeningType === 'anemia').length}
                </div>
                <div className="text-sm text-gray-600">Anemia</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#3A90C3]">
                  {results.filter(r => r.screeningType === 'malnutrition').length}
                </div>
                <div className="text-sm text-gray-600">Malnutrition</div>
              </div>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
