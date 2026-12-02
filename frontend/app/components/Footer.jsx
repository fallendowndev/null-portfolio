import CopyRight from "./CopyRight";

export default function Footer() {
  return (
    <footer className="mx-auto flex min-h-[76px] w-[calc(100%-40px)] max-w-[1120px] flex-wrap items-center justify-between gap-2.5 border-t border-white/20 py-4 text-[10px] text-[#8d9086] sm:w-[calc(100%-96px)]">
      <a className="text-2xl font-bold tracking-[-.07em] text-[#e8e9e3]" href="#home">
        null<span className="text-[#3b82f6]">.</span>
      </a>
      <CopyRight />
    </footer>
  );
}


