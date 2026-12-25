import { useState } from "react";

const SCREENSHOT_MAP = {
  splitledger: {
    src: "/images/splitledger.png",
    alt: "SplitLedger application screenshot",
  },
  nestify: {
    src: "/images/nestify.png",
    alt: "Nestify application screenshot",
  },
  entms: {
    src: "/images/entms.png",
    alt: "ENTMS application screenshot",
  },
  mergecat: {
    src: "/images/catmerge.png",
    alt: "MergeCat game screenshot",
  },
};

export default function ProjectPreview({ projectId }) {
  const [failed, setFailed] = useState(false);
  const entry = SCREENSHOT_MAP[projectId];

  if (!entry || failed) {
    return (
      <div className="project-screenshot-fallback" aria-label={`${projectId} preview`}>
        <span>{projectId === "mergecat" ? "🐱 MERGECAT · JUST FOR FUN" : projectId.toUpperCase()}</span>
      </div>
    );
  }

  return (
    <img
      src={entry.src}
      alt={entry.alt}
      className="project-screenshot"
      onError={() => setFailed(true)}
    />
  );
}
