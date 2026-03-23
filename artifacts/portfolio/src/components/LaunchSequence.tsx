import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

export default function LaunchSequence({ onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"init" | "countdown" | "launch" | "warp" | "done">("init");
  const [countdown, setCountdown] = useState(5);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const particlesRef = useRef<Array<{x: number; y: number; vx: number; vy: number; life: number; maxLife: number; color: string; size: number}>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: Array<{ x: number; y: number; z: number; pz: number }> = [];
    for (let i = 0; i < 800; i++) {
      stars.push({
        x: (Math.random() - 0.5) * canvas.width * 3,
        y: (Math.random() - 0.5) * canvas.height * 3,
        z: Math.random() * canvas.width,
        pz: 0,
      });
    }

    let warpSpeed = 0;
    let rocketY = canvas.height + 200;
    let launched = false;
    let isWarping = false;

    const addExhaustParticle = (x: number, y: number) => {
      const colors = ["#ff6600", "#ff9900", "#ffcc00", "#ff3300", "#ffffff"];
      for (let i = 0; i < 3; i++) {
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + Math.random() * 10,
          vx: (Math.random() - 0.5) * 3,
          vy: Math.random() * 5 + 2,
          life: 1,
          maxLife: Math.random() * 0.5 + 0.3,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 8 + 2,
        });
      }
    };

    const drawRocket = (x: number, y: number, scale = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Body
      const bodyGrad = ctx.createLinearGradient(-20, -80, 20, -80);
      bodyGrad.addColorStop(0, "#c0c0c0");
      bodyGrad.addColorStop(0.5, "#f0f0f0");
      bodyGrad.addColorStop(1, "#808080");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(0, -80);
      ctx.lineTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.closePath();
      ctx.fill();

      // Nose cone
      const noseGrad = ctx.createLinearGradient(-10, -120, 10, -80);
      noseGrad.addColorStop(0, "#ff4444");
      noseGrad.addColorStop(1, "#cc0000");
      ctx.fillStyle = noseGrad;
      ctx.beginPath();
      ctx.moveTo(0, -120);
      ctx.lineTo(-10, -80);
      ctx.lineTo(10, -80);
      ctx.closePath();
      ctx.fill();

      // Window
      ctx.fillStyle = "#80c8ff";
      ctx.shadowColor = "#80c8ff";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, -55, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Window shine
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.beginPath();
      ctx.arc(-3, -58, 4, 0, Math.PI * 2);
      ctx.fill();

      // Left fin
      ctx.fillStyle = "#e74c3c";
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-35, 30);
      ctx.lineTo(-18, -20);
      ctx.closePath();
      ctx.fill();

      // Right fin
      ctx.fillStyle = "#e74c3c";
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(35, 30);
      ctx.lineTo(18, -20);
      ctx.closePath();
      ctx.fill();

      // Engine base
      ctx.fillStyle = "#555";
      ctx.fillRect(-12, 0, 24, 20);

      ctx.restore();
    };

    const drawUFO = (x: number, y: number, t: number) => {
      ctx.save();
      ctx.translate(x, y);

      // Glow
      const glowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 80);
      glowGrad.addColorStop(0, "rgba(100,255,100,0.15)");
      glowGrad.addColorStop(1, "rgba(100,255,100,0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 80, 40, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bottom disc
      ctx.fillStyle = "#1a4a1a";
      ctx.beginPath();
      ctx.ellipse(0, 8, 60, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Middle body
      const discGrad = ctx.createLinearGradient(0, -10, 0, 10);
      discGrad.addColorStop(0, "#55dd55");
      discGrad.addColorStop(1, "#228822");
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 55, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dome
      const domeGrad = ctx.createRadialGradient(-10, -20, 5, 0, -20, 35);
      domeGrad.addColorStop(0, "rgba(200,255,200,0.9)");
      domeGrad.addColorStop(1, "rgba(50,150,50,0.8)");
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.ellipse(0, -15, 28, 22, 0, 0, Math.PI);
      ctx.fill();

      // Lights
      const numLights = 6;
      for (let i = 0; i < numLights; i++) {
        const angle = (i / numLights) * Math.PI * 2 + t * 0.05;
        const lx = Math.cos(angle) * 42;
        const ly = Math.sin(angle) * 10 + 5;
        const brightness = (Math.sin(t * 0.1 + i) + 1) / 2;
        ctx.fillStyle = `hsl(${60 + i * 30}, 100%, ${50 + brightness * 50}%)`;
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(lx, ly, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Beam
      const beamOpacity = 0.15 + 0.1 * Math.sin(t * 0.08);
      const beamGrad = ctx.createLinearGradient(0, 20, 0, 200);
      beamGrad.addColorStop(0, `rgba(100,255,100,${beamOpacity * 2})`);
      beamGrad.addColorStop(1, "rgba(100,255,100,0)");
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(-25, 20);
      ctx.lineTo(-60, 200);
      ctx.lineTo(60, 200);
      ctx.lineTo(25, 20);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    let ufoX = canvas.width * 0.75;
    let ufoY = 120;
    let ufoVx = 0.5;

    const draw = () => {
      timeRef.current++;
      const t = timeRef.current;

      ctx.fillStyle = "#000008";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Nebula bg
      const nebGrad = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.4, 0,
        canvas.width * 0.3, canvas.height * 0.4, 400
      );
      nebGrad.addColorStop(0, "rgba(20,0,60,0.4)");
      nebGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = nebGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Warp stars
      if (isWarping) {
        warpSpeed = Math.min(warpSpeed + 2, 40);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        stars.forEach((star) => {
          const sx = (star.x / star.z) * canvas.width;
          const sy = (star.y / star.z) * canvas.height;
          star.pz = star.z;
          star.z -= warpSpeed;
          if (star.z <= 0) star.z = canvas.width;
          const px = (star.x / star.pz) * canvas.width;
          const py = (star.y / star.pz) * canvas.height;
          const size = Math.max(0.5, (1 - star.z / canvas.width) * 3);
          ctx.strokeStyle = `rgba(255,255,255,${1 - star.z / canvas.width})`;
          ctx.lineWidth = size;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        });
        ctx.restore();
      }

      // Draw UFO (moves horizontally)
      ufoX += ufoVx;
      if (ufoX > canvas.width * 0.85) ufoVx = -0.5;
      if (ufoX < canvas.width * 0.55) ufoVx = 0.5;
      ufoY = 120 + Math.sin(t * 0.02) * 20;
      drawUFO(ufoX, ufoY, t);

      // Particles
      particlesRef.current.forEach((p, i) => {
        p.life -= 0.02;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.3;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
          return;
        }
        ctx.globalAlpha = p.life / p.maxLife;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      });

      // Rocket
      if (launched) {
        rocketY -= 4;
        addExhaustParticle(canvas.width * 0.35, rocketY + 10);

        // Engine glow
        ctx.save();
        const engGrad = ctx.createRadialGradient(
          canvas.width * 0.35, rocketY + 20, 0,
          canvas.width * 0.35, rocketY + 20, 60
        );
        engGrad.addColorStop(0, "rgba(255,200,50,0.9)");
        engGrad.addColorStop(0.4, "rgba(255,100,0,0.5)");
        engGrad.addColorStop(1, "rgba(255,50,0,0)");
        ctx.fillStyle = engGrad;
        ctx.beginPath();
        ctx.ellipse(canvas.width * 0.35, rocketY + 20, 30, 60, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        drawRocket(canvas.width * 0.35, rocketY);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    // Sequence
    setTimeout(() => setPhase("countdown"), 800);

    const countInterval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(countInterval);
          setTimeout(() => {
            launched = true;
            setPhase("launch");
            setTimeout(() => {
              isWarping = true;
              setPhase("warp");
              setTimeout(() => {
                setPhase("done");
                onComplete();
              }, 1800);
            }, 2500);
          }, 500);
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(countInterval);
    };
  }, [onComplete]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "#000008" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0 }} />

      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <AnimatePresence mode="wait">
          {phase === "init" && (
            <motion.div
              key="init"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ textAlign: "center" }}
            >
              <motion.svg
                width="64" height="64" viewBox="0 0 24 24" fill="none"
                stroke="#8ab4f8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                style={{ marginBottom: "1rem", display: "block" }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M12 2C12 2 7 7 7 13a5 5 0 0 0 10 0c0-6-5-11-5-11z" fill="rgba(138,180,248,0.15)"/>
                <circle cx="12" cy="13" r="2.5" fill="rgba(138,180,248,0.4)" stroke="#8ab4f8"/>
                <path d="M8 20l-2 2M16 20l2 2" stroke="#fb923c" strokeWidth="1.2"/>
                <path d="M9 19c0 1.5-3 2-3 2M15 19c0 1.5 3 2 3 2" stroke="#fb923c" strokeWidth="1" opacity="0.6"/>
                <motion.path d="M10 17 Q12 22 14 17" stroke="#fbbf24" strokeWidth="1.5" fill="none"
                  animate={{ d: ["M10 17 Q12 22 14 17", "M10 17 Q12 26 14 17", "M10 17 Q12 20 14 17"] }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                />
              </motion.svg>
              <p style={{ color: "#8ab4f8", fontFamily: "monospace", fontSize: "1rem", letterSpacing: "0.3em" }}>
                INITIALIZING SYSTEMS...
              </p>
            </motion.div>
          )}

          {phase === "countdown" && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 2 }}
              style={{ textAlign: "center" }}
            >
              <p style={{ color: "#8ab4f8", fontFamily: "monospace", fontSize: "0.9rem", letterSpacing: "0.4em", marginBottom: "1rem", opacity: 0.7 }}>
                T-MINUS
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={countdown}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    fontSize: countdown === 0 ? "6rem" : "10rem",
                    fontWeight: 900,
                    fontFamily: "monospace",
                    background: "linear-gradient(135deg, #8ab4f8, #c084fc)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    textShadow: "none",
                    filter: "drop-shadow(0 0 30px rgba(138,180,248,0.8))",
                    lineHeight: 1,
                  }}
                >
                  {countdown === 0 ? "GO!" : countdown}
                </motion.div>
              </AnimatePresence>
              <motion.div
                style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1rem" }}
              >
                {[1,2,3,4,5].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: n >= countdown ? "#8ab4f8" : "rgba(138,180,248,0.2)",
                      boxShadow: n >= countdown ? "0 0 8px #8ab4f8" : "none",
                      transition: "all 0.3s",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          )}

          {phase === "launch" && (
            <motion.div
              key="launch"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ textAlign: "center" }}
            >
              <motion.p
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                style={{ color: "#ff6600", fontFamily: "monospace", fontSize: "1.2rem", letterSpacing: "0.4em", fontWeight: 700 }}
              >
                &gt;&gt; ENGINES IGNITED &lt;&lt;
              </motion.p>
              <p style={{ color: "#8ab4f8", fontFamily: "monospace", fontSize: "0.8rem", letterSpacing: "0.2em", marginTop: "0.5rem", opacity: 0.7 }}>
                SHASHANK DAKSH — PORTFOLIO
              </p>
            </motion.div>
          )}

          {phase === "warp" && (
            <motion.div
              key="warp"
              initial={{ opacity: 0, scale: 1 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1.2, 20] }}
              transition={{ duration: 1.8, ease: "easeIn" }}
              style={{ textAlign: "center" }}
            >
              <p style={{ color: "white", fontFamily: "monospace", fontSize: "2rem", letterSpacing: "0.5em", fontWeight: 900 }}>
                ✦ WARP ✦
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* NASA-style HUD elements */}
      <div style={{ position: "absolute", top: "1.5rem", left: "1.5rem", fontFamily: "monospace", fontSize: "0.7rem", color: "rgba(138,180,248,0.6)", lineHeight: 1.8 }}>
        <div>SYS: ONLINE</div>
        <div>LAT: 28.5°N</div>
        <div>LON: 80.7°W</div>
        <div>ALT: T+{String(timeRef.current).padStart(4, "0")}m</div>
      </div>
      <div style={{ position: "absolute", top: "1.5rem", right: "1.5rem", fontFamily: "monospace", fontSize: "0.7rem", color: "rgba(138,180,248,0.6)", lineHeight: 1.8, textAlign: "right" }}>
        <div>FUEL: 100%</div>
        <div>THRUST: MAX</div>
        <div>STATUS: GO</div>
        <div>CREW: DAKSH</div>
      </div>
      <div style={{ position: "absolute", bottom: "1.5rem", left: "50%", transform: "translateX(-50%)", fontFamily: "monospace", fontSize: "0.65rem", color: "rgba(138,180,248,0.4)", letterSpacing: "0.3em" }}>
        SHASHANK DAKSH COMMAND CENTER
      </div>
    </div>
  );
}
