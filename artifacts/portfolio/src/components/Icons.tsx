import type { CSSProperties } from "react";

interface IconProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
  className?: string;
  strokeWidth?: number;
}

// Base SVG wrapper
function Svg({ size = 20, color = "currentColor", style, className, strokeWidth = 1.5, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
    >
      {children}
    </svg>
  );
}

export function IconShield(p: IconProps) {
  return <Svg {...p}><path d="M12 2L3 6.5V11c0 5 3.5 9.5 9 11.5 5.5-2 9-6.5 9-11.5V6.5L12 2z"/><path d="M8.5 12l2 2 5-5" strokeWidth={p.strokeWidth || 1.8}/></Svg>;
}

export function IconRocket(p: IconProps) {
  return <Svg {...p}><path d="M12 2c0 0-4 3-4 9v1.5L5.5 15h13L16 12.5V11c0-6-4-9-4-9z"/><path d="M8.5 15l-2 5 5.5-2.5 5.5 2.5-2-5"/><path d="M10.5 11.5a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0z" fill="currentColor" strokeWidth={0.5}/></Svg>;
}

export function IconUFO(p: IconProps) {
  return <Svg {...p}><ellipse cx="12" cy="11" rx="7" ry="3"/><path d="M5 11c0 0-3 2-3 4s2.5 3 10 3 10-1 10-3-3-4-3-4"/><circle cx="12" cy="11" r="2" fill="currentColor" strokeWidth={0}/><path d="M12 14l-1.5 4M12 14l1.5 4M12 14v4" strokeWidth={1} opacity="0.4"/></Svg>;
}

export function IconMic(p: IconProps) {
  return <Svg {...p}><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0014 0"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></Svg>;
}

export function IconMusicNote(p: IconProps) {
  return <Svg {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></Svg>;
}

export function IconCode(p: IconProps) {
  return <Svg {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></Svg>;
}

export function IconTerminal(p: IconProps) {
  return <Svg {...p}><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></Svg>;
}

export function IconLock(p: IconProps) {
  return <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></Svg>;
}

export function IconUnlock(p: IconProps) {
  return <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/></Svg>;
}

export function IconBug(p: IconProps) {
  return <Svg {...p}><path d="M8 2l1.5 1.5"/><path d="M14.5 3.5L16 2"/><path d="M9 9a3 3 0 016 0v4a6 6 0 01-12 0V9"/><path d="M3 12h2M19 12h2M5 7l-2-2M19 7l2-2M5 19l-2 2M19 19l2 2"/></Svg>;
}

export function IconNetwork(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="2"/><path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/><path d="M2 12h20M12 2c-3 4-3 16 0 20M12 2c3 4 3 16 0 20"/></Svg>;
}

export function IconScan(p: IconProps) {
  return <Svg {...p}><path d="M3 7V5a2 2 0 012-2h2"/><path d="M17 3h2a2 2 0 012 2v2"/><path d="M21 17v2a2 2 0 01-2 2h-2"/><path d="M7 21H5a2 2 0 01-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="12" y1="7" x2="12" y2="17"/></Svg>;
}

export function IconCpu(p: IconProps) {
  return <Svg {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/></Svg>;
}

export function IconDatabase(p: IconProps) {
  return <Svg {...p}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></Svg>;
}

export function IconGitBranch(p: IconProps) {
  return <Svg {...p}><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 01-9 9"/></Svg>;
}

export function IconLinux(p: IconProps) {
  return <Svg {...p}><path d="M12 2c-2 0-4 1.5-4 5 0 2 .5 3.5 1 4.5L7.5 14c-.5 1-.5 2 .5 3 .5.5 1.5 1 2.5 1h3c1 0 2-.5 2.5-1 1-1 1-2 .5-3L14.5 11.5c.5-1 1-2.5 1-4.5 0-3.5-1.5-5-3.5-5z"/><path d="M9.5 18.5c-1 .5-2 1-2.5 2M14.5 18.5c1 .5 2 1 2.5 2"/><circle cx="10" cy="8" r="1" fill="currentColor" strokeWidth={0}/><circle cx="14" cy="8" r="1" fill="currentColor" strokeWidth={0}/></Svg>;
}

export function IconDocker(p: IconProps) {
  return <Svg {...p}><path d="M22 11.5c-.5-1-1.5-2-3.5-1.5-.5-2-2-3-4-2.5"/><path d="M2 13c1 2 3 3 5 3h12c2 0 3-1 3-3"/><rect x="4" y="7" width="3" height="3"/><rect x="8" y="7" width="3" height="3"/><rect x="12" y="7" width="3" height="3"/><rect x="8" y="3" width="3" height="3"/></Svg>;
}

export function IconSword(p: IconProps) {
  return <Svg {...p}><line x1="14.5" y1="9.5" x2="3" y2="21"/><path d="M5 5l14 1-1 14"/><line x1="5" y1="9" x2="9" y2="5"/></Svg>;
}

export function IconRadar(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="2" fill="currentColor" strokeWidth={0}/><path d="M12 12L8 4"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="10"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></Svg>;
}

export function IconSearch(p: IconProps) {
  return <Svg {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></Svg>;
}

export function IconEye(p: IconProps) {
  return <Svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></Svg>;
}

export function IconGithub(p: IconProps) {
  return <Svg {...p}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></Svg>;
}

export function IconMail(p: IconProps) {
  return <Svg {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></Svg>;
}

export function IconInstagram(p: IconProps) {
  return <Svg {...p}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></Svg>;
}

export function IconPin(p: IconProps) {
  return <Svg {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></Svg>;
}

export function IconExternalLink(p: IconProps) {
  return <Svg {...p}><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></Svg>;
}

export function IconCopy(p: IconProps) {
  return <Svg {...p}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></Svg>;
}

export function IconCheck(p: IconProps) {
  return <Svg {...p}><polyline points="20 6 9 17 4 12"/></Svg>;
}

export function IconArrowDown(p: IconProps) {
  return <Svg {...p}><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></Svg>;
}

export function IconArrowRight(p: IconProps) {
  return <Svg {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></Svg>;
}

export function IconStar(p: IconProps) {
  return <Svg {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" strokeWidth={0}/></Svg>;
}

export function IconZap(p: IconProps) {
  return <Svg {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></Svg>;
}

export function IconCoffee(p: IconProps) {
  return <Svg {...p}><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></Svg>;
}

export function IconWifi(p: IconProps) {
  return <Svg {...p}><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 16 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20" strokeWidth={3}/></Svg>;
}

export function IconSatellite(p: IconProps) {
  return <Svg {...p}><path d="M4.5 16.5l3-3"/><path d="M19.5 7.5l-3 3"/><circle cx="12" cy="12" r="3"/><path d="M7.5 4.5L4 1M4 1L1 4M4 1v4M4 1h4"/><path d="M16.5 19.5L20 23M20 23l3-3M20 23v-4M20 23h-4"/><path d="M3 12a9 9 0 009 9M12 3a9 9 0 019 9"/></Svg>;
}

export function IconMoon(p: IconProps) {
  return <Svg {...p}><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></Svg>;
}

export function IconSun(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></Svg>;
}

export function IconPlanet(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="7"/><path d="M21 5C19 7 15 8 12 8s-7-1-9-3M3 19c2-2 6-3 9-3s7 1 9 3"/></Svg>;
}

export function IconAtom(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="1" fill="currentColor" strokeWidth={0}/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5z"/></Svg>;
}

export function IconGitHub(p: IconProps) {
  return <Svg {...p}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></Svg>;
}

export function IconWrench(p: IconProps) {
  return <Svg {...p}><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></Svg>;
}

export function IconTarget(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor" strokeWidth={0}/></Svg>;
}

export function IconCrosshair(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></Svg>;
}

export function IconLayers(p: IconProps) {
  return <Svg {...p}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></Svg>;
}

export function IconServer(p: IconProps) {
  return <Svg {...p}><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6" strokeWidth={3}/><line x1="6" y1="18" x2="6.01" y2="18" strokeWidth={3}/></Svg>;
}

export function IconPower(p: IconProps) {
  return <Svg {...p}><path d="M18.36 6.64a9 9 0 11-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></Svg>;
}

export function IconActivity(p: IconProps) {
  return <Svg {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></Svg>;
}

export function IconTrophy(p: IconProps) {
  return <Svg {...p}><path d="M6 9H2V4h4M18 9h4V4h-4M6 9a6 6 0 1012 0M8 21h8M12 17v4"/><path d="M6 4h12"/></Svg>;
}

export function IconBookOpen(p: IconProps) {
  return <Svg {...p}><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></Svg>;
}

export function IconGlobe(p: IconProps) {
  return <Svg {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></Svg>;
}

// Skill icon map - maps skill icon keys to components
export const skillIconMap: Record<string, (props: IconProps) => JSX.Element> = {
  C: IconZap,
  PY: IconAtom,
  JAVA: IconCoffee,
  JS: IconCode,
  BASH: IconTerminal,
  PENTEST: IconCrosshair,
  NETSEC: IconNetwork,
  OSINT: IconSearch,
  RE: IconScan,
  REACT: IconAtom,
  CSS: IconLayers,
  NODE: IconServer,
  DB: IconDatabase,
  LINUX: IconLinux,
  DOCKER: IconDocker,
  GIT: IconGitBranch,
  EXPLOIT: IconSword,
  PACKETS: IconRadar,
};
