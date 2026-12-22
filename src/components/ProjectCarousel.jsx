import { useRef, useState } from "react";
import ProjectCard from "./ProjectCard.jsx";
import { PROJECTS_DATA } from "../utils/projectcontent.js";

const COUNT = PROJECTS_DATA.length;
const SWIPE = 40;

// Steps from the active card, wrapped so the row has no ends.
function offsetFrom(active, i) {
  const d = (i - active + COUNT) % COUNT;
  return d > COUNT / 2 ? d - COUNT : d;
}

function Arrow({ label, flip, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-paper bg-black/60 transition-colors hover:bg-paper hover:text-black"
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${flip ? "-scale-x-100" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}

function ProjectCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef(null);
  const swiped = useRef(false);
  const step = (by) => setActive((i) => (i + by + COUNT) % COUNT);

  const down = (e) => {
    startX.current = e.clientX;
    swiped.current = false;
  };
  const up = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) < SWIPE) return;
    swiped.current = true;
    step(dx < 0 ? 1 : -1);
  };
  // A swipe that ends on a card must not also open or select it.
  const click = (e) => {
    if (!swiped.current) return;
    swiped.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div role="group" aria-label="Featured projects">
      <div
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={() => (startX.current = null)}
        onClickCapture={click}
        className="relative mx-auto aspect-[5/7] w-[min(78vw,27rem,48svh)] md:aspect-[4/5] md:w-[min(27rem,54svh)] min-w-64 touch-pan-y select-none [perspective:1300px]"
      >
        {PROJECTS_DATA.map((project, i) => {
          const d = offsetFrom(active, i);
          const away = Math.abs(d);
          return (
            <div
              key={project.id}
              onClick={away ? () => setActive(i) : undefined}
              className={`absolute inset-0 transition-[transform,opacity,filter] duration-700 ease-out ${away ? "cursor-pointer" : ""}`}
              style={{
                transform: `translateX(${d * 88}%) translateZ(${away * -200}px) rotateY(${d * -38}deg)`,
                opacity: away > 1 ? 0 : 1,
                filter: away ? "grayscale(0.85) brightness(0.5)" : "none",
                zIndex: 10 - away,
                pointerEvents: away > 1 ? "none" : "auto",
              }}
            >
              <div inert={away > 0} className="h-full">
                <ProjectCard project={project} className="h-full" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-5">
        <Arrow label="Previous project" flip onClick={() => step(-1)} />
        <p aria-live="polite" className="min-w-16 text-center font-semibold">
          <span className="sr-only">{PROJECTS_DATA[active].title}, </span>
          {active + 1} / {COUNT}
        </p>
        <Arrow label="Next project" onClick={() => step(1)} />
      </div>
    </div>
  );
}

export default ProjectCarousel;
