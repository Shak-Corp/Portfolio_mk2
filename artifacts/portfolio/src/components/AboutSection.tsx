import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

const nasaSpaceImage = "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80";

export default function AboutSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" style={{ padding: "8rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* Background accent */}
      <div style={{
        position: "absolute",
        right: "-20%",
        top: "10%",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(138,180,248,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span style={{
            fontSize: "0.8rem",
            color: "#8ab4f8",
            letterSpacing: "0.3em",
            fontFamily: "monospace",
            textTransform: "uppercase",
          }}>
            01 — MISSION BRIEFING
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, marginTop: "0.5rem" }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, #8ab4f8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              About Me
            </span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", alignItems: "start" }}>
          {/* Left: Image + details */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {/* Profile image placeholder */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{
                position: "relative",
                borderRadius: 20,
                overflow: "hidden",
                aspectRatio: "4/5",
                background: "linear-gradient(135deg, rgba(138,180,248,0.1), rgba(192,132,252,0.1))",
                border: "1px solid rgba(138,180,248,0.2)",
              }}
            >
              <img
                src={nasaSpaceImage}
                alt="Space — Shashank Daksh"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }}
              />
              {/* Overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(6,8,18,0.9) 0%, rgba(6,8,18,0.2) 60%)",
              }} />
              <div style={{
                position: "absolute",
                bottom: "1.5rem",
                left: "1.5rem",
                right: "1.5rem",
              }}>
                <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "white" }}>{data.name}</div>
                <div style={{ fontSize: "0.85rem", color: "#8ab4f8", fontFamily: "monospace", marginTop: "0.25rem" }}>
                  Developer · Hacker · Comedian · Musician
                </div>
              </div>
              {/* Corner decorations */}
              <div style={{ position: "absolute", top: 16, right: 16, width: 40, height: 40, border: "2px solid rgba(138,180,248,0.5)", borderRadius: "0 8px 0 0", borderLeft: "none", borderBottom: "none" }} />
              <div style={{ position: "absolute", bottom: 70, left: 16, width: 40, height: 40, border: "2px solid rgba(138,180,248,0.5)", borderRadius: "0 0 0 8px", borderRight: "none", borderTop: "none" }} />
            </motion.div>

            {/* Info cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { label: "Location", value: data.location, icon: "🌏" },
                { label: "Email", value: data.email.split("@")[0], icon: "📧" },
                { label: "GitHub", value: "@" + data.github, icon: "🐙" },
                { label: "Instagram", value: "@" + data.instagram, icon: "📸" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.03, y: -3 }}
                  style={{
                    padding: "1rem",
                    borderRadius: 12,
                    background: "rgba(138,180,248,0.05)",
                    border: "1px solid rgba(138,180,248,0.12)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <div style={{ fontSize: "1.2rem", marginBottom: "0.3rem" }}>{item.icon}</div>
                  <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#8ab4f8", fontWeight: 600, marginTop: "0.1rem", fontFamily: "monospace" }}>
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio text + achievements */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <div style={{ lineHeight: 1.9, fontSize: "1.05rem", color: "rgba(255,255,255,0.75)" }}>
              {data.about.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: i < data.about.split("\n\n").length - 1 ? "1.5rem" : 0 }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Dual identity badges */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {[
                { label: "💻 Full Stack Dev", color: "rgba(138,180,248,0.15)", border: "rgba(138,180,248,0.3)", text: "#8ab4f8" },
                { label: "🛡️ Security Researcher", color: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", text: "#f87171" },
                { label: "🎤 Stand-Up Comedian", color: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.3)", text: "#fbbf24" },
                { label: "🎵 Singer & Musician", color: "rgba(192,132,252,0.1)", border: "rgba(192,132,252,0.3)", text: "#c084fc" },
                { label: "🚀 Open Source Contributor", color: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.3)", text: "#34d399" },
              ].map((badge) => (
                <motion.span
                  key={badge.label}
                  whileHover={{ scale: 1.08, y: -3 }}
                  style={{
                    padding: "0.4rem 0.9rem",
                    borderRadius: 99,
                    background: badge.color,
                    border: `1px solid ${badge.border}`,
                    color: badge.text,
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "default",
                  }}
                >
                  {badge.label}
                </motion.span>
              ))}
            </div>

            {/* Achievements */}
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "white", marginBottom: "1rem", letterSpacing: "0.05em" }}>
                Mission Highlights
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {data.achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ x: 6 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem 1rem",
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      fontSize: "0.9rem",
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#8ab4f8", flexShrink: 0 }} />
                    {ach}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Extra space images */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <motion.div whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "3/2" }}>
                <img
                  src="https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=400&q=80"
                  alt="Nebula"
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
                />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "3/2" }}>
                <img
                  src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&q=80"
                  alt="Galaxy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
