import React from 'react';
import { FiUsers, FiTarget, FiThumbsUp, FiLifeBuoy } from 'react-icons/fi';

const stats = [
  {
    icon: FiUsers,
    title: 'Përkushtim ndaj Klientit',
    desc: 'Çdo projekt fillon me dëgjimin e thellë të nevojave tuaja.',
  },
  {
  icon: FiTarget,
  title: 'Klientë të Kënaqur',
  desc:  'Shndërro vizitorët në klientë realë me dizajne tërheqëse dhe funksionale.',
},

  {
    icon: FiThumbsUp,
    title: 'Cilësi & Besueshmëri',
    desc: 'Dorëzojmë çdo projekt me standarte të larta dhe në kohë.',
  },
  {
    icon: FiLifeBuoy,
    title: 'Mbështetje e Vazhdushme',
    desc: 'Jemi pranë jush edhe pas publikimit të faqes tuaj.',
  },
];

const About = () => (
  <section id="about" className="relative py-20 border-t border-b overflow-hidden">
    <div className="absolute -left-32 -top-32 w-64 h-64 bg-blue-100 rounded-full opacity-20"></div>
    <div className="absolute -right-32 -bottom-32 w-72 h-72 bg-blue-200 rounded-full opacity-20"></div>

    <div className="relative max-w-5xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
        Pse <span className="text-blue-600">DevShqip?</span>
      </h2>
      <div className="w-24 h-1 bg-blue-600 mx-auto mb-12 rounded"></div>
      <p className="max-w-2xl mx-auto text-gray-700 text-lg mb-16">
        Ne sfidojmë pritshmëritë duke ofruar dizajn elegant, kod cilësor,  
        dhe optimizim të thellë SEO. Çdo hap i procesit është i dizajnuar  
        për ta bërë biznesin tuaj të spikasë online dhe të gjenerojë rezultate.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="flex items-start bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex-shrink-0 p-4 bg-blue-50 rounded-full">
                <Icon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-5">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-600">
                  {s.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default About;
