import React, { useState } from "react";
import computer from "../../Assets/avatar.svg";

const screens = [
  ["whoami", "Ahlan Mira"],
  ["uname -s", "Linux"],
  ["ls ~/code", "MyaSec OS", "Nexora"],
];

function RetroComputer() {
  const [index, setIndex] = useState(0);
  const [command, ...output] = screens[index];

  return (
    <div className="intro-art">
      <button className="retro" type="button" onClick={() => setIndex((index + 1) % screens.length)}
        aria-label="Afficher la commande suivante" title="Commande suivante">
        <img src={computer} alt="" width="750" height="1000" loading="lazy" />
        <span className="retro-display" aria-live="polite">
          <span key={index} className="retro-command">$ {command}</span>
          {output.map(line => <span key={line}>{line}</span>)}
          <span aria-hidden="true">▌</span>
        </span>
      </button>
    </div>
  );
}

export default RetroComputer;
