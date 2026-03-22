import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

const projectImages = [
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
  "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&q=80",
  "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80",
  "https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?w=600&q=80",
];

export default function ProjectsSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState<"all" | "featured">("all");
  const [hovered, setHovered] = useState<string | null>(null);

  const allTags = Array.from(new Set(data.projects.flatMap((p) => p.tags)));
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  const filtered = data.projects
    .filter((p) => filter === "all" || p.featured)
    .filter((p) => !tagFilter || p.tags.includes(tagFilter));

  return (
    <section id="projects" style={{ padding: "8rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute",
        right: "-10%",
        bottom: "10%",
        width: 400,
        height: 400,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span style={{ fontSize: "0.8rem", color: "#34d399", letterSpacing: "0.3em", fontFamily: "monospace" }}>
            03 — MISSION LOG
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, marginTop: "0.5rem" }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, #34d399 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem", justifyContent: "center" }}
        >
          {["all", "featured"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as "all" | "featured")}
              style={{
                padding: "0.5rem 1.25rem",
                borderRadius: 99,
                background: filter === f ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${filter === f ? "rgba(52,211,153,0.5)" : "rgba(255,255,255,0.1)"}`,
                color: filter === f ? "#34d399" : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                fontWeight: 500,
                transition: "all 0.2s",
                textTransform: "capitalize",
              }}
            >
              {f === "featured" ? "⭐ Featured" : "All Projects"}
            </button>
          ))}
          <div style={{ width: 1, background: "rgba(255,255,255,0.1)" }} />
          {allTags.slice(0, 6).map((tag) => (
            <button
              key={tag}
              onClick={() => setTagFilter(tagFilter === tag ? null : tag)}
              style={{
                padding: "0.4rem 1rem",
                borderRadius: 99,
                background: tagFilter === tag ? "rgba(138,180,248,0.2)" : "transparent",
                border: `1px solid ${tagFilter === tag ? "rgba(138,180,248,0.5)" : "rgba(255,255,255,0.08)"}`,
                color: tagFilter === tag ? "#8ab4f8" : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "0.78rem",
                transition: "all 0.2s",
              }}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter + tagFilter}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                className="project-card"
                style={{
                  borderRadius: 18,
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(10px)",
                  position: "relative",
                }}
              >
                {/* Project image */}
                <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                  <motion.img
                    animate={{ scale: hovered === project.id ? 1.1 : 1 }}
                    transition={{ duration: 0.5 }}
                    src={projectImages[i % projectImages.length]}
                    alt={project.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: hovered === project.id
                      ? "linear-gradient(to top, rgba(6,8,18,0.9) 0%, rgba(6,8,18,0.3) 100%)"
                      : "linear-gradient(to top, rgba(6,8,18,0.95) 0%, rgba(6,8,18,0.4) 100%)",
                    transition: "all 0.4s",
                  }} />
                  {project.featured && (
                    <div style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      padding: "0.25rem 0.75rem",
                      borderRadius: 99,
                      background: "rgba(251,191,36,0.15)",
                      border: "1px solid rgba(251,191,36,0.4)",
                      color: "#fbbf24",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                    }}>
                      ⭐ FEATURED
                    </div>
                  )}

                  {/* Hover overlay links */}
                  <AnimatePresence>
                    {hovered === project.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "1rem",
                        }}
                      >
                        {project.github && (
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                              padding: "0.6rem 1.25rem",
                              borderRadius: 8,
                              background: "rgba(255,255,255,0.15)",
                              backdropFilter: "blur(10px)",
                              border: "1px solid rgba(255,255,255,0.2)",
                              color: "white",
                              textDecoration: "none",
                              fontSize: "0.85rem",
                              fontWeight: 600,
                            }}
                          >
                            View Code ↗
                          </motion.a>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Project info */}
                <div style={{ padding: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "white", marginBottom: "0.5rem" }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, marginBottom: "1rem" }}>
                    {project.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "0.2rem 0.6rem",
                          borderRadius: 99,
                          background: "rgba(138,180,248,0.08)",
                          border: "1px solid rgba(138,180,248,0.15)",
                          color: "#8ab4f8",
                          fontSize: "0.72rem",
                          fontFamily: "monospace",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Animated border on hover */}
                <motion.div
                  animate={{ opacity: hovered === project.id ? 1 : 0 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 18,
                    border: "1px solid rgba(52,211,153,0.3)",
                    boxShadow: "0 0 30px rgba(52,211,153,0.1)",
                    pointerEvents: "none",
                    transition: "opacity 0.3s",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: "center", padding: "4rem", color: "rgba(255,255,255,0.4)" }}
          >
            No projects match the current filter.
          </motion.div>
        )}
      </div>
    </section>
  );
}
