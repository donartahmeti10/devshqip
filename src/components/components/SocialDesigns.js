import React from 'react';
import { FiPenTool, FiImage, FiUploadCloud, FiLayers } from 'react-icons/fi';

import bgSocial from '../../assets/bg3.svg';
import bgSocial1 from '../../assets/d.svg';
import bgSocial2 from '../../assets/d1.svg';
import bgSocial3 from '../../assets/d2.svg';
import bgSocial4 from '../../assets/d3.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const steps = [
  {
    icon: FiPenTool,
    title: 'Ide Kreative',
    desc: 'Hartojmë konceptin e postimit bazuar në identitetin e markës suaj.',
  },
  {
    icon: FiImage,
    title: 'Dizajni Grafik',
    desc: 'Krijojmë imazhe dhe vizuale me cilësi të lartë për Facebook, Instagram e TikTok.',
  },
  {
    icon: FiLayers,
    title: 'Strukturë & Format',
    desc: 'Përgatitim dimensionet e duhura dhe formatet optimale (1080×1080, 1080×1920).',
  },
  {
    icon: FiUploadCloud,
    title: 'Botimi & Planifikimi',
    desc: 'Ngarkojmë postimet dhe vendosim oraret e publikimit për angazhim maksimal.',
  },
];

const images = [bgSocial1, bgSocial2, bgSocial3, bgSocial4];

const SocialDesigns = () => (
  <>
    <Navbar />

    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgSocial})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 mt-10">
          Dizajne për Rrjete Sociale
        </h1>
        <p className="text-white/90 max-w-2xl">
          Postime elegante dhe të optimizuara për çdo platformë sociale.
        </p>
      </div>
    </section>

    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isEven = idx % 2 === 1;
          const imgSrc = images[idx] || images[0]; 
          return (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center mb-12 ${
                isEven ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="md:w-1/2 p-6">
                <Icon className="w-12 h-12 text-indigo-600 mb-4" />
                <h2 className="text-2xl font-semibold mb-2">{step.title}</h2>
                <p className="text-gray-600">{step.desc}</p>
              </div>
              <div className="md:w-1/2 h-48 bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src={imgSrc}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>

    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Përfitimet Kryesore
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-indigo-50 rounded-2xl shadow hover:shadow-lg transition">
            <FiImage className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-xl font-semibold mb-1">Cilësi e Lartë</h3>
            <p className="text-gray-600">
              Grafika optimizohet për maksimum vizual në çdo pajisje.
            </p>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl shadow hover:shadow-lg transition">
            <FiPenTool className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="text-xl font-semibold mb-1">Kreativitet Unik</h3>
            <p className="text-gray-600">
              Dizajne të personalizuara sipas stilit të markës tuaj.
            </p>
          </div>
          <div className="p-6 bg-yellow-50 rounded-2xl shadow hover:shadow-lg transition">
            <FiLayers className="w-8 h-8 text-yellow-600 mb-3" />
            <h3 className="text-xl font-semibold mb-1">Format të Sakta</h3>
            <p className="text-gray-600">
              Dimensione të përshtatura për Instagram, Facebook, TikTok.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded-2xl shadow hover:shadow-lg transition">
            <FiUploadCloud className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-xl font-semibold mb-1">Botim i Planifikuar</h3>
            <p className="text-gray-600">
              Orar publikimi për të maksimizuar angazhimin e ndjekësve.
            </p>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </>
);

export default SocialDesigns;
