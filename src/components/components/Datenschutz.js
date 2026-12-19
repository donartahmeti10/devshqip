import React from 'react';
import { FiShield, FiLock, FiDatabase, FiRefreshCw } from 'react-icons/fi';

import bgPrivacy from '../../assets/bg8.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const features = [
  {
    icon: FiShield,
    title: 'Mbështetje GDPR',
    desc: 'Hartojmë politikë private që përmbush standardet europiane.',
  },
  {
    icon: FiLock,
    title: 'Enkriptim të Dhënash',
    desc: 'Sigurojmë që çdo informacion i klientit të jetë i mbrojtur.',
  },
  {
    icon: FiDatabase,
    title: 'Menaxhim Cookie',
    desc: 'Konfigurim i detajuar i cookie-banner dhe preferencave.',
  },
  {
    icon: FiRefreshCw,
    title: 'Përditësime Periodike',
    desc: 'Rishikim dhe përditësim çdo 6 muaj për përputhje ligjore.',
  },
];

const Datenschutz = () => (
  <>
    <Navbar />
    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgPrivacy})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
          Datenschutzerklärung
        </h1>
        <p className="text-white/90 max-w-2xl">
          Politika e privatësisë dhe mbrojtja e të dhënave personale.
        </p>
      </div>
    </section>
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 space-y-6 text-gray-700">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Pse Politika e Privatësisë?
        </h2>
        <p className="text-center">
          Siguron transparencë ndaj përdoruesve për mënyrën e përpunimit dhe ruajtjes së të dhënave të tyre.
        </p>
        <ul className="list-disc list-inside space-y-3">
          <li>Respektim i ligjeve GDPR dhe CCPA.</li>
          <li>Ndihmon ndërtimin e besimit tek vizitorët.</li>
          <li>Parandalon gjoba dhe sanksione ligjore.</li>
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
        <h2 className="text-3xl font-bold">Filloni me Privatësi të Sigurt</h2>
        <p>
          Na dërgoni detajet e faqes suaj dhe ne përgatitim politikën e privatësisë në 24h.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-white text-indigo-600 font-medium rounded-full transition hover:bg-gray-100"
        >
          Kontaktoni Tani
        </a>
      </div>
    </section>
    <Footer />
  </>
);

export default Datenschutz;
