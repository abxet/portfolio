import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Intro() {
  const words = ["Web Developer", "Student", "Learner", "Explorer"];
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 100 : 200;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      {/* BASE GRID */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* GLOW GRID (MASKED) */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.18) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.18) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          WebkitMaskImage: `radial-gradient(
            220px at ${mousePos.x}px ${mousePos.y}px,
            black 0%,
            black 40%,
            transparent 70%
          )`,
          maskImage: `radial-gradient(
            220px at ${mousePos.x}px ${mousePos.y}px,
            black 0%,
            black 40%,
            transparent 70%
          )`,
        }}
      />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-5xl mx-auto px-10 pt-40 pb-24 custom-selection"
      >
        <h1 className="text-3xl md:text-6xl mb-4 font-heading">
          Hi, I&#39;m <br />
          <span className="text-lime-400 font-heading">
            Abhijeet Dewangan
          </span>
          <br />
          <span className="font-mono uppercase text-lg text-gray-600">
            I am a {text}
            <span className="animate-pulse">|</span>
          </span>
        </h1>

        <p className="text-md md:text-lg text-gray-500 max-w-2xl font-sans">
          3rd Year Computer Science Student passionate about building scalable
          software, web applications, and learning new technologies.
        </p>

        <div className="flex gap-4 mt-6">
          <a
            href="https://github.com/abxet"
            className="bg-lime-500 text-black px-5 py-2 font-medium uppercase font-mono tracking-wide
                       hover:bg-lime-400 transition"
          >
            View Projects
          </a>
          <a
            href="https://www.linkedin.com/in/abhijeet-dewangan-068483291/"
            className="border-2 border-black px-5 py-2 uppercase font-mono tracking-wide
                       hover:bg-black hover:text-white transition"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}
