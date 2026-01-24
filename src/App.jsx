import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { slides } from "./data/slides";
import Navbar from "./components/Navbar";

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 = down, -1 = up

  const isAnimating = useRef(false);
  const touchStartY = useRef(0);
  const scrollTimeout = useRef(null);

  const changeSlide = useCallback((dir) => {
    if (isAnimating.current) return;

    isAnimating.current = true;
    setDirection(dir === "down" ? 1 : -1);

    setIndex((prev) => {
      if (dir === "down" && prev < slides.length - 1) return prev + 1;
      if (dir === "up" && prev > 0) return prev - 1;
      return prev;
    });

    setTimeout(() => {
      isAnimating.current = false;
    }, 900); // match animation duration
  }, []);

  // Desktop scroll (with delay)
  const handleWheel = useCallback(
    (e) => {
      if (isAnimating.current) return;
      if (Math.abs(e.deltaY) < 20) return;

      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      scrollTimeout.current = setTimeout(() => {
        if (e.deltaY > 0) changeSlide("down");
        else changeSlide("up");
      }, 400);
    },
    [changeSlide]
  );

  // Touch start
  const handleTouchStart = useCallback((e) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  // Touch end
  const handleTouchEnd = useCallback(
    (e) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY.current - touchEndY;

      if (Math.abs(diff) < 50) return;

      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      scrollTimeout.current = setTimeout(() => {
        if (diff > 0) changeSlide("down");
        else changeSlide("up");
      }, 300);
    },
    [changeSlide]
  );

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);

      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [handleWheel, handleTouchStart, handleTouchEnd]);

  return (
    <div className="h-screen w-screen overflow-hidden custom-selection relative">
      <Navbar
        current={index}
        goTo={(i) => {
          if (i === index || isAnimating.current) return;

          isAnimating.current = true;
          setDirection(i > index ? 1 : -1);
          setIndex(i);

          setTimeout(() => {
            isAnimating.current = false;
          }, 900);
        }}
      />

      <div className="relative h-screen w-screen overflow-hidden">
        <AnimatePresence initial={false}>
          {slides.map((slide, i) => {
            if (i !== index) return null;

            const SlideComponent = slide.component;

            return (
              <motion.div
                key={i}
                className="absolute inset-0 flex items-center justify-center"
                initial={{
                  y: direction > 0 ? "100%" : "-100%"
                }}
                animate={{ y: 0 }}
                exit={{
                  y: direction > 0 ? "-100%" : "100%"
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut"
                }}
                style={{
                  zIndex: 10,
                  boxShadow: "0 -20px 40px rgba(0,0,0,0.25)"
                }}
              >
                <SlideComponent />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
