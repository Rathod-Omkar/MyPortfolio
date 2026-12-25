import { useEffect, useState } from "react";
import { PROFILE, PROJECTS } from "../data/portfolioData";
import ProjectPreview from "./ProjectPreview";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="section-header">
        <h2 id="projects-heading" className="section-label">
          Featured projects
        </h2>
        <a
          href={`${PROFILE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="section-more"
        >
          All repositories ↗
        </a>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="project-card"
            role="button"
            tabIndex={0}
            aria-label={`Open details for ${project.title}`}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            <div className="project-preview">
              <ProjectPreview projectId={project.id} />
            </div>

            <div className="project-body">
              <div className="project-title-row">
                <h3>{project.title}</h3>
              </div>
              <p className="project-desc">{project.summary}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  Live Demo ↗
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link-secondary"
                  onClick={(e) => e.stopPropagation()}
                >
                  Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-year">{selectedProject.year}</span>
                <h3 id="modal-title">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>

            <p className="modal-summary">{selectedProject.summary}</p>

            <h4 className="modal-subheading">Key Highlights</h4>
            <ul className="modal-highlights">
              {selectedProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="modal-footer">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Live Demo ↗
              </a>
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub Repo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
