"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        id="home"
        className="fixed left-1/2 top-0 z-50 flex h-[86px] w-[calc(100%-40px)] max-w-[1120px] -translate-x-1/2 items-center justify-between border-b border-white/20 bg-[#171914]/90 backdrop-blur-md sm:w-[calc(100%-96px)]"
      >
        <a className="text-3xl font-bold tracking-[-0.07em]" href="#home" aria-label="null, home">
          null<span className="text-[#3b82f6]">.</span>
        </a>
        <nav
          aria-label="Main navigation"
          className="ml-auto hidden gap-5 text-xs uppercase tracking-[1px] text-white sm:flex sm:gap-8"
        >
          {links.map((link) => (
            <a className="transition hover:text-[#3b82f6]" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#e8e9e3] transition hover:border-blue-400/50 hover:text-blue-300 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/95 px-8 pb-12 pt-28 backdrop-blur-md sm:hidden"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={() => setMenuOpen(false)}
          >
            <nav
              aria-label="Mobile navigation"
              id="mobile-navigation"
              className="mx-auto flex max-w-md flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="mb-7 text-[10px] uppercase tracking-[0.2em] text-[#777b70]">Navigate</p>
              <motion.div
                className="flex flex-col"
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.07 } } }}
              >
                {links.map((link, index) => (
                  <motion.a
                    className="flex items-baseline gap-4 border-b border-white/10 py-5 text-[clamp(26px,7.5vw,38px)] font-medium tracking-[-0.05em] transition-colors hover:text-blue-400"
                    href={link.href}
                    key={link.href}
                    onClick={() => setMenuOpen(false)}
                    variants={itemVariants}
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
                  >
                    <span className="text-[11px] font-normal tracking-normal text-[#73776d]">0{index + 1}</span>
                    {link.label}
                  </motion.a>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
