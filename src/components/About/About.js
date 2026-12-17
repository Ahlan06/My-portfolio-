import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import PcSpecs from "./PcSpecs";
import Skills from "./Skills";

function About() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row className="bio-layout">
          <Col lg={7}>
            <h1 className="project-heading">Mon <strong className="purple">parcours</strong></h1>
            <Aboutcard />
          </Col>
          <Col lg={5} className="about-img">
            <img src={laptopImg} alt="" className="img-fluid" />
          </Col>
        </Row>

        <Skills />

        <h1 className="project-heading">
          Langages et <strong className="purple">technologies</strong>
        </h1>

        <Techstack />

        <h1 className="project-heading">
          <strong className="purple">Mes</strong> Outils
        </h1>
        <Toolstack />

<PcSpecs />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
