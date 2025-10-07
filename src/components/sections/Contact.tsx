"use client";

import { motion } from "framer-motion";

export const Contact = () => {
  return (
    <footer id="contact" className="py-20 bg-gradient-to-t from-gray-900 to-black text-center text-white">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-semibold text-blue-400 mb-6"
      >
        ¡Conectemos!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-gray-300 mb-8"
      >
        Disponible para oportunidades remotas o híbridas.
      </motion.p>

      <a
        href="mailto:fatimadaruich.fd@gmail.com"
        className="text-blue-400 hover:text-blue-500 text-lg font-medium"
      >
        fatimadaruich.fd@gmail.com
      </a>
    </footer>
  );
};
