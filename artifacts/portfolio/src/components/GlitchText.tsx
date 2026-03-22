import { useState, useEffect, useCallback } from "react";

interface Props {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  trigger?: boolean;
  interval?: number;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*!<>";

export default function GlitchText({ text, className, style, trigger = true, interval = 8000 }: Props) {
  const [displayed, setDisplayed] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  const runGlitch = useCallback(() => {
    if (isGlitching) return;
    setIsGlitching(true);
    let iterations = 0;
    const maxIterations = text.length * 2;
    const glitchInterval = setInterval(() => {
      setDisplayed(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iterations / 2) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iterations++;
      if (iterations > maxIterations) {
        clearInterval(glitchInterval);
        setDisplayed(text);
        setIsGlitching(false);
      }
    }, 40);
  }, [text, isGlitching]);

  useEffect(() => {
    if (!trigger) return;
    // initial glitch
    const timeout = setTimeout(runGlitch, 1000);
    const loop = setInterval(runGlitch, interval);
    return () => {
      clearTimeout(timeout);
      clearInterval(loop);
    };
  }, [trigger, runGlitch, interval]);

  return (
    <span
      className={className}
      style={{ ...style, cursor: "default", userSelect: "none" }}
      onMouseEnter={runGlitch}
    >
      {displayed}
    </span>
  );
}
