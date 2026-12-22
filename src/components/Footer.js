import React from "react";
import { Container } from "react-bootstrap";
import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="min-footer" id="contato">
      <Container className="min-container">
        <div className="min-footer-top">
          <div className="text-start">
            <div className="min-brand">
              samuelbarbosa<span className="min-brand-dot">.dev</span>
            </div>
            <p className="min-footer-bio">{t("footer.bio")}</p>
          </div>

          <div className="min-footer-links">
            <a href="mailto:samuelbarbosa2001oliveira@gmail.com">Email</a>
            <a
              href="https://github.com/SamuelBarbosa1"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/samuel-oliveira-4007602b9/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://wa.me/5561999544335"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://www.grafitesecurity.com.br"
              target="_blank"
              rel="noreferrer"
              className="min-footer-grafite"
            >
              Grafite Security ↗
            </a>
          </div>
        </div>

        <div className="min-footer-bottom">
          <span>
            © {year} {t("footer.rights")}
          </span>
          <span>{t("footer.location")}</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
