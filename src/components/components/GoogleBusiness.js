import React from 'react';
import { FiMapPin, FiClock, FiPhone, FiStar } from 'react-icons/fi';
import bgGoogle from '../../assets/bg5.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';



const GoogleBusiness = () => (
  <>
    <Navbar />
    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgGoogle})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
          Google Business
        </h1>
        <p className="text-white/90 max-w-2xl">
          Profile të optimizuara me orar, adresë dhe kontakte.
        </p>
      </div>
    </section>

 

    <section className="py-16  text-black">
      <div className="max-w-4xl mx-auto text-center px-6 space-y-6">
        <h2 className="text-3xl font-bold">
          Pse të Zgjidhni Google Business me Ne?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-left md:text-center">
          <li>Shfaqje prioritare në kërkimet lokale.</li>
          <li>Bindje dhe besim më të madh tek klientët e rinj.</li>
          <li>Kontrolle të plota mbi informacionet e biznesit.</li>
          <li>Raportime mujore për performancë dhe angazhim.</li>
        </ul>
        <a
          href="/contact"
          className="inline-block mt-6 px-8 py-3 border text-indigo-600 font-medium rounded-full transition hover:bg-gray-100"
        >
          Kontaktoni Tani
        </a>
      </div>
    </section>

    <Footer />
  </>
);

export default GoogleBusiness;
