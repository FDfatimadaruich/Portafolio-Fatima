"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  reportUX?: string;
  figma?: string;
  role: "UX/UI Designer" | "Full Stack Developer" | "Mobile Developer";
  tech?: string[];
}

const projects: Project[] = [
  {
    title: "App Bomberos Voluntarios – UX/UI",
    description: "Diseño completo en Figma con prototipo interactivo y sistema de diseño modular.",
    image: "/images/bomberos.png",
    demoUrl: "https://www.figma.com/proto/VhfrR1hcswr0zzgym8MtnB/APP-BOMBEROS-VOLUNTARIOS?node-id=208-2741&p=f&t=YM5r3AqxetVWaUje-1&scaling=scale-down&content-scaling=fixed&page-id=197%3A3014&starting-point-node-id=208%3A2741&show-proto-sidebar=1",
    reportUX:"https://drive.google.com/file/d/1_ciVT7UK_8xXnfr9FrktDmSAH6DSfpqk/view?usp=sharing",
    role: "UX/UI Designer",
    tech: ["Figma", "Prototipado"],
  },
  {
    title: "Expreso Rivadavia ",
    description: "Web app para empresa de logística. Backend con Node.js, Express y PostgreSQL + JWT. Frontend con Astro, React y Tailwind.",
    image: "/images/expreso.png",
    demoUrl: "https://expresorivadavia.vercel.app/",
    repoUrl: "https://github.com/FDfatimadaruich/dashboard-clientes",
    role: "Full Stack Developer",
    tech: ["React", "Node.js", "MongoDB", "Express", "Astro", "Tailwind"],
  },
  {
    title: "App de Turnos",
    description: "App Flutter para empresa de belleza. Reserva de turnos y notificaciones push.",
    image: "/images/depilzone.png",
    demoUrl: "https://play.google.com/store/apps/details?id=com.depilzone.app&pcampaignid=web_share",
    figma:"https://www.figma.com/design/PjOuQJjqcFvgEw04Nqfx4U/DEPILZONE-APP?node-id=0-1&t=9aSGTPSYLhU4yTw6-1",
    role: "Mobile Developer",
    tech: ["Flutter", "Firebase", "Dart", "Klotin", "Android", "iOS"],
  },
];

export const Projects = () => {
  return (
    <section className="relative py-24 px-6 bg-black text-white" id="projects">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-semibold text-blue-400 mb-6"
        >
          Proyectos
        </motion.h2>
        <p className="text-gray-400">Aquí puedes ver algunos de mis trabajos más recientes.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-500 cursor-pointer p-4"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative w-full h-64">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 rounded-2xl"
              />
            </div>
            <div className="p-6">
         
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full inline-block mb-2">
                {project.role}
              </span>

              
              <h3 className="text-xl font-semibold text-blue-400 mb-2">{project.title}      {project.reportUX && (
                  <a
                    href={project.reportUX}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline font-semibold"
                  >
                    Report UX
                  </a>
                )}</h3>
              
              <p className="text-gray-300 mb-4">{project.description}</p>

              {project.tech && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs bg-white/10 px-2 py-1 rounded-full text-white/70">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

           
              <div className="flex gap-4">
                
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Ver Demo
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Ver Código
                  </a>
                )}
                 {project.figma && (
                  <a
                    href={project.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Ver Figma
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
