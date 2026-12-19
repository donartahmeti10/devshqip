import React from 'react';
import { motion } from 'framer-motion';
import img1 from "../assets/project1.svg";
import img2 from "../assets/project2.svg";
import img3 from "../assets/project3.svg";

const projects = [
  { title: 'Dyqan demonstrues', screenshot: img1 },
  { title: 'Studio krijuese', screenshot: img2 },
  { title: 'Katalog shërbimesh', screenshot: img3 },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800">
          Projektet Tona
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg"
            >
              <div className="relative group">
                <img
                  src={p.screenshot}
                  alt={p.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:brightness-90"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60"
                />
              </div>
              <div className="flex items-center justify-between p-6">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {p.title}
                </h3>
                <span className="text-sm text-gray-600">Shembull</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
