import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

function ProjectCards({ imgPath, title, description, ghLink }) {
  const github = ghLink.startsWith("https://github.com/");
  return (
    <article className="work-card">
      <img src={imgPath} alt="" loading="lazy" />
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        <a className="action" href={ghLink} target="_blank" rel="noreferrer">
          {github && <FiGithub />}
          {github ? "GitHub" : title}
          <FiArrowUpRight />
        </a>
      </div>
    </article>
  );
}

export default ProjectCards;
