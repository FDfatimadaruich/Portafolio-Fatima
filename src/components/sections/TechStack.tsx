"use client";

import { motion } from "framer-motion";
import { technologies } from "../../data/techs";

export const TechStack = () => {
  // Duplicamos las tecnologías para simular bucle infinito
  const techRow1 = [...technologies, ...technologies];
  const techRow2 = [...technologies, ...technologies];

  return (
    <section className="py-32 bg-black text-white text-center overflow-hidden  " id="tech">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-semibold text-blue-400 mb-12"
      >
        Tecnologías y Conocimientos
      </motion.h2>

 
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {techRow1.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="bg-gray-900 p-4 md:p-6 rounded-2xl shadow-lg border border-gray-800 hover:border-blue-500 transition flex flex-col items-center gap-4 md:min-w-[150px] min-w-[100px]"
            >
              <tech.icon  />
              <p className="text-lg font-medium text-blue-300">{tech.name}</p>
            </div>
          ))}
        </motion.div>
      </div>

    
      <div className="relative w-full overflow-hidden mt-12">
        <motion.div
          className="flex gap-8"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
        >
          {techRow2.map((tech, i) => (
            <div
              key={`${tech.name}-row2-${i}`}
              className="bg-gray-900 p-4 md:p-6 rounded-2xl shadow-lg border border-gray-800 hover:border-blue-500 transition flex flex-col items-center gap-4 md:min-w-[150px] min-w-[100px]"
            >
              <tech.icon  />
              <p className="text-lg font-medium text-blue-300">{tech.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
