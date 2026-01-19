import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { Explore } from "./pages/Explore";
import { ProvinceDetail } from "./pages/ProvinceDetail";
import { CultureDetail } from "./pages/CultureDetail";
import { ScrollToTop } from "./components/layout/ScrollToTop";

// Placeholder components until user provides code or I create them
// const Dashboard = () => <div className="p-10">Dashboard Page (Coming Soon)</div>;
// const Explore = () => <div className="p-10">Explore Page (Coming Soon)</div>;
// const ProvinceDetail = () => <div className="p-10">Province Detail Page (Coming Soon)</div>;
// const CultureDetail = () => <div className="p-10">Culture Detail Page (Coming Soon)</div>;

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/province/:slug" element={<ProvinceDetail />} />
        <Route path="/culture/:slug" element={<CultureDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
