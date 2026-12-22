import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Portrait from "../components/Portrait.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import ProjectCarousel from "../components/ProjectCarousel.jsx";
import TechRing from "../components/TechRing.jsx";
import { homeContent, WhatIDoBest } from "../utils/homecontent.js";

function Homepage() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-in", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      });
    },
    { scope: container },
  );

  return (
    <div ref={container}>
      <section data-pose="hero" className="flex min-h-svh flex-col">
        <div className="wrap flex flex-1 flex-col justify-between pt-24 md:justify-end md:pt-28">
          <h1 className="leading-none">
            <span className="hero-in block text-[clamp(4.5rem,13vw,11rem)] leading-[0.95]">Keng</span>
            <span className="hero-in block font-sans text-[clamp(2.2rem,8vw,6.75rem)] font-extrabold tracking-tight md:ml-[1.2em]">
              Puthearith
            </span>
          </h1>
          <div className="hero-in mt-10 md:mt-8">
            <p className="max-w-[56ch] text-paper">
              A passionate developer and designer creating impactful digital experiences. Currently seeking internship
              opportunities to grow and contribute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/projects" className="btn btn-solid">
                View projects
              </Link>
              <Link to="/contact" className="btn">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
        {/* Status bar, like the one along the bottom of a code editor. */}
        <div className="wrap mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-6 text-sm">
          <dl className="flex flex-wrap gap-x-6 gap-y-1">
            {homeContent.map((item) => (
              <div key={item.id} className="flex gap-2">
                <dt>{item.name}:</dt>
                <dd className="font-bold">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="flex items-center gap-2 font-bold">
            <span className="live-dot" /> Open to internships
          </p>
        </div>
      </section>

      <section data-pose="about" className="wrap py-24 md:py-36">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <Portrait className="w-56 shrink-0 md:w-64" />
            <h2 className="section-title text-center md:text-right">Welcome to my website</h2>
          </div>
          <div className="panel mt-10 p-6 md:p-10">
            <h3 className="text-xl">About me</h3>
            <p className="mt-4 leading-relaxed">
              I'm a developer focused on creating clean, efficient, and user-friendly applications. I enjoy solving
              complex problems through elegant code.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <SocialLinks />
              <Link to="/about" className="btn">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section data-pose="services" className="wrap py-24 md:py-36">
        <h2 className="section-title">What I do best</h2>
        <ul className="mt-10 max-w-3xl border-b border-edge">
          {WhatIDoBest.map((item) => (
            <li key={item.id} className="grid gap-2 border-t border-edge bg-black/60 py-7 md:grid-cols-2 md:gap-8">
              <h3 className="text-xl md:text-2xl">{item.name}</h3>
              <p className="text-muted">{item.discription}</p>
            </li>
          ))}
        </ul>
      </section>

      <section data-pose="work" className="overflow-x-clip py-24 md:py-36">
        <h2 className="section-title wrap mb-12 text-center">Featured projects</h2>
        <ProjectCarousel />
        <div className="wrap mt-10">
          <Link to="/projects" className="btn w-full py-6 text-xl md:py-9 md:text-3xl">
            View all projects
          </Link>
        </div>
      </section>

      <section data-pose="tech" className="py-24 md:py-36">
        <h2 className="section-title wrap text-center">Technologies and tools</h2>
        <TechRing />
      </section>

      <section data-pose="contact" className="wrap flex min-h-[80svh] items-center py-24">
        <div className="md:ml-auto md:w-1/2">
          <h2 className="text-[clamp(2.75rem,6.5vw,5.5rem)]">Ready to work together?</h2>
          <p className="mt-6 max-w-[50ch]">
            I'm currently seeking internship opportunities where I can contribute, learn, and grow. Let's create
            something amazing together!
          </p>
          <Link to="/contact" className="btn btn-solid mt-8">
            Contact me
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Homepage;
