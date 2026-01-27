import React, { useState } from "react";
import { Link } from "react-router";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  const navLinks = menuItems.map((item) => (
    <li key={item.name} className="list-none">
      <ScrollLink
        to={item.to}
        spy={true}
        smooth={true}
        duration={800}
        offset={-120}
        activeClass="text-[var(--accent)] font-extrabold scale-110"
        className="text-gray-500 hover:text-black transition-all duration-300 px-3 py-1 cursor-pointer block text-sm uppercase tracking-wider"
        onClick={() => setIsOpen(false)}
      >
        {item.name}
      </ScrollLink>
    </li>
  ));

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-[85%] lg:w-[70%]">
      <div className="navbar bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] border border-white transition-all duration-300">
        <div className="navbar-start flex items-center">
          <div className="lg:hidden mr-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-ghost p-0 min-h-0 h-10 w-10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="black"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="menu menu-sm bg-white rounded-3xl z-50 mt-4 w-52 p-6 shadow-xl border border-gray-100 absolute flex flex-col gap-4 left-0"
                >
                  {navLinks}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <Link to="/" className="flex items-center group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-[var(--accent)] text-white px-5 py-2 rounded-2xl font-black text-xl tracking-tighter shadow-md"
            >
              morshed
            </motion.div>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="flex items-center gap-2 font-semibold">{navLinks}</ul>
        </div>

        <div className="navbar-end">
          <motion.a
            href="https://drive.google.com/file/d/1O18svolq_Q31KO2VZxbsJKhIloCeqX2e/view?usp=sharing"
            // download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-sm md:btn-md bg-[#222] text-white hover:bg-black rounded-full px-6 border-none shadow-lg hidden sm:flex font-bold items-center justify-center cursor-pointer text-xs"
          >
            Resume
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
