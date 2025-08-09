import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import HomePage from "./pages/HomePage";
import ScreeningModePage from "./pages/ScreeningModePage";
import PatientFormPage from "./pages/PatientFormPage";
import CameraPage from "./pages/CameraPage";
import ResultsPage from "./pages/ResultsPage";
import HistoryPage from "./pages/HistoryPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/screening-mode" element={<ScreeningModePage />} />
          <Route path="/patient-form" element={<PatientFormPage />} />
          <Route path="/camera" element={<CameraPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}
