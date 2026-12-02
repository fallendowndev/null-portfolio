import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#e8e9e3] text-[#11120f]" id="contact">
      <div className="mx-auto w-[calc(100%-40px)] max-w-[1120px] py-14 sm:w-[calc(100%-96px)] sm:py-[88px]">
        <div className="flex items-center justify-between border-b border-black/15 pb-4 text-[10px] uppercase tracking-[0.18em] text-[#666960]">
          <span>Contact</span>
        </div>

        <div className="grid gap-10 py-10 sm:gap-14 sm:py-16 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <h2 className="text-[clamp(48px,8vw,92px)] font-medium leading-[.9] tracking-[-.075em]">
            Have a project?
            <br />
            <em className="font-serif font-normal text-[#3b82f6]">Let’s make it real.</em>
          </h2>

          <div className="max-w-[400px] md:justify-self-end">
            <p className="text-sm leading-[1.8] text-[#55584f]">
              Have a project in mind or a problem to solve? Tell me what you’re building, and let’s make it useful.
            </p>
            <a
              className="group mt-8 flex items-center justify-between border-y border-black/20 py-5 transition-colors hover:border-black/50"
              href="mailto:hello@null.dev"
            >
              <span className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#777a72]">Email me</span>
                <span className="text-[17px] font-medium tracking-[-.02em]">hello@null.dev</span>
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#11120f] text-white transition duration-200 group-hover:scale-110 group-hover:bg-[#3b82f6]">
                <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-black/15 pt-4 text-[10px] uppercase tracking-[0.14em] text-[#777a72] sm:flex-row sm:items-center sm:justify-between">
          <span>Projects · Ideas · Collaborations</span>
        </div>
      </div>
    </section>
  );
}
