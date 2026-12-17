import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { FiTerminal, FiGithub, FiHome, FiUser, FiFolder, FiBriefcase, FiFileText } from "react-icons/fi";

const pages = [
  ["/", "Accueil", FiHome],
  ["/about", "À propos", FiUser],
  ["/project", "Projets", FiFolder],
  ["/experience", "Expériences", FiBriefcase],
  ["/resume", "CV", FiFileText],
];

function NavBar() {
  const [expanded, setExpanded] = useState(false);
  const close = () => setExpanded(false);

  return (
    <Navbar expanded={expanded} onToggle={setExpanded} fixed="top" expand="lg" className="site-nav">
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={close}>
          <FiTerminal aria-hidden="true" /> Ahlan Mira
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="site-menu" label="Menu de navigation">
          <span /><span /><span />
        </Navbar.Toggle>
        <Navbar.Collapse id="site-menu">
          <Nav className="ms-auto">
            {pages.map(([path, label, Icon]) => (
              <NavLink key={path} to={path} end onClick={close} className="page-link-item">
                <Icon aria-hidden="true" /> {label}
              </NavLink>
            ))}
            <a className="page-link-item nav-github" href="https://github.com/Ahlan06/"
              target="_blank" rel="noreferrer" aria-label="GitHub" onClick={close}>
              <FiGithub aria-hidden="true" />
            </a>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
