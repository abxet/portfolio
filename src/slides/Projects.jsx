import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";

const CARD_WIDTH = 280;
const GAP = 40;
const SPACING = CARD_WIDTH + GAP;

export default function InfiniteProjectSlider() {
  const [current, setCurrent] = useState(0);
  const [activeProject, setActiveProject] = useState(null);

  const next = () => setCurrent((prev) => (prev + 1) % projects.length);
  const prev = () =>
    setCurrent((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen bg-black flex items-center justify-center overflow-hidden text-zinc-100 py-24"
    >
      {/* Lime Glow Background */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-96 bg-lime-500 blur-3xl opacity-20" />

      <div className="relative w-full max-w-6xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex justify-center items-center gap-3">
            <span className="h-8 w-1 rounded-full bg-lime-500" />
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Projects
            </h2>
          </div>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            A selection of real-world projects showcasing my skills and
            experience.
          </p>
        </motion.div>

        {/* Slider Track */}
        <div className="relative w-full h-[420px] flex items-center justify-center">
          {projects.map((project, index) => {
            const offset =
              (index - current + projects.length) % projects.length;

            const position =
              offset > projects.length / 2
                ? offset - projects.length
                : offset;

            const isActive = position === 0;

            return (
              <motion.div
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="absolute cursor-pointer"
                animate={{
                  x: position * SPACING,
                  scale: isActive ? 1.15 : 0.9,
                  opacity: isActive ? 1 : 0.45,
                  zIndex: isActive ? 10 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 30,
                }}
              >
                <div
                  className={`relative rounded-2xl overflow-hidden
                    shadow-[0_25px_60px_rgba(0,0,0,0.7)]
                    border border-slate-800 bg-slate-900/70 backdrop-blur-xl
                    transition-all duration-300
                    ${
                      isActive
                        ? "w-[320px] h-[400px]"
                        : "w-[260px] h-[360px]"
                    }`}
                >
                  {/* Glow Accent */}
                  {isActive && (
                    <div className="absolute -top-6 left-8 h-16 w-32 bg-lime-500 blur-2xl opacity-25" />
                  )}

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-2/3 object-cover transition-transform duration-500 hover:scale-105"
                  />

                  <div className="p-5">
                    <h3 className="text-white text-lg font-semibold">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-700 px-3 py-1 text-xs 
                                     text-slate-300 hover:border-lime-500 hover:text-lime-400 transition"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex">
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10
                       flex h-10 w-10 items-center justify-center rounded-full 
                       bg-slate-800 text-white hover:bg-lime-500 hover:text-black transition"
          >
            ‹
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10
                       flex h-10 w-10 items-center justify-center rounded-full 
                       bg-slate-800 text-white hover:bg-lime-500 hover:text-black transition"
          >
            ›
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden absolute -bottom-20 left-1/2 -translate-x-1/2 gap-10">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full bg-slate-800 text-white text-2xl
                       shadow-md active:scale-95 hover:bg-lime-500 hover:text-black transition"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full bg-slate-800 text-white text-2xl
                       shadow-md active:scale-95 hover:bg-lime-500 hover:text-black transition"
          >
            ›
          </button>
        </div>
      </div>

      {/* Fullscreen Expand */}
      <AnimatePresence>
        {activeProject && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
            />

            <motion.div
              className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center py-20 px-6"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              <div className="relative w-full max-w-4xl rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
                {/* Close */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center 
                             rounded-full bg-slate-800 text-white hover:bg-red-600 transition"
                >
                  ✕
                </button>

                {/* Image */}
                <motion.img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-72 object-cover"
                />

                <div className="p-8">
                  <h2 className="text-3xl font-bold text-white">
                    {activeProject.title}
                  </h2>

                  <p className="text-slate-400 mt-4 leading-relaxed">
                    {activeProject.longDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {activeProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-700 px-3 py-1 text-xs 
                                   text-slate-300 hover:border-lime-500 hover:text-lime-400 transition"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-8">
                    {activeProject.live && (
                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-lime-500 
                                   px-6 py-2 text-sm font-semibold text-black 
                                   hover:bg-lime-400 transition"
                      >
                        Live
                      </a>
                    )}
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-700 
                                 px-6 py-2 text-sm text-slate-200 hover:border-lime-500 
                                 hover:text-lime-400 transition"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
