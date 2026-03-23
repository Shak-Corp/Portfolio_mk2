import { motion } from "framer-motion";
import { IconGithub, IconInstagram, IconMail, IconRocket } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ padding: "3rem 2rem", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Custom logo mark - orbiting dot SVG */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: "50%", background: "rgba(138,180,248,0.08)", border: "1px solid rgba(138,180,248,0.2)", marginBottom: "1.5rem", cursor: "default" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <motion.circle
              cx="12" cy="12" r="10"
              stroke="rgba(138,180,248,0.35)" strokeWidth="1"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "12px 12px" }}
            />
            <circle cx="12" cy="12" r="3" fill="#8ab4f8" opacity="0.9" />
            <motion.circle
              cx="12" cy="2" r="2"
              fill="#c084fc"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "12px 12px" }}
            />
          </svg>
        </motion.div>

        <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.35)", lineHeight: 1.7, margin: "0 0 1rem" }}>
          Built by Shashank Daksh — developer by trade, comedian by choice, musician by accident.
        </p>

        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {[
            { href: "https://github.com/Shak-Corp", label: "GitHub", Icon: IconGithub },
            { href: "https://instagram.com/willgags", label: "Instagram", Icon: IconInstagram },
            { href: "mailto:shashankk_daksh@protonmail.com", label: "Email", Icon: IconMail },
          ].map(({ href, label, Icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.4rem", transition: "color 0.2s" }}
            >
              <Icon size={14} color="currentColor" />
              {label}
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
