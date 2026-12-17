import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import AboutCard from "./components/About/AboutCard";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer";

jest.mock("./components/Particle", () => () => null);
jest.mock("./components/Home/Type", () => () => null);

function renderPortfolio() {
  render(
    <MemoryRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Projects />} />
      </Routes>
      <Footer />
    </MemoryRouter>
  );
}

test("les commandes de l’ordinateur défilent en boucle", () => {
  renderPortfolio();
  const computer = screen.getByRole("button", { name: /commande suivante/i });
  expect(computer).toHaveTextContent("whoami");
  for (const text of ["Linux", "Nexora", "whoami"]) {
    fireEvent.click(computer);
    expect(computer).toHaveTextContent(text);
  }
});

test("l’accueil mène à la présentation et aux quatre projets", () => {
  renderPortfolio();
  const intro = screen.getByRole("region", { name: /Laissez-moi me présenter/i });
  expect(screen.getByText("Me découvrir")).toHaveAttribute("href", "#" + intro.id);
  const footer = within(screen.getByRole("contentinfo"));
  expect(footer.queryByLabelText("LinkedIn")).toBeNull();
  fireEvent.click(screen.getByText("Mes projets"));
  expect(screen.getByText("Projets", { selector: "a" })).toHaveAttribute("aria-current", "page");
  expect(screen.getAllByRole("article")).toHaveLength(4);
  expect(footer.getByLabelText("LinkedIn")).toBeInTheDocument();
});

test("chaque mention d’OpCore ouvre le site officiel", () => {
  const observer = window.IntersectionObserver;
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  try {
    const { container } = render(
      <MemoryRouter>
        <Home />
        <AboutCard />
        <Experience />
      </MemoryRouter>
    );
    const links = screen.getAllByRole("link", { name: "OpCore" });
    expect(links).toHaveLength(4);
    expect(container.textContent.match(/OpCore/g)).toHaveLength(links.length);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "https://www.opcore.com/");
      expect(link).toHaveAttribute("target", "_blank");
    }
  } finally {
    window.IntersectionObserver = observer;
  }
});
