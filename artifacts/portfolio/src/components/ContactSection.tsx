import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props {
  data: PortfolioData;
}

export default function ContactSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(data.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    {
      icon: "🐙",
      label: "GitHub",
      value: "@" + data.github,
      url: `https://github.com/${data.github}`,
      color: "#8ab4f8",
    },
    {
      icon: "📸",
      label: "Instagram",
      value: "@" + data.instagram,
      url: `https://instagram.com/${data.instagram}`,
      color: "#c084fc",
    },
    {
      icon: "📧",
      label: "Email",
      value: data.email,
      url: `mailto:${data.email}`,
      color: "#34d399",
      action: copyEmail,
    },
  ];

  return (
    <section id="contact" style={{ padding: "8rem 2rem 6rem", position: "relative", overflow: "hidden" }}>
      {/* Background nebula */}
      <div style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%,-50%)",
        width: 800,
        height: 800,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(138,180,248,0.06) 0%, rgba(192,132,252,0.04) 40%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span style={{ fontSize: "0.8rem", color: "#8ab4f8", letterSpacing: "0.3em", fontFamily: "monospace" }}>
            05 — ESTABLISH CONTACT
          </span>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, marginTop: "0.5rem", marginBottom: "1rem" }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, #8ab4f8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Get In Touch
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", maxWidth: 500, margin: "0 auto" }}>
            Whether you want to collaborate on a project, book me for a show, or just geek out about space — I'm always up for a conversation.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          {/* Left: CTA */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem", color: "white" }}>
              Let's Build Something Extraordinary
            </h3>
            <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "2rem" }}>
              From securing critical infrastructure to writing jokes that make developers laugh — I bring the same passion and precision to everything I do.
            </p>

            <motion.a
              href={`mailto:${data.email}`}
              whileHover={{ scale: 1.04, boxShadow: "0 0 50px rgba(138,180,248,0.4)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: "inline-block",
                padding: "1rem 2.5rem",
                borderRadius: 12,
                background: "linear-gradient(135deg, #8ab4f8, #c084fc)",
                color: "#000",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "0.05em",
                marginBottom: "2rem",
              }}
            >
              📧 Send a Transmission
            </motion.a>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {[
                { label: "💻 Open to Work", desc: "Available for projects" },
                { label: "🎤 Book a Show", desc: "Stand-up & performances" },
                { label: "🤝 Collaborate", desc: "OSS & research" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.05, y: -3 }}
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    fontSize: "0.8rem",
                  }}
                >
                  <div style={{ color: "white", fontWeight: 600, marginBottom: "0.15rem" }}>{item.label}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem" }}>{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.url}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={link.action}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.03, x: 8 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.25rem",
                  padding: "1.5rem",
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: `${link.color}15`,
                  border: `1px solid ${link.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  flexShrink: 0,
                }}>
                  {link.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.15rem" }}>
                    {link.label}
                  </div>
                  <div style={{ fontSize: "1rem", fontWeight: 600, color: link.color, fontFamily: "monospace" }}>
                    {link.label === "Email" && copied ? "✓ Copied!" : link.value}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", color: link.color, opacity: 0.6, fontSize: "1.2rem" }}>
                  ↗
                </div>
              </motion.a>
            ))}

            {/* Space image */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              style={{
                borderRadius: 14,
                overflow: "hidden",
                height: 160,
                position: "relative",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1446941611757-91d2c3bd3d45?w=600&q=80"
                alt="Space"
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(6,8,18,0.6), transparent)" }} />
              <div style={{
                position: "absolute",
                bottom: "1rem",
                left: "1rem",
                fontFamily: "monospace",
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.7)",
                letterSpacing: "0.15em",
              }}>
                📍 {data.location}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #contact > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
