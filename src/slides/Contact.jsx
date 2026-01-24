import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaMedium, FaXTwitter, FaDev } from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbw362iAyYaLouCn-OiiBL5loU7n1ZH4tu9fl2bzFADVAFapvR3bfenO3aNub0f6gdxF/exec",
        {
          method: "POST",
          body: JSON.stringify(form),
        }
      );

      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative max-w-5xl mx-auto mb-24 px-4 overflow-hidden"
    >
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
        <h2 className="text-3xl font-subheading mb-8 border-l-4 border-lime-500 pl-6">
          Contact
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full bg-white border border-gray-900 p-3 text-sm text-gray-900 
                         focus:border-lime-400 outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full bg-white border border-gray-900 p-3 text-sm text-gray-900 
                         focus:border-lime-400 outline-none"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              value={form.message}
              onChange={handleChange}
              className="w-full bg-white border border-gray-900 p-3 text-sm text-gray-900 
                         focus:border-lime-400 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-lime-400 text-black px-6 py-2 font-mono uppercase text-sm 
                         hover:bg-lime-500 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="text-lime-500 text-sm font-mono">
                Message sent successfully ✔
              </p>
            )}
          </form>

          {/* SOCIALS */}
          <div className="flex flex-col gap-6 border-0 border-dashed border-l-2 pl-8 border-gray-300">
            <p className="text-gray-400 font-mono uppercase text-sm">
              Connect with me
            </p>

            <div className="flex gap-6">
              <a
                href="https://www.linkedin.com/in/abhijeet-dewangan-068483291/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-700 hover:scale-110 transition"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="https://github.com/abxet"
                target="_blank"
                rel="noreferrer"
                className="text-black hover:scale-110 transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://medium.com/@_abhijeet"
                target="_blank"
                rel="noreferrer"
                className="text-black hover:scale-110 transition"
              >
                <FaMedium size={22} />
              </a>

              <a
                href="https://dev.to/abhijeetdewangan"
                target="_blank"
                rel="noreferrer"
                className="text-black hover:scale-110 transition"
              >
                <FaDev size={22} />
              </a>

              <a
                href="https://x.com/Abhijeet6174"
                target="_blank"
                rel="noreferrer"
                className="text-black hover:scale-110 transition"
              >
                <FaXTwitter size={22} />
              </a>

              <a href="mailto:your@email.com" className="text-black hover:scale-110 transition">
                <Mail size={22} />
              </a>
            </div>

            {/* FOOTER TEXT */}
            <div className="flex flex-col gap-2 mt-6">
              <p className="text-gray-400 font-mono uppercase text-sm">
                India 🇮🇳 <br />
                made with ❤️. <br />
                copyright &copy; 2026 Abhijeet Dewangan. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
