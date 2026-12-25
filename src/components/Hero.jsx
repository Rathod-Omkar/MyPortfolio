import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <h1>
          {PROFILE.headlineLine1}
          <span className="accent">.</span>
          <br />
          {PROFILE.headlineLine2}
          <span className="accent">.</span>
        </h1>
        <p className="hero-subtitle">{PROFILE.subtitle}</p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </div>
      </div>

      <div className="hero-profile">
        <div className="avatar-frame">
          <img
            src={PROFILE.avatarSrc}
            alt={`Portrait of ${PROFILE.name}`}
            className="avatar-img"
          />
        </div>
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{PROFILE.status}</span>
        </div>
      </div>
    </section>
  );
}
