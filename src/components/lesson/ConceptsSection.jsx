
import React from 'react';
import { motion } from 'framer-motion';

const ConceptIcon = () =>
<div className="w-3 h-3 flex flex-col items-center justify-center space-y-1">
        <div className="w-4 h-[2px] bg-current rounded-full" />
        <div className="w-4 h-[2px] bg-current rounded-full" />
        <div className="w-4 h-[2px] bg-current rounded-full" />
    </div>;


export default function ConceptsSection({ concepts }) {
  if (!concepts || concepts.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold magazine-title text-gray-800">Conceitos Fundamentais</h2>
          <p className="pixel-font text-lg text-gray-500 mt-2">O QUE VOCÊ APRENDEU NESSA AULA</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concepts.map((concept, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative p-6 bg-gray-50/70 border border-gray-200 rounded-lg flex items-center space-x-4 hover:bg-yellow-50/50 hover:border-yellow-300 transition-colors">

              <div className="bg-sky-600 text-stone-100 flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full">
                <ConceptIcon />
              </div>
              <p className="text-neutral-500 text-xl font-normal pixel-font body-text">{concept}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}