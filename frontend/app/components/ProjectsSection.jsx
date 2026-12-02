import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Atlas API",
    description: "A backend-focused project exploring API structure and data flow.",
    tools: ["JavaScript", "MongoDB"],
    image: "/images/projects/atlas-api.svg",
    imageAlt: "Dark API dashboard preview with route list and request flow",
    githubUrl: null,
    previewUrl: null,
  },
  {
    number: "02",
    name: "Signal Dashboard",
    description: "A clear dashboard concept for making changing data easier to read.",
    tools: ["React", "Tailwind CSS"],
    image: "/images/projects/signal-dashboard.svg",
    imageAlt: "Analytics dashboard preview with summary cards and line chart",
    githubUrl: null,
    previewUrl: null,
  },
  {
    number: "03",
    name: "Stack Notes",
    description: "A lightweight workspace for collecting notes and useful ideas.",
    tools: ["Next.js", "Tailwind CSS"],
    image: "/images/projects/stack-notes.svg",
    imageAlt: "Notes application preview with a sidebar and note editor",
    githubUrl: null,
    previewUrl: null,
  },
];

function ProjectButton({ href, label }) {
  const isGithub = label === "GitHub";
  const baseClassName = "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border px-3 font-sans text-xs font-semibold transition-colors";
  const buttonStyle = { fontFamily: "var(--font-inter)", fontWeight: 600 };
  const className = isGithub
    ? `${baseClassName} w-11 shrink-0 border-white/10 p-0 text-[#d4d6ce] hover:border-white/20 hover:text-white`
    : `${baseClassName} flex-1 border-white bg-white text-black hover:bg-[#e5e7eb]`;
  const content = (
    <>
      {isGithub ? (
        <img alt="" className="h-5 w-5 object-contain" src="/images/tools/github.png" />
      ) : (
        <>
          Live Preview
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </>
      )}
    </>
  );

  if (!href) {
    return <button aria-label={isGithub ? "GitHub" : "Live Preview"} className={className} style={buttonStyle} type="button">{content}</button>;
  }

  return (
    <a aria-label={isGithub ? "GitHub" : "Live Preview"} className={className} href={href} rel="noreferrer" style={buttonStyle} target="_blank">
      {content}
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group flex h-fit self-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f0c] transition-colors duration-200 hover:border-white/20">
      <div className="relative h-[230px] shrink-0 overflow-hidden border-b border-white/10 bg-[#10130f]">
        <img
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          loading="lazy"
          src={project.image}
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[9px] tracking-[0.12em] text-white/80">
          {project.number}
        </span>
      </div>

      <div className="flex flex-col p-5">
        <h3 className="text-lg font-medium tracking-[-.035em] text-[#e8e9e3]">{project.name}</h3>
        <p className="mt-2 text-xs leading-[1.7] text-[#a2a49a]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] text-[#aeb0a7]" key={tool}>
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <ProjectButton href={project.previewUrl} label="Live Preview" />
          <ProjectButton href={project.githubUrl} label="GitHub" />
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section
      className="mx-auto w-[calc(100%-40px)] max-w-[1120px] border-t border-white/20 py-14 sm:w-[calc(100%-96px)] sm:py-[76px]"
      id="projects"
    >
      <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#a2a49a]">Selected work</p>
          <h2 className="text-[clamp(34px,4.5vw,52px)] font-medium leading-tight tracking-[-.06em]">
            Projects
          </h2>
        </div>
        <p className="max-w-[340px] text-xs leading-[1.8] text-[#a2a49a]">
          A few things I’ve been exploring across design, frontend, and backend.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
    </section>
  );
}
