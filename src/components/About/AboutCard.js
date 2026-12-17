import React from "react";
import OpCoreLink from "../OpCoreLink";

function AboutCard() {
  return (
    <div className="bio-text">
      <p>
        Je suis en <strong className="purple">L3 informatique au CNAM</strong>, sur le campus Montsouris.
        En alternance chez <OpCoreLink />, j’automatise la configuration des Mac avec Jamf Pro.
      </p>
      <p>
        Après un bac STI2D, j’ai obtenu mon BTS CIEL au lycée Jacquard en 2025.
        Pendant mon stage chez IRT Ingénierie, j’ai appris à diagnostiquer des pannes réseau
        et à appliquer des correctifs sur des serveurs.
      </p>
      <p>
        Ce qui m’attire dans le <strong className="purple">DevOps</strong>, c’est de pouvoir
        tester un déploiement et le reproduire sur plusieurs machines.
        Je découvre aussi le <strong className="purple">SecOps</strong> en vérifiant les droits
        d’accès et en analysant les journaux système.
      </p>
      <p>En dehors de l’informatique, j’aime le sport, les voyages et les documentaires.</p>
    </div>
  );
}

export default AboutCard;
