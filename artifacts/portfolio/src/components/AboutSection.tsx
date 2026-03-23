import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";
import { IconMail, IconGithub as IconGitHub, IconInstagram, IconPin } from "./Icons";

interface Props {
  data: PortfolioData;
}

export default function AboutSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  const spaceImgs = [
    "https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=600&q=80",
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80",
    "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=600&q=80",
    "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=600&q=80",
  ];

  const paragraphs = data.about.split("\n\n").filter(Boolean);

  return (
    <section id="about" style={{ padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* Right glow */}
      <div style={{ position: "absolute", right: "-15%", top: "20%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(138,180,248,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "6rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#8ab4f8", letterSpacing: "0.35em", fontFamily: "monospace" }}>01 — MISSION BRIEFING</span>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #8ab4f8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>The Human Behind</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #c084fc 0%, #80deea 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>the Terminal</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "5rem", alignItems: "start" }}>
          {/* Left: Image mosaic + info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {/* Main image with parallax */}
            <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", aspectRatio: "4/5" }}>
              <motion.img
                style={{ y: imgY, scale: 1.1 }}
                src={spaceImgs[1]}
                alt="Space"
                loading="lazy"
                onError={(e) => { (e.target as HTMLImageElement).src = spaceImgs[0]; }}
                style2={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.75 }}
                {...{ style: { width: "100%", height: "110%", objectFit: "cover", opacity: 0.75, y: imgY } }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(6,8,18,0.95) 0%, rgba(6,8,18,0.1) 60%)" }} />
              {/* Name overlay */}
              <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem" }}>
                <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "white", letterSpacing: "-0.02em" }}>{data.name}</div>
                <div style={{ fontSize: "0.8rem", color: "#8ab4f8", fontFamily: "monospace", marginTop: "0.3rem" }}>
                  {[...data.taglines.slice(0, 3).map((t) => t.replace(/[🚀🛡️⚡☕🎤🎵💀🐛🐙🌌]/g, "").trim())].join(" · ")}
                </div>
              </div>
              {/* Corner accent */}
              <div style={{ position: "absolute", top: 16, right: 16, width: 44, height: 44, border: "2px solid rgba(138,180,248,0.4)", borderRadius: "0 10px 0 0", borderLeft: "none", borderBottom: "none" }} />
              <div style={{ position: "absolute", bottom: 80, left: 16, width: 44, height: 44, border: "2px solid rgba(138,180,248,0.4)", borderRadius: "0 0 0 10px", borderRight: "none", borderTop: "none" }} />
            </div>

            {/* Small image grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {spaceImgs.slice(0, 2).map((src, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04, y: -4 }}
                  style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "4/3" }}
                >
                  <img src={src} alt="Space" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
                </motion.div>
              ))}
            </div>

            {/* Contact quick-links */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {[
                { Icon: IconPin, label: "Location", val: data.location },
                { Icon: IconMail, label: "Email", val: data.email.split("@")[0] + "@..." },
                { Icon: IconGitHub, label: "GitHub", val: "@" + data.github },
                { Icon: IconInstagram, label: "Instagram", val: "@" + data.instagram },
              ].map((item) => (
                <motion.div key={item.label} whileHover={{ scale: 1.04, y: -2 }} style={{ padding: "0.9rem", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div style={{ marginBottom: "0.35rem", display: "flex" }}><item.Icon size={16} color="rgba(138,180,248,0.7)" /></div>
                  <div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{item.label}</div>
                  <div style={{ fontSize: "0.78rem", color: "#8ab4f8", fontWeight: 600, marginTop: "0.1rem", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.val}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Bio paragraphs + badges + achievements */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
          >
            {/* Drop cap first paragraph */}
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                style={{ fontSize: i === 0 ? "1.05rem" : "0.98rem", lineHeight: 1.9, color: i === 0 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.65)", margin: 0 }}
              >
                {i === 0 && (
                  <span style={{ float: "left", fontSize: "3.5rem", lineHeight: 0.85, paddingRight: "0.1em", paddingTop: "0.1em", fontWeight: 900, color: "#8ab4f8" }}>
                    {para[0]}
                  </span>
                )}
                {i === 0 ? para.slice(1) : para}
              </motion.p>
            ))}

            {/* Who I am badges */}
            <div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", fontFamily: "monospace", marginBottom: "0.75rem" }}>WEARING MANY HATS</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {[
                  { label: "Full Stack Dev", bg: "rgba(138,180,248,0.1)", border: "rgba(138,180,248,0.25)", text: "#8ab4f8" },
                  { label: "Security Researcher", bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.25)", text: "#f87171" },
                  { label: "Stand-Up Comedian", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.25)", text: "#fbbf24" },
                  { label: "Singer & Songwriter", bg: "rgba(192,132,252,0.08)", border: "rgba(192,132,252,0.25)", text: "#c084fc" },
                  { label: "Ethical Hacker", bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)", text: "#f87171" },
                  { label: "OSS Contributor", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.25)", text: "#34d399" },
                  { label: "Chai Addict", bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.2)", text: "#fb923c" },
                  { label: "NASA Fanboy", bg: "rgba(138,180,248,0.08)", border: "rgba(138,180,248,0.2)", text: "#93c5fd" },
                ].map((b) => (
                  <motion.span key={b.label} whileHover={{ scale: 1.08, y: -3 }} style={{ padding: "0.35rem 0.85rem", borderRadius: 99, background: b.bg, border: `1px solid ${b.border}`, color: b.text, fontSize: "0.82rem", fontWeight: 600, cursor: "default" }}>
                    {b.label}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Currently section */}
            <div style={{ padding: "1.25rem", borderRadius: 14, background: "rgba(138,180,248,0.04)", border: "1px solid rgba(138,180,248,0.1)" }}>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", fontFamily: "monospace", marginBottom: "0.75rem" }}>RIGHT NOW</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "#8ab4f8", fontFamily: "monospace", minWidth: 120 }}>[ listening ]</span>
                  <span style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.65)" }}>{data.currentlyListening || "Something that slaps"}</span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "#34d399", fontFamily: "monospace", minWidth: 120 }}>[ building ]</span>
                  <span style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.65)" }}>{data.currentlyBuilding || "Things I can't talk about yet"}</span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.75rem", color: "#c084fc", fontFamily: "monospace", minWidth: 120 }}>[ based in ]</span>
                  <span style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.65)" }}>{data.location}</span>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", fontFamily: "monospace", marginBottom: "0.75rem" }}>MISSION HIGHLIGHTS</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {data.achievements.map((ach, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    whileHover={{ x: 8, backgroundColor: "rgba(138,180,248,0.06)" }}
                    style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.65rem 0.9rem", borderRadius: 9, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", fontSize: "0.87rem", color: "rgba(255,255,255,0.75)", transition: "all 0.25s" }}
                  >
                    <div style={{ width: 3, height: 3, borderRadius: "50%", background: "#8ab4f8", flexShrink: 0 }} />
                    {ach}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
