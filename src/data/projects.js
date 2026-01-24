// data/projects.js
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
export const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A modern portfolio built with React & Tailwind",
    longDescription:
      "This project showcases my work, skills, and contact details with smooth animations and responsive design.",
    image: p1,
    tech: ["React", "Tailwind", "Framer Motion"],
    live: "",
    github: "https://github.com/abxet/portfolio",
  },
  {
    id: 2,
    title: "Chat Application",
    description: "Real-time chat application",
    longDescription:
      "Includes real-time messaging, encryption, and authentication.",
    image: p2,
    tech: ["React", "Socket.IO", "Node"],
    live: "",
    github: "https://github.com/abxet/chat-app",
  },
  {
    id: 3,
    title: "Weather Forecast App",
    description: "Weather forcast app using react",
    longDescription:
      "Simple Weather forcast application using react.",
    image: p3,
    tech: ["React", "CSS", "NodeJs"],
    live: "https://abxet.github.io/zephyr/",
    github: "https://github.com/abxet/zephyr",
  },
];
