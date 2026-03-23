import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData, Skill } from "../data/portfolio";
import { skillIconMap } from "./Icons";

interface Props { data: PortfolioData; }

const categories = ["All", "Languages", "Security", "Frontend", "Backend", "Systems", "Tools"];

export default function SkillsSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? data.skills : data.skills.filter((s) => s.category === active);

  return (
    <section id="skills" style={{ padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: "20%", transform: "translateX(-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(192,132,252,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#c084fc", letterSpacing: "0.35em", fontFamily: "monospace" }}>02 — TECHNICAL ARSENAL</span>
            <div style={{ height: 1, width: 40, background: "rgba(192,132,252,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #c084fc 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Things I Actually</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #8ab4f8 0%, #34d399 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Know How to Do</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7 }}>
            Not "proficient in Microsoft Office." The kind that ships products and finds real vulnerabilities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginBottom: "3.5rem" }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "0.5rem 1.25rem", borderRadius: 99,
                border: active === cat ? "1px solid rgba(192,132,252,0.6)" : "1px solid rgba(255,255,255,0.1)",
                background: active === cat ? "rgba(192,132,252,0.15)" : "transparent",
                color: active === cat ? "#c084fc" : "rgba(255,255,255,0.5)",
                fontFamily: "inherit", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer", transition: "all 0.25s",
              }}
            >
              {cat}
              {active === cat && (
                <span style={{ marginLeft: "0.4rem", fontSize: "0.7rem", opacity: 0.7 }}>
                  ({(cat === "All" ? data.skills : data.skills.filter((s) => s.category === cat)).length})
                </span>
              )}
            </motion.button>
          ))}
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {filtered.map((skill, i) => (
            <SkillCard key={skill.id} skill={skill} delay={i * 0.05} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ marginTop: "4rem", textAlign: "center" }}
        >
          <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.25em", fontFamily: "monospace", marginBottom: "1.5rem" }}>FULL ECOSYSTEM</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
            {["Python", "C", "Java", "JavaScript", "TypeScript", "React", "Node.js", "Linux", "Docker", "Git", "PostgreSQL", "MongoDB", "Metasploit", "Burp Suite", "Wireshark", "Nmap", "Bash", "AWS", "Nginx", "GDB", "Ghidra", "VSCode"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + i * 0.03 }}
                whileHover={{ scale: 1.12, y: -4 }}
                style={{ padding: "0.4rem 1rem", borderRadius: 99, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", fontWeight: 500, cursor: "default" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SkillCard({ skill, delay, inView }: { skill: Skill; delay: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, type: "spring", stiffness: 100 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        padding: "1.5rem", borderRadius: 16, background: "rgba(255,255,255,0.02)",
        border: `1px solid ${hovered ? skill.color + "50" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hovered ? `0 20px 50px ${skill.color}15, 0 0 0 1px ${skill.color}20` : "none",
        transition: "border 0.3s, box-shadow 0.3s", cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.1rem" }}>
        <div style={{
          width: 44, height: 44, borderRadius: 11,
          background: `${skill.color}18`, border: `1px solid ${skill.color}35`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: skill.color, flexShrink: 0,
        }}>
          {skillIconMap[skill.icon]
            ? (() => { const IconComp = skillIconMap[skill.icon]; return <IconComp size={20} color={skill.color} />; })()
            : <span style={{ fontSize: "0.75rem", fontWeight: 800, fontFamily: "monospace" }}>{skill.icon}</span>
          }
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "rgba(255,255,255,0.9)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{skill.name}</div>
          <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", fontFamily: "monospace", marginTop: "0.1rem", textTransform: "uppercase" }}>{skill.category}</div>
        </div>
        <div style={{ fontSize: "0.88rem", fontWeight: 900, color: skill.color, fontFamily: "monospace" }}>{skill.level}%</div>
      </div>

      <div style={{ height: 5, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.4, 0, 0.2, 1] }}
          style={{ height: "100%", borderRadius: 99, background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`, boxShadow: `0 0 10px ${skill.color}60` }}
        />
      </div>
    </motion.div>
  );
}
