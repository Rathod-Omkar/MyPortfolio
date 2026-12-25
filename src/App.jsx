import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import ProjectsSection from "./components/ProjectsSection";
import BottomSection from "./components/BottomSection";
import { PROFILE } from "./data/portfolioData";

export default function App() {
  return (
    <>
      <div className="texture-backdrop" aria-hidden="true" />
      <div className="page-shell">
        <Navbar />
        <main>
          <Hero />
          <TechStack />
          <ProjectsSection />
          <BottomSection />
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <div className="footer-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn ↗
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
