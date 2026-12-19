import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiChevronDown,
  FiHome,
  FiBarChart2,
  FiPieChart,
  FiMenu,
  FiX,
  FiArrowRight,
} from "react-icons/fi";
import Logo from "../assets/logo10.svg";

const NAV_TABS = [
  { id: 1, title: "Kryefaqja", href: "/", icon: FiHome, submenu: null },
  {
    id: 2,
    title: "Rreth Nesh",
    href: "/rreth-nesh",
    icon: null,
    submenu: [
      { name: "Kush jemi?", href: "/rreth-nesh" },
      { name: "Vlera & Vizion", href: "/vlera-vizion" },
    ],
  },
  { id: 3, title: "Portfolio", href: "/portfolio", icon: null, submenu: null },
  { id: 4, title: "Çmimet", href: "/cmimet", icon: FiBarChart2, submenu: null },
  {
    id: 5,
    title: "Shërbimet",
    href: "/sherbimet",
    icon: FiPieChart,
    submenu: [
      { name: "Web Dev", href: "/webfaqe" },
      { name: "SEO & Biz", href: "/seo" },
      { name: "Social Media", href: "/social-designs" },
    ],
  },
];

const wrapperVariants = {
  open: { scaleY: 1, transition: { when: "beforeChildren", staggerChildren: 0.05 } },
  closed: { scaleY: 0, transition: { when: "afterChildren", staggerChildren: 0.05 } },
};
const itemVariants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: -10 },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [selected, setSelected] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseLeave = () => setSelected(null);

  return (
    <nav className={`fixed w-full z-50 bg-white border-b ${scrolled ? "shadow" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/">
          <img src={Logo} alt="DevShqip" className="h-10 object-contain" />
        </Link>

        <div className="hidden md:flex items-center space-x-6" onMouseLeave={handleMouseLeave}>
          {NAV_TABS.map((tab) => (
            <div key={tab.id} className="relative">
              <button
                onMouseEnter={() => setSelected(tab.id)}
                onClick={() => setSelected(tab.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selected === tab.id ? "bg-gray-100 text-black" : "text-gray-600"
                }`}
              >
                {tab.icon && <tab.icon className="w-4 h-4" />}
                {tab.title}
                {tab.submenu && (
                  <FiChevronDown
                    className={`w-4 h-4 transition-transform ${
                      selected === tab.id ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              <AnimatePresence>
                {selected === tab.id && tab.submenu && (
                  <motion.ul
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={wrapperVariants}
                    style={{ originY: 0 }}
                    className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
                  >
                    {tab.submenu.map((item, i) => (
                      <motion.li
                        key={i}
                        variants={itemVariants}
                        className="px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        <Link to={item.href}>{item.name}</Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          ))}

          <Link
            to="/filloni"
            className="ml-4 flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
          >
            <FiArrowRight className="w-4 h-4" />
            Filloni Tani
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-2">
              {NAV_TABS.map((tab) => (
                <div key={tab.id}>
                  <Link
                    to={tab.href}
                    className="flex items-center justify-between px-3 py-2 rounded hover:bg-gray-100 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div className="flex items-center gap-2">
                      {tab.icon && <tab.icon className="w-5 h-5 text-gray-600" />}
                      <span className="text-gray-800">{tab.title}</span>
                    </div>
                    {tab.submenu && <FiChevronDown className="w-5 h-5 text-gray-600" />}
                  </Link>
                  {tab.submenu && (
                    <div className="pl-10 space-y-1">
                      {tab.submenu.map((item, i) => (
                        <Link
                          key={i}
                          to={item.href}
                          className="block px-3 py-1 text-sm text-gray-600 rounded hover:bg-gray-100 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <Link
                to="/filloni"
                className="mt-4 flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
                onClick={() => setMobileOpen(false)}
              >
                <FiArrowRight className="w-4 h-4" />
                Filloni Tani
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
