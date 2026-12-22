import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import { useLanguage } from "../../context/LanguageContext";

function Projects() {
  const [filter, setFilter] = useState("all");
  const { t } = useLanguage();

  const rawProjects = [
    {
      id: "conhesiclus",
      category: "web",
      tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      ghLink: "https://github.com/SamuelBarbosa1/ConheSiclus",
    },
    {
      id: "dayflow",
      category: "web",
      tags: ["React Native", "Expo", "TypeScript"],
      ghLink: "https://github.com/SamuelBarbosa1/DayFlow",
    },
    {
      id: "filmes",
      category: "backend",
      tags: ["Go", "REST API"],
      ghLink: "https://github.com/SamuelBarbosa1/filmesAPI",
    },
    {
      id: "crypto",
      category: "cyber",
      tags: ["Go", "Security"],
      ghLink: "https://github.com/SamuelBarbosa1/Criptografia",
    },
    {
      id: "osint",
      category: "cyber",
      tags: ["Shell", "Linux", "OSINT"],
      ghLink: "https://github.com/SamuelBarbosa1/painel-osint-full",
    },
    {
      id: "kali",
      category: "cyber",
      tags: ["Kali Linux", "Shell Script"],
      ghLink: "https://github.com/SamuelBarbosa1/atualiza-o_kali-linux",
    },
    {
      id: "gym",
      category: "web",
      tags: ["React", "Frontend"],
      ghLink: "https://github.com/SamuelBarbosa1/ObsidianGym",
      demoLink: "https://obsidian-gym.vercel.app/",
    },
    {
      id: "ensti",
      category: "web",
      tags: ["HTML", "CSS", "JavaScript"],
      ghLink: "https://github.com/SamuelBarbosa1/Ensti-TI",
      demoLink: "https://ensti-ti.vercel.app",
    },
  ];

  const projectsData = rawProjects.map((p) => ({
    ...p,
    title: t(`projects.list.${p.id}.title`),
    description: t(`projects.list.${p.id}.desc`),
  }));

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section className="min-section" id="projetos">
      <Container className="min-container">
        <div className="min-section-header">
          <span className="min-section-num">{t("projects.num")}</span>
          <h2 className="min-section-title">{t("projects.title")}</h2>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <p className="min-section-lead mb-0">{t("projects.subtitle")}</p>

          <div className="min-filter-group">
            {[
              { key: "all", label: t("projects.filterAll") },
              { key: "web", label: t("projects.filterWeb") },
              { key: "backend", label: t("projects.filterBackend") },
              { key: "cyber", label: t("projects.filterCyber") },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className={`min-filter-btn ${filter === item.key ? "active" : ""}`}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <Row className="g-3 text-start">
          {filteredProjects.map((project) => (
            <Col md={6} key={project.id}>
              <ProjectCard
                title={project.title}
                description={project.description}
                tags={project.tags}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>

        <div className="mt-4 text-start">
          <a
            href="https://github.com/SamuelBarbosa1"
            target="_blank"
            rel="noreferrer"
            className="min-text-link"
          >
            {t("projects.moreGithub")}
          </a>
        </div>
      </Container>
    </section>
  );
}

export default Projects;
