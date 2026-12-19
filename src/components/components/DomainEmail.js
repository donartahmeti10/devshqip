import React from 'react';
import { FiGlobe, FiServer, FiMail, FiShield } from 'react-icons/fi';

import bgDomain from '../../assets/bg10.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const features = [
  {
    icon: FiGlobe,
    title: 'Regjistrim Domain-i',
    desc: 'Zgjidhje .com, .net, .de, etj. me çmimet më konkurruese.',
  },
  {
    icon: FiServer,
    title: 'Hosting i Sigurt',
    desc: 'Serverë SSD me uptime 99.9% dhe SSL falas të përditësuar automatikisht.',
  },
  {
    icon: FiMail,
    title: 'Email Profesional',
    desc: 'Llogari email me emër të biznesit (p.sh. info@emribiznesit.com) dhe spam-filter.',
  },
  {
    icon: FiShield,
    title: 'Mbrojtje & Backup',
    desc: 'Backup ditor automatik dhe mbrojtje DDoS për qetësi maksimale.',
  },
];

const DomainEmail = () => (
  <>
    <Navbar />
    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgDomain})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
          Hosting & Email Profesional
        </h1>
        <p className="text-white/90 max-w-2xl">
          Menaxhim domain-i, hosting dhe email profesional.
        </p>
      </div>
    </section>
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 space-y-6 text-gray-700">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Çfarë Përfshihet?
        </h2>
        <ul className="list-disc list-inside space-y-3">
          <li>Domain-i juaj me kontroll të plotë DNS dhe përkohësim automatik.</li>
          <li>Konfigurim hosting me PHP, Node.js, ose Python sipas nevojës.</li>
          <li>Panel kontrolli cPanel/DirectAdmin për menaxhim intuitiv.</li>
          <li>Llogari email me mbështetje IMAP/POP3 dhe webmail.</li>
          <li>Certifikatë SSL falas dhe backup automatik ditor.</li>
        </ul>
      </div>
    </section>
    <section className="py-1- bg-white">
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
        <h2 className="text-3xl font-bold">Siguro Juaj Tani</h2>
        <p>
          Na dërgoni emrin e domain-it që dëshironi dhe ne kujdesemi për hosting, email dhe sigurinë tuaj.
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

export default DomainEmail;
