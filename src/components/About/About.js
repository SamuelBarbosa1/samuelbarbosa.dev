import React from "react";
import { Container } from "react-bootstrap";
import Techstack from "./Techstack";
import { useLanguage } from "../../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <section className="min-section" id="stack">
      <Container className="min-container">
        <div className="min-section-header">
          <span className="min-section-num">{t("about.num")}</span>
          <h2 className="min-section-title">{t("about.title1")}</h2>
        </div>

        <p className="min-section-lead">{t("about.subtitle1")}</p>

        <Techstack />
      </Container>
    </section>
  );
}

export default About;
