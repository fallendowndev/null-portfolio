import SkillNetwork from "./SkillNetwork";

export default function SkillsSection() {
  return (
    <section
      className="mx-auto grid w-[calc(100%-40px)] max-w-[1120px] gap-8 border-t border-white/20 py-12 sm:w-[calc(100%-96px)] sm:grid-cols-[.8fr_1.2fr] sm:items-center sm:gap-12 sm:py-16"
      id="skills"
    >
      <div>
        <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-[#a2a49a]">
          My toolkit
        </p>
        <h2 className="mb-4 text-[clamp(30px,4vw,42px)] font-medium leading-tight tracking-[-.05em]">
          The tools behind the work.
        </h2>
        <p className="max-w-[380px] text-[13px] leading-[1.8] text-[#aeb0a7]">
          From crafting interfaces to building dependable backends, these are the tools I use to bring web ideas to life.
        </p>
      </div>
      <SkillNetwork />
    </section>
  );
}
