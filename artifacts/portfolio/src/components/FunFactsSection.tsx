import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props { data: PortfolioData; }

export default function FunFactsSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section style={{ padding: "6rem 2rem", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(251,191,36,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#fbbf24", letterSpacing: "0.35em", fontFamily: "monospace" }}>RANDOM LORE</span>
            <div style={{ height: 1, width: 40, background: "rgba(251,191,36,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #fbbf24 0%, #fb923c 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Shashank Lore</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "0.75rem" }}>Click each card to reveal the full story. Or don't. Totally your call.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          {data.funFacts.map((fact, i) => (
            <motion.div
              key={fact.id}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1 : 1 }}
              animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, type: "spring", stiffness: 100 }}
              whileHover={{ y: -8, rotate: i % 2 === 0 ? 1 : -1, zIndex: 10 }}
              onClick={() => toggle(fact.id)}
              style={{ cursor: "pointer", borderRadius: 18, position: "relative", perspective: 1000 }}
            >
              <motion.div
                animate={{ rotateY: flipped.has(fact.id) ? 180 : 0 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
                style={{ transformStyle: "preserve-3d", position: "relative", height: 160 }}
              >
                {/* Front */}
                <div style={{
                  position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 18,
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(251,191,36,0.15)",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  gap: "0.75rem", padding: "1.5rem"
                }}>
                  <div style={{ fontSize: "2.5rem" }}>{fact.emoji}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", fontFamily: "monospace", letterSpacing: "0.1em" }}>CLICK TO REVEAL</div>
                </div>
                {/* Back */}
                <div style={{
                  position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: 18,
                  transform: "rotateY(180deg)",
                  background: "rgba(251,191,36,0.06)", border: "1px solid rgba(251,191,36,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center", padding: "1.25rem"
                }}>
                  <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.7, textAlign: "center", margin: 0 }}>
                    {fact.fact}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
