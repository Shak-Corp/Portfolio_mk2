import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

const categoryColors: Record<string, { bg: string; text: string; glow: string }> = {
  Languages: { bg: "rgba(138,180,248,0.1)", text: "#8ab4f8", glow: "rgba(138,180,248,0.4)" },
  Security: { bg: "rgba(239,68,68,0.1)", text: "#f87171", glow: "rgba(239,68,68,0.4)" },
  Frontend: { bg: "rgba(251,191,36,0.1)", text: "#fbbf24", glow: "rgba(251,191,36,0.4)" },
  Backend: { bg: "rgba(52,211,153,0.1)", text: "#34d399", glow: "rgba(52,211,153,0.4)" },
  Systems: { bg: "rgba(192,132,252,0.1)", text: "#c084fc", glow: "rgba(192,132,252,0.4)" },
  Tools: { bg: "rgba(251,113,133,0.1)", text: "#fb7185", glow: "rgba(251,113,133,0.4)" },
};

export default function SkillsSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const categories = Array.from(new Set(data.skills.map((s) => s.category)));

  return (
    <section id="skills" style={{ padding: "8rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute",
        left: "-20%",
        top: "20%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(192,132,252,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span style={{ fontSize: "0.8rem", color: "#c084fc", letterSpacing: "0.3em", fontFamily: "monospace" }}>
            02 — CAPABILITY MATRIX
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, marginTop: "0.5rem" }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, #c084fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Skills & Arsenal
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1rem", maxWidth: 500, margin: "1rem auto 0" }}>
            Technologies I've mastered across development, security, and creative domains
          </p>
        </motion.div>

        {/* Skills grid by category */}
        {categories.map((category, ci) => {
          const catSkills = data.skills.filter((s) => s.category === category);
          const colors = categoryColors[category] || categoryColors.Languages;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.15, duration: 0.7 }}
              style={{ marginBottom: "3rem" }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1.5rem",
              }}>
                <span style={{
                  padding: "0.3rem 1rem",
                  borderRadius: 99,
                  background: colors.bg,
                  color: colors.text,
                  border: `1px solid ${colors.text}33`,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                }}>
                  {category}
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${colors.text}33, transparent)` }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
                {catSkills.map((skill, si) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: ci * 0.15 + si * 0.07 }}
                    whileHover={{ scale: 1.03, y: -4 }}
                    className="skill-card"
                    style={{
                      padding: "1.25rem 1.5rem",
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      backdropFilter: "blur(10px)",
                      transition: "all 0.3s ease",
                      cursor: "default",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <span style={{ fontSize: "1.4rem" }}>{skill.icon}</span>
                        <span style={{ fontWeight: 600, fontSize: "0.95rem", color: "rgba(255,255,255,0.9)" }}>
                          {skill.name}
                        </span>
                      </div>
                      <span style={{ fontSize: "0.85rem", fontFamily: "monospace", color: colors.text, fontWeight: 700 }}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: ci * 0.15 + si * 0.07 + 0.3, ease: "easeOut" }}
                        className="skill-bar-fill"
                        style={{
                          height: "100%",
                          borderRadius: 2,
                          background: `linear-gradient(90deg, ${colors.text}, ${colors.text}99)`,
                          boxShadow: `0 0 10px ${colors.glow}`,
                          transition: "box-shadow 0.3s",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* Skill planet decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{ textAlign: "center", marginTop: "4rem", position: "relative" }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" }}>
            {[
              { label: "Languages", count: data.skills.filter(s => s.category === "Languages").length, icon: "🔤" },
              { label: "Security", count: data.skills.filter(s => s.category === "Security").length, icon: "🛡️" },
              { label: "Frameworks", count: data.skills.filter(s => ["Frontend","Backend"].includes(s.category)).length, icon: "⚙️" },
              { label: "Tools", count: data.skills.filter(s => ["Systems","Tools"].includes(s.category)).length, icon: "🔧" },
            ].map((cat) => (
              <motion.div
                key={cat.label}
                whileHover={{ scale: 1.1, y: -6 }}
                style={{
                  textAlign: "center",
                  padding: "1.5rem 2rem",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{cat.icon}</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#8ab4f8", fontFamily: "monospace" }}>{cat.count}+</div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }}>{cat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
