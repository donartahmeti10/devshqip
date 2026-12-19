import React from 'react';
import { FiFileText, FiShield, FiClock, FiCheckCircle } from 'react-icons/fi';
import bgImpressum from '../../assets/bg7.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const features = [
  {
    icon: FiFileText,
    title: 'Dokument Ligjor i Plotë',
    desc: 'Hartojmë Impressum sipas rregullave gjermane: të dhëna kontakti, pronari, regjistrim.'  
  },
  {
    icon: FiShield,
    title: 'Përputhje me GDPR',
    desc: 'Sigurojmë që Impressum dhe Datenschutzerklärung të jenë në përputhje me ligjin e privatësisë.'  
  },
  {
    icon: FiClock,
    title: 'Dorëzim i Shpejtë',
    desc: 'Dokumentet përgatiten dhe dorëzohen brenda 48 orëve nga informacioni i nevojshëm.'  
  },
  {
    icon: FiCheckCircle,
    title: 'Mbështetje Pas Publikimit',
    desc: 'Përditësime falas për ndryshime të ardhshme në të dhënat ligjore.'  
  },
];

const Impressum = () => (
  <>
    <Navbar />

    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImpressum})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
          Shërbimi Impressum
        </h1>
        <p className="text-white/90 max-w-2xl">
          Përgatitje e plotë e Impressum-it ligjor për faqen tuaj sipas standardeve gjermane.
        </p>
      </div>
    </section>

    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 space-y-6 text-gray-700">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Pse ju nevojitet Impressum?
        </h2>
        <p className="text-center">
          Sipas ligjit gjerman, çdo faqe biznesi duhet të ketë Impressum me të dhëna të sakta.
          Mungesa e tij mund të sjellë gjoba ose probleme ligjore.
        </p>
        <ul className="list-disc list-inside space-y-3">
          <li>Rrit besueshmërinë e biznesit dhe transparencën ndaj klientëve.</li>
          <li>Parandalon sanksione ligjore për mosrespektim të rregullave.</li>
          <li>Përmirëson ndërveprimin me autoritetet dhe partnerët.</li>
        </ul>
      </div>
    </section>

    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={i} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <Icon className="w-10 h-10 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>

    <section className="py-16 bg-indigo-600 text-white">
      <div className="max-w-3xl mx-auto text-center px-6 space-y-6">
        <h2 className="text-3xl font-bold">Filloni Sot</h2>
        <p>
          Na kontaktoni me informacionet bazë të kompanisë suaj dhe ne mbulojmë çdo detaj ligjor.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-white text-indigo-600 font-medium rounded-full transition hover:bg-gray-100"
        >
          Kontaktoni Për Tani
        </a>
      </div>
    </section>

    <Footer />
  </>
);

export default Impressum;
