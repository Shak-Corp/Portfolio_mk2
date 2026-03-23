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
  status?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface FunFact {
  id: string;
  emoji: string;
  fact: string;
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
  funFacts: FunFact[];
  currentlyListening?: string;
  currentlyBuilding?: string;
}

const defaultData: PortfolioData = {
  name: "Shashank Daksh",
  taglines: [
    "Full Stack Developer 🚀",
    "Cybersecurity Researcher 🛡️",
    "Python & C Wizard ⚡",
    "Java Enthusiast ☕",
    "Stand-Up Comedian 🎤",
    "Singer & Songwriter 🎵",
    "Ethical Hacker 💀",
    "Bug Bounty Hunter 🐛",
    "Open Source Nerd 🐙",
    "Space Obsessed Human 🌌",
  ],
  bio: "I write code that doesn't break (much), crack jokes that actually land, and sometimes do both at the same time. Based in India. Powered by chai.",
  about: `So you clicked "About Me" — respect. Most people skip this part. Let me make it worth your while.

I'm Shashank Daksh. By day, I'm the person in your network who's simultaneously too deep in a terminal and too deep in a bit. I build things on the internet, break things on the internet (with permission, relax), and occasionally say funny things into a microphone for strangers who paid money to sit in the dark. That last part is called stand-up comedy, and yes, it's going great.

The dev side of things? I've been writing code since before I could legally drive — and trust me, both are equally terrifying at first. C taught me how computers actually work. Python became my second language (third if you count sarcasm). Java is there on the resume. TypeScript keeps me humble. React makes things look pretty. The terminal is home.

The security angle started as curiosity — what happens if I do THIS? — and turned into actual CVEs, bug bounties, and a genuine passion for making the internet a slightly less terrible place. I specialize in finding the door that wasn't supposed to be there and, more importantly, telling someone about it instead of walking through it. Ethical hacking. Google it.

On weekends (and sometimes weekdays, don't tell anyone), I'm either rehearsing a set, gigging at a comedy show, or recording music in a setup that my roommates have described as "an active threat to their peace." The music is real though. Original compositions, not just covers. Because if you're going to be parasocial, you deserve something actually mine.

The TL;DR: I'm a developer who hacks things, a comedian who codes, and a musician who does both. Some say that's too much. I say that's just called being interesting.`,
  email: "shashankk_daksh@protonmail.com",
  github: "Shak-Corp",
  instagram: "willgags",
  location: "India 🇮🇳",
  currentlyListening: "Something that slaps at 2AM while debugging",
  currentlyBuilding: "Things I can't talk about yet (and some I definitely can)",
  skills: [
    { id: "1", name: "C Programming", category: "Languages", level: 85, icon: "C", color: "#8ab4f8" },
    { id: "2", name: "Python", category: "Languages", level: 92, icon: "PY", color: "#fbbf24" },
    { id: "3", name: "Java", category: "Languages", level: 78, icon: "JAVA", color: "#fb923c" },
    { id: "4", name: "JavaScript / TypeScript", category: "Languages", level: 88, icon: "JS", color: "#facc15" },
    { id: "5", name: "Bash / Shell", category: "Languages", level: 86, icon: "BASH", color: "#a3e635" },
    { id: "6", name: "Penetration Testing", category: "Security", level: 90, icon: "PENTEST", color: "#f87171" },
    { id: "7", name: "Network Security", category: "Security", level: 84, icon: "NETSEC", color: "#fb7185" },
    { id: "8", name: "OSINT & Recon", category: "Security", level: 88, icon: "OSINT", color: "#f43f5e" },
    { id: "9", name: "Reverse Engineering", category: "Security", level: 76, icon: "RE", color: "#e11d48" },
    { id: "10", name: "React & Next.js", category: "Frontend", level: 85, icon: "REACT", color: "#38bdf8" },
    { id: "11", name: "CSS / Tailwind", category: "Frontend", level: 82, icon: "CSS", color: "#a78bfa" },
    { id: "12", name: "Node.js & Express", category: "Backend", level: 83, icon: "NODE", color: "#4ade80" },
    { id: "13", name: "PostgreSQL / MongoDB", category: "Backend", level: 80, icon: "DB", color: "#34d399" },
    { id: "14", name: "Linux & SysAdmin", category: "Systems", level: 89, icon: "LINUX", color: "#c084fc" },
    { id: "15", name: "Docker & DevOps", category: "Systems", level: 78, icon: "DOCKER", color: "#60a5fa" },
    { id: "16", name: "Git & Version Control", category: "Tools", level: 91, icon: "GIT", color: "#f472b6" },
    { id: "17", name: "Metasploit / Burp Suite", category: "Tools", level: 85, icon: "EXPLOIT", color: "#fb923c" },
    { id: "18", name: "Wireshark / Nmap", category: "Tools", level: 83, icon: "PACKETS", color: "#a3e635" },
  ],
  projects: [
    {
      id: "1",
      title: "VulnScanner Pro",
      description: "Built this because manually checking OWASP Top 10 by hand is a great way to age 10 years. ML-powered threat detection, automated report generation, remediation guidance. Does the boring part so you can focus on the actually interesting vulnerabilities.",
      tags: ["Python", "ML", "Cybersecurity", "OWASP", "Automation"],
      github: "https://github.com/Shak-Corp",
      featured: true,
      status: "Active",
    },
    {
      id: "2",
      title: "SecureChat",
      description: "E2E encrypted messaging with zero-knowledge architecture. Because privacy isn't paranoia — it's just good sense. Military-grade encryption with a UI that doesn't look like it was designed in 1998.",
      tags: ["Python", "Cryptography", "React", "WebSockets", "Zero-Knowledge"],
      github: "https://github.com/Shak-Corp",
      featured: true,
      status: "Active",
    },
    {
      id: "3",
      title: "CyberWatch Dashboard",
      description: "Real-time threat intelligence that actually makes sense. Pulls from multiple feeds, visualizes attack patterns, gives you the 'oh no' moment before the incident report has to be filed.",
      tags: ["React", "TypeScript", "Python", "Security", "Data Viz"],
      github: "https://github.com/Shak-Corp",
      featured: true,
      status: "Active",
    },
    {
      id: "4",
      title: "AutoPwn Framework",
      description: "Ethical hacking automation for pentesters who have too many targets and not enough time. Handles recon, enumeration, and initial exploitation — all the unsexy parts — so you can focus on the creative stuff.",
      tags: ["Python", "C", "Security", "Automation", "Exploitation"],
      github: "https://github.com/Shak-Corp",
      featured: false,
      status: "Active",
    },
    {
      id: "5",
      title: "Setlist App",
      description: "A proper web app for managing stand-up comedy sets. Track which jokes killed, which bombed, notes from each show, crowd vibe ratings. Database of bits with performance analytics. Turns out comedy is a data problem.",
      tags: ["React", "Node.js", "PostgreSQL", "Comedy"],
      github: "https://github.com/Shak-Corp",
      featured: false,
      status: "Personal",
    },
    {
      id: "6",
      title: "MelodyForge",
      description: "AI-assisted composition tool for people who hear melodies in their head but need help getting them out. Chord progressions, melody suggestions, lyric scaffolding. Built because music should be accessible, not gatekept.",
      tags: ["Python", "AI/ML", "Music", "React", "Audio API"],
      github: "https://github.com/Shak-Corp",
      featured: false,
      status: "Beta",
    },
    {
      id: "7",
      title: "PhishNet",
      description: "Phishing simulation and awareness training platform. Helps organizations find out which employees would click a 'You've won an iPhone!' email before an actual attacker does. Includes detailed analytics and training modules.",
      tags: ["Python", "Node.js", "Security", "Social Engineering"],
      github: "https://github.com/Shak-Corp",
      featured: false,
      status: "Active",
    },
  ],
  experience: [
    {
      id: "1",
      role: "Cybersecurity Researcher",
      company: "Shak-Corp (Self-Founded)",
      period: "2022 — Present",
      description: "Running my own research lab basically. Vulnerability research, penetration testing, CVE discovery, bug bounties. The kind of job where 'breaking things' is literally in the job description. Multiple Hall of Fame entries across major platforms. Not bragging. Okay, a little.",
      technologies: ["Python", "C", "Metasploit", "Burp Suite", "Wireshark", "Nmap", "OSINT"],
    },
    {
      id: "2",
      role: "Full Stack Developer",
      company: "Freelance",
      period: "2021 — Present",
      description: "Building stuff for clients who have great ideas but need someone to actually make them real. Security-first architecture because I've seen too many CVEs to not take it seriously. Performance optimization because slow websites are a form of violence.",
      technologies: ["React", "Node.js", "TypeScript", "Python", "PostgreSQL", "Docker", "AWS"],
    },
    {
      id: "3",
      role: "Stand-Up Comedian & Performer",
      company: "Open Mics, Venues & Events",
      period: "2020 — Present",
      description: "Started doing open mics because someone dared me to, and turns out I'm not bad at it. Now I do it because it's genuinely the best thing. Tech-adjacent humor, observational stuff, occasional dark jokes. 50+ shows and counting. The crowd has laughed way more times than I've bombed. I track it.",
      technologies: ["Timing", "Crowd Work", "Self-deprecation", "Actual funny observations"],
    },
    {
      id: "4",
      role: "Singer & Songwriter",
      company: "Independent",
      period: "2019 — Present",
      description: "Making music because coding and comedy apparently wasn't enough for one human. Original compositions — not covers. Multiple releases. The kind of music that sounds best at night when you're in your feelings or when you're debugging something brutal at 3AM.",
      technologies: ["Guitar", "Vocals", "DAW", "Music Theory", "Studio Recording"],
    },
  ],
  achievements: [
    "🏆 Hall of Fame — Bug Bounty programs at 3+ major tech platforms",
    "🎤 50+ Stand-Up shows performed (and counting)",
    "🔒 5+ CVEs published in widely-used open-source software",
    "🎵 Original music released independently — streaming on major platforms",
    "⭐ 500+ GitHub stars across personal/open-source projects",
    "🐛 $10K+ in bug bounty earnings (the ethical hacking kind)",
    "🎓 Entirely self-taught — no CS degree, all hustle",
    "🌍 Contributed to OSS projects used by millions globally",
  ],
  funFacts: [
    { id: "1", emoji: "☕", fact: "Runs on chai, not coffee. This is non-negotiable." },
    { id: "2", emoji: "🌙", fact: "Peak productivity window: 11PM - 3AM. Chronobiologically cursed." },
    { id: "3", emoji: "💀", fact: "Has reported a vulnerability in a system he was using while reporting a different vulnerability." },
    { id: "4", emoji: "🎤", fact: "Once did a 10-minute set entirely about memory leaks. Got more laughs than expected." },
    { id: "5", emoji: "🐧", fact: "First thing installed on any new laptop: Linux. Non-negotiable habit." },
    { id: "6", emoji: "🎵", fact: "Makes playlists for specific debugging sessions. Has one called 'malloc and chill'." },
    { id: "7", emoji: "📖", fact: "Actually reads man pages. Willingly. Considers it light reading." },
    { id: "8", emoji: "🚀", fact: "Has a genuine NASA obsession that started at age 8 and never got the memo to stop." },
  ],
};

const STORAGE_KEY = "shashank_portfolio_data_v2";

export function getPortfolioData(): PortfolioData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...defaultData,
        ...parsed,
        skills: parsed.skills || defaultData.skills,
        projects: parsed.projects || defaultData.projects,
        experience: parsed.experience || defaultData.experience,
        achievements: parsed.achievements || defaultData.achievements,
        funFacts: parsed.funFacts || defaultData.funFacts,
      };
    }
  } catch {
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
