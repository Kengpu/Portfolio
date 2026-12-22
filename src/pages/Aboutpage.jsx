import Portrait from "../components/Portrait.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { SKILLS, EDUCATION, EXPERIENCE, CERTIFICATIONS } from "../utils/aboutcontent.js";

const STRENGTHS = ["Strong problem solver", "Teamwork", "Modern UI/UX focus"];

function History({ title, items }) {
  return (
    <section>
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      <ul className="mt-6">
        {items.map((item) => (
          <li key={item.title} className="border-t border-edge bg-black/60 py-6">
            <h3 className="text-lg md:text-xl">{item.title}</h3>
            <p className="mt-1">{item.place}</p>
            <p className="text-sm text-muted">{item.date}</p>
            <p className="mt-3 max-w-[55ch] text-muted">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <section data-pose="about" className="wrap flex min-h-svh items-center pt-28 pb-16">
        <div className="mx-auto w-full max-w-3xl">
          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <Portrait className="w-60 shrink-0 md:w-72" />
            <h1 className="text-center text-[clamp(3rem,8vw,6.5rem)] md:text-right">About me</h1>
          </div>
          <div className="panel mt-10 p-6 md:p-10">
            <p className="leading-relaxed">
              Hi, I'm Keng Puthearith. I'm a developer focused on creating clean, efficient, and user-friendly
              applications. I enjoy solving complex problems through elegant code.
            </p>
            <h2 className="mt-8 font-sans text-lg font-bold normal-case">My strengths</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {STRENGTHS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>

      <div data-pose="quiet">
        <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="section-title">Technical proficiency</h2>
          <ul className="space-y-6 bg-black/60">
            {SKILLS.map((skill) => (
              <li key={skill.name}>
                <div className="flex justify-between font-semibold">
                  <span>{skill.name}</span>
                  <span>{skill.level}</span>
                </div>
                <div className="mt-2 h-1.5 bg-white/20">
                  <div className="h-full bg-paper" style={{ width: skill.level }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="wrap grid gap-16 pb-20 md:grid-cols-2 md:gap-12 md:pb-28">
          <History title="Experience" items={EXPERIENCE.map((e) => ({ ...e, place: e.company }))} />
          <History title="Education" items={EDUCATION.map((e) => ({ ...e, place: e.school }))} />
        </div>

        <section className="wrap pb-20 md:pb-28">
          <h2 className="section-title">Certifications</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-edge bg-black/75 p-6 transition-colors hover:border-paper md:p-8"
              >
                <h3 className="text-xl md:text-2xl">{cert.title}</h3>
                <p className="mt-2">
                  {cert.issuer}, {cert.date}
                </p>
                <p className="mt-3 text-muted">{cert.desc}</p>
                <span className="mt-6 inline-block font-semibold underline underline-offset-4 group-hover:no-underline">
                  View certificate
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default AboutPage;
