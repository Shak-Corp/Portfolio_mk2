import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "XP" },
  { href: "#creative", label: "Creative" },
  { href: "#contact", label: "Contact" },
];

interface NavbarProps {
  onAdminOpen: () => void;
}

export default function Navbar({ onAdminOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminClicks, setAdminClicks] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = () => {
    setAdminClicks((c) => {
      const next = c + 1;
      if (next >= 5) {
        onAdminOpen();
        return 0;
      }
      return next;
    });
  };

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled ? "0.75rem 2rem" : "1.25rem 2rem",
          transition: "all 0.4s ease",
          background: scrolled
            ? "rgba(6, 8, 18, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(138,180,248,0.1)" : "none",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <motion.div
            onClick={handleLogoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ width: 36, height: 36, position: "relative" }}
            >
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" stroke="#8ab4f8" strokeWidth="1.5" strokeDasharray="4 2" />
                <circle cx="18" cy="18" r="8" fill="rgba(138,180,248,0.15)" stroke="#8ab4f8" strokeWidth="1.5" />
                <circle cx="18" cy="18" r="3" fill="#8ab4f8" />
                <circle cx="18" cy="4" r="2.5" fill="#c084fc" />
              </svg>
            </motion.div>
            <span style={{ fontWeight: 800, fontSize: "1.1rem", letterSpacing: "0.05em" }}>
              <span style={{ color: "#8ab4f8" }}>Shashank</span>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", marginLeft: 2 }}>.dev</span>
            </span>
          </motion.div>

          {/* Desktop Links */}
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="hidden-mobile">
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
                onClick={() => scrollTo(link.href)}
                className="nav-link"
                style={{
                  background: "none",
                  border: "none",
                  color: active === link.href ? "#8ab4f8" : "rgba(255,255,255,0.7)",
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  fontWeight: active === link.href ? 600 : 400,
                  cursor: "pointer",
                  letterSpacing: "0.05em",
                  transition: "color 0.3s",
                  padding: "0.25rem 0",
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              href="https://github.com/Shak-Corp"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: "0.5rem 1.25rem",
                borderRadius: 8,
                background: "rgba(138,180,248,0.1)",
                border: "1px solid rgba(138,180,248,0.3)",
                color: "#8ab4f8",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                transition: "all 0.3s",
              }}
            >
              GitHub ↗
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "none",
              flexDirection: "column",
              gap: "5px",
              padding: "0.5rem",
            }}
            className="show-mobile"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={menuOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 7 : i === 2 ? -7 : 0,
                  opacity: i === 1 ? 0 : 1,
                } : { rotate: 0, y: 0, opacity: 1 }}
                style={{ width: 24, height: 2, background: "#8ab4f8", borderRadius: 2 }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(300px, 80vw)",
              zIndex: 999,
              background: "rgba(6,8,18,0.97)",
              backdropFilter: "blur(30px)",
              borderLeft: "1px solid rgba(138,180,248,0.15)",
              padding: "5rem 2rem 2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: active === link.href ? "#8ab4f8" : "rgba(255,255,255,0.8)",
                  fontFamily: "inherit",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  textAlign: "left",
                  padding: "0.5rem 0",
                  borderBottom: "1px solid rgba(138,180,248,0.1)",
                }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        .show-mobile { display: none; }
      `}</style>
    </>
  );
}
