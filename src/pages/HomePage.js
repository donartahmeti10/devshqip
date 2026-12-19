import React from 'react';
import Banner from '../components/Banner';
import Navbar from '../components/Navbar';
import Services from '../components/Services';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Faqs from '../components/Faq';
import MarqueesFile from '../components/MarqueesFile';
import Projects from '../components/Projects';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white text-black font-poppins">
      <head>
        <title>DevShqip - Zgjidhje Profesionale për Biznesin Tuaj</title>
        <meta name="description" content="Ofrojmë shërbime profesionale të faqeve interneti, SEO dhe marketingut digjital për bizneset shqiptare." />
        <link rel="icon" href="/favicon.ico" />
      </head>

      <Navbar />
      <Banner />
      <Services />
      <About />
      <Projects />
      <MarqueesFile />
      {/* <Testimonials /> */}
      <Faqs />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;
