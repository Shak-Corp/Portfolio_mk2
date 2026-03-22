import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function NebulaBg() {
  const nebulae = [
    { x: "20%", y: "30%", size: 600, color1: "rgba(138,100,248,0.08)", color2: "transparent", delay: 0, duration: 25 },
    { x: "70%", y: "60%", size: 500, color1: "rgba(138,180,248,0.06)", color2: "transparent", delay: 5, duration: 30 },
    { x: "50%", y: "80%", size: 400, color1: "rgba(52,211,153,0.05)", color2: "transparent", delay: 10, duration: 20 },
    { x: "10%", y: "70%", size: 350, color1: "rgba(251,191,36,0.04)", color2: "transparent", delay: 8, duration: 35 },
  ];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      {nebulae.map((n, i) => (
        <motion.div
          key={i}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: n.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: n.delay,
          }}
          style={{
            position: "absolute",
            left: n.x,
            top: n.y,
            transform: "translate(-50%, -50%)",
            width: n.size,
            height: n.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${n.color1} 0%, ${n.color2} 70%)`,
            filter: "blur(40px)",
          }}
        />
      ))}

      {/* Floating space dust particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={"dust-" + i}
          initial={{
            x: `${Math.random() * 100}%`,
            y: `${Math.random() * 100}%`,
            opacity: 0,
          }}
          animate={{
            x: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            y: [
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
              `${Math.random() * 100}%`,
            ],
            opacity: [0, Math.random() * 0.4 + 0.1, 0],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 10,
          }}
          style={{
            position: "absolute",
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            borderRadius: "50%",
            background: ["#8ab4f8", "#c084fc", "#34d399", "#fbbf24", "#f87171"][Math.floor(Math.random() * 5)],
          }}
        />
      ))}
    </div>
  );
}
