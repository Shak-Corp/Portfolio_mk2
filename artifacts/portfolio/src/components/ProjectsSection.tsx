import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props { data: PortfolioData; }

const allTags = ["All", "Featured", "Security", "Python", "React", "C", "Music", "Automation"];

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Active: { bg: "rgba(52,211,153,0.08)", text: "#34d399", border: "rgba(52,211,153,0.25)" },
  Beta: { bg: "rgba(251,191,36,0.08)", text: "#fbbf24", border: "rgba(251,191,36,0.25)" },
  Personal: { bg: "rgba(138,180,248,0.08)", text: "#8ab4f8", border: "rgba(138,180,248,0.25)" },
  Archive: { bg: "rgba(255,255,255,0.05)", text: "rgba(255,255,255,0.4)", border: "rgba(255,255,255,0.1)" },
};

export default function ProjectsSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTag, setActiveTag] = useState("All");

  const filtered = data.projects.filter((p) => {
    if (activeTag === "All") return true;
    if (activeTag === "Featured") return p.featured;
    return p.tags.some((t) => t.toLowerCase().includes(activeTag.toLowerCase()));
  });

  return (
    <section id="projects" style={{ padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: "-10%", top: "30%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(52,211,153,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(52,211,153,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#34d399", letterSpacing: "0.35em", fontFamily: "monospace" }}>03 — WHAT I'VE SHIPPED</span>
            <div style={{ height: 1, width: 40, background: "rgba(52,211,153,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #34d399 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Things I Built</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #8ab4f8 0%, #c084fc 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>and Actually Use</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7 }}>
            Projects that solve real problems. Some are tools. Some are experiments. Some are both.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginBottom: "3.5rem" }}
        >
          {allTags.map((tag) => (
            <motion.button
              key={tag}
              onClick={() => setActiveTag(tag)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "0.5rem 1.25rem", borderRadius: 99,
                border: activeTag === tag ? "1px solid rgba(52,211,153,0.6)" : "1px solid rgba(255,255,255,0.1)",
                background: activeTag === tag ? "rgba(52,211,153,0.12)" : "transparent",
                color: activeTag === tag ? "#34d399" : "rgba(255,255,255,0.5)",
                fontFamily: "inherit", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.25s",
              }}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "1.5rem" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const sc = statusColors[project.status || "Active"] || statusColors.Active;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -20 }}
                  transition={{ duration: 0.5, delay: i * 0.07, type: "spring", stiffness: 120 }}
                  whileHover={{ y: -10, boxShadow: project.featured ? "0 30px 70px rgba(138,180,248,0.15)" : "0 20px 50px rgba(0,0,0,0.3)" }}
                  style={{
                    borderRadius: 20,
                    background: project.featured ? "linear-gradient(145deg, rgba(138,180,248,0.05), rgba(192,132,252,0.05))" : "rgba(255,255,255,0.02)",
                    border: project.featured ? "1px solid rgba(138,180,248,0.2)" : "1px solid rgba(255,255,255,0.07)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    cursor: "default",
                  }}
                >
                  {/* Featured glow line */}
                  {project.featured && (
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #8ab4f8, #c084fc, transparent)" }} />
                  )}

                  {/* Header */}
                  <div style={{ padding: "1.75rem 1.75rem 0" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "1.1rem" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                          {project.featured && (
                            <span style={{ padding: "0.2rem 0.6rem", borderRadius: 99, background: "rgba(138,180,248,0.1)", border: "1px solid rgba(138,180,248,0.25)", color: "#8ab4f8", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", fontFamily: "monospace" }}>
                              FEATURED
                            </span>
                          )}
                          {project.status && (
                            <span style={{ padding: "0.2rem 0.6rem", borderRadius: 99, background: sc.bg, border: `1px solid ${sc.border}`, color: sc.text, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", fontFamily: "monospace" }}>
                              {project.status.toUpperCase()}
                            </span>
                          )}
                        </div>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "white", margin: 0, letterSpacing: "-0.01em" }}>{project.title}</h3>
                      </div>
                      <div style={{ width: 46, height: 46, borderRadius: 12, background: project.featured ? "rgba(138,180,248,0.1)" : "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={project.featured ? "#8ab4f8" : "rgba(255,255,255,0.3)"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          {project.tags.includes("Security") || project.tags.includes("Cybersecurity")
                            ? <><path d="M12 2L3 7v5c0 5 3.6 9.7 9 11 5.4-1.3 9-6 9-11V7z"/></>
                            : project.tags.includes("Music")
                            ? <><circle cx="9" cy="18" r="3"/><circle cx="19" cy="15" r="3"/><path d="M12 18V8l8-3v7"/></>
                            : project.tags.includes("Comedy")
                            ? <><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></>
                            : <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>
                          }
                        </svg>
                      </div>
                    </div>

                    <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, margin: "0 0 1.5rem" }}>{project.description}</p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.5rem" }}>
                      {project.tags.map((tag) => (
                        <span key={tag} style={{ padding: "0.25rem 0.7rem", borderRadius: 99, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.55)", fontSize: "0.75rem", fontWeight: 600 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{ marginTop: "auto", padding: "1.25rem 1.75rem", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: "0.75rem" }}>
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(138,180,248,0.12)" }}
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", borderRadius: 9, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600, transition: "all 0.25s" }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        Code
                      </motion.a>
                    )}
                    {project.link && (
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", borderRadius: 9, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", color: "#34d399", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600 }}
                      >
                        ↗ Live
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <motion.a
            href={`https://github.com/${data.github}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(138,180,248,0.2)" }}
            whileTap={{ scale: 0.97 }}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", padding: "1rem 2.5rem", borderRadius: 14, background: "rgba(138,180,248,0.06)", border: "1px solid rgba(138,180,248,0.2)", color: "#8ab4f8", textDecoration: "none", fontWeight: 700, fontSize: "0.95rem" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
