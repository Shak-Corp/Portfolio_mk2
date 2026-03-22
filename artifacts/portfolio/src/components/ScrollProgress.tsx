import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [section, setSection] = useState("Home");

  useEffect(() => {
    const sections = [
      { id: "hero", label: "Home" },
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
      { id: "creative", label: "Creative" },
      { id: "contact", label: "Contact" },
    ];

    const onScroll = () => {
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s.id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setSection(s.label);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, #8ab4f8, #c084fc, #34d399)",
          transformOrigin: "0%",
          scaleX,
          zIndex: 9998,
        }}
      />
      {/* Section indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{
          position: "fixed",
          right: "1.5rem",
          bottom: "2rem",
          zIndex: 500,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <div style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          fontSize: "0.65rem",
          color: "rgba(138,180,248,0.6)",
          letterSpacing: "0.15em",
          fontFamily: "monospace",
        }}>
          {section.toUpperCase()}
        </div>
        <div style={{
          width: 1,
          height: 40,
          background: "linear-gradient(to bottom, rgba(138,180,248,0.6), transparent)",
        }} />
      </motion.div>
    </>
  );
}
