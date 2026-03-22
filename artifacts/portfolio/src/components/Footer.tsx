import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      padding: "3rem 2rem",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 800, fontSize: "1.1rem", marginBottom: "0.4rem" }}>
              <span style={{ color: "#8ab4f8" }}>Shashank</span>
              <span style={{ color: "rgba(255,255,255,0.3)" }}> Daksh</span>
            </div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
              Developer · Hacker · Comedian · Musician
            </div>
          </div>

          {/* Links */}
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[
              { label: "GitHub", url: "https://github.com/Shak-Corp" },
              { label: "Instagram", url: "https://instagram.com/willgags" },
              { label: "Email", url: "mailto:shashankk_daksh@protonmail.com" },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, color: "#8ab4f8" }}
                style={{
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "none",
                  fontSize: "0.85rem",
                  transition: "color 0.2s",
                }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Credit */}
          <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", fontFamily: "monospace", textAlign: "right" }}>
            <div>© {year} Shashank Daksh</div>
            <div style={{ marginTop: "0.2rem" }}>Shak-Corp · All rights reserved</div>
          </div>
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          style={{ textAlign: "center", marginTop: "2rem", fontSize: "0.72rem", color: "rgba(255,255,255,0.18)", fontFamily: "monospace", letterSpacing: "0.2em" }}
        >
          BUILT WITH ♥ BY SHASHANK DAKSH · SHAK-CORP · {year}
        </motion.div>
      </div>
    </footer>
  );
}
