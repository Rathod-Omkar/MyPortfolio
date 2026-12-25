import { useState } from "react";

function ScreenshotWithFallback({ src, alt, fallback }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return fallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="project-screenshot"
      onError={() => setFailed(true)}
    />
  );
}

export default function ProjectPreview({ projectId }) {
  if (projectId === "splitledger") {
    return (
      <svg
        viewBox="0 0 320 180"
        className="preview-svg"
        role="img"
        aria-label="SplitLedger append-only ledger architecture preview"
      >
        <text x="160" y="24" textAnchor="middle" className="svg-caption">
          Append-Only Ledger Flow
        </text>
        <rect x="24" y="42" width="76" height="34" rx="8" className="svg-box" />
        <text x="62" y="63" textAnchor="middle" className="svg-node-text">
          Expense
        </text>

        <line x1="100" y1="59" x2="122" y2="59" className="svg-line" />
        <polygon points="122,56 128,59 122,62" className="svg-arrow" />

        <rect x="128" y="42" width="74" height="34" rx="8" className="svg-box-accent" />
        <text x="165" y="63" textAnchor="middle" className="svg-node-text-accent">
          Ledger
        </text>

        <line x1="202" y1="59" x2="222" y2="59" className="svg-line" />
        <polygon points="222,56 228,59 222,62" className="svg-arrow" />

        <rect x="228" y="42" width="68" height="34" rx="8" className="svg-box" />
        <text x="262" y="63" textAnchor="middle" className="svg-node-text">
          Settle
        </text>

        <rect x="34" y="92" width="252" height="72" rx="10" className="svg-terminal" />
        <circle cx="48" cy="104" r="3" fill="#FD1843" />
        <circle cx="58" cy="104" r="3" fill="#8C7378" />
        <circle cx="68" cy="104" r="3" fill="#8C7378" />
        <text x="46" y="125" className="svg-code">
          {'entry: { paise: 45000, split: "exact" }'}
        </text>
        <text x="46" y="141" className="svg-code-muted">
          {"status: simplified_debt -> 1 payment"}
        </text>
        <text x="46" y="155" className="svg-code-accent">
          POST /api/settlements [idempotent]
        </text>
      </svg>
    );
  }

  if (projectId === "nestify") {
    return (
      <ScreenshotWithFallback
        src="/images/nestify.png"
        alt="Nestify application screenshot"
        fallback={
          <svg
            viewBox="0 0 320 180"
            className="preview-svg"
            role="img"
            aria-label="Nestify property listing interface preview"
          >
            <rect x="26" y="18" width="268" height="144" rx="12" className="svg-window" />
            <rect x="26" y="18" width="268" height="24" rx="12" className="svg-window-bar" />
            <circle cx="42" cy="30" r="3.5" fill="#FD1843" />
            <circle cx="53" cy="30" r="3.5" fill="#D8C2C7" />
            <circle cx="64" cy="30" r="3.5" fill="#D8C2C7" />
            <rect x="108" y="25" width="104" height="10" rx="5" fill="#FFF9FA" />

            <rect x="40" y="54" width="112" height="92" rx="8" className="svg-box" />
            <rect x="48" y="62" width="96" height="44" rx="5" className="svg-thumb-accent" />
            <rect x="48" y="114" width="64" height="7" rx="3.5" className="svg-bar-dark" />
            <rect x="48" y="126" width="44" height="6" rx="3" className="svg-bar-pink" />

            <rect x="166" y="54" width="112" height="92" rx="8" className="svg-box" />
            <rect x="174" y="62" width="96" height="44" rx="5" className="svg-thumb" />
            <rect x="174" y="114" width="72" height="7" rx="3.5" className="svg-bar-dark" />
            <rect x="174" y="126" width="52" height="6" rx="3" className="svg-bar-muted" />
          </svg>
        }
      />
    );
  }

  return (
    <ScreenshotWithFallback
      src="/images/entms.png"
      alt="ENTMS application screenshot"
      fallback={
        <svg
          viewBox="0 0 320 180"
          className="preview-svg"
          role="img"
          aria-label="ENTMS employee and task management dashboard preview"
        >
          <rect x="26" y="18" width="268" height="144" rx="12" className="svg-window" />
          <rect x="34" y="28" width="56" height="124" rx="8" className="svg-box" />
          <rect x="42" y="40" width="40" height="8" rx="4" className="svg-bar-pink" />
          <rect x="42" y="58" width="34" height="6" rx="3" className="svg-bar-muted" />
          <rect x="42" y="72" width="38" height="6" rx="3" className="svg-bar-muted" />
          <rect x="42" y="86" width="30" height="6" rx="3" className="svg-bar-muted" />

          <rect x="100" y="28" width="88" height="42" rx="8" className="svg-box" />
          <text x="112" y="46" className="svg-mini-label">
            TASKS
          </text>
          <text x="112" y="61" className="svg-mini-val">
            TSK-001
          </text>

          <rect x="196" y="28" width="88" height="42" rx="8" className="svg-box-accent" />
          <text x="208" y="46" className="svg-mini-label-accent">
            ACTIVE
          </text>
          <text x="208" y="61" className="svg-mini-val-accent">
            Max 3 / Emp
          </text>

          <rect x="100" y="80" width="184" height="72" rx="8" className="svg-box" />
          <circle cx="114" cy="98" r="4" fill="#FD1843" />
          <rect x="126" y="95" width="96" height="6" rx="3" className="svg-bar-dark" />
          <rect x="236" y="94" width="36" height="8" rx="4" className="svg-bar-pink" />

          <circle cx="114" cy="118" r="4" fill="#181214" />
          <rect x="126" y="115" width="84" height="6" rx="3" className="svg-bar-dark" />
          <rect x="236" y="114" width="36" height="8" rx="4" className="svg-bar-muted" />

          <circle cx="114" cy="138" r="4" fill="#8C7378" />
          <rect x="126" y="135" width="104" height="6" rx="3" className="svg-bar-muted" />
        </svg>
      }
    />
  );
}
