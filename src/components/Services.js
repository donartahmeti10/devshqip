import React from 'react';
import {
  FiGlobe,
  FiGrid,
  FiLayout,
  FiSmartphone,
  FiFacebook,
  FiInstagram,
  FiChevronRight,
  FiCheckSquare,
  FiBarChart2,
  FiPieChart,
  FiHome,
  FiMail
} from 'react-icons/fi';

const services = [
  {
    title: 'Webfaqe Profesionale',
    icon: FiGlobe,
    description: 'Faqe responsive, të personalizuara sipas nevojave të biznesit.',
    href: '/website'
  },
  {
    title: 'Website me disa Nënfaqe',
    icon: FiLayout,
    description: 'Strukturë me shumë faqe për përmbajtje të larmishme.',
    href: '/multipage'
  },
  {
    title: 'Dizajne për Rrjete Sociale',
    icon: FiFacebook,
    description: 'Dizajne elegante për postime në rrjete sociale.',
    href: '/social-design'
  },
  {
    title: 'Stories & Reels',
    icon: FiInstagram,
    description: 'Krijim Stories dhe Reels për angazhim maksimal.',
    href: '/storiesreels'
  },
  {
    title: 'Google Business',
    icon: FiCheckSquare,
    description: 'Profile të optimizuara me orar, adresë dhe kontakte.',
    href: '/googlebusiness'
  },
  {
    title: 'Optimizim SEO',
    icon: FiBarChart2,
    description: 'SEO bazik për shfaqje më të lartë në kërkime.',
    href: '/seo'
  },
  {
    title: 'Impressum',
    icon: FiMail,
    description: 'Të dhëna ligjore për pronarin e faqes në përputhje me ligjin gjerman.',
    href: '/impressum'
  },
  {
    title: 'Datenschutzerklärung',
    icon: FiCheckSquare,
    description: 'Politika e privatësisë dhe mbrojtja e të dhënave personale.',
    href: '/datenschutz'
  },
  {
    title: 'Logo & Kartvizita',
    icon: FiPieChart,
    description: 'Identitet vizual: logo unike dhe karta vizite profesionale.',
    href: '/logo'
  },
  {
    title: 'Hosting & Email Profesional',
    icon: FiHome,
    description: 'Menaxhim domain-i, hosting dhe email profesional.',
    href: '/domain-email'
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Shërbimet Tona
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col "
              >
                <div className="text-blue-400 mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {svc.title}
                </h3>
                <p className="text-gray-600 flex-grow">
                  {svc.description}
                </p>
                <a
                  href={svc.href}
                  className="mt-6 inline-flex items-center text-blue-500 font-medium"
                >
                  Më shumë
                  <FiChevronRight className="ml-1 w-5 h-5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
