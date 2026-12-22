import { TechnologiesTools } from "../utils/homecontent.js";
import { TECH_LOGOS } from "../utils/techlogos.js";

/** Technology logos circling the laptop. */
function TechRing() {
  return (
    <div className="tech-ring mt-6">
      <ul style={{ "--n": TechnologiesTools.length }}>
        {TechnologiesTools.map((item, i) => (
          <li key={item.id} style={{ "--i": i }}>
            <div className="tech-item">
              <span className="flex justify-center gap-[0.15em]">
                {item.logos.map((logo) => (
                  <svg key={logo} viewBox="0 0 24 24" fill={TECH_LOGOS[logo].color} aria-hidden="true">
                    <path d={TECH_LOGOS[logo].path} />
                  </svg>
                ))}
              </span>
              <span className="tech-name">{item.name}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TechRing;
