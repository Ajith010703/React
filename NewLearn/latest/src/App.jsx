import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-[Poppins] scroll-smooth bg-linear-to-b from-indigo-900 via-purple-900 to-black text-white overflow-x-hidden">
      <Navbar />
      <section id="home">
        <Hero />
      </section>
      <section id="about" className="relative z-10">
        <About />
      </section>
      <section id="resume" className="relative z-20">
        <Resume />
      </section>
      <section id="projects" className="relative z-30">
        <Projects />
      </section>
      <section id="contact" className="relative z-40">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}

export default App;
