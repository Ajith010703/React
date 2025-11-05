import React from "react";
import { motion } from "framer-motion";
import projectbg from "../assets/project-bg.mp4";
import Hero from "./Hero";

const projects = [
  {
    title: "Student Performance Classification",
    desc: "Admin dashboard built using React, Chart.js, and Firebase.",
    link: "https://github.com/Ajith010703/project",
  },
  {
    title: "Portfolio Website",
    desc: "A responsive portfolio site built with React and Tailwind.",
    link: <Hero />,
  },
  {
    title: "Hand Gesture ",
    desc: "Hand gesture control revolutionizes gaming by using computer vision and depth sensing to enable intuitive, real-time, controller-free interaction.",
    link: "https://github.com/Ajith010703/Hand-Gesture-Recognition-Based-Interactive-Gaming-main",
  },
  {
    title: "Coming Soon...",
    desc: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col justify-center px-6 py-20"
    >
      <video
        src={projectbg}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />

      <div className="absolute inset-0 bg-black/50" />

      <h2 className="relative text-3xl md:text-4xl font-bold mb-10 text-center text-white">
        Projects
      </h2>

      <div className="relative grid md:grid-cols-4 gap-5 max-w-6xl mx-auto z-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 p-6 rounded-2xl backdrop-blur-md shadow-lg border border-white/10 text-white"
          >
            <h3 className="text-xl font-semibold text-fuchsia-400">
              {p.title}
            </h3>
            <p className="text-gray-300 mt-2 mb-4">{p.desc}</p>

            {p.link && p.link !== "#" && (
              <a
                href={p.link}
                className="text-cyan-400 hover:underline font-medium hover:text-cyan-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project →
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
