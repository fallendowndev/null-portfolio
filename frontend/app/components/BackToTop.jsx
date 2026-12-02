"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [onLightSection, setOnLightSection] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updatePosition = () => {
      setVisible(window.scrollY > 400);

      const contactSection = document.getElementById("contact");
      if (!contactSection) return;

      const bounds = contactSection.getBoundingClientRect();
      const buttonCenter = window.innerHeight - 46;
      setOnLightSection(bounds.top <= buttonCenter && bounds.bottom >= buttonCenter);
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          aria-label="Back to top"
          className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${onLightSection ? "border-black bg-black text-white" : "border-white bg-white text-black"}`}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 100 }}
          whileHover={reduceMotion ? undefined : {
            scale: 1.06,
            transition: { type: "spring", stiffness: 700, damping: 35 },
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })}
          type="button"
        >
          <ChevronUp aria-hidden="true" className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
