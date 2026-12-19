import React from 'react';
import {
  FiSmartphone,
  FiLayout,
  FiGrid,
  FiCheckSquare,
  FiActivity,
} from 'react-icons/fi';

import bgWebfaqe from '../../assets/bg1.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const features = [
  {
    icon: FiSmartphone,
    title: 'Responsive në 100% Pajisje',
    desc: 'Webfaqe që përshtatet automatikisht në çdo ekran: desktop, tabletë e celular.',
  },
  {
    icon: FiLayout,
    title: 'Dizajn Modular',
    desc: 'Arkitekturë me komponentë të ripërdorshëm për mirëmbajtje të lehtë.',
  },
  {
    icon: FiGrid,
    title: 'SEO & Performancë',
    desc: 'Optimizim i kodit dhe imazheve për ngarkim super të shpejtë.',
  },
  {
    icon: FiActivity,
    title: 'Analitika & Monitorim',
    desc: 'Integrim me Google Analytics për të ndjekur konvertimet tuaja.',
  },
  {
    icon: FiCheckSquare,
    title: 'Siguri & Mirëmbajtje',
    desc: 'Përditësime, backup dhe mbrojtje kundër sulmeve të zakonshme.',
  },
];

const Webfaqe = () => (
  <>
    <Navbar />

    <div className="bg-gray-50">
 <section
  className="relative h-100 bg-cover bg-center"
  style={{ backgroundImage: `url(${bgWebfaqe})` }}
>
  <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/25" />

  <div className="relative pt-32 pb-4 flex flex-col justify-center items-center text-center px-4 h-full">
    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
      Webfaqe Profesionale
    </h1>
    <p className="text-lg md:text-2xl text-gray-200 max-w-2xl">
      Faqe responsive, të personalizuara sipas nevojave të biznesit – performancë, dizajn e siguri në nivelin më të lartë.
    </p>
    <a
      href="#features"
      className="mt-8 inline-block px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-full transition"
    >
      Shiko Karakteristikat Kryesore
    </a>
  </div>
</section>


      <section className="max-w-4xl mx-auto py-16 px-6 text-gray-700 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Çfarë Përfshihet?
        </h2>
        <p className="leading-relaxed">
          Ne krijojmë webfaqe që reflektojnë identitetin tuaj të markës dhe synimet tuaja,
          duke kombinuar estetikën moderne me teknologjinë më të fundit. Çdo projekt përfshin:
        </p>
        <ul className="list-none grid grid-cols-1 md:grid-cols-2 gap-4">
          <li className="flex items-start">
            <FiCheckSquare className="w-6 h-6 text-green-500 mt-1 mr-2" />
            Strukturë modulare me React & Tailwind CSS
          </li>
          <li className="flex items-start">
            <FiCheckSquare className="w-6 h-6 text-green-500 mt-1 mr-2" />
            Formularë kontakti & integrim API
          </li>
          <li className="flex items-start">
            <FiCheckSquare className="w-6 h-6 text-green-500 mt-1 mr-2" />
            Slider dhe animacione fluide me Framer Motion
          </li>
          <li className="flex items-start">
            <FiCheckSquare className="w-6 h-6 text-green-500 mt-1 mr-2" />
            SEO bazik: meta-tag, alt-text, sitemap
          </li>
        </ul>
      </section>

      <section id="features" className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Karakteristikat Kryesore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition"
                >
                  <Icon className="w-10 h-10 text-indigo-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>

    <Footer />
  </>
);

export default Webfaqe;
