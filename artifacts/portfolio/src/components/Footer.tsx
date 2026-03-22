import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ padding: "3rem 2rem", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Logo mark */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: "50%", background: "rgba(138,180,248,0.08)", border: "1px solid rgba(138,180,248,0.2)", fontSize: "1.2rem", marginBottom: "1.5rem", cursor: "default" }}
        >
          🛸
        </motion.div>

        <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.35)", lineHeight: 1.7, margin: "0 0 1rem" }}>
          Built by Shashank Daksh — developer by trade, comedian by choice, musician by accident.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {[
            { href: "https://github.com/Shak-Corp", label: "GitHub" },
            { href: "https://instagram.com/willgags", label: "Instagram" },
            { href: "mailto:shashankk_daksh@protonmail.com", label: "Email" },
          ].map((l) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ color: "#8ab4f8", y: -2 }}
              style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600, transition: "color 0.2s" }}
            >
              {l.label}
            </motion.a>
          ))}
        </div>

        <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.2)", margin: 0, fontFamily: "monospace" }}>
          © {year} Shashank Daksh — No AI was harmed in the writing of this bio.
        </p>
      </div>
    </footer>
  );
}
