import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

const nasaImages = [
  "https://apod.nasa.gov/apod/image/2401/M42_Spitzer_1019.jpg",
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80",
  "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
];

export default function HeroSection({ data }: Props) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [imgIndex, setImgIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);

  // Typewriter effect
  useEffect(() => {
    const tagline = data.taglines[taglineIndex];
    let i = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      if (i < tagline.length) {
        setDisplayedText(tagline.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setTaglineIndex((prev) => (prev + 1) % data.taglines.length);
        }, 2000);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [taglineIndex, data.taglines]);

  // Bg image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((i) => (i + 1) % nasaImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "2rem",
      }}
    >
      {/* NASA space background */}
      {nasaImages.map((src, i) => (
        <motion.div
          key={src}
          animate={{ opacity: i === imgIndex ? 0.18 : 0 }}
          transition={{ duration: 2 }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 1,
          }}
        />
      ))}

      {/* Gradient overlays */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(30,10,80,0.5) 0%, rgba(6,8,18,0.95) 70%)",
        zIndex: 2,
      }} />
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "40%",
        background: "linear-gradient(to top, rgba(6,8,18,1) 0%, transparent 100%)",
        zIndex: 3,
      }} />

      {/* Orbiting planet decoration */}
      <div style={{ position: "absolute", top: "15%", right: "8%", zIndex: 4 }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ width: 160, height: 160, position: "relative" }}
        >
          {/* Planet */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "radial-gradient(circle at 35% 35%, #9b6fd4, #4a1a8a)",
            boxShadow: "0 0 30px rgba(155,111,212,0.6), inset -10px -10px 20px rgba(0,0,0,0.5)",
          }} />
          {/* Ring */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%) rotateX(75deg)",
            width: 100,
            height: 100,
            borderRadius: "50%",
            border: "2px solid rgba(155,111,212,0.4)",
            boxShadow: "0 0 10px rgba(155,111,212,0.3)",
          }} />
          {/* Moon */}
          <motion.div
            style={{
              position: "absolute",
              top: 5,
              left: "50%",
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #e0d8ff, #a090c0)",
              marginLeft: -7,
              boxShadow: "0 0 10px rgba(200,180,255,0.6)",
            }}
          />
        </motion.div>
      </div>

      {/* UFO accent */}
      <motion.div
        animate={{ x: [0, 80, -40, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: "20%", left: "5%", zIndex: 4, fontSize: "2.5rem", filter: "drop-shadow(0 0 15px rgba(100,255,100,0.7))" }}
      >
        🛸
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ position: "relative", zIndex: 5, textAlign: "center", maxWidth: 900, rotateX, rotateY }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.4rem 1rem",
            borderRadius: 99,
            background: "rgba(138,180,248,0.1)",
            border: "1px solid rgba(138,180,248,0.25)",
            marginBottom: "2rem",
            fontSize: "0.8rem",
            color: "#8ab4f8",
            letterSpacing: "0.15em",
            fontWeight: 500,
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#8ab4f8" }}
          />
          AVAILABLE FOR OPPORTUNITIES
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: "clamp(3rem, 10vw, 7rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: "0.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{
            background: "linear-gradient(135deg, #ffffff 0%, #8ab4f8 40%, #c084fc 70%, #80deea 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            {data.name}
          </span>
        </motion.h1>

        {/* Tagline typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
            fontWeight: 600,
            color: "#8ab4f8",
            minHeight: "2.5rem",
            marginBottom: "1.5rem",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}
        >
          <span className="typing-cursor">{displayedText}</span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            color: "rgba(255,255,255,0.65)",
            maxWidth: 600,
            margin: "0 auto 3rem",
            lineHeight: 1.7,
          }}
        >
          {data.bio}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}
        >
          {[
            { label: "CVEs Published", value: "5+" },
            { label: "Projects Built", value: "30+" },
            { label: "Shows Performed", value: "50+" },
            { label: "GitHub Stars", value: "500+" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              style={{
                textAlign: "center",
                padding: "1rem 1.5rem",
                borderRadius: 12,
                background: "rgba(138,180,248,0.06)",
                border: "1px solid rgba(138,180,248,0.12)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#8ab4f8", fontFamily: "monospace" }}>
                {stat.value}
              </div>
              <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", marginTop: "0.2rem" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(138,180,248,0.5)" }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToAbout}
            style={{
              padding: "0.9rem 2.5rem",
              borderRadius: 12,
              background: "linear-gradient(135deg, #8ab4f8, #c084fc)",
              border: "none",
              color: "#000",
              fontFamily: "inherit",
              fontWeight: 700,
              fontSize: "1rem",
              cursor: "pointer",
              letterSpacing: "0.05em",
            }}
          >
            Explore My Universe ✦
          </motion.button>
          <motion.a
            href={`mailto:${data.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "0.9rem 2.5rem",
              borderRadius: 12,
              background: "transparent",
              border: "1px solid rgba(138,180,248,0.4)",
              color: "#8ab4f8",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
              letterSpacing: "0.05em",
              display: "inline-block",
            }}
          >
            Get in Touch →
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          color: "rgba(255,255,255,0.4)",
          fontSize: "0.7rem",
          letterSpacing: "0.2em",
        }}
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            width: 24,
            height: 40,
            border: "1px solid rgba(138,180,248,0.3)",
            borderRadius: 12,
            display: "flex",
            justifyContent: "center",
            paddingTop: "0.3rem",
          }}
        >
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 4, height: 8, borderRadius: 2, background: "#8ab4f8" }}
          />
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: `${Math.random() * 100}vw`,
            y: "100vh",
            opacity: 0,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            borderRadius: "50%",
            background: ["#8ab4f8", "#c084fc", "#80deea", "#ffeb9c"][Math.floor(Math.random() * 4)],
            zIndex: 4,
            pointerEvents: "none",
          }}
        />
      ))}
    </section>
  );
}
