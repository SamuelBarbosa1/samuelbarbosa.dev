import React from "react";
import { BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt } from "react-icons/fa";

function ProjectCards({ title, description, tags, ghLink, demoLink }) {
  return (
    <article className="min-project-card">
      <div className="min-project-top">
        <h3 className="min-project-title">{title}</h3>
        <div className="min-project-links">
          {ghLink && (
            <a
              href={ghLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} GitHub`}
              title="GitHub"
            >
              <BsGithub />
            </a>
          )}
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} Live Demo`}
              title="Live Demo"
            >
              <FaExternalLinkAlt style={{ fontSize: "0.85rem" }} />
            </a>
          )}
        </div>
      </div>

      <p className="min-project-desc">{description}</p>

      <div className="min-project-tags">
        {tags &&
          tags.map((tag, i) => (
            <span key={i} className="min-tag">
              {tag}
            </span>
          ))}
      </div>
    </article>
  );
}

export default ProjectCards;
