"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Typewriter } from "react-simple-typewriter";
import { RoleCarousel } from "../ui/RoleCarousel";

export const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center items-center text-center px-6 bg-black text-white overflow-hidden" id="home">

   
      <div className="absolute w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="absolute top-[40%] left-0 w-full h-[200px] bg-gradient-to-r from-transparent via-white/10 to-transparent blur-2xl animate-lightMove pointer-events-none"></div>

    <div className="relative group flex justify-center items-center">

  <div
    className="absolute left-[-450px] top-1/2 -translate-y-1/2 w-[320px] h-[320px] bg-cover bg-center rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-900 pointer-events-none"
    style={{
      backgroundImage: "url('/images/fatima.jpg')",
    }}
  />


  <motion.h1
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10 text-5xl md:text-8xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,150,255,0.4)]"
  >
    Fátima Daruich
  </motion.h1>
</div>


 <RoleCarousel />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-10 grid-cols-1 md:grid-cols-3 gap-6 grid"
      >
        <Button
          asChild
          className="text-lg px-8 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-blue-400/40 text-blue-300 hover:bg-white/20 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-500"
        >
          <a
            href="https://www.linkedin.com/in/fatima-daruich-0a3a532bb/"
            target="_blank"
          >
            LinkedIn
          </a>
        </Button>

        <Button
          asChild
          className="text-lg px-8 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-blue-400/40 text-blue-300 hover:bg-white/20 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-500"
        >
          <a href="https://github.com/FDfatimadaruich" target="_blank">
            GitHub
          </a>
        </Button>

        <Button
          asChild
          className="text-lg px-8 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-blue-400/40 text-blue-300 hover:bg-white/20 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-500"
        >
          <a href="/CVFátimaDaruich.pdf" target="_blank" download>
            CV
          </a>
        </Button>
      </motion.div>
    </section>
  );
};
