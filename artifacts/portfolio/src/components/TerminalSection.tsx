import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioData } from "../data/portfolio";

interface Props { data: PortfolioData; }

interface OutputLine {
  type: "command" | "output" | "error" | "success" | "info" | "ascii";
  text: string;
}

const ASCII_ART = `
  ██████╗  █████╗ ██╗  ██╗███████╗██╗  ██╗
  ██╔══██╗██╔══██╗██║ ██╔╝██╔════╝██║  ██║
  ██║  ██║███████║█████╔╝ ███████╗███████║
  ██║  ██║██╔══██║██╔═██╗ ╚════██║██╔══██║
  ██████╔╝██║  ██║██║  ██╗███████║██║  ██║
  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
`.trim();

function buildCommands(data: PortfolioData) {
  return {
    help: () => [
      { type: "info" as const, text: "Available commands:" },
      { type: "output" as const, text: "  whoami       → Who is Shashank?" },
      { type: "output" as const, text: "  skills       → List all technical skills" },
      { type: "output" as const, text: "  projects     → List projects" },
      { type: "output" as const, text: "  contact      → Contact info" },
      { type: "output" as const, text: "  facts        → Random fun facts" },
      { type: "output" as const, text: "  joke         → Get a dev joke" },
      { type: "output" as const, text: "  github       → Open GitHub" },
      { type: "output" as const, text: "  ascii        → Shashank ASCII art" },
      { type: "output" as const, text: "  clear        → Clear terminal" },
      { type: "output" as const, text: "" },
      { type: "info" as const, text: "Tip: Tab completion coming soon™ (probably never, honestly)" },
    ],
    whoami: () => [
      { type: "success" as const, text: "User: Shashank Daksh" },
      { type: "output" as const, text: `Location: ${data.location}` },
      { type: "output" as const, text: "Roles: Developer · Hacker · Comedian · Musician" },
      { type: "output" as const, text: "Status: Actively caffeinated" },
      { type: "output" as const, text: "OS of choice: Linux (always)" },
      { type: "output" as const, text: "Editor: Whatever gets the job done. (vim btw)" },
      { type: "output" as const, text: "" },
      { type: "info" as const, text: `Find me: github.com/${data.github} | @${data.instagram} | ${data.email}` },
    ],
    skills: () => [
      { type: "info" as const, text: "Skill tree loaded:" },
      ...data.skills.slice(0, 10).map((s) => ({
        type: "output" as const,
        text: `  ${s.icon.padEnd(3)} ${s.name.padEnd(28)} [${"█".repeat(Math.floor(s.level / 10))}${"░".repeat(10 - Math.floor(s.level / 10))}] ${s.level}%`,
      })),
      { type: "output" as const, text: "" },
      { type: "info" as const, text: `  + ${data.skills.length - 10} more... check the Skills section.` },
    ],
    projects: () => [
      { type: "info" as const, text: `Found ${data.projects.length} projects:` },
      ...data.projects.map((p, i) => ({ type: "output" as const, text: `  [${i + 1}] ${p.title} — ${p.tags.slice(0, 3).join(", ")}` })),
      { type: "output" as const, text: "" },
      { type: "info" as const, text: `  All on github.com/${data.github}` },
    ],
    contact: () => [
      { type: "success" as const, text: "Contact channels:" },
      { type: "output" as const, text: `  📧 ${data.email}` },
      { type: "output" as const, text: `  🐙 github.com/${data.github}` },
      { type: "output" as const, text: `  📸 instagram.com/${data.instagram}` },
      { type: "output" as const, text: "" },
      { type: "info" as const, text: "Response time: Faster than my CI pipeline. Usually." },
    ],
    facts: () => {
      const fact = data.funFacts[Math.floor(Math.random() * data.funFacts.length)];
      return [
        { type: "info" as const, text: "Random Shashank fact:" },
        { type: "output" as const, text: `  ${fact.emoji}  ${fact.fact}` },
      ];
    },
    joke: () => {
      const jokes = [
        "Why do devs prefer dark mode? Because light attracts bugs.",
        "There are 10 types of people: those who understand binary, and those with a social life.",
        "A SQL query walks into a bar. Asks two tables: 'Can I JOIN you?'",
        "I have a joke about git. But I pushed it to the wrong branch.",
        "Why was the JavaScript developer sad? Because he didn't Node how to Express himself.",
        "git blame: a timestamped list of my past crimes.",
        "Knock knock. Race condition. Who's there?",
        "I asked my rubber duck for help. It worked. I hate this job.",
      ];
      return [
        { type: "info" as const, text: "Joke from the comedy-dev intersection:" },
        { type: "output" as const, text: `  ${jokes[Math.floor(Math.random() * jokes.length)]}` },
        { type: "output" as const, text: "" },
        { type: "output" as const, text: "  (if this didn't land, my live set is way better, promise)" },
      ];
    },
    github: () => {
      setTimeout(() => window.open(`https://github.com/${data.github}`, "_blank"), 300);
      return [{ type: "success" as const, text: `Opening github.com/${data.github}...` }];
    },
    ascii: () => [
      { type: "ascii" as const, text: ASCII_ART },
      { type: "info" as const, text: "The name is on the wall. Literally." },
    ],
    sudo: () => [{ type: "error" as const, text: "Nice try. I'm not that kind of hacker." }],
    rm: () => [{ type: "error" as const, text: "lol no. rm -rf only on VMs, never on prod." }],
    ls: () => [
      { type: "output" as const, text: "total 9" },
      { type: "output" as const, text: "drwxr-xr-x  skills/     projects/    experience/" },
      { type: "output" as const, text: "drwxr-xr-x  comedy/     music/       hacks/" },
      { type: "output" as const, text: "-rw-r--r--  README.md   secrets.txt  ...wait.txt" },
    ],
    cat: () => [{ type: "error" as const, text: "cat: Permission denied. Use 'help' instead." }],
    exit: () => [{ type: "info" as const, text: "You can't leave. There's always more to build." }],
    uname: () => [{ type: "output" as const, text: "Shashank OS 1.0 (Chai-Powered GNU/Linux)" }],
    pwd: () => [{ type: "output" as const, text: "/home/shashank/building-the-future" }],
    ping: () => [
      { type: "success" as const, text: "PING shashank.dev — 1ms — I'm always here." },
    ],
  } as Record<string, () => OutputLine[]>;
}

export default function TerminalSection({ data }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [history, setHistory] = useState<OutputLine[]>([
    { type: "ascii", text: ASCII_ART },
    { type: "success", text: `Welcome to Shashank OS — v2.0.26 (LTS: Very Late Tonight)` },
    { type: "info", text: `Type 'help' to see what you can do here.` },
    { type: "output", text: "" },
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [initialized, setInitialized] = useState(false);

  const commands = buildCommands(data);

  useEffect(() => {
    if (inView && !initialized) {
      setInitialized(true);
    }
  }, [inView, initialized]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const run = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase().split(" ")[0];
    const cmdLine: OutputLine = { type: "command", text: `visitor@shashank-os:~$ ${cmd}` };

    if (!trimmed) {
      setHistory((h) => [...h, cmdLine]);
      return;
    }
    if (trimmed === "clear") {
      setHistory([]);
      return;
    }

    const fn = commands[trimmed];
    const result: OutputLine[] = fn ? fn() : [{ type: "error", text: `Command not found: '${cmd}'. Type 'help' for available commands.` }];
    setHistory((h) => [...h, cmdLine, ...result]);
    setCmdHistory((h) => [cmd, ...h.slice(0, 49)]);
  }, [commands]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
      setHistIdx(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(newIdx);
      setInput(cmdHistory[newIdx] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? "" : cmdHistory[newIdx]);
    }
  };

  const lineColor = (type: OutputLine["type"]) => {
    if (type === "command") return "#8ab4f8";
    if (type === "error") return "#f87171";
    if (type === "success") return "#34d399";
    if (type === "info") return "#fbbf24";
    if (type === "ascii") return "#c084fc";
    return "rgba(255,255,255,0.72)";
  };

  return (
    <section id="terminal" style={{ padding: "6rem 2rem", position: "relative" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "rgba(52,211,153,0.4)" }} />
            <span style={{ fontSize: "0.75rem", color: "#34d399", letterSpacing: "0.35em", fontFamily: "monospace" }}>EASTER EGG · INTERACTIVE</span>
            <div style={{ height: 1, width: 40, background: "rgba(52,211,153,0.4)" }} />
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            <span style={{ background: "linear-gradient(135deg, #34d399 0%, #8ab4f8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Talk to the Terminal
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "0.75rem" }}>
            Interactive shell. Real commands. Type <code style={{ color: "#34d399", background: "rgba(52,211,153,0.1)", padding: "0.1rem 0.4rem", borderRadius: 4, fontFamily: "monospace" }}>help</code> to get started.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          onClick={() => inputRef.current?.focus()}
          style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(52,211,153,0.2)", boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(52,211,153,0.05), inset 0 1px 0 rgba(255,255,255,0.05)", cursor: "text" }}
        >
          {/* Title bar */}
          <div style={{ background: "rgba(15,20,30,0.95)", padding: "0.8rem 1.25rem", display: "flex", alignItems: "center", gap: "1rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", gap: "6px" }}>
              {["#f87171", "#fbbf24", "#34d399"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.8 }} />
              ))}
            </div>
            <span style={{ fontFamily: "monospace", fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>
              visitor@shashank-os: ~
            </span>
            <div style={{ marginLeft: "auto", display: "flex", gap: "1.5rem" }}>
              {["bash", "5.1.16"].map((t) => (
                <span key={t} style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Output */}
          <div
            ref={terminalRef}
            style={{ background: "rgba(4,8,16,0.98)", padding: "1.25rem", fontFamily: "monospace", fontSize: "0.84rem", minHeight: 320, maxHeight: 400, overflowY: "auto", lineHeight: 1.7 }}
          >
            {history.map((line, i) => (
              <div key={i} style={{ color: lineColor(line.type), whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
                {line.text}
              </div>
            ))}
            {/* Input line */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#8ab4f8" }}>
              <span style={{ userSelect: "none" }}>visitor@shashank-os:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#34d399", fontFamily: "monospace", fontSize: "0.84rem", caretColor: "#34d399" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Quick command chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.25rem", justifyContent: "center" }}
        >
          {["whoami", "skills", "projects", "joke", "facts", "ascii", "ls"].map((cmd) => (
            <motion.button
              key={cmd}
              onClick={() => { run(cmd); inputRef.current?.focus(); }}
              whileHover={{ scale: 1.08, backgroundColor: "rgba(52,211,153,0.12)" }}
              whileTap={{ scale: 0.95 }}
              style={{ padding: "0.35rem 0.9rem", borderRadius: 8, background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.2)", color: "#34d399", fontFamily: "monospace", fontSize: "0.8rem", cursor: "pointer" }}
            >
              {cmd}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
