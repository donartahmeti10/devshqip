import React from 'react';
import { FiSearch, FiLink, FiGlobe, FiTrendingUp } from 'react-icons/fi';
import bgSEO from '../../assets/bg6.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const items = [
  { icon: FiSearch, title: 'Hulumtim Fjalësh Kyçe', desc: 'Zgjedhim termat më të kërkuar për tregun tuaj.' },
  { icon: FiLink, title: 'Backlinking Cilësor', desc: 'Ndërtim lidhjesh të forta për autoritet më të lartë.' },
  { icon: FiGlobe, title: 'Local & Global SEO', desc: 'Optimizojmë për kërkime vendore dhe ndërkombëtare.' },
  { icon: FiTrendingUp, title: 'Analizë & Raportim', desc: 'Monitorojmë renditjet dhe ofrojmë sugjerime për rritje.' },
];

const SEO = () => (
  <>
    <Navbar />
    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgSEO})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-8">Optimizim SEO</h1>
        <p className="text-white/90 max-w-2xl">
          Zgjidhni paketën tonë për të rritur dukshmërinë dhe trafikun organik.
        </p>
      </div>
    </section>
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 text-center">Çfarë Përfshihet?</h2>
        <p className="text-gray-700 text-center">
          Me qasje të personalizuar, ne përmirësojmë strukturën, përmbajtjen dhe reputacionin e faqes suaj në Google.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <div key={idx} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
                <Icon className="w-10 h-10 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{it.title}</h3>
                <p className="text-gray-600">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    <section className="py-16 border-t text-black text-center">
      <div className="max-w-3xl mx-auto text-center px-6 space-y-6">
        <h2 className="text-3xl font-bold">Pse SEO me Ne?</h2>
        <ul className="list-disc list-inside space-y-2 text-left md:text-center">
          <li>Rritje e trafikut pa pagesa për klikim.</li>
          <li>Bashkëpunim me ekspertë që njohin algoritmet e Google.</li>
          <li>Strategji të dëshmuara për bizneset lokale dhe ndërkombëtare.</li>
          <li>Rritje afatgjatë e konvertimeve dhe besnikërisë së klientëve.</li>
        </ul>
        <a
          href="/contact"
          className="inline-block mt-6 px-8 py-3 bg-white text-green-600 font-medium rounded-full transition hover:bg-gray-100"
        >
          Filloni Tani
        </a>
      </div>
    </section>
    <Footer />
  </>
);

export default SEO;
