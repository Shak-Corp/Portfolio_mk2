import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioData, Skill, Project, Experience } from "../data/portfolio";

interface Props {
  data: PortfolioData;
  onSave: (data: PortfolioData) => void;
  onClose: () => void;
}

type Tab = "general" | "skills" | "projects" | "experience" | "achievements";

export default function AdminPanel({ data, onSave, onClose }: Props) {
  const [local, setLocal] = useState<PortfolioData>(JSON.parse(JSON.stringify(data)));
  const [tab, setTab] = useState<Tab>("general");
  const [saved, setSaved] = useState(false);

  const save = () => {
    onSave(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inp = (style?: React.CSSProperties) => ({
    padding: "0.65rem 1rem",
    borderRadius: 8,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "white",
    fontFamily: "inherit",
    fontSize: "0.9rem",
    width: "100%",
    outline: "none",
    ...style,
  } as React.CSSProperties);

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: "New Skill",
      category: "Languages",
      level: 70,
      icon: "CODE",
      color: "#8ab4f8",
    };
    setLocal((l) => ({ ...l, skills: [...l.skills, newSkill] }));
  };

  const updateSkill = (id: string, field: keyof Skill, value: string | number) => {
    setLocal((l) => ({
      ...l,
      skills: l.skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    }));
  };

  const removeSkill = (id: string) => {
    setLocal((l) => ({ ...l, skills: l.skills.filter((s) => s.id !== id) }));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "New Project",
      description: "Project description here",
      tags: ["Tag"],
      featured: false,
    };
    setLocal((l) => ({ ...l, projects: [...l.projects, newProject] }));
  };

  const updateProject = (id: string, field: keyof Project, value: unknown) => {
    setLocal((l) => ({
      ...l,
      projects: l.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setLocal((l) => ({ ...l, projects: l.projects.filter((p) => p.id !== id) }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      role: "New Role",
      company: "Company Name",
      period: "2024 — Present",
      description: "Description of your work here",
      technologies: ["Tech1"],
    };
    setLocal((l) => ({ ...l, experience: [...l.experience, newExp] }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: unknown) => {
    setLocal((l) => ({
      ...l,
      experience: l.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));
  };

  const removeExperience = (id: string) => {
    setLocal((l) => ({ ...l, experience: l.experience.filter((e) => e.id !== id) }));
  };

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "general", label: "General", icon: "CFG" },
    { key: "skills", label: "Skills", icon: "SKL" },
    { key: "projects", label: "Projects", icon: "PRJ" },
    { key: "experience", label: "Experience", icon: "EXP" },
    { key: "achievements", label: "Achievements", icon: "ACH" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        background: "rgba(0,0,0,0.9)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        style={{
          width: "100%",
          maxWidth: 900,
          maxHeight: "90vh",
          background: "rgba(10,12,25,0.98)",
          border: "1px solid rgba(138,180,248,0.2)",
          borderRadius: 24,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(138,180,248,0.1)",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "1.5rem 2rem",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <div>
            <h2 style={{ fontWeight: 800, fontSize: "1.25rem", color: "white" }}>
              <span style={{ color: "#8ab4f8" }}>// </span>Admin Control Panel
            </h2>
            <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.2rem", fontFamily: "monospace" }}>
              Tip: Click the logo 5 times to open this panel
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={save}
              style={{
                padding: "0.6rem 1.5rem",
                borderRadius: 8,
                background: saved ? "rgba(52,211,153,0.2)" : "linear-gradient(135deg, #8ab4f8, #c084fc)",
                border: saved ? "1px solid rgba(52,211,153,0.5)" : "none",
                color: saved ? "#34d399" : "#000",
                fontFamily: "inherit",
                fontWeight: 700,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            >
              {saved ? "✓ Saved!" : "Save Changes"}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              style={{
                padding: "0.6rem 1rem",
                borderRadius: 8,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)",
                fontFamily: "inherit",
                fontSize: "0.9rem",
                cursor: "pointer",
              }}
            >
              ✕ Close
            </motion.button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex",
          gap: "0.25rem",
          padding: "0.75rem 2rem",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          flexShrink: 0,
          overflowX: "auto",
        }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: 8,
                background: tab === t.key ? "rgba(138,180,248,0.15)" : "transparent",
                border: `1px solid ${tab === t.key ? "rgba(138,180,248,0.4)" : "transparent"}`,
                color: tab === t.key ? "#8ab4f8" : "rgba(255,255,255,0.5)",
                fontFamily: "inherit",
                fontSize: "0.85rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "2rem" }}>
          <AnimatePresence mode="wait">
            {/* GENERAL */}
            {tab === "general" && (
              <motion.div
                key="general"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
              >
                {[
                  { label: "Full Name", field: "name" as keyof PortfolioData },
                  { label: "Bio (Short)", field: "bio" as keyof PortfolioData },
                  { label: "Email", field: "email" as keyof PortfolioData },
                  { label: "GitHub Username", field: "github" as keyof PortfolioData },
                  { label: "Instagram Username", field: "instagram" as keyof PortfolioData },
                  { label: "Location", field: "location" as keyof PortfolioData },
                ].map(({ label, field }) => (
                  <div key={field}>
                    <label style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "0.4rem", letterSpacing: "0.1em" }}>
                      {label}
                    </label>
                    <input
                      style={inp()}
                      value={String(local[field] || "")}
                      onChange={(e) => setLocal((l) => ({ ...l, [field]: e.target.value }))}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "0.4rem", letterSpacing: "0.1em" }}>
                    About Text
                  </label>
                  <textarea
                    style={{ ...inp(), minHeight: 160, resize: "vertical" }}
                    value={local.about}
                    onChange={(e) => setLocal((l) => ({ ...l, about: e.target.value }))}
                  />
                </div>

                <div>
                  <label style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", display: "block", marginBottom: "0.4rem", letterSpacing: "0.1em" }}>
                    Taglines (one per line)
                  </label>
                  <textarea
                    style={{ ...inp(), minHeight: 140, resize: "vertical" }}
                    value={local.taglines.join("\n")}
                    onChange={(e) => setLocal((l) => ({ ...l, taglines: e.target.value.split("\n").filter(Boolean) }))}
                  />
                </div>
              </motion.div>
            )}

            {/* SKILLS */}
            {tab === "skills" && (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addSkill}
                    style={{
                      padding: "0.6rem 1.25rem",
                      borderRadius: 8,
                      background: "rgba(138,180,248,0.1)",
                      border: "1px solid rgba(138,180,248,0.3)",
                      color: "#8ab4f8",
                      fontFamily: "inherit",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    + Add Skill
                  </motion.button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {local.skills.map((skill) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        padding: "1rem 1.25rem",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px 60px 50px", gap: "0.75rem", alignItems: "center" }}>
                        <input
                          style={inp()}
                          placeholder="Skill name"
                          value={skill.name}
                          onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                        />
                        <select
                          style={{ ...inp(), background: "rgba(255,255,255,0.06)" }}
                          value={skill.category}
                          onChange={(e) => updateSkill(skill.id, "category", e.target.value)}
                        >
                          {["Languages", "Security", "Frontend", "Backend", "Systems", "Tools"].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <input
                          type="text"
                          style={inp()}
                          placeholder="Icon"
                          value={skill.icon}
                          onChange={(e) => updateSkill(skill.id, "icon", e.target.value)}
                        />
                        <input
                          type="number"
                          min={0}
                          max={100}
                          style={inp()}
                          value={skill.level}
                          onChange={(e) => updateSkill(skill.id, "level", Number(e.target.value))}
                        />
                        <button
                          onClick={() => removeSkill(skill.id)}
                          style={{
                            padding: "0.5rem",
                            borderRadius: 6,
                            background: "rgba(239,68,68,0.1)",
                            border: "1px solid rgba(239,68,68,0.2)",
                            color: "#f87171",
                            cursor: "pointer",
                            fontSize: "1rem",
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PROJECTS */}
            {tab === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addProject}
                    style={{
                      padding: "0.6rem 1.25rem",
                      borderRadius: 8,
                      background: "rgba(52,211,153,0.1)",
                      border: "1px solid rgba(52,211,153,0.3)",
                      color: "#34d399",
                      fontFamily: "inherit",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    + Add Project
                  </motion.button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {local.projects.map((project) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        padding: "1.25rem",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.75rem",
                      }}
                    >
                      <div style={{ display: "flex", gap: "0.75rem" }}>
                        <input
                          style={{ ...inp(), flex: 1 }}
                          placeholder="Project title"
                          value={project.title}
                          onChange={(e) => updateProject(project.id, "title", e.target.value)}
                        />
                        <button
                          onClick={() => removeProject(project.id)}
                          style={{
                            padding: "0.5rem 0.75rem",
                            borderRadius: 6,
                            background: "rgba(239,68,68,0.1)",
                            border: "1px solid rgba(239,68,68,0.2)",
                            color: "#f87171",
                            cursor: "pointer",
                            flexShrink: 0,
                          }}
                        >
                          ✕ Remove
                        </button>
                      </div>
                      <textarea
                        style={{ ...inp(), minHeight: 80, resize: "vertical" }}
                        placeholder="Description"
                        value={project.description}
                        onChange={(e) => updateProject(project.id, "description", e.target.value)}
                      />
                      <input
                        style={inp()}
                        placeholder="Tags (comma separated)"
                        value={project.tags.join(", ")}
                        onChange={(e) => updateProject(project.id, "tags", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
                      />
                      <input
                        style={inp()}
                        placeholder="GitHub URL"
                        value={project.github || ""}
                        onChange={(e) => updateProject(project.id, "github", e.target.value)}
                      />
                      <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>
                        <input
                          type="checkbox"
                          checked={project.featured}
                          onChange={(e) => updateProject(project.id, "featured", e.target.checked)}
                        />
                        Featured project
                      </label>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* EXPERIENCE */}
            {tab === "experience" && (
              <motion.div
                key="experience"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addExperience}
                    style={{
                      padding: "0.6rem 1.25rem",
                      borderRadius: 8,
                      background: "rgba(251,191,36,0.1)",
                      border: "1px solid rgba(251,191,36,0.3)",
                      color: "#fbbf24",
                      fontFamily: "inherit",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    + Add Experience
                  </motion.button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {local.experience.map((exp) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        padding: "1.25rem",
                        borderRadius: 12,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.75rem",
                      }}
                    >
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "0.75rem" }}>
                        <input
                          style={inp()}
                          placeholder="Role"
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                        />
                        <input
                          style={inp()}
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                        />
                        <button
                          onClick={() => removeExperience(exp.id)}
                          style={{
                            padding: "0.5rem 0.75rem",
                            borderRadius: 6,
                            background: "rgba(239,68,68,0.1)",
                            border: "1px solid rgba(239,68,68,0.2)",
                            color: "#f87171",
                            cursor: "pointer",
                          }}
                        >
                          ✕
                        </button>
                      </div>
                      <input
                        style={inp()}
                        placeholder="Period (e.g. 2022 — Present)"
                        value={exp.period}
                        onChange={(e) => updateExperience(exp.id, "period", e.target.value)}
                      />
                      <textarea
                        style={{ ...inp(), minHeight: 80, resize: "vertical" }}
                        placeholder="Description"
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                      />
                      <input
                        style={inp()}
                        placeholder="Technologies (comma separated)"
                        value={exp.technologies.join(", ")}
                        onChange={(e) => updateExperience(exp.id, "technologies", e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ACHIEVEMENTS */}
            {tab === "achievements" && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.5rem" }}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setLocal((l) => ({ ...l, achievements: [...l.achievements, "New achievement"] }))}
                    style={{
                      padding: "0.6rem 1.25rem",
                      borderRadius: 8,
                      background: "rgba(192,132,252,0.1)",
                      border: "1px solid rgba(192,132,252,0.3)",
                      color: "#c084fc",
                      fontFamily: "inherit",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  >
                    + Add Achievement
                  </motion.button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {local.achievements.map((ach, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}
                    >
                      <input
                        style={{ ...inp(), flex: 1 }}
                        value={ach}
                        onChange={(e) => {
                          const arr = [...local.achievements];
                          arr[i] = e.target.value;
                          setLocal((l) => ({ ...l, achievements: arr }));
                        }}
                      />
                      <button
                        onClick={() => setLocal((l) => ({ ...l, achievements: l.achievements.filter((_, idx) => idx !== i) }))}
                        style={{
                          padding: "0.5rem 0.75rem",
                          borderRadius: 6,
                          background: "rgba(239,68,68,0.1)",
                          border: "1px solid rgba(239,68,68,0.2)",
                          color: "#f87171",
                          cursor: "pointer",
                        }}
                      >
                        ✕
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
