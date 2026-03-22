import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

export default function ExperienceSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const iconMap: Record<string, string> = {
    "Cybersecurity Researcher": "🛡️",
    "Full Stack Developer": "💻",
    "Stand-Up Comedian": "🎤",
  };

  return (
    <section id="experience" style={{ padding: "8rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute",
        left: "-15%",
        bottom: "5%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span style={{ fontSize: "0.8rem", color: "#fbbf24", letterSpacing: "0.3em", fontFamily: "monospace" }}>
            04 — SPACE LOG
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, marginTop: "0.5rem" }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, #fbbf24 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Experience
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 2,
              background: "linear-gradient(to bottom, transparent, rgba(251,191,36,0.4), rgba(138,180,248,0.4), transparent)",
              transformOrigin: "top",
            }}
          />

          {data.experience.map((exp, i) => {
            const isLeft = i % 2 === 0;
            const icon = iconMap[exp.role] || "🚀";
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.2 + 0.3, duration: 0.7 }}
                style={{
                  display: "flex",
                  justifyContent: isLeft ? "flex-end" : "flex-start",
                  paddingRight: isLeft ? "calc(50% + 2.5rem)" : undefined,
                  paddingLeft: !isLeft ? "calc(50% + 2.5rem)" : undefined,
                  paddingBottom: "4rem",
                  position: "relative",
                }}
              >
                {/* Center dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.2 + 0.5 }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "1.5rem",
                    transform: "translate(-50%, -50%)",
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(6,8,18,1)",
                    border: "2px solid rgba(251,191,36,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    zIndex: 2,
                    boxShadow: "0 0 20px rgba(251,191,36,0.3)",
                  }}
                >
                  {icon}
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  style={{
                    width: "100%",
                    maxWidth: 420,
                    padding: "1.75rem",
                    borderRadius: 18,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "white", marginBottom: "0.2rem" }}>
                        {exp.role}
                      </h3>
                      <p style={{ fontSize: "0.9rem", color: "#fbbf24", fontWeight: 600 }}>
                        {exp.company}
                      </p>
                    </div>
                    <span style={{
                      padding: "0.25rem 0.75rem",
                      borderRadius: 99,
                      background: "rgba(251,191,36,0.1)",
                      border: "1px solid rgba(251,191,36,0.25)",
                      color: "rgba(251,191,36,0.8)",
                      fontSize: "0.75rem",
                      fontFamily: "monospace",
                      whiteSpace: "nowrap",
                    }}>
                      {exp.period}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: "1rem" }}>
                    {exp.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          padding: "0.2rem 0.6rem",
                          borderRadius: 6,
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "rgba(255,255,255,0.6)",
                          fontSize: "0.72rem",
                          fontFamily: "monospace",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #experience .timeline-item {
            padding-left: 2rem !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}
