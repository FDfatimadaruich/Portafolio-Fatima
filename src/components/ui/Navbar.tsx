"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const links = [
    { name: "Inicio", href: "/" },
    { name: "Proyectos", href: "#projects" },
    { name: "Sobre mí", href: "#about" },
    { name: "Contacto", href: "#contact" },
  ];

  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["projects", "about", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-blue-400">FD</h1>

        <ul className="hidden md:flex gap-10 text-lg">
          {links.map((link) => (
            <li key={link.name} className="relative group">
              <Link
                href={link.href}
                className={`transition-colors duration-500 ${
                  activeSection === link.href ? "text-white font-semibold" : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
              <span
                className={`absolute bottom-0 h-[2px] bg-blue-500 transition-all duration-500 ${
                  activeSection === link.href
                    ? "w-full left-0"
                    : "w-0 left-1/2 group-hover:w-full group-hover:left-0"
                }`}
              ></span>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};
