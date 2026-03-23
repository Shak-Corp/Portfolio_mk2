import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import GlitchText from "./GlitchText";
import type { PortfolioData } from "../data/portfolio";
import { IconRocket, IconShield, IconMic, IconMusicNote, IconLock, IconGitHub, IconMail } from "./Icons";

interface Props {
  data: PortfolioData;
}

const nasaImages = [
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80",
  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
  "https://images.unsplash.com/photo-1484600899469-230e8d1d59c0?w=1920&q=80",
  "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1920&q=80",
];

export default function HeroSection({ data }: Props) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isErasing, setIsErasing] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(smoothY, [-400, 400], [6, -6]);
  const rotateY = useTransform(smoothX, [-400, 400], [-6, 6]);

  // Typewriter with erase effect
  useEffect(() => {
    const tagline = data.taglines[taglineIndex];
    let i = 0;
    let erasing = false;
    let current = "";

    const tick = () => {
      if (!erasing) {
        if (i < tagline.length) {
          current = tagline.slice(0, i + 1);
          setDisplayedText(current);
          i++;
          return setTimeout(tick, 65);
        } else {
          return setTimeout(() => {
            erasing = true;
            setIsErasing(true);
            tick();
          }, 2000);
        }
      } else {
        if (i > 0) {
          i--;
          current = tagline.slice(0, i);
          setDisplayedText(current);
          return setTimeout(tick, 30);
        } else {
          erasing = false;
          setIsErasing(false);
          setTaglineIndex((prev) => (prev + 1) % data.taglines.length);
        }
      }
    };

    const timeout = setTimeout(tick, 100);
    return () => clearTimeout(timeout);
  }, [taglineIndex, data.taglines]);

  useEffect(() => {
    const id = setInterval(() => setImgIndex((i) => (i + 1) % nasaImages.length), 5000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "7rem 2rem 4rem" }}
    >
      {/* NASA background slideshow */}
      {nasaImages.map((src, i) => (
        <motion.div
          key={src}
          animate={{ opacity: i === imgIndex ? 0.22 : 0, scale: i === imgIndex ? 1.05 : 1 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0, backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center", zIndex: 1 }}
        />
      ))}

      {/* Layered gradients */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 100% 80% at 50% 30%, rgba(30,10,100,0.6) 0%, rgba(6,8,18,0.97) 70%)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: "linear-gradient(to top, hsl(220 20% 6%) 0%, transparent 100%)", zIndex: 3 }} />

      {/* Animated grid overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2, opacity: 0.03,
        backgroundImage: "linear-gradient(rgba(138,180,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(138,180,248,1) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Saturn-like planet */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", top: "8%", right: "5%", zIndex: 4, width: 180, height: 180 }}
      >
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 70, height: 70, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c084fc, #6b21a8)", boxShadow: "0 0 40px rgba(192,132,252,0.5), inset -8px -8px 20px rgba(0,0,0,0.6)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) rotateX(72deg)", width: 130, height: 130, borderRadius: "50%", border: "3px solid rgba(192,132,252,0.3)", boxShadow: "0 0 12px rgba(192,132,252,0.2)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) rotateX(72deg)", width: 110, height: 110, borderRadius: "50%", border: "1px solid rgba(192,132,252,0.15)" }} />
        {/* Moon */}
        <div style={{ position: "absolute", top: 10, left: "50%", marginLeft: -8, width: 16, height: 16, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #e8d5ff, #a78bfa)", boxShadow: "0 0 12px rgba(167,139,250,0.7)" }} />
      </motion.div>

      {/* Custom SVG UFO — floating left */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -25, 15, 0], rotate: [0, 5, -3, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: "18%", left: "4%", zIndex: 4 }}
      >
        <motion.svg
          width="clamp(48px, 6vw, 80px)"
          height="clamp(32px, 4vw, 55px)"
          viewBox="0 0 80 55"
          fill="none"
          animate={{ filter: ["drop-shadow(0 0 8px rgba(100,255,100,0.4))", "drop-shadow(0 0 22px rgba(100,255,100,0.9))", "drop-shadow(0 0 8px rgba(100,255,100,0.4))"] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {/* Body */}
          <ellipse cx="40" cy="22" rx="38" ry="13" fill="#1a2a1a" stroke="#4ade80" strokeWidth="1.2" />
          <ellipse cx="40" cy="18" rx="22" ry="10" fill="#0d1f0d" stroke="#34d399" strokeWidth="1" />
          {/* Dome */}
          <path d="M22 18 Q40 2 58 18" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="1" />
          {/* Lights */}
          {[20, 35, 50, 65].map((x, i) => (
            <motion.circle key={i} cx={x} cy="27" r="3" fill={["#34d399","#8ab4f8","#c084fc","#fbbf24"][i]}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
          {/* Beam */}
          <motion.path d="M28 35 L18 52 M40 35 L40 52 M52 35 L62 52" stroke="rgba(52,211,153,0.3)" strokeWidth="1"
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.svg>
      </motion.div>

      {/* Custom SVG Rocket — bottom right */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", bottom: "15%", right: "4%", zIndex: 4, opacity: 0.7 }}
      >
        <motion.svg
          width="clamp(30px, 4vw, 50px)"
          height="clamp(50px, 6vw, 80px)"
          viewBox="0 0 50 80"
          fill="none"
          animate={{ filter: ["drop-shadow(0 0 6px rgba(251,146,60,0.4))", "drop-shadow(0 0 18px rgba(251,146,60,0.8))", "drop-shadow(0 0 6px rgba(251,146,60,0.4))"] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Body */}
          <path d="M25 5 Q35 10 38 35 L12 35 Q15 10 25 5z" fill="#1a1a2e" stroke="#8ab4f8" strokeWidth="1.2" />
          {/* Nose */}
          <path d="M25 5 Q30 2 33 8 L25 5z" fill="#c084fc" />
          {/* Window */}
          <circle cx="25" cy="22" r="6" fill="rgba(138,180,248,0.1)" stroke="#8ab4f8" strokeWidth="1" />
          <circle cx="25" cy="22" r="3" fill="rgba(138,180,248,0.3)" />
          {/* Fins */}
          <path d="M12 30 L4 45 L16 38z" fill="#1a1a2e" stroke="#8ab4f8" strokeWidth="1" />
          <path d="M38 30 L46 45 L34 38z" fill="#1a1a2e" stroke="#8ab4f8" strokeWidth="1" />
          {/* Exhaust */}
          <motion.path d="M18 38 Q25 52 32 38"
            stroke="#fb923c" strokeWidth="2" fill="none"
            animate={{ d: ["M18 38 Q25 52 32 38", "M18 38 Q25 58 32 38", "M18 38 Q25 46 32 38"] }}
            transition={{ duration: 0.4, repeat: Infinity }}
          />
          <motion.path d="M21 38 Q25 62 29 38"
            stroke="#fbbf24" strokeWidth="1.5" fill="none"
            animate={{ d: ["M21 38 Q25 62 29 38", "M21 38 Q25 70 29 38", "M21 38 Q25 55 29 38"] }}
            transition={{ duration: 0.35, repeat: Infinity, delay: 0.1 }}
          />
        </motion.svg>
      </motion.div>

      {/* Main content with 3D tilt */}
      <motion.div
        style={{ position: "relative", zIndex: 5, textAlign: "center", maxWidth: 950, rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", padding: "0.45rem 1.1rem", borderRadius: 99, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)", marginBottom: "2rem", fontSize: "0.78rem", color: "#34d399", letterSpacing: "0.18em", fontWeight: 600, fontFamily: "monospace" }}
        >
          <motion.span animate={{ opacity: [1, 0, 1], scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 8px #34d399" }} />
          SYSTEMS ONLINE · OPEN TO WORK
        </motion.div>

        {/* Name with glitch */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          style={{ fontSize: "clamp(3.5rem, 11vw, 8rem)", fontWeight: 900, lineHeight: 0.95, marginBottom: "1rem", letterSpacing: "-0.03em" }}
        >
          <GlitchText
            text="Shashank"
            style={{
              display: "block",
              background: "linear-gradient(135deg, #ffffff 0%, #8ab4f8 50%, #c084fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 40px rgba(138,180,248,0.3))",
            }}
            interval={6000}
          />
          <GlitchText
            text="Daksh"
            style={{
              display: "block",
              background: "linear-gradient(135deg, #c084fc 0%, #80deea 60%, #8ab4f8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            interval={9000}
          />
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.6rem)", fontWeight: 600, minHeight: "2.2rem", marginBottom: "1.75rem", fontFamily: "monospace", letterSpacing: "0.03em" }}
        >
          <span style={{ color: "#8ab4f8" }}>{displayedText}</span>
          <span style={{ color: isErasing ? "#f87171" : "#34d399", animation: "blink 1s infinite" }}>▋</span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)", color: "rgba(255,255,255,0.62)", maxWidth: 650, margin: "0 auto 2.5rem", lineHeight: 1.75 }}
        >
          {data.bio}
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}
        >
          {[
            { value: "5+", label: "CVEs", Icon: IconLock, color: "#f87171" },
            { value: "30+", label: "Projects", Icon: IconRocket, color: "#8ab4f8" },
            { value: "50+", label: "Shows", Icon: IconMic, color: "#fbbf24" },
            { value: "500+", label: "Stars", Icon: IconShield, color: "#c084fc" },
            { value: "10K+", label: "Bounties", Icon: IconMusicNote, color: "#34d399" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.08, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.12, y: -6, boxShadow: "0 0 30px rgba(138,180,248,0.3)" }}
              style={{ textAlign: "center", padding: "1rem 1.25rem", borderRadius: 14, background: "rgba(138,180,248,0.06)", border: "1px solid rgba(138,180,248,0.14)", backdropFilter: "blur(12px)", cursor: "default", minWidth: 90 }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.3rem" }}>
                <s.Icon size={18} color={s.color} />
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#8ab4f8", fontFamily: "monospace", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.12em", marginTop: "0.2rem" }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <motion.button
            onClick={() => scrollTo("about")}
            whileHover={{ scale: 1.06, boxShadow: "0 0 50px rgba(138,180,248,0.6), 0 0 100px rgba(138,180,248,0.2)" }}
            whileTap={{ scale: 0.96 }}
            style={{ padding: "1rem 2.75rem", borderRadius: 14, background: "linear-gradient(135deg, #8ab4f8 0%, #c084fc 100%)", border: "none", color: "#050810", fontFamily: "inherit", fontWeight: 800, fontSize: "1rem", cursor: "pointer", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            Explore
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6h6M6 3l3 3-3 3" stroke="#050810" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </motion.button>
          <motion.a
            href={`https://github.com/${data.github}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06, borderColor: "rgba(138,180,248,0.8)", color: "#fff" }}
            whileTap={{ scale: 0.96 }}
            style={{ padding: "1rem 2.75rem", borderRadius: 14, background: "transparent", border: "1px solid rgba(138,180,248,0.3)", color: "#8ab4f8", textDecoration: "none", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "0.5rem", transition: "all 0.3s" }}
          >
            <IconGitHub size={18} color="currentColor" />
            Shak-Corp
          </motion.a>
          <motion.a
            href={`mailto:${data.email}`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            style={{ padding: "1rem 2.75rem", borderRadius: 14, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.3)", color: "#34d399", textDecoration: "none", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            Contact →
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => scrollTo("about")}
        style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", zIndex: 5, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
      >
        <span style={{ fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 22, height: 38, border: "1px solid rgba(138,180,248,0.25)", borderRadius: 11, display: "flex", justifyContent: "center", paddingTop: 6 }}
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [0.8, 0.2, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ width: 3, height: 8, borderRadius: 2, background: "#8ab4f8" }}
          />
        </motion.div>
      </motion.div>

      {/* Rising particles */}
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.div
          key={"p" + i}
          initial={{ x: `${Math.random() * 100}vw`, y: "110vh", opacity: 0 }}
          animate={{ y: "-15vh", opacity: [0, Math.random() * 0.5 + 0.1, Math.random() * 0.5 + 0.1, 0] }}
          transition={{ duration: Math.random() * 12 + 10, repeat: Infinity, delay: Math.random() * 12, ease: "linear" }}
          style={{ position: "absolute", width: Math.random() * 4 + 1, height: Math.random() * 4 + 1, borderRadius: "50%", background: ["#8ab4f8", "#c084fc", "#80deea", "#fbbf24", "#f87171"][Math.floor(Math.random() * 5)], zIndex: 4, pointerEvents: "none" }}
        />
      ))}
    </section>
  );
}
