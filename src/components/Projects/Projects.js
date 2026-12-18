import React from "react";
import { Container } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import myasec from "../../Assets/Projects/myasec.svg";
import cluster from "../../Assets/Projects/cluster.svg";
import library from "../../Assets/Projects/library.svg";
import monitor from "../../Assets/Projects/monitor.svg";
import nexora from "../../Assets/Projects/blog.png";
import covaciel from "../../Assets/Projects/codeEditor.png";

const projects = [
  {
    imgPath: myasec,
    title: "MyaSec OS",
    description: "Je développe une distribution basée sur Arch Linux avec un bureau KDE Plasma. Pour cette version alpha, je construis l’image ISO avec Archiso et je vérifie le démarrage en machine virtuelle avec GitHub Actions.",
    ghLink: "https://github.com/Ahlan06/myasec-os",
  },
  {
    imgPath: cluster,
    title: "Déploiement sur Kubernetes",
    description: "Dans cet atelier, j’ai déployé un site Nginx sur un cluster local k3d. J’ai configuré trois réplicas, séparé le contenu du site dans une ConfigMap et défini le routage avec un Service et un Ingress.",
    ghLink: "https://github.com/Ahlan06/atelier-kubernetes",
  },
  {
    imgPath: library,
    title: "Bibliothèque en ligne",
    description: "À partir d’un atelier Flask et SQLite, j’ai développé un catalogue de livres avec gestion des prêts. L’application empêche de supprimer un livre encore emprunté. GitHub Actions automatise le déploiement sur PythonAnywhere.",
    ghLink: "https://github.com/Ahlan06/flask-sqlite",
  },
  {
    imgPath: monitor,
    title: "Supervision avec Grafana",
    description: "Que voit-on dans Grafana quand un conteneur s’arrête ? Dans cet atelier, j’étudie comment cAdvisor et Prometheus collectent les données de processeur, de mémoire et de trafic réseau des conteneurs Docker.",
    ghLink: "https://github.com/Ahlan06/Atlier_Grafana_2026",
  },
  {
    imgPath: nexora,
    title: "Nexora",
    description: "J’ai développé cet outil en Python pour suivre l’activité d’une machine. Nexora rassemble les informations système, suit le trafic réseau et journalise les processus.",
    ghLink: "https://github.com/Ahlan06/Nexora-",
  },
  {
    imgPath: covaciel,
    title: "Covaciel",
    description: "En deuxième année de BTS CIEL, j’ai participé à la conception d’une voiture miniature autonome pour une course nationale.",
    ghLink: "https://pia.ac-paris.fr/serail/jcms/s2_3644538/fr/covaciel",
  },
];

function Projects() {
  return (
    <main className="project-section">
      <Particle />
      <Container>
        <header className="page-intro">
          <h1 className="project-heading">Mes <strong className="purple">Projets</strong></h1>
          <p>Mes projets personnels et mes ateliers, de la création d’une distribution Linux au déploiement d’applications.</p>
        </header>
        <div className="work-grid">
          {projects.map((project) => (
            <ProjectCard key={project.ghLink} {...project} />
          ))}
        </div>
      </Container>
    </main>
  );
}

export default Projects;
