import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { FiInstagram, FiPlay, FiCalendar,  } from 'react-icons/fi';
import { FaChartLine } from "react-icons/fa";

import bgStories from '../../assets/bg4.svg';
import Navbar from '../Navbar';
import Footer from '../Footer';

const StoriesReels = () => (
  <>
    <Navbar />

    <section
      className="relative h-64 md:h-80 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgStories})` }}
    >
      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
          Stories & Reels
        </h1>
        <p className="text-white/90 max-w-2xl">
          Krijim Stories dhe Reels për angazhim maksimal.
        </p>
      </div>
    </section>

    <div className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <Tabs>
          <TabList className="flex justify-center space-x-4 mb-8 cursor-pointer">
            <Tab className="px-4 py-2 bg-white rounded shadow">Stories</Tab>
            <Tab className="px-4 py-2 bg-white rounded shadow">Reels</Tab>
            <Tab className="px-4 py-2 bg-white rounded shadow">Analitika</Tab>
          </TabList>

          <TabPanel>
            <div className="flex flex-col items-center space-y-6 cursor-pointer">
              <FiInstagram className="w-12 h-12 text-pink-500" />
              <h2 className="text-2xl font-semibold">Stories</h2>
              <p className="text-gray-700 text-center">
                Postime vertikale me stickers, tekst dhe CTA për angazhim të shpejtë.
              </p>
            </div>
          </TabPanel>

          <TabPanel>
            <div className="flex flex-col items-center space-y-6 cursor-pointer">
              <FiPlay className="w-12 h-12 text-red-500" />
              <h2 className="text-2xl font-semibold">Reels</h2>
              <p className="text-gray-700 text-center">
                Video të shkurtra me muzikë, animacione dhe efekte profesionale.
              </p>
            </div>
          </TabPanel>

          <TabPanel>
            <div className="flex flex-col items-center space-y-6">
              <FaChartLine  className="w-12 h-12 text-blue-500" />
              <h2 className="text-2xl font-semibold">Analitika</h2>
              <p className="text-gray-700 text-center">
                Ndjekim performancën e Stories & Reels me metrika të plota.
              </p>
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </div>

    <Footer />
  </>
);

export default StoriesReels;
