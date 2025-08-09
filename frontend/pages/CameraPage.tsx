import { useState, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Camera, RotateCcw } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";

export default function CameraPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { screeningType, patientData } = location.state || {};
  
  const [isStreaming, setIsStreaming] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast({
        title: "Error Kamera",
        description: "Tidak dapat mengakses kamera. Pastikan izin kamera telah diberikan.",
        variant: "destructive"
      });
    }
  }, [toast]);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsStreaming(false);
    }
  }, []);

  const captureImage = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(imageData);
    stopCamera();
  }, [stopCamera]);

  const retakePhoto = useCallback(() => {
    setCapturedImage("");
    startCamera();
  }, [startCamera]);

  const processImage = async () => {
    if (!capturedImage || !patientData || !screeningType) {
      toast({
        title: "Data Tidak Lengkap",
        description: "Mohon capture gambar terlebih dahulu",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      const result = await backend.screening.processScreening({
        patientData,
        screeningType,
        imageData: capturedImage
      });

      navigate('/results', { state: { result } });
    } catch (error) {
      console.error("Error processing image:", error);
      toast({
        title: "Error Processing",
        description: "Terjadi kesalahan saat memproses gambar. Silakan coba lagi.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getInstructions = () => {
    switch (screeningType) {
      case "diabetic-retinopathy":
        return "Posisikan mata Anda di depan kamera dengan jarak sekitar 30cm. Pastikan mata terbuka lebar dan pencahayaan cukup.";
      case "anemia":
        return "Letakkan kuku jari tangan di depan kamera. Pastikan kuku bersih dan pencahayaan merata.";
      case "malnutrition":
        return "Posisikan wajah Anda di tengah frame kamera. Pastikan wajah terlihat jelas dengan pencahayaan yang baik.";
      default:
        return "Ikuti instruksi untuk pengambilan gambar yang optimal.";
    }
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
              onClick={() => {
                stopCamera();
                navigate('/patient-form', { state: { screeningType } });
              }}
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <h1 className="text-2xl font-bold text-gray-900">Capture Image</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Ambil Foto untuk Screening
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            {getScreeningTitle()} - {patientData?.name}
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-blue-800 text-sm">
              📋 <strong>Instruksi:</strong> {getInstructions()}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Camera/Preview Section */}
          <Card className="p-6 shadow-lg border-0">
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4 relative">
              {capturedImage ? (
                <img
                  src={capturedImage}
                  alt="Captured"
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              )}
              
              {!isStreaming && !capturedImage && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Kamera belum aktif</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              {!isStreaming && !capturedImage && (
                <Button
                  onClick={startCamera}
                  className="flex-1 bg-[#5CA556] hover:bg-[#4a8f47] text-white"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Aktifkan Kamera
                </Button>
              )}

              {isStreaming && !capturedImage && (
                <Button
                  onClick={captureImage}
                  className="flex-1 bg-[#3A90C3] hover:bg-[#2d7ba8] text-white"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Capture
                </Button>
              )}

              {capturedImage && (
                <Button
                  onClick={retakePhoto}
                  variant="outline"
                  className="flex-1 border-[#5CA556] text-[#5CA556] hover:bg-[#5CA556] hover:text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Ambil Ulang
                </Button>
              )}
            </div>
          </Card>

          {/* Patient Info & Actions */}
          <div className="space-y-6">
            <Card className="p-6 shadow-lg border-0">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Data Pasien</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nama:</span>
                  <span className="font-medium">{patientData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Umur:</span>
                  <span className="font-medium">{patientData?.age} tahun</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jenis Kelamin:</span>
                  <span className="font-medium">
                    {patientData?.gender === 'male' ? 'Laki-laki' : 
                     patientData?.gender === 'female' ? 'Perempuan' : 'Lainnya'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Screening:</span>
                  <span className="font-medium">{getScreeningTitle()}</span>
                </div>
              </div>
            </Card>

            {capturedImage && (
              <Button
                onClick={processImage}
                disabled={isProcessing}
                size="lg"
                className="w-full bg-gradient-to-r from-[#5CA556] to-[#3A90C3] hover:from-[#4a8f47] hover:to-[#2d7ba8] text-white py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isProcessing ? "Memproses..." : "Proses Screening"}
              </Button>
            )}
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </main>
    </div>
  );
}
