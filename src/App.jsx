import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Homepage from "./Pages/Homepage";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Portfolio from "./Pages/Portfolio";

import TermsPage from "./Pages/TermsPage";
import PrivacyPage from "./Pages/PrivacyPage";
import ConfidentialityPage from "./Pages/ConfidentialityPage";
import HelpPage from "./Pages/HelpPage";
import HowItWorksPage from "./Pages/HowItWorksPage";
import CustomerSuccessPage from "./Pages/CustomerSuccessPage";
import StoriesPage from "./Pages/StoriesPage";
import TrustSafetyPage from "./Pages/TrustSafetyPage";
import QualityGuidePage from "./Pages/QualityGuidePage";
import CareersPage from "./Pages/CareersPage";
import FAQPage from "./Pages/FAQPage";
// import NotFound from "./Pages/NotFound"; // page 404

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <NavBar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />

        <Route path="/policies/terms" element={<TermsPage />} />
        <Route path="/policies/privacy" element={<PrivacyPage />} />
        <Route path="/policies/confidentiality" element={<ConfidentialityPage />} />
        <Route path="/policies/help" element={<HelpPage />} />

        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/customer-success" element={<CustomerSuccessPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/trust-safety" element={<TrustSafetyPage />} />
        <Route path="/quality-guide" element={<QualityGuidePage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/faqs" element={<FAQPage />} />

        {/* Route pour gérer les pages non trouvées */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
