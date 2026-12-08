import { ArrowUpRight, Code2 } from "lucide-react";
import { github, projects } from "@/app/data";
import PortfolioSection from "./PortfolioSection";

export default function Projects() {
  return (
    <PortfolioSection
      id="projects"
      title="Selected projects"
      action={
        <a className="text-link" href={`${github}?tab=repositories`}>
          All repositories <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      }
    >
      <div className="project-grid">
        {projects.map(({ title, repo, description, techStack, live }) => (
          <article key={repo} className="project">
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="tags" aria-label={`${title} technologies`}>
              {techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={`${github}/${repo}`} aria-label={`${title} source code`}>
                <Code2 size={16} aria-hidden="true" /> Source
              </a>
              {live && (
                <a href={live} aria-label={`Open ${title} live site`}>
                  Live site <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
