import React from "react";
import { motion } from "framer-motion";
import img1 from "../assets/laptop.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 object-cover bg-center blur-sm"
        style={{ backgroundImage: `url(${img1})` }}
      ></div>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-5xl md:text-6xl font-extrabold bg-linear-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Hi, I’m Ajith G S
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="mt-4 text-gray-300 max-w-xl mx-auto"
        >
          I’m a front-end developer passionate about building beautiful, fast,
          and accessible web applications with React.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          whileHover={{ scale: 1.1 }}
          className="mt-8 px-6 py-3 bg-linear-to-r from-fuchsia-500 to-cyan-400 rounded-full font-semibold shadow-lg"
          onClick={() =>
            document
              .getElementById("projects")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          View My Work
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
