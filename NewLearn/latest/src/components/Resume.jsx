import React from "react";
import { motion } from "framer-motion";
import resumeBg from "../assets/resume-bg.jpg";
import Resumee from "../assets/AJITH G S new-e.pdf";

const Resume = () => {
  return (
    <motion.section
      id="resume"
      initial={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: true }}
      className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${resumeBg})` }}
      ></div>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <div className="relative z-10 text-white max-w-2xl px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-linear-to-r from-fuchsia-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          My Resume
        </h2>
        <p className="text-gray-300 mb-8 text-lg">
          Here’s my experience, education, and skills wrapped in one document.
          Feel free to download a copy below.
        </p>

        <motion.a
          href={Resumee}
          download="AjithGS_Resume.pdf"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-3 bg-linear-to-r from-fuchsia-500 to-cyan-400 text-black font-semibold rounded-full shadow-lg hover:shadow-fuchsia-500/30 transition-all duration-200"
        >
          Download Resume
        </motion.a>
      </div>
    </motion.section>
  );
};

export default Resume;
