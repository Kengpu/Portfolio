import { useRef } from "react";

const still = window.matchMedia("(prefers-reduced-motion: reduce)");

/** A project poster that tilts in 3D and lights up under the mouse. */
function ProjectCard({ project, className = "" }) {
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    // Measure the outer box: it never tilts, so the readings stay steady.
    const box = ref.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const style = ref.current.style;
    style.setProperty("--mx", `${x * 100}%`);
    style.setProperty("--my", `${y * 100}%`);
    if (still.matches) return;
    style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
  };
  const leave = () => {
    ref.current.style.setProperty("--ry", "0deg");
    ref.current.style.setProperty("--rx", "0deg");
  };

  return (
    <article
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`poster ${className}`}
      style={{ "--accent": project.accent }}
    >
      <a href={project.github} target="_blank" rel="noopener noreferrer" draggable="false" className="poster-body">
        <div className="poster-art" data-fit={project.imageFit}>
          <img src={project.image} alt="" draggable="false" />
        </div>
        <div className="poster-text">
          <h3 className={project.title.length > 20 ? "text-[10.5cqw]" : "text-[15cqw]"}>{project.title}</h3>
          <p className="mt-3">{project.desc}</p>
          <p className="mt-2 text-sm font-semibold text-(--accent)">{project.tags.join(" / ")}</p>
          <span className="poster-action">View code</span>
        </div>
      </a>
    </article>
  );
}

export default ProjectCard;
