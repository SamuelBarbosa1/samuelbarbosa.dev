import React from "react";
import { Row, Col } from "react-bootstrap";
import { useLanguage } from "../../context/LanguageContext";

function Techstack() {
  const { t } = useLanguage();

  const categories = [
    {
      title: t("about.catBackend"),
      items: ["Golang", "Node.js", "PostgreSQL", "MySQL", "REST APIs", "Microsserviços"],
    },
    {
      title: t("about.catFrontend"),
      items: ["TypeScript", "JavaScript", "React", "React Native", "Next.js", "Tailwind / CSS"],
    },
    {
      title: t("about.catInfra"),
      items: ["Linux", "Docker", "Shell Script", "Git", "Active Directory", "AppSec / Kali"],
    },
  ];

  return (
    <Row className="g-3 text-start">
      {categories.map((cat, idx) => (
        <Col md={4} key={idx}>
          <div className="min-stack-card">
            <h3 className="min-stack-card-title">{cat.title}</h3>
            <div className="min-stack-wrap">
              {cat.items.map((name, i) => (
                <span className="min-stack-pill" key={i}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
