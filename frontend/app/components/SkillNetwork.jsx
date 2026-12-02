import { Fragment } from "react";

const skills = [
  { name: "HTML", logo: "/images/skills/html5.svg" },
  { name: "CSS", logo: "/images/skills/css3.svg" },
  { name: "JavaScript", logo: "/images/skills/javascript.svg" },
  { name: "React", logo: "/images/skills/react.svg" },
  { name: "Next.js", logo: "/images/skills/nextdotjs.svg" },
  { name: "Tailwind", logo: "/images/skills/tailwindcss.svg" },
  { name: "MongoDB", logo: "/images/skills/mongodb.svg" },
];

const tools = [
  { name: "Git", logo: "/images/tools/git.svg" },
  { name: "GitHub", logo: "/images/tools/github.png" },
  { name: "Framer Motion", logo: "/images/tools/framer-motion.svg" },
];

const positions = [
  "left-[7%] top-[22%]",
  "left-[21%] top-[78%]",
  "left-[35%] top-[22%]",
  "left-1/2 top-[78%]",
  "left-[65%] top-[22%]",
  "left-[79%] top-[78%]",
  "left-[93%] top-[22%]",
];

function IconWithTooltip({ item }) {
  return (
    <span className="group relative z-20 inline-flex shrink-0 items-center justify-center">
      <img
        alt={item.name}
        className="h-8 w-8 shrink-0 object-contain transition-transform duration-200 group-hover:scale-110 sm:h-9 sm:w-9"
        src={item.logo}
        title={item.name}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-white/10 bg-white px-2 py-1 text-[10px] font-medium text-black opacity-0 shadow-lg transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100"
      >
        {item.name}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[5px] border-x-transparent border-t-[5px] border-t-white"
        />
      </span>
    </span>
  );
}

function ToolRow() {
  return (
    <div aria-label="Additional tools" className="ml-auto mt-5 flex w-full max-w-[460px] items-center">
      {tools.map((tool, index) => (
        <Fragment key={tool.name}>
          <IconWithTooltip item={tool} />
          {index < tools.length - 1 && (
            <span aria-hidden="true" className="mx-4 h-px flex-1 bg-white/20" />
          )}
        </Fragment>
      ))}
    </div>
  );
}

export default function SkillNetwork() {
  return (
    <div className="skill-network mt-5 w-full max-w-[460px] sm:ml-auto sm:mt-0">
      <div aria-label="Technology skills" className="relative h-[120px] w-full">
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 460 120"
        >
          <g stroke="white" strokeOpacity="0.14" strokeWidth="1.5">
            <path d="M54 26 C72 26 57 94 75 94 M119 94 C137 94 121 26 139 26 M183 26 C201 26 190 94 208 94 M252 94 C270 94 259 26 277 26 M321 26 C339 26 323 94 341 94 M385 94 C403 94 388 26 406 26" />
          </g>
        </svg>

        {skills.map((skill, index) => (
          <div
            className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${positions[index]}`}
            key={skill.name}
          >
            <IconWithTooltip item={skill} />
          </div>
        ))}
      </div>
      <ToolRow />
    </div>
  );
}
