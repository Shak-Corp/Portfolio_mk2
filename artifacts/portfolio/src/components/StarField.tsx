import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  opacity: number;
  active: boolean;
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const colors = [
      "#ffffff",
      "#ffffffcc",
      "#8ab4f8",
      "#c4a8ff",
      "#80deea",
      "#ffeb9c",
    ];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      const count = Math.floor((canvas.width * canvas.height) / 3000);
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.3,
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));

      shootingStarsRef.current = Array.from({ length: 5 }, () => ({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        length: 0,
        opacity: 0,
        active: false,
      }));
    };

    const launchShootingStar = (ss: ShootingStar) => {
      const angle = (Math.random() * 30 - 15) + 45;
      const rad = (angle * Math.PI) / 180;
      const speed = Math.random() * 8 + 6;
      ss.x = Math.random() * canvas.width * 0.6;
      ss.y = Math.random() * canvas.height * 0.4;
      ss.vx = Math.cos(rad) * speed;
      ss.vy = Math.sin(rad) * speed;
      ss.length = Math.random() * 150 + 80;
      ss.opacity = 1;
      ss.active = true;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      timeRef.current += 1;

      // Draw stars
      starsRef.current.forEach((star) => {
        const flicker = Math.sin(timeRef.current * star.twinkleSpeed + star.twinkleOffset);
        const currentOpacity = star.opacity * (0.5 + 0.5 * flicker);
        const currentSize = star.size * (0.8 + 0.2 * Math.abs(flicker));

        ctx.save();
        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = star.color;
        ctx.shadowColor = star.color;
        ctx.shadowBlur = currentSize > 1.5 ? 6 : 2;
        ctx.beginPath();
        ctx.arc(star.x, star.y, currentSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Shooting stars
      if (timeRef.current % 180 === 0) {
        const inactive = shootingStarsRef.current.find((s) => !s.active);
        if (inactive) launchShootingStar(inactive);
      }

      shootingStarsRef.current.forEach((ss) => {
        if (!ss.active) return;
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.opacity -= 0.012;

        if (ss.opacity <= 0 || ss.x > canvas.width || ss.y > canvas.height) {
          ss.active = false;
          return;
        }

        const grad = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - ss.vx * (ss.length / ss.vx),
          ss.y - ss.vy * (ss.length / ss.vy)
        );
        grad.addColorStop(0, `rgba(255,255,255,${ss.opacity})`);
        grad.addColorStop(0.3, `rgba(180,220,255,${ss.opacity * 0.6})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");

        ctx.save();
        ctx.globalAlpha = ss.opacity;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 12, ss.y - ss.vy * 12);
        ctx.stroke();

        ctx.globalAlpha = ss.opacity * 0.6;
        ctx.fillStyle = "white";
        ctx.shadowColor = "white";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="star-field"
      style={{ position: "fixed", top: 0, left: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
