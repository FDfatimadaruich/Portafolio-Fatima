"use client";

import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-black via-gray-900 to-black text-center px-6 text-white">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-semibold text-blue-400 mb-6"
      >
        Sobre mí
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed hover:text-white transition-colors duration-300"
      >
     Soy desarrolladora Full Stack argentina de 25 años, con experiencia en Flutter y React. Me apasiona crear interfaces eficientes y accesibles que mejoran la experiencia del usuario en más de un 30%. Me especializo en soluciones digitales intuitivas, escalables y centradas en el usuario. Con una sólida formación técnica y experiencia en entornos remotos, me adapto rápidamente a nuevas tecnologías y desafíos. Busco integrarme a equipos de desarrollo front-end o mobile, aplicando mis conocimientos de UX/UI para generar productos coherentes y de alto impacto.
      </motion.p>
    </section>
  );
};
