export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  icon: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface PortfolioData {
  name: string;
  taglines: string[];
  bio: string;
  about: string;
  email: string;
  github: string;
  instagram: string;
  location: string;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  achievements: string[];
}

const defaultData: PortfolioData = {
  name: "Shashank Daksh",
  taglines: [
    "Full Stack Developer",
    "Cybersecurity Enthusiast",
    "Python Wizard",
    "Stand-Up Comedian",
    "Singer & Musician",
    "Space Explorer",
    "Problem Solver",
  ],
  bio: "Bridging code and creativity — from securing systems to making people laugh.",
  about: `Hey there! I'm Shashank Daksh — a developer who thinks in algorithms, speaks in code, and dreams in binary. When I'm not hunting vulnerabilities or architecting robust systems, you'll find me on stage cracking jokes or laying down tracks in the studio.

I believe technology should be both powerful and human. My journey spans across cybersecurity research, full-stack development, and open-source contributions — all seasoned with a healthy dose of humor and music.

Born with an insatiable curiosity for how things work (and how to break them ethically), I've built everything from secure web applications to automation scripts that would make even a robot jealous. My comedy shows are just my debugging process — except the bugs are punchlines.`,
  email: "shashankk_daksh@protonmail.com",
  github: "Shak-Corp",
  instagram: "willgags",
  location: "India 🇮🇳",
  skills: [
    { id: "1", name: "C Programming", category: "Languages", level: 85, icon: "⚡", color: "hsl(210 100% 65%)" },
    { id: "2", name: "Cybersecurity", category: "Security", level: 90, icon: "🛡️", color: "hsl(0 100% 60%)" },
    { id: "3", name: "Python", category: "Languages", level: 92, icon: "🐍", color: "hsl(45 100% 60%)" },
    { id: "4", name: "Java", category: "Languages", level: 78, icon: "☕", color: "hsl(25 100% 55%)" },
    { id: "5", name: "JavaScript/TypeScript", category: "Languages", level: 88, icon: "⚡", color: "hsl(55 100% 60%)" },
    { id: "6", name: "React & Next.js", category: "Frontend", level: 85, icon: "⚛️", color: "hsl(190 100% 60%)" },
    { id: "7", name: "Node.js & Express", category: "Backend", level: 82, icon: "🟢", color: "hsl(120 60% 50%)" },
    { id: "8", name: "Penetration Testing", category: "Security", level: 87, icon: "🔓", color: "hsl(0 80% 55%)" },
    { id: "9", name: "Linux & Shell", category: "Systems", level: 88, icon: "🐧", color: "hsl(270 60% 60%)" },
    { id: "10", name: "Network Security", category: "Security", level: 84, icon: "🌐", color: "hsl(200 100% 60%)" },
    { id: "11", name: "Database (SQL/NoSQL)", category: "Backend", level: 80, icon: "🗄️", color: "hsl(180 60% 55%)" },
    { id: "12", name: "Git & DevOps", category: "Tools", level: 83, icon: "🔧", color: "hsl(330 80% 60%)" },
  ],
  projects: [
    {
      id: "1",
      title: "VulnScanner Pro",
      description: "Advanced vulnerability scanner with ML-powered threat detection. Identifies OWASP Top 10 vulnerabilities, generates detailed reports, and provides remediation guidance.",
      tags: ["Python", "Cybersecurity", "Machine Learning", "OWASP"],
      github: "https://github.com/Shak-Corp",
      featured: true,
    },
    {
      id: "2",
      title: "SecureChat",
      description: "End-to-end encrypted messaging platform with zero-knowledge architecture. Military-grade encryption meets intuitive UX.",
      tags: ["Python", "Cryptography", "React", "WebSockets"],
      github: "https://github.com/Shak-Corp",
      featured: true,
    },
    {
      id: "3",
      title: "CyberWatch Dashboard",
      description: "Real-time threat intelligence dashboard aggregating data from multiple security feeds. Visualizes attack patterns and provides actionable insights.",
      tags: ["React", "TypeScript", "Python", "Security"],
      github: "https://github.com/Shak-Corp",
      featured: true,
    },
    {
      id: "4",
      title: "AutoPwn Framework",
      description: "Ethical hacking automation framework for penetration testers. Streamlines the reconnaissance and exploitation phases of security assessments.",
      tags: ["Python", "C", "Security", "Automation"],
      github: "https://github.com/Shak-Corp",
      featured: false,
    },
    {
      id: "5",
      title: "Stand-Up Set Manager",
      description: "Web app to manage, organize, and track stand-up comedy sets. Includes performance analytics, crowd reaction tracking, and joke database.",
      tags: ["React", "Node.js", "MongoDB", "Comedy"],
      github: "https://github.com/Shak-Corp",
      featured: false,
    },
    {
      id: "6",
      title: "MelodyForge",
      description: "AI-assisted music composition tool that helps musicians create melodies, chord progressions, and lyrics. Built with a deep love for music.",
      tags: ["Python", "AI/ML", "Music", "React"],
      github: "https://github.com/Shak-Corp",
      featured: false,
    },
  ],
  experience: [
    {
      id: "1",
      role: "Cybersecurity Researcher",
      company: "Independent / Shak-Corp",
      period: "2022 — Present",
      description: "Conducting vulnerability research, penetration testing, and developing security tools. Published multiple CVEs and contributed to bug bounty programs across major platforms.",
      technologies: ["Python", "C", "Metasploit", "Burp Suite", "Wireshark"],
    },
    {
      id: "2",
      role: "Full Stack Developer",
      company: "Freelance",
      period: "2021 — Present",
      description: "Building secure, scalable web applications for clients. Specializing in security-first architecture and performance optimization.",
      technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker"],
    },
    {
      id: "3",
      role: "Stand-Up Comedian",
      company: "Open Mics & Shows",
      period: "2020 — Present",
      description: "Performing stand-up comedy at venues across India. Known for tech-themed humor that bridges the gap between developers and normies. Also an active singer performing original compositions.",
      technologies: ["Humor", "Storytelling", "Music", "Stage Presence"],
    },
  ],
  achievements: [
    "🏆 Bug Bounty Hunter — Hall of Fame at 3+ major platforms",
    "🎤 Performed at 50+ Stand-Up Shows",
    "🎵 Released original music independently",
    "🔒 Published 5+ CVEs in open-source projects",
    "⭐ 500+ GitHub stars across personal projects",
    "🎓 Self-taught Full Stack & Security Engineer",
  ],
};

const STORAGE_KEY = "shashank_portfolio_data";

export function getPortfolioData(): PortfolioData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultData, ...JSON.parse(stored) };
    }
  } catch (e) {
    // use default
  }
  return defaultData;
}

export function savePortfolioData(data: PortfolioData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetPortfolioData(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export { defaultData };
