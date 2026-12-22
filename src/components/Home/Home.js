import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Home2 from "./Home2";
import pdf from "../../Assets/Projects/Curriculo_Samuel_Barbosa_TI.pdf";
import {
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaDownload,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

function Home() {
  const { t } = useLanguage();

  return (
    <section>
      <div className="min-hero" id="home">
        <Container className="min-container">
          <Row className="align-items-center g-5">
            <Col lg={7} className="text-start">
              <div className="min-availability">
                <span className="min-dot"></span>
                <span>{t("home.location")}</span>
                <span className="min-sep">·</span>
                <span>{t("home.whoami.status").replace(" 🚀", "")}</span>
              </div>

              <h1 className="min-hero-title">
                Samuel Barbosa
                <span className="min-hero-role">{t("home.whoami.role")}</span>
              </h1>

              <p className="min-hero-subtitle">{t("home.subtitle")}</p>

              <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
                <a href="#projetos" className="min-btn-primary">
                  {t("home.viewProjects")}{" "}
                  <FaArrowRight style={{ fontSize: "0.8rem" }} />
                </a>
                <a
                  href={pdf}
                  download="Curriculo_Samuel_Barbosa_TI.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="min-btn-secondary"
                >
                  <FaDownload style={{ fontSize: "0.78rem" }} />{" "}
                  {t("home.downloadCv")}
                </a>
              </div>

              <div className="min-social-row">
                <a
                  href="https://github.com/SamuelBarbosa1"
                  target="_blank"
                  rel="noreferrer"
                  className="min-social-link"
                  title="GitHub"
                >
                  <FaGithub /> <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/samuel-oliveira-4007602b9/"
                  target="_blank"
                  rel="noreferrer"
                  className="min-social-link"
                  title="LinkedIn"
                >
                  <FaLinkedin /> <span>LinkedIn</span>
                </a>
                <a
                  href="https://wa.me/5561999544335"
                  target="_blank"
                  rel="noreferrer"
                  className="min-social-link"
                  title="WhatsApp"
                >
                  <FaWhatsapp /> <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:samuelbarbosa2001oliveira@gmail.com"
                  className="min-social-link"
                  title="Email"
                >
                  <FaEnvelope /> <span>Email</span>
                </a>
              </div>
            </Col>

            <Col lg={5}>
              <div className="min-overview-card text-start">
                <div className="min-overview-header">
                  <span className="min-overview-label">
                    {t("home.overview.title")}
                  </span>
                  <span className="min-overview-year">2026</span>
                </div>

                <div className="min-overview-list">
                  <div className="min-overview-row">
                    <span className="min-overview-key">
                      {t("home.overview.currentLabel")}
                    </span>
                    <span className="min-overview-val">
                      {t("home.overview.currentVal")}
                    </span>
                  </div>
                  <div className="min-overview-row">
                    <span className="min-overview-key">
                      {t("home.overview.focusLabel")}
                    </span>
                    <span className="min-overview-val">
                      {t("home.overview.focusVal")}
                    </span>
                  </div>
                  <div className="min-overview-row">
                    <span className="min-overview-key">
                      {t("home.overview.eduLabel")}
                    </span>
                    <span className="min-overview-val">
                      {t("home.overview.eduVal")}
                    </span>
                  </div>
                  <div className="min-overview-row">
                    <span className="min-overview-key">
                      {t("home.overview.cyberLabel")}
                    </span>
                    <a
                      href="https://www.grafitesecurity.com.br"
                      target="_blank"
                      rel="noreferrer"
                      className="min-overview-link"
                    >
                      Grafite Security{" "}
                      <FaExternalLinkAlt style={{ fontSize: "0.65rem" }} />
                    </a>
                  </div>
                </div>

                <div className="min-overview-footer">
                  <span className="min-tag">Go</span>
                  <span className="min-tag">TypeScript</span>
                  <span className="min-tag">React</span>
                  <span className="min-tag">Linux</span>
                  <span className="min-tag">Docker</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Home2 />
    </section>
  );
}

export default Home;
