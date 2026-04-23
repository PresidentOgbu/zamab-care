import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import LongfieldHousePage from "./pages/LongfieldHousePage";
import ReferralsPage from "./pages/ReferralsPage";
import CareApproachPage from "./pages/CareApproachPage";
import ContactPage from "./pages/ContactPage";
import CareersPage from "./pages/CareersPage";
import NewsPage from "./pages/NewsPage";

export default function App() {
  useEffect(() => {
    document.title =
      "Zamab Care | Longfield House — Respite Care for Children in Ireland";
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/longfield-house" element={<LongfieldHousePage />} />
          <Route path="/referrals" element={<ReferralsPage />} />
          <Route path="/care-approach" element={<CareApproachPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/news" element={<NewsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
