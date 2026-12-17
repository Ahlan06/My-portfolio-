import React from "react";
import { Container } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";

function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="site-footer">
      <Container>
        <span>© {new Date().getFullYear()} · Développé par Ahlan Mira</span>
        {pathname !== "/" && (
          <>
            <a href="https://github.com/Ahlan06/" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href="https://www.linkedin.com/in/ahlan-mira-87408b379/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          </>
        )}
        <a href="#root" aria-label="Retour en haut"><FiArrowUp /></a>
      </Container>
    </footer>
  );
}
export default Footer;
