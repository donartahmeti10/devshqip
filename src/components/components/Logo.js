import React from 'react';
import { FiImage, FiPenTool, FiDownload, FiAward } from 'react-icons/fi';
import bgLogo from '../../assets/bg9.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const features = [
  {
    icon: FiPenTool,
    title: 'Koncepti Kreativ',
    desc: 'Zhvillojmë ide unike bazuar në vlerat dhe stilin e markës suaj.',
  },
  {
    icon: FiImage,
    title: 'Dizajn Profesional',
    desc: 'Krijojmë logo në format vektor me rezolucion të lartë për çdo përdorim.',
  },
  {
    icon: FiDownload,
    title: 'Kartvizita',
    desc: 'Projektim kart vizitash elegante, të printueshme dhe dixhitale.',
  },
  {
    icon: FiAward,
    title: 'Markëzim manual',
    desc: 'Udhëzues për përdorimin e logos në materiale të ndryshme.',
  },
];

const Logo = () => (
  <>
    <Navbar />
    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgLogo})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
          Logo & Kartvizita
        </h1>
        <p className="text-white/90 max-w-2xl">
          Identitet vizual: logo unike dhe karta vizite profesionale.
        </p>
      </div>
    </section>
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 space-y-6 text-gray-700">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Çfarë Përfshihet?
        </h2>
        <p className="text-center">
          Krijojmë identitet të plotë vizual që përfaqëson biznesin tuaj në çdo detaj.
        </p>
        <ul className="list-disc list-inside space-y-3">
          <li>Zgjidhje ngjyrash dhe fonte të personalizuara.</li>
          <li>Variacione logoje për sfond të hapur dhe të errët.</li>
          <li>Formatet AI, EPS, PDF, PNG, SVG për përdorim online dhe print.</li>
        </ul>
      </div>
    </section>
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
        <h2 className="text-3xl font-bold">Filloni Identitetin Tuaj</h2>
        <p>
          Dërgoni emrin e biznesit dhe preferencat tuaja, ne përgatitim propozimet brenda 48h.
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

export default Logo;
