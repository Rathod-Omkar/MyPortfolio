import { useState } from "react";
import { FaLinkedin } from "react-icons/fa6";
import { FOCUS_ITEMS, PROFILE } from "../data/portfolioData";

export default function BottomSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleEmailClick = (e) => {
    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PROFILE.email
      )}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="about" className="bottom-grid">
      <div className="bottom-col about-col">
        <h2 className="section-label">About</h2>
        <div className="about-content">
          <img
            src={PROFILE.avatarSrc}
            alt={PROFILE.name}
            className="about-avatar"
          />
          <p>{PROFILE.about}</p>
        </div>
      </div>

      <div className="bottom-col timeline-col">
        <h2 className="section-label">Focus</h2>
        <ul className="timeline-list">
          {FOCUS_ITEMS.map((item) => (
            <li key={item.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div id="contact" className="bottom-col contact-col">
        <h2 className="section-label">Contact</h2>
        <p className="contact-headline">Let's build something useful.</p>
        <div className="contact-actions">
          <a
            href={`mailto:${PROFILE.email}`}
            onClick={handleEmailClick}
            className="btn btn-primary btn-full"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>Email Me</span>
          </a>

          <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
            <span>{PROFILE.email}</span>
            <span className="copy-badge">{copied ? "Copied!" : "Copy"}</span>
          </button>
        </div>

        <div className="contact-socials">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-github"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            <span>{PROFILE.githubHandle}</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-github"
          >
            <FaLinkedin size={16} aria-hidden="true" />
            <span>{PROFILE.linkedinHandle}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
