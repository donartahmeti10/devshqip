import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  { name: 'Faqe shërbimesh', role: 'Shembull · portofol', text: 'Strukturë e qartë me shërbime, navigim dhe një faqe kontakti.' },
  { name: 'Menu digjitale', role: 'Shembull · portofol', text: 'Përmbajtje e organizuar për shfletim nga telefoni.' },
  { name: 'Portofol projektesh', role: 'Shembull · portofol', text: 'Kartela të ripërdorshme me përshkrime dhe ilustrime.' },
];

const Testimonials = () => (
  <section id="testimonials" className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
        Shembuj përdorimi
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center"
          >
            <p className="text-gray-700 italic flex-grow mb-4">“{t.text}”</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {t.name}
            </h3>
            <span className="text-sm text-gray-500">{t.role}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
