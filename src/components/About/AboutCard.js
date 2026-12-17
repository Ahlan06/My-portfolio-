import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ 
            textAlign: "left",
            fontSize: '1.1em', 
            lineHeight: '1.8',
            color: 'rgba(255, 255, 255, 0.9)',
            letterSpacing: '0.3px',
            marginBottom: '30px'
          }}>
           Après un bac STI2D au lycée Gustave Eiffel à Gagny, j’ai rejoint le lycée Jacquard à Paris
            pour préparer un <span className="purple">BTS CIEL, option informatique et réseaux</span>.
            C’est là que j’ai travaillé sur CoVACIEL, une voiture miniature autonome conçue pour une course nationale.
            <br /><br />
            En 2024, pendant huit semaines de stage chez <span className="purple">IRT Ingénierie</span>,
            je suis passé des projets de cours aux problèmes rencontrés par les utilisateurs.
            J’ai préparé des postes Windows, diagnostiqué des pannes réseau et appliqué des correctifs sur des serveurs.
            <br /><br />
            J’ai obtenu mon BTS en juin 2025. Aujourd’hui, je poursuis une L3 informatique au CNAM,
            sur le campus Montsouris, où j’étudie les systèmes, les réseaux et le développement.
            Depuis septembre 2026, je suis en alternance dans l’équipe support informatique d’<span className="purple">OpCore</span>.
            <br /><br />
            Chez OpCore, je travaille sur la configuration automatique des Mac dès leur première mise en service.
            L’objectif est que chaque personne retrouve les applications et les réglages dont elle a besoin
            en allumant son poste. Je découvre aussi le <span className="purple">SecOps</span> à travers
            la vérification des droits d’accès et l’analyse des journaux système.
            <br /><br />
            Ce qui me plaît dans le <span className="purple">DevOps</span>, c’est de pouvoir écrire une fois
            une procédure de déploiement, la tester et la réutiliser. Avec Nexora, mon outil Python,
            j’explore aussi ce qui se passe après l’installation en suivant l’activité des processus et du réseau.
            <br /><br />
            Lorsque je ne suis pas devant un écran, je me consacre à...
          </p>
          <ul style={{ 
            fontSize: '1.05em',
            lineHeight: '2',
            color: 'rgba(255, 255, 255, 0.85)',
            listStyle: 'none',
            paddingLeft: '0'
          }}>
            <li className="about-activity" style={{ paddingLeft: '1.5em', textIndent: '-1.5em' }}>
              <span style={{ color: '#c770f0', marginRight: '10px' }}>▹</span> Regarder des documentaires
            </li>
            <li className="about-activity" style={{ paddingLeft: '1.5em', textIndent: '-1.5em' }}>
              <span style={{ color: '#c770f0', marginRight: '10px' }}>▹</span> Faire du sport
            </li>
            <li className="about-activity" style={{ paddingLeft: '1.5em', textIndent: '-1.5em' }}>
              <span style={{ color: '#c770f0', marginRight: '10px' }}>▹</span> Voyager et découvrir 
            </li>
          </ul>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
