import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import cyberSecurity from "../../Assets/Projects/blog (1).png";

function Projects() {
  return (
    <main className="project-section">
      <Particle />
      <Container>
        <header className="page-intro">
          <h1 className="project-heading">Mes <strong className="purple">Projets</strong></h1>
          <p>Voici quelques projets sur lesquels j'ai travaillé récemment.</p>
        </header>
        <div className="work-grid">
          <ProjectCard
            imgPath={bitsOfCode}
            title="Nexora"
            description="Nexora collecte les informations système, suit le trafic réseau et journalise les processus. J’ai développé cet outil en Python pour centraliser le suivi de l’activité d’une machine."
            ghLink="https://github.com/Ahlan06/Nexora-"
          />
          <ProjectCard
            imgPath={cyberSecurity}
            title="MyaSec"
            description="J’ai créé MyaSec pour présenter mes services de sécurisation des applications et des parcs informatiques, ainsi que mes cours d’initiation à la cybersécurité."
            ghLink="https://myasec.vercel.app/"
          />
          <ProjectCard
            imgPath={editor}
            title="Covaciel"
            description="En deuxième année de BTS CIEL, j’ai participé à la conception d’une voiture miniature autonome pour une course nationale."
            ghLink="https://pia.ac-paris.fr/serail/jcms/s2_3644538/fr/covaciel"
          />
          <ProjectCard
            imgPath={chatify}
            title="Mon portfolio"
            description="J’ai développé ce portfolio avec React et Bootstrap pour présenter mes projets et mon parcours vers le DevOps. Le code est versionné avec Git et disponible sur GitHub."
            ghLink="https://github.com/Ahlan06/My-portfolio-"
          />
        </div>
      </Container>
    </main>
  );
}

export default Projects;
