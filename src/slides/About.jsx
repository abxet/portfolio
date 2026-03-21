import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaDev, FaXTwitter } from "react-icons/fa6";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";


const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function AboutSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="about" className="relative w-full bg-white py-24 overflow-hidden">
      {/* BASE GRID */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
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
        className="pointer-events-none absolute inset-0 z-0"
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
      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 items-center"
          >
            {/* LEFT: Avatar + Socials */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center md:items-start gap-4"
            >
              {/* Section Title */}
              <div className="flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-lime-500" />
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About Me</h2>
              </div>

              {/* Avatar */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center"
              >
                <div className="absolute h-52 w-52 rounded-full bg-lime-400 blur-2xl opacity-40" />
                <div className="relative h-48 w-48 rounded-full bg-lime-400 flex items-center justify-center shadow-xl border-4 border-white">
                  <img className="text-4xl font-black text-slate-900" src={logo} />

                </div>
              </motion.div>

              {/* Social Icons */}
              <div className="flex gap-4">
                <SocialIcon
                  icon={<FaLinkedin />}
                  link="https://www.linkedin.com/in/abhijeet-dewangan-068483291/"
                />
                <SocialIcon icon={<FaGithub />} link="https://github.com/abxet" />
                <SocialIcon icon={<FaDev />} link="https://dev.to/abhijeetdewangan" />
                <SocialIcon icon={<FaXTwitter />} link="https://x.com/Abhijeet6174" />
              </div>
            </motion.div>

            {/* RIGHT: Text Content */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-6"
            >
              <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                I am a passionate Computer Science and Engineering student with
                a strong interest in software development, problem-solving, and
                emerging technologies. My academic journey has equipped me
                with a solid foundation in programming, data structures, and
                algorithms.
              </p>

              <p className="text-slate-700 leading-relaxed text-sm md:text-base">
                Through hands-on projects, I have explored web development and
                databases while working on real-world applications, optimizing
                code efficiency, and staying up-to-date with modern
                technologies. I am eager to learn and build impactful software
                solutions.
              </p>

              {/* CTA */}
              <div className="mt-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2  bg-white border-2 px-6 py-2.5 text-sm font-semibold text-black hover:text-white hover:border-black shadow-md hover:bg-slate-800 transition"
                >
                  View My Resume →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ icon, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4, scale: 1.1 }}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 
                 text-slate-700 shadow hover:bg-slate-900 hover:text-white transition"
    >
      {icon}
    </motion.a>
  );
}
