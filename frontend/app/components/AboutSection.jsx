import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative z-10 w-full overflow-x-clip" id="about">
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1120px] gap-11 pb-10 pt-20 sm:w-[calc(100%-96px)] sm:grid-cols-[.88fr_1.12fr] sm:items-center sm:gap-[100px] sm:pb-[86px] sm:pt-[112px]">
        <div className="relative aspect-square w-full max-w-[340px] sm:h-[340px] sm:max-w-[340px]">
          <span aria-hidden="true" className="absolute -bottom-3 left-1/2 h-[3px] w-1/3 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.55)]" />
          <div className="relative z-10 h-full w-full overflow-hidden rounded-2xl bg-[#252821]">
            <img
              alt="Illustrated portrait avatar"
              className="h-full w-full object-cover object-center"
              src="/images/image.png"
            />
          </div>
        </div>

        <div>
          <div className="about-copy-grid relative isolate pb-3">
            <h1 className="mb-6 text-[clamp(46px,5.5vw,70px)] font-medium leading-[.98] tracking-[-.065em]">
              Hey, I’m <em className="font-serif font-normal text-[#3b82f6]">Saif.</em>
            </h1>
            <p className="mb-4 max-w-[420px] text-[19px] leading-relaxed tracking-[-.025em]">
              I build useful things for the web, from the first idea to the final deploy.
            </p>
            <p className="max-w-[430px] text-[13px] leading-[1.85] text-[#aeb0a7]">
              Full-stack developer working across frontend and backend. I enjoy turning complex problems into clear interfaces, dependable APIs, and products people can use every day.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3b82f6] px-5 text-sm font-medium text-white transition hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
                href="#projects"
              >
                See my work
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-[#e8e9e3] transition hover:border-white/40 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
                href="#contact"
              >
                Get in touch
                <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

