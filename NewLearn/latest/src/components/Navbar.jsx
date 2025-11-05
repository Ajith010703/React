import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="fixed w-full top-0 left-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-linear-to-r from-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
          AJITH's Portfolio
        </h1>

        <div className="hidden md:flex space-x-6 text-sm">
          {["home", "about", "projects", "resume", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="hover:text-fuchsia-400 transition-colors text-white"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white/15 backdrop-blur-md border-t border-white/10 shadow-2xl">
          <div className="flex flex-col items-center space-y-4 py-4">
            {["home", "about", "projects", "resume", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="bg-linear-to-b from-fuchsia-500 to-cyan-400 bg-clip-text text-transparent"
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
