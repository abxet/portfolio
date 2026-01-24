import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const skills = {
  frontend: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  backend: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "JWT Auth"],
  tools: ["Git", "GitHub", "Docker", "Figma", "Vite", "Postman"],
};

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

function SkillChip({ label }) {
  return (
    <motion.span
      variants={itemVariants}
      whileHover={{ scale: 1.08, y: -3 }}
      className="px-3 py-1.5 rounded-full bg-slate-900 text-white text-sm md:font-medium shadow-md cursor-default
                 hover:bg-lime-500 hover:text-slate-900 transition"
    >
      {label}
    </motion.span>
  );
}

function SkillCard({ title, description, items }) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -6 }}
      className="relative flex flex-col md:gap-5 rounded-xl bg-white p-2 md:p-7 shadow-lg border border-slate-200 transition overflow-visible"
    >
      {/* Glow Accent */}
      <div className="absolute -top-4 left-6 h-8 w-24 rounded-full bg-lime-400 blur-2xl opacity-40" />

      <h3 className="md:text-xl font-semibold tracking-tight">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-wrap gap-1 pt-2 text-sm"
      >
        {items.map((skill) => (
          <SkillChip key={skill} label={skill} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="skills" className="relative w-full bg-white md:py-24 overflow-hidden">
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
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <div className="flex justify-center items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-lime-500" />
              <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
            </div>
            
          </motion.div>

          {/* Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            <SkillCard
              title="Frontend"
              description="Building fast, accessible, and beautiful interfaces with modern frameworks and performance-first design."
              items={skills.frontend}
            />

            <SkillCard
              title="Backend"
              description="Designing scalable APIs, secure authentication systems, and efficient data layers for production-ready apps."
              items={skills.backend}
            />

            <SkillCard
              title="Tools"
              description="Leveraging modern tooling to automate workflows, ship faster, and maintain clean codebases."
              items={skills.tools}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
