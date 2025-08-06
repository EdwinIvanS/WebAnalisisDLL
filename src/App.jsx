import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AnalysisResult from "./pages/AnalysisResult";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/result" element={<AnalysisResult />} />
      </Routes>
    </BrowserRouter>
  );
}