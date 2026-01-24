// src/components/Navbar.jsx
import { motion } from "framer-motion";
import { slides } from "../data/slides";

export default function Navbar({ current, goTo }) {
  const theme = slides[current]?.theme;

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-center gap-6 md:gap-8 py-6 backdrop-blur transition-colors`}
      animate={{
        backgroundColor: theme?.bg?.includes("bg-")
          ? undefined
          : theme?.bg || "rgba(255,255,255,0.7)"
      }}
      style={{
        backgroundColor: theme?.bg?.startsWith("bg-") ? undefined : theme?.bg
      }}
    >
      {slides.map((slide, i) => {
        const isActive = current === i;

        return (
          <button
            key={slide.id}
            onClick={() => goTo(i)}
            className={`text-sm uppercase tracking-wide transition-all duration-300
              ${
                isActive
                  ? `${theme.text} font-bold scale-110`
                  : theme.inactiveText
              }`}
          >
            {slide.title}
          </button>
        );
      })}
    </motion.nav>
  );
}
