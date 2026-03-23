import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";
import { IconMail, IconGithub, IconInstagram, IconPin, IconCopy, IconCheck, IconArrowRight } from "./Icons";

interface Props { data: PortfolioData; }

export default function ContactSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const contacts = [
    {
      id: "email",
      Icon: IconMail,
      label: "Email",
      value: data.email,
      display: data.email,
      href: `mailto:${data.email}`,
      cta: "Send a message",
      desc: "Best way to reach me. I actually read my email.",
      color: "#8ab4f8",
    },
    {
      id: "github",
      Icon: IconGithub,
      label: "GitHub",
      value: `https://github.com/${data.github}`,
      display: `github.com/${data.github}`,
      href: `https://github.com/${data.github}`,
      cta: "View code",
      desc: "Where the actual work lives. Stars are appreciated.",
      color: "#34d399",
    },
    {
      id: "instagram",
      Icon: IconInstagram,
      label: "Instagram",
      value: `https://instagram.com/${data.instagram}`,
      display: `@${data.instagram}`,
      href: `https://instagram.com/${data.instagram}`,
      cta: "See the chaos",
      desc: "Comedy clips, music, and things I probably shouldn't post.",
      color: "#c084fc",
    },
  ];

  return (
    <section id="contact" style={{ padding: "9rem 2rem 6rem", position: "relative", overflow: "hidden" }}>
      {/* Glow */}
      <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", top: "10%", width: 800, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(138,180,248,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1000, margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#8ab4f8", letterSpacing: "0.35em", fontFamily: "monospace" }}>06 — REACH OUT</span>
            <div style={{ height: 1, width: 40, background: "rgba(138,180,248,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #8ab4f8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Let's Build</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #c084fc 0%, #34d399 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Something Real</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", maxWidth: 560, margin: "1rem auto 0", lineHeight: 1.8, fontSize: "1.05rem" }}>
            Whether it's a collab, an opportunity, a bug bounty tip, or just wanting to talk code and comedy — I'm down. 
            I don't ghostread emails. Promise.
          </p>
        </motion.div>

        {/* Contact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "1.5rem", marginBottom: "4rem" }}>
          {contacts.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.7, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, boxShadow: `0 30px 70px ${c.color}15` }}
              style={{ borderRadius: 20, background: "rgba(255,255,255,0.02)", border: `1px solid ${c.color}20`, padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: 52, height: 52, borderRadius: 13, background: `${c.color}12`, border: `1px solid ${c.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <c.Icon size={22} color={c.color} />
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", fontFamily: "monospace", textTransform: "uppercase" }}>{c.label}</div>
                  <div style={{ fontWeight: 700, color: c.color, fontSize: "0.9rem", fontFamily: "monospace", marginTop: "0.1rem" }}>{c.display}</div>
                </div>
              </div>

              <p style={{ fontSize: "0.87rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: 0 }}>{c.desc}</p>

              <div style={{ display: "flex", gap: "0.7rem", marginTop: "auto" }}>
                <motion.a
                  href={c.href}
                  target={c.id !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, boxShadow: `0 0 25px ${c.color}30` }}
                  whileTap={{ scale: 0.97 }}
                  style={{ flex: 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", padding: "0.7rem 1rem", borderRadius: 10, background: `${c.color}12`, border: `1px solid ${c.color}30`, color: c.color, textDecoration: "none", fontWeight: 700, fontSize: "0.85rem" }}
                >
                  {c.cta}
                  <IconArrowRight size={14} color="currentColor" />
                </motion.a>
                <motion.button
                  onClick={() => copy(c.value, c.id)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  title="Copy"
                  style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "rgba(255,255,255,0.5)" }}
                >
                  {copied === c.id ? <IconCheck size={16} color="#34d399" /> : <IconCopy size={15} color="currentColor" />}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Availability card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          style={{ padding: "2.5rem", borderRadius: 20, background: "linear-gradient(135deg, rgba(138,180,248,0.06), rgba(192,132,252,0.06))", border: "1px solid rgba(138,180,248,0.15)", display: "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: 12, height: 12, borderRadius: "50%", background: "#34d399", boxShadow: "0 0 12px #34d399" }}
            />
            <span style={{ fontWeight: 800, color: "#34d399", fontSize: "1rem" }}>Available</span>
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p style={{ margin: 0, fontSize: "0.95rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
              Open to freelance projects, security consulting, collaborations, and interesting full-time roles.
              If you have a problem that needs solving — or a joke that needs workshopping — hit me up.
            </p>
          </div>
          <motion.a
            href={`mailto:${data.email}`}
            whileHover={{ scale: 1.06, boxShadow: "0 0 40px rgba(138,180,248,0.4)" }}
            whileTap={{ scale: 0.97 }}
            style={{ padding: "0.9rem 2rem", borderRadius: 12, background: "linear-gradient(135deg, #8ab4f8, #c084fc)", color: "#050810", fontWeight: 800, fontSize: "0.95rem", textDecoration: "none", whiteSpace: "nowrap" }}
          >
            Say Hi →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
