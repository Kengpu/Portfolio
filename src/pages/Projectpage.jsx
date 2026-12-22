import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ProjectCard from "../components/ProjectCard.jsx";
import { CAT, CATEGORY_TABS, PROJECTS_DATA } from "../utils/projectcontent.js";

function ProjectPage() {
  const [activeTab, setActiveTab] = useState(CAT.ALL);
  const container = useRef(null);

  const filteredProjects =
    activeTab === CAT.ALL ? PROJECTS_DATA : PROJECTS_DATA.filter((project) => project.category === activeTab);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-results", { opacity: 0, y: 16, duration: 0.4, ease: "power2.out", clearProps: "all" });
      });
    },
    { dependencies: [activeTab], scope: container, revertOnUpdate: true },
  );

  return (
    <div ref={container} data-pose="quiet" className="wrap min-h-svh pt-28 pb-16 md:pt-36">
      <h1 className="text-[clamp(3rem,8vw,6.5rem)]">My projects</h1>
      <p className="mt-4 text-muted">A showcase of my recent work and digital experiences.</p>

      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-3">
        {CATEGORY_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`btn min-h-11 px-4 text-sm ${activeTab === tab ? "btn-solid" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="project-results mt-10">
        {filteredProjects.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 md:gap-x-10 md:pb-24">
            {filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={`aspect-[5/7] md:aspect-[4/5] ${i % 2 ? "md:translate-y-24" : ""}`}
              />
            ))}
          </div>
        ) : (
          <div className="panel p-6 md:p-10">
            <h2 className="text-3xl md:text-4xl">Coming soon</h2>
            <p className="mt-4 max-w-[50ch]">
              I'm currently working on some exciting projects in this category. Check back soon!
            </p>
            <button type="button" onClick={() => setActiveTab(CAT.ALL)} className="btn mt-6">
              View all projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectPage;
