// src/data/slides.js
import Intro from "../slides/Intro";
import About from "../slides/About";
import Skills from "../slides/Skills";
import Projects from "../slides/Projects";
import Contact from "../slides/Contact";

export const slides = [
  {
    id: "intro",
    title: "Intro",
    component: Intro,
    theme: {
      bg: "rgba(255,255,255,0.75)",
      text: "text-gray-900",
      inactiveText: "text-gray-400 hover:text-gray-600"
    }
  },
  {
    id: "about",
    title: "About",
    component: About,
    theme: {
      bg: "rgba(255,255,255,0.75)",
      text: "text-gray-900",
      inactiveText: "text-gray-400 hover:text-gray-600"
    }
  },
  {
    id: "skills",
    title: "Skills",
    component: Skills,
    theme: {
      bg: "rgba(255,255,255,0.75)",
      text: "text-gray-900",
      inactiveText: "text-gray-400 hover:text-gray-600"
    }
  },
  {
    id: "projects",
    title: "Projects",
    component: Projects,
    theme: {
      bg: "rgba(0,0,0,0.75)", // dark gray
      text: "text-white",
      inactiveText: "text-gray-400 hover:text-gray-200"
    }
  },
  {
    id: "contact",
    title: "Contact",
    component: Contact,
    theme: {
      bg: "rgba(250,204,21,0.85)", // yellow
      text: "text-gray-900",
      inactiveText: "text-gray-700 hover:text-gray-900"
    }
  }
];
