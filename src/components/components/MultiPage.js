import React from 'react';

import bg from '../../assets/bg2.svg';
import bg1 from '../../assets/bg7.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const MultiPage = () => (
  <>
    <Navbar />

    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center  px-4">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
            Website me disa Nënfaqe
          </h1>
          <p className="text-white/90 md:text-lg">
            Strukturë fleksibile me shumë faqe për përmbajtje të larmishme dhe navigim të qartë.
          </p>
        </div>
      </div>
    </section>

    <div className="py-16 bg-gray-50">
      <div className="flex flex-col md:flex-row max-w-6xl mx-auto">
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
            Çfarë Përfshihet?
          </h2>
          <p className="text-gray-700 mb-6">
            Një strukturë multi-page ju ndihmon të organizoni përmbajtjen në seksione të veçanta,
            duke ofruar përvojë më të mirë përdoruesi dhe optimizim për motorët e kërkimit.
          </p>
          <ul className="list-disc list-inside space-y-3 text-gray-600">
            <li>Menu dropdown dhe breadcrumbs për navigim intuitiv.</li>
            <li>Përmbajtje të pasur me tekst, imazhe dhe video.</li>
            <li>Sitemap & SEO për renditje më të mirë.</li>
            <li>Kontroll temash dhe stilesh për secilën nënfaqe.</li>
            <li>Performancë e lartë e Website</li>
          </ul>
        </div>
        <div className="md:w-1/2">
          <img
            src={bg1}
            alt="Website me disa Nënfaqe"
            className="w-full h-full object-cover rounded-l-3xl shadow-lg"
          />
        </div>
      </div>
    </div>

    <Footer />
  </>
);

export default MultiPage;
