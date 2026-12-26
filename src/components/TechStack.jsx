import {
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPython,
  SiGit,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TECH_STACK } from "../data/portfolioData";

const ICON_MAP = {
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  Java: { Icon: FaJava, color: "#FD1843" },
  Python: { Icon: SiPython, color: "#3776AB" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Node.js": { Icon: SiNodedotjs, color: "#339933" },
  Express: { Icon: SiExpress, color: "#181214" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Git: { Icon: SiGit, color: "#F05032" },
  Vercel: { Icon: SiVercel, color: "#181214" },
  Render: { Icon: SiRender, color: "#46E3B7" },
};

export default function TechStack() {
  return (
    <section className="stack-section" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="section-label">
        Tech stack
      </h2>
      <div className="stack-list">
        {TECH_STACK.map((item) => {
          const entry = ICON_MAP[item.name];
          return (
            <div key={item.name} className="stack-pill">
              {entry ? (
                <entry.Icon
                  className="stack-icon"
                  style={{ color: entry.color }}
                  aria-hidden="true"
                />
              ) : (
                <span className="stack-fallback">{item.badge}</span>
              )}
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
