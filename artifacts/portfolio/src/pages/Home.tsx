import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import LaunchSequence from "../components/LaunchSequence";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import ExperienceSection from "../components/ExperienceSection";
import CreativeSection from "../components/CreativeSection";
import ContactSection from "../components/ContactSection";
import TerminalSection from "../components/TerminalSection";
import FunFactsSection from "../components/FunFactsSection";
import Footer from "../components/Footer";
import StarField from "../components/StarField";
import NebulaBg from "../components/NebulaBg";
import AdminPanel from "../components/AdminPanel";
import CustomCursor from "../components/CustomCursor";
import ScrollProgress from "../components/ScrollProgress";
import { getPortfolioData, savePortfolioData } from "../data/portfolio";
import type { PortfolioData } from "../data/portfolio";

export default function Home() {
  const [launched, setLaunched] = useState(false);
  const [data, setData] = useState<PortfolioData>(getPortfolioData);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const visited = sessionStorage.getItem("sd_visited");
    if (visited) setLaunched(true);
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

      <AnimatePresence>
        {!launched && <LaunchSequence onComplete={handleLaunchComplete} />}
      </AnimatePresence>

      <AnimatePresence>
        {adminOpen && (
          <AdminPanel
            data={data}
            onSave={handleSave}
            onClose={() => setAdminOpen(false)}
          />
        )}
      </AnimatePresence>

      {launched && (
        <div style={{ position: "relative", minHeight: "100vh", background: "hsl(220 20% 6%)" }}>
          <StarField />
          <NebulaBg />
          <ScrollProgress />

          <div style={{ position: "relative", zIndex: 2 }}>
            <Navbar onAdminOpen={() => setAdminOpen(true)} />

            <main>
              <HeroSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(138,180,248,0.15), transparent)", margin: "0 4rem" }} />

              <AboutSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.15), transparent)", margin: "0 4rem" }} />

              <SkillsSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(52,211,153,0.15), transparent)", margin: "0 4rem" }} />

              <ProjectsSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(138,180,248,0.12), transparent)", margin: "0 4rem" }} />

              <ExperienceSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(251,191,36,0.15), transparent)", margin: "0 4rem" }} />

              <CreativeSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(52,211,153,0.12), transparent)", margin: "0 4rem" }} />

              <TerminalSection data={data} />

              <FunFactsSection data={data} />

              <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(138,180,248,0.15), transparent)", margin: "0 4rem" }} />

              <ContactSection data={data} />
            </main>

            <Footer />
          </div>
        </div>
      )}
    </>
  );
}
