import React from "react";

const skills = [
  ["Déploiement automatisé", "Configuration de Mac avec Jamf Pro en entreprise et création d’une image d’installation Linux avec Archiso pour MyaSec OS."],
  ["Systèmes et réseaux", "Administration Linux et Windows, configuration de Microsoft Azure et diagnostic de pannes réseau."],
  ["Développement et supervision", "Collecte de données système en Python et journalisation des processus avec Nexora."],
  ["Notions de SecOps", "Revue des comptes, vérification des droits d’accès, analyse des journaux et suivi des correctifs de sécurité."],
];

function Skills() {
  return (
    <section className="skill">
      <h2 className="skills-title">Compétences en pratique</h2>
      <ul className="skills-list content-card">
        {skills.map(([title, description]) => (
          <li className="skills-item" key={title}>
            <h3 className="h5 purple">{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
