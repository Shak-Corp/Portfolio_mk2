import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LaunchSequence from "../components/LaunchSequence";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import StarField from "../components/StarField";
import NebulaBg from "../components/NebulaBg";
import AdminPanel from "../components/AdminPanel";
import CustomCursor from "../components/CustomCursor";
import { getPortfolioData, savePortfolioData } from "../data/portfolio";
import type { PortfolioData } from "../data/portfolio";

export default function Home() {
  const [launched, setLaunched] = useState(false);
  const [data, setData] = useState<PortfolioData>(getPortfolioData);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    // Check if already visited this session
    const visited = sessionStorage.getItem("sd_visited");
    if (visited) {
      setLaunched(true);
    }
  }, []);

  const handleLaunchComplete = () => {
    sessionStorage.setItem("sd_visited", "1");
    setLaunched(true);
  };

  const handleSave = (newData: PortfolioData) => {
    setData(newData);
    savePortfolioData(newData);
  };

  return (
    <>
      <CustomCursor />
      <div className="noise-overlay" />

      {/* Launch sequence */}
      <AnimatePresence>
        {!launched && (
          <LaunchSequence onComplete={handleLaunchComplete} />
        )}
      </AnimatePresence>

      {/* Admin panel */}
      <AnimatePresence>
        {adminOpen && (
          <AdminPanel
            data={data}
            onSave={handleSave}
            onClose={() => setAdminOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main site */}
      {launched && (
        <div style={{ position: "relative", minHeight: "100vh", background: "hsl(220 20% 6%)" }}>
          {/* Persistent backgrounds */}
          <StarField />
          <NebulaBg />

          <div style={{ position: "relative", zIndex: 2 }}>
            <Navbar onAdminOpen={() => setAdminOpen(true)} />

            <main>
              <HeroSection data={data} />
              <div className="section-divider" />
              <AboutSection data={data} />
              <div className="section-divider" />
              <SkillsSection data={data} />
              <div className="section-divider" />
              <ProjectsSection data={data} />
              <div className="section-divider" />
              <ExperienceSection data={data} />
              <div className="section-divider" />
              <ContactSection data={data} />
            </main>

            <Footer />
          </div>
        </div>
      )}
    </>
  );
}
