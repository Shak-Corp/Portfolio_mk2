import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  href?: string;
  strength?: number;
  as?: "button" | "a";
  target?: string;
  rel?: string;
}

export default function MagneticButton({
  children, className, style, onClick, href, strength = 30, as: Tag = "button", target, rel
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [xy, setXY] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    setXY({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => setXY({ x: 0, y: 0 });

  const inner = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: xy.x, y: xy.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ display: "inline-block" }}
    >
      {Tag === "a" ? (
        <a href={href} target={target} rel={rel} style={style} className={className} onClick={onClick}>
          {children}
        </a>
      ) : (
        <button style={style} className={className} onClick={onClick}>
          {children}
        </button>
      )}
    </motion.div>
  );

  return inner;
}
