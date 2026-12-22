import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaCheck } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

function Home2() {
  const { t } = useLanguage();
  const helpList = t("home2.helpList");

  const pillars = [
    {
      title: t("home2.service2.title"),
      desc: t("home2.service2.desc"),
    },
    {
      title: t("home2.service3.title"),
      desc: t("home2.service3.desc"),
    },
    {
      title: t("home2.service1.title"),
      desc: t("home2.service1.desc"),
    },
  ];

  return (
    <section className="min-section" id="sobre">
      <Container className="min-container">
        <div className="min-section-header">
          <span className="min-section-num">{t("home2.num")}</span>
          <h2 className="min-section-title">{t("home2.title")}</h2>
        </div>

        <Row className="g-5 align-items-start text-start">
          <Col lg={6}>
            <p className="min-body-text mb-4">{t("home2.bio")}</p>

            <div className="min-about-box">
              <div className="min-about-box-title">{t("home2.helpTitle")}</div>
              <ul className="min-check-list">
                {Array.isArray(helpList) &&
                  helpList.map((item, idx) => (
                    <li key={idx}>
                      <FaCheck className="min-check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </Col>

          <Col lg={6}>
            <div className="min-pillars">
              {pillars.map((pillar, i) => (
                <div className="min-pillar-item" key={i}>
                  <h3 className="min-pillar-title">{pillar.title}</h3>
                  <p className="min-pillar-desc">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home2;
