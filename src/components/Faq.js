"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiPlus } from "react-icons/bi";

const tabs = [
  {
    title: "Si e Nisni Bashkëpunimin për Krijimin e Faqes?",
    description:
      "Pas konsultës fillestare, hartojmë një plan pune me faza: dizajn, zhvillim dhe testim. Ju jepet akses për të dhënë feedback gjatë çdo hapi.",
  },
  {
    title: "Sa Kohë Zgjat Ndërtimi i Një Faqjeje Standarde?",
    description:
      "Projekti i një faqjeje standarde (landing + 3–4 nënfaqe) dorëzohet brenda 7–10 ditëve pune. Faqet më komplekse mund të kërkojnë 2–3 javë.",
  },
  {
    title: "A Mund ta Administroj Vetë Faqen Pas Publikimit?",
    description:
      "Po. Ju sigurojmë akses administratori dhe trajnim bazik për përdorimin e panelit, për të përditësuar tekste dhe fotografi lehtësisht.",
  },
  {
    title: "Çfarë Përfshin Hostingu dhe Sigurimi i Faqes?",
    description:
      "Pakoja përfshin hosting me SSL, backup ditor dhe mbrojtje ndaj sulmeve bazë. Kjo garanton shpejtësi dhe stabilitet 24/7.",
  },
  {
    title: "Si Kërkoj Mbështetje Teknike Pas Lançimit?",
    description:
      "Ofrojmë kanalet e email-it dhe WhatsApp për mbështetje. Përgjigjemi brenda 24 orëve dhe bëjmë përditësime periodike sipas paketës tuaj.",
  },
];


function Faqs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeItem, setActiveItem] = useState(tabs[0]);

  const handleClick = async (index) => {
    setActiveIndex(activeIndex === index ? null : index);
    const newActiveItem = tabs.find((_, i) => i === index);
    setActiveItem(newActiveItem);
  };

  return (
    <>
      <div className="container mx-auto px-2 md:px-28 pb-12 pt-4">
        <h1 className="uppercase  text-center text-4xl font-bold pt-4 pb-6 text-black ">
          FAQ
        </h1>
        <div className="h-fit  border rounded-lg p-4 bg-white ">
          {tabs.map((tab, index) => (
            <motion.div
              key={index}
              className={`overflow-hidden ${
                index !== tabs.length - 1 ? "border-b border-gray-300 dark:border-gray-700" : ""
              }`}
              onClick={() => handleClick(index)}
            >
              <button
                className={`p-4 px-3 w-full cursor-pointer sm:text-base text-sm items-center transition-all font-semibold text-black text-start flex gap-3`}
              >
                <BiPlus
                  className={`${
                    activeIndex === index ? "rotate-45" : "rotate-0"
                  } transition-transform ease-in-out  w-5 h-5 text-gray-600 `}
                />
                {tab.title.charAt(0).toUpperCase() + tab.title.slice(1)}
              </button>
              <AnimatePresence mode="sync">
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                      delay: 0.14,
                    }}
                  >
                    <p
                      className={`text-black p-4 xl:text-base sm:text-sm text-xs pt-0 w-[90%]`}
                    >
                      {tab.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Faqs;