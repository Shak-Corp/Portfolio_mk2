import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props { data: PortfolioData; }

const musicNotes = ["♩", "♪", "♫", "♬", "♩", "♪"];
const comedyLines = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "There are 10 types of people. Those who understand binary, and those who have a social life.",
  "I told my router I needed space. Now it won't talk to me.",
  "A SQL query walks into a bar. Walks up to two tables and asks 'Can I join you?'",
  "My code works. I have no idea why. Please don't touch it.",
  "Git blame is just a list of my past mistakes with timestamps.",
];

export default function CreativeSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="creative" style={{ padding: "9rem 2rem", position: "relative", overflow: "hidden" }}>
      {/* Left glow */}
      <div style={{ position: "absolute", left: "-10%", top: "30%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: "-10%", bottom: "20%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(251,191,36,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#fbbf24", letterSpacing: "0.35em", fontFamily: "monospace" }}>04 — BEYOND THE CODE</span>
            <div style={{ height: 1, width: 40, background: "rgba(251,191,36,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fff 20%, #fbbf24 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Also, I Do</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #c084fc 0%, #fb923c 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Other Things</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "1rem auto 0", lineHeight: 1.7 }}>
            Because apparently being a developer and a security researcher wasn't enough.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem" }}>
          {/* Music Card */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -2 }}
            animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
            whileHover={{ y: -10, rotate: 1, boxShadow: "0 40px 80px rgba(192,132,252,0.2)" }}
            style={{ borderRadius: 24, overflow: "hidden", position: "relative", background: "rgba(192,132,252,0.04)", border: "1px solid rgba(192,132,252,0.15)", padding: "2.5rem" }}
          >
            {/* Floating notes */}
            {musicNotes.map((note, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -30, 0], x: [0, (i % 2 === 0 ? 1 : -1) * 10, 0], opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
                style={{ position: "absolute", color: "#c084fc", fontSize: `${1.2 + (i % 3) * 0.5}rem`, top: `${15 + (i * 10) % 50}%`, right: `${10 + (i * 12) % 35}%`, opacity: 0.3, pointerEvents: "none" }}
              >
                {note}
              </motion.div>
            ))}

            {/* Play button icon */}
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #c084fc, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem", boxShadow: "0 0 40px rgba(192,132,252,0.4)" }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="18" r="3"/><circle cx="19" cy="15" r="3"/><path d="M12 18V8l8-3v7"/></svg>
            </motion.div>

            <div style={{ fontSize: "0.7rem", color: "#c084fc", letterSpacing: "0.25em", fontFamily: "monospace", marginBottom: "0.5rem" }}>SINGER & SONGWRITER</div>
            <h3 style={{ fontSize: "2rem", fontWeight: 900, color: "white", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>Making Music</h3>

            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
              Original compositions — not covers, not AI-generated, not stolen from SoundCloud.
              Actual music I wrote, played, recorded, and released into the world. The kind that sounds best 
              at 2AM when you're debugging something or when you're in your feels for no reason.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "2rem" }}>
              {["Guitar", "Vocals", "Songwriting", "Studio Recording", "Original Compositions", "Multiple Releases"].map((tag) => (
                <span key={tag} style={{ padding: "0.3rem 0.8rem", borderRadius: 99, background: "rgba(192,132,252,0.1)", border: "1px solid rgba(192,132,252,0.2)", color: "#c084fc", fontSize: "0.78rem", fontWeight: 600 }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Fake audio bars */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", height: 40, marginBottom: "1.5rem" }}>
              {Array.from({ length: 28 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [`${15 + Math.sin(i) * 30 + 15}%`, `${40 + Math.cos(i * 1.3) * 35 + 25}%`, `${15 + Math.sin(i) * 30 + 15}%`] }}
                  transition={{ duration: 0.8 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.04 }}
                  style={{ width: 6, borderRadius: 3, background: `rgba(192,132,252,${0.3 + (i % 3) * 0.2})`, alignSelf: "flex-end" }}
                />
              ))}
            </div>

            <motion.a
              href={`https://instagram.com/${data.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(192,132,252,0.4)" }}
              whileTap={{ scale: 0.97 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.75rem", borderRadius: 10, background: "linear-gradient(135deg, rgba(192,132,252,0.2), rgba(139,92,246,0.2))", border: "1px solid rgba(192,132,252,0.3)", color: "#c084fc", textDecoration: "none", fontWeight: 700, fontSize: "0.9rem" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              @{data.instagram}
            </motion.a>
          </motion.div>

          {/* Comedy Card */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 2 }}
            animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25 }}
            whileHover={{ y: -10, rotate: -1, boxShadow: "0 40px 80px rgba(251,191,36,0.15)" }}
            style={{ borderRadius: 24, overflow: "hidden", position: "relative", background: "rgba(251,191,36,0.03)", border: "1px solid rgba(251,191,36,0.15)", padding: "2.5rem" }}
          >
            {/* Floating mic emoji */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #fbbf24, #f59e0b)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem", boxShadow: "0 0 40px rgba(251,191,36,0.4)" }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10a7 7 0 0 1-14 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>
            </motion.div>

            <div style={{ fontSize: "0.7rem", color: "#fbbf24", letterSpacing: "0.25em", fontFamily: "monospace", marginBottom: "0.5rem" }}>STAND-UP COMEDIAN</div>
            <h3 style={{ fontSize: "2rem", fontWeight: 900, color: "white", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>Making People Laugh</h3>

            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
              50+ shows and counting. Started at open mics because someone dared me to. Stayed because 
              turns out it's fun to say true things about tech culture to a room full of people who 
              immediately get the joke. The crowd has laughed way more than I've bombed. I keep stats.
            </p>

            {/* Rotating joke card */}
            <JokeRotator lines={comedyLines} />

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.5rem", marginBottom: "2rem" }}>
              {["Tech Humor", "Observational", "50+ Shows", "Open Mics", "Stage Presence", "Crowd Work"].map((tag) => (
                <span key={tag} style={{ padding: "0.3rem 0.8rem", borderRadius: 99, background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)", color: "#fbbf24", fontSize: "0.78rem", fontWeight: 600 }}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <motion.span key={s} animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.5, delay: s * 0.1, repeat: Infinity, repeatDelay: 3 }} style={{ color: "#fbbf24" }}>★</motion.span>
                ))}
                <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", marginLeft: "0.3rem" }}>audience avg</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom: Fun stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem", marginTop: "3rem" }}
        >
          {[
            { svgPath: <><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10a7 7 0 0 1-14 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></>, val: "50+", label: "Shows Performed", color: "#fbbf24" },
            { svgPath: <><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></>, val: "1000+", label: "Laughs Generated", color: "#fbbf24" },
            { svgPath: <><circle cx="9" cy="18" r="3"/><circle cx="19" cy="15" r="3"/><path d="M12 18V8l8-3v7"/></>, val: "5+", label: "Songs Released", color: "#c084fc" },
            { svgPath: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>, val: "4+", label: "Years Playing", color: "#c084fc" },
          ].map((s, i) => (
            <motion.div key={s.label} whileHover={{ y: -6, scale: 1.04 }} style={{ padding: "1.5rem", borderRadius: 16, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", textAlign: "center" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.6rem" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{s.svgPath}</svg>
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 900, color: i < 2 ? "#fbbf24" : "#c084fc", fontFamily: "monospace", lineHeight: 1 }}>{s.val}</div>
              <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.3rem" }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 850px) {
          #creative > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
          #creative > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function JokeRotator({ lines }: { lines: string[] }) {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx((i: number) => (i + 1) % lines.length); setVisible(true); }, 400);
    }, 4000);
    return () => clearInterval(id);
  }, [lines.length]);

  return (
    <motion.div
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -10 }}
      transition={{ duration: 0.35 }}
      style={{ padding: "1.25rem", borderRadius: 12, background: "rgba(251,191,36,0.05)", border: "1px solid rgba(251,191,36,0.15)", position: "relative" }}
    >
      <span style={{ position: "absolute", top: -10, left: 14, fontSize: "1.5rem", color: "#fbbf24", opacity: 0.5, lineHeight: 1 }}>"</span>
      <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, fontStyle: "italic", margin: 0, paddingLeft: "0.5rem" }}>
        {lines[idx]}
      </p>
      <span style={{ position: "absolute", bottom: -8, right: 14, fontSize: "1.5rem", color: "#fbbf24", opacity: 0.5, lineHeight: 1, transform: "rotate(180deg)", display: "inline-block" }}>"</span>
    </motion.div>
  );
}
