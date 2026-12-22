import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useLanguage } from "../../context/LanguageContext";

function Experience() {
  const { t } = useLanguage();

  const experiences = t("experience.jobs") || [];
  const education = t("experience.edu") || [];

  const certs = [
    { name: "Conceitos Básicos de Redes", org: "Cisco · 2026" },
    { name: "ISO/IEC 27001", org: "SkillFront · 2025" },
    { name: "Cybersecurity", org: "FIAP · 2025" },
    { name: "Linux Fundamentals", org: "FIAP · 2025" },
    { name: "ISO 9001", org: "SkillFront · 2025" },
    { name: "ISO/IEC 20000", org: "SkillFront · 2025" },
    { name: "Gestão Infra TI", org: "FIAP · 2025" },
    { name: "DevOps & Agile", org: "FIAP · 2025" },
    { name: "Cloud Fundamentals", org: "FIAP · 2025" },
    { name: "Desenvolvedor C#", org: "SENAI · 2023" },
    { name: "React Native", org: "Alura · 2023" },
  ];

  return (
    <section className="min-section" id="experiencia">
      <Container className="min-container">
        <Row className="g-5 text-start">
          {/* Experiência Profissional */}
          <Col lg={6}>
            <div className="min-section-header">
              <span className="min-section-num">{t("experience.num1")}</span>
              <h2 className="min-section-title">{t("experience.title1")}</h2>
            </div>

            <div className="min-timeline">
              {Array.isArray(experiences) &&
                experiences.map((exp, index) => (
                  <div key={index} className="min-timeline-item">
                    <div className="min-timeline-head">
                      <div>
                        <h3 className="min-timeline-role">{exp.role}</h3>
                        <span className="min-timeline-company">{exp.company}</span>
                      </div>
                      <span className="min-timeline-period">{exp.period}</span>
                    </div>
                    <ul className="min-timeline-list">
                      {Array.isArray(exp.details) &&
                        exp.details.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                ))}
            </div>
          </Col>

          {/* Formação Acadêmica */}
          <Col lg={6}>
            <div className="min-section-header">
              <span className="min-section-num">{t("experience.num2")}</span>
              <h2 className="min-section-title">{t("experience.title2")}</h2>
            </div>

            <div className="min-timeline">
              {Array.isArray(education) &&
                education.map((edu, index) => (
                  <div key={index} className="min-timeline-item">
                    <div className="min-timeline-head">
                      <div>
                        <h3 className="min-timeline-role">{edu.title}</h3>
                        <span className="min-timeline-company">
                          {edu.institution}
                        </span>
                      </div>
                      <span className="min-timeline-period">{edu.period}</span>
                    </div>
                    <ul className="min-timeline-list">
                      {Array.isArray(edu.details) &&
                        edu.details.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                ))}
            </div>
          </Col>
        </Row>

        {/* Certificações */}
        <div className="min-section-header mt-5 pt-3">
          <span className="min-section-num">{t("experience.num3")}</span>
          <h2 className="min-section-title">{t("experience.title3")}</h2>
        </div>

        <div className="min-certs-grid text-start">
          {certs.map((c, i) => (
            <div className="min-cert-item" key={i}>
              <span className="min-cert-name">{c.name}</span>
              <span className="min-cert-org">{c.org}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;
