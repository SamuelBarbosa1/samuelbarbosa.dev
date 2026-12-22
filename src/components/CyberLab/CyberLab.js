import React from "react";
import { Container } from "react-bootstrap";
import { FaShieldAlt, FaExternalLinkAlt } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

function CyberLab() {
  const { t } = useLanguage();
  const tags = t("grafite.tags");

  return (
    <section className="min-section-compact" id="grafite-security">
      <Container className="min-container">
        <div className="min-grafite-card text-start">
          <div className="min-grafite-content">
            <div className="min-grafite-kicker">
              <FaShieldAlt />
              <span>{t("grafite.badge")}</span>
            </div>

            <h2 className="min-grafite-title">Grafite Security</h2>
            <p className="min-grafite-desc">{t("grafite.desc")}</p>

            {Array.isArray(tags) && (
              <div className="min-project-tags mt-3">
                {tags.map((tag, i) => (
                  <span key={i} className="min-tag min-tag-emerald">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="min-grafite-action">
            <a
              href="https://www.grafitesecurity.com.br"
              target="_blank"
              rel="noreferrer"
              className="min-btn-grafite"
            >
              {t("grafite.cta")}{" "}
              <FaExternalLinkAlt style={{ fontSize: "0.75rem" }} />
            </a>
            <span className="min-grafite-url">grafitesecurity.com.br</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CyberLab;
