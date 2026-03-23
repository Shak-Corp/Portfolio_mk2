import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props { data: PortfolioData; }

const roleIcons = [
  <svg key="dev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8ab4f8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  <svg key="sec" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L3 7v5c0 5 3.6 9.7 9 11 5.4-1.3 9-6 9-11V7z"/></svg>,
  <svg key="mic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10a7 7 0 0 1-14 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>,
  <svg key="music" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="18" r="3"/><circle cx="19" cy="15" r="3"/><path d="M12 18V8l8-3v7"/></svg>,
];

const roleColors = [
  { accent: "#8ab4f8" },
  { accent: "#34d399" },
  { accent: "#fbbf24" },
  { accent: "#c084fc" },
];

export default function ExperienceSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" style={{ padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "-10%", top: "40%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(138,180,248,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 900, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#8ab4f8", letterSpacing: "0.35em", fontFamily: "monospace" }}>05 — THE JOURNEY</span>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #8ab4f8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>How I Spent</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #c084fc 0%, #fbbf24 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>My Time</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7 }}>
            Professionally, artistically, and occasionally at 3AM when I should've been sleeping.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom, rgba(138,180,248,0.5), rgba(192,132,252,0.3), transparent)", transformOrigin: "top" }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {data.experience.map((exp, i) => {
              const col = roleColors[i % roleColors.length];
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.15, type: "spring", stiffness: 80 }}
                  style={{ display: "flex", gap: "2.5rem", alignItems: "flex-start" }}
                >
                  {/* Dot */}
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <motion.div
                      animate={{ boxShadow: [`0 0 0 0 ${col.accent}40`, `0 0 0 12px ${col.accent}00`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                      style={{ width: 48, height: 48, borderRadius: "50%", background: `${col.accent}18`, border: `2px solid ${col.accent}50`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}
                    >
                      {roleIcons[i % roleIcons.length]}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ flex: 1, paddingBottom: "1rem" }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "white", margin: "0 0 0.25rem", letterSpacing: "-0.01em" }}>{exp.role}</h3>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "0.88rem", color: col.accent, fontWeight: 600 }}>{exp.company}</span>
                          <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "inline-block" }} />
                          <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>{exp.period}</span>
                        </div>
                      </div>
                    </div>

                    <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, margin: "0 0 1.25rem" }}>
                      {exp.description}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                      {exp.technologies.map((tech) => (
                        <span key={tech} style={{ padding: "0.25rem 0.7rem", borderRadius: 99, background: `${col.accent}0e`, border: `1px solid ${col.accent}25`, color: col.accent, fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.03em" }}>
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

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          style={{ marginTop: "4rem", padding: "2rem", borderRadius: 16, background: "rgba(138,180,248,0.04)", border: "1px solid rgba(138,180,248,0.12)", textAlign: "center", position: "relative" }}
        >
          <span style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", fontSize: "3rem", color: "#8ab4f8", opacity: 0.25, lineHeight: 1 }}>"</span>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.7)", fontStyle: "italic", lineHeight: 1.8, margin: 0 }}>
            The best code I've ever written was the one that got me from knowing nothing to knowing something. The second best was the one that fixed a critical CVE at 2AM. Equally proud of both.
          </p>
          <div style={{ marginTop: "1rem", fontSize: "0.78rem", color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>— Shashank Daksh, probably at 2AM</div>
        </motion.div>
      </div>
    </section>
  );
}
