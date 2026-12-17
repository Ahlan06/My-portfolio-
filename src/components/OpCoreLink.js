import React from "react";

export const opCoreUrl = "https://www.opcore.com/";

export default function OpCoreLink() {
  return (
    <a className="opcore-link" href={opCoreUrl} target="_blank" rel="noopener noreferrer">
      OpCore
    </a>
  );
}
