import React from "react";
import { motion } from "framer-motion";
import aboutBg from "../assets/about-bg.jpg"; // 🔥 Add your image here

const About = () => {
  return (
    <motion.section
      id="about"
      // Animate upward (covering Hero)
      initial={{ y: "0%" }}
      whileInView={{ y: 0 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      viewport={{ once: true }}
      className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${aboutBg})`,
        }}
      ></div>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      <div className="relative z-10 text-center text-white max-w-3xl px-4">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-linear-to-r from-fuchsia-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <p className="text-gray-200 leading-relaxed text-lg">
          I’m a developer eager to apply my skills to build responsive web
          applications, learn new technologies, and contribute to innovative
          projects.
        </p>
        <p className="mt-6 text-gray-300 leading-relaxed text-lg">
          Skilled in{" "}
          <span className="text-fuchsia-400 font-semibold">React.js</span>,
          <span className="text-cyan-400 font-semibold">Tailwind CSS</span>, and{" "}
          <span className="text-green-400 font-semibold">JAVA</span>, I’m always
          exploring new technologies and best practices to elevate my craft.
        </p>
      </div>
    </motion.section>
  );
};

export default About;
