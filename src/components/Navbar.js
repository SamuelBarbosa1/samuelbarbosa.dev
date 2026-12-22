import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import pdf from "../Assets/Projects/Curriculo_Samuel_Barbosa_TI.pdf";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    updateExpanded(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="lg"
      className={`min-navbar ${scrolled ? "scrolled" : ""}`}
    >
      <Container className="min-container">
        <Navbar.Brand
          href="#home"
          className="min-brand"
          onClick={(e) => handleNavClick(e, "home")}
        >
          samuelbarbosa<span className="min-brand-dot">.dev</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            <Nav.Link href="#sobre" onClick={(e) => handleNavClick(e, "sobre")}>
              {t("nav.about")}
            </Nav.Link>
            <Nav.Link href="#stack" onClick={(e) => handleNavClick(e, "stack")}>
              {t("nav.stack")}
            </Nav.Link>
            <Nav.Link href="#projetos" onClick={(e) => handleNavClick(e, "projetos")}>
              {t("nav.projects")}
            </Nav.Link>
            <Nav.Link
              href="#experiencia"
              onClick={(e) => handleNavClick(e, "experiencia")}
            >
              {t("nav.experience")}
            </Nav.Link>
            <Nav.Link
              href="https://www.grafitesecurity.com.br"
              target="_blank"
              rel="noreferrer"
              onClick={() => updateExpanded(false)}
              className="min-nav-grafite"
            >
              Grafite Security
              <FaExternalLinkAlt style={{ fontSize: "0.62rem", marginLeft: "5px", opacity: 0.8 }} />
            </Nav.Link>
            <Nav.Link
              href={pdf}
              target="_blank"
              rel="noreferrer"
              download="Curriculo_Samuel_Barbosa_TI.pdf"
              onClick={() => updateExpanded(false)}
              className="min-nav-cv"
            >
              {t("nav.resume")}
            </Nav.Link>

            <div className="min-lang-switcher ms-lg-3 my-2 my-lg-0">
              {["pt", "en", "es"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  className={`min-lang-btn ${language === lang ? "active" : ""}`}
                  onClick={() => {
                    setLanguage(lang);
                    updateExpanded(false);
                  }}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
