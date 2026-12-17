import React from "react";
import { Container } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import OpCoreLink from "../OpCoreLink";
import RetroComputer from "./RetroComputer";

function Home2() {
  return (
    <section className="intro" id="about" aria-labelledby="intro-title">
      <Container className="intro-layout">
        <h2 id="intro-title">
          Laissez-moi <span>me présenter</span>
        </h2>
        <RetroComputer />
        <div className="intro-story">
          <p>
            Je suis en <strong>L3 informatique au CNAM, sur le campus Montsouris</strong>,
            en alternance chez <OpCoreLink />. J’y accompagne les utilisateurs
            et je travaille sur le déploiement des Mac via des solutions telles que Jamf.
          </p>
          <p className="intro-question">
            <em>
              Comment concevoir et sécuriser un poste pour nos employés sans répéter les mêmes réglages
              à chaque installation ?
            </em>
            C’est ce genre de question qui m’attire vers le <strong>DevOps</strong>.
          </p>
          <p>
            Sur mes propres machines, j’explore la même idée avec <strong>MyaSec OS</strong>,
            une distribution Linux que je conçois et dont j’ai automatisé l’installation avec Archiso.
          </p>
        </div>
        <div className="intro-contact">
          <div>
            <h3>Retrouvez-moi sur</h3>
            <p>N'hésitez pas à me contacter pour collaborer</p>
          </div>
          <div className="intro-links">
            <a className="action" href="https://github.com/Ahlan06" target="_blank" rel="noreferrer">
              <AiFillGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="action" href="https://www.linkedin.com/in/ahlan-mira-87408b379/" target="_blank" rel="noreferrer">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Home2;
