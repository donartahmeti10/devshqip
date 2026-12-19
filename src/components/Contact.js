 import React, { useState } from 'react';
 import { FiMapPin } from 'react-icons/fi';

 const Contact = () => {
   const [submitted, setSubmitted] = useState(false);
   const [form, setForm] = useState({ name: '', email: '', message: '' });

   const handleChange = (e) => {
     setForm({ ...form, [e.target.name]: e.target.value });
   };

   const handleSubmit = (e) => {
     e.preventDefault();
     setSubmitted(true);
     setForm({ name: '', email: '', message: '' });
   };

   return (
     <section id="contact" className="py-16 bg-white">
       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
         <div className="space-y-6">
           <h2 className="text-3xl md:text-4xl font-bold text-[#0B0B0B]">
             Na Kontaktoni
           </h2>
           <p className="text-gray-600">
             Formular demonstrues. Përdorni vetëm të dhëna shembull; mesazhi nuk dërgohet.
           </p>
           <ul className="space-y-4">
             <li className="flex items-start gap-3">
               <FiMapPin className="text-2xl text-[#DA291C] mt-1" />
               <span className="text-gray-800">
                Ferizaj, Kosovë
               </span>
             </li>
           </ul>


         </div>

         <form
           onSubmit={handleSubmit}
           className="bg-gray-50 p-8 rounded-lg shadow-md space-y-6"
         >
           <div>
             <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
               Emri
             </label>
             <input
               type="text"
               name="name"
               id="name"
               value={form.name}
               onChange={handleChange}
               required
               className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
             />
           </div>
           <div>
             <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
               Email
             </label>
             <input
               type="email"
               name="email"
               id="email"
               value={form.email}
               onChange={handleChange}
               required
               className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
             />
           </div>
           <div>
             <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
               Mesazhi
             </label>
             <textarea
               name="message"
               id="message"
               rows="5"
               value={form.message}
               onChange={handleChange}
               required
               className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#DA291C]"
             ></textarea>
           </div>
           <button
             type="submit"
             className="w-full px-6 py-3 bg-[#DA291C] text-white font-medium rounded hover:bg-[#B8040D] transition-all duration-300"
           >
             Dërgo Mesazh
           </button>
         {submitted && <p role="status">Prova u përfundua. Nuk u dërgua asnjë mesazh.</p>}
         </form>
       </div>
     </section>
   );
 };

 export default Contact;
