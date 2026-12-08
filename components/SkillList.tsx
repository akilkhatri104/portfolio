"use client";

import { useState, type ReactNode } from "react";
import PortfolioSection from "./PortfolioSection";

const initialCount = 12;

export default function SkillList({
  skills,
}: {
  skills: { name: string; category: string; icon?: ReactNode }[];
}) {
  const [category, setCategory] = useState("All skills");
  const [expanded, setExpanded] = useState(false);
  const matches = skills.filter(
    (skill) => category === "All skills" || skill.category === category,
  );
  const visible = new Set(
    (expanded ? matches : matches.slice(0, initialCount)).map(
      (skill) => skill.name,
    ),
  );

  return (
    <PortfolioSection
      id="skills"
      title="Skills"
      action={
        <select
          aria-label="Filter skills by category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setExpanded(false);
          }}
        >
          <option>All skills</option>
          {Array.from(new Set(skills.map((skill) => skill.category))).map(
            (type) => (
              <option key={type}>{type}</option>
            ),
          )}
        </select>
      }
    >
      <ul className="skill-list" id="skill-list">
        {skills.map(({ name, icon }) => (
          <li
            key={name}
            className={visible.has(name) ? undefined : "print-skill"}
          >
            {icon && <span className="skill-icon">{icon}</span>}
            {name}
          </li>
        ))}
      </ul>
      {matches.length > initialCount && (
        <button
          className="expand-skills"
          type="button"
          aria-controls="skill-list"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show fewer skills" : `Show all ${matches.length} skills`}
        </button>
      )}
    </PortfolioSection>
  );
}
