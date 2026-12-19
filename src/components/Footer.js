import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiMapPin
} from 'react-icons/fi';
import Logo from '../assets/logo10.svg';

const Footer = () => (
  <footer className="bg-[#0B0B0B] text-gray-300 py-12">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Logo & Social */}
      <div className="space-y-4">
        <img
          src={Logo}
          alt="devshqip"
          className="w-32"
          style={{
            filter:
              'invert(93%) sepia(56%) saturate(30%) hue-rotate(48deg) brightness(105%) contrast(108%)'
          }}
        />
        <p className="text-sm">
          DevShqip · Demonstrim portofoli
        </p>
      </div>

      {/* Lidhje */}
      <div>
        <h3 className="text-white font-semibold mb-4">Lidhje</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <Link to="/" className="hover:text-[#DA291C]">Kryefaqja</Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-[#DA291C]">Shërbimet</Link>
          </li>
          <li>
            <Link to="/portfolio" className="hover:text-[#DA291C]">Portfolio</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-[#DA291C]">Rreth Nesh</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-[#DA291C]">Kontakt</Link>
          </li>
        </ul>
      </div>

      {/* Kontakti */}
      <div>
        <h3 className="text-white font-semibold mb-4">Na Kontaktoni</h3>
        <ul className="space-y-4 text-sm">
          <li className="flex items-start gap-2">
            <FiMapPin className="mt-1 text-[#DA291C]" />
            <span>Ferizaj, Kosovë</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="mt-12 border-t border-gray-800 pt-6 text-center text-sm">
      © {new Date().getFullYear()} DevShqip. Të gjitha të drejtat e rezervuara.
    </div>
  </footer>
);

export default Footer;
