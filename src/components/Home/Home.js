import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowDown } from "react-icons/fi";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <main>
      <section className="home-section" id="home">
        <Particle />
        <Container className="hero">
          <div className="hero-copy">
            <p className="hello">Bonjour ! <span aria-hidden="true">👋🏻</span></p>
            <h1>Je suis <strong>Ahlan Mira</strong></h1>
            <p className="hero-role">Étudiant en L3 informatique</p>
            <Type />
            <div className="hero-actions">
              <Link className="action primary-action" to="/project">Mes projets <FiArrowRight /></Link>
              <a className="action" href="#about">Me découvrir <FiArrowDown /></a>
            </div>
          </div>
          <img className="hero-art" src={homeLogo} alt="" />
        </Container>
      </section>
      <Home2 />
    </main>
  );
}

export default Home;
