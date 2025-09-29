import React from 'react';
import { Instagram, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-gray-50 py-20 grid-background">
      <div className="max-w-2xl mx-auto text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800">Contato</h1>
        <p className="body-text text-lg text-gray-600 mt-4 mb-12">
          Para dúvidas, parcerias ou simplesmente para conectar, utilize os canais abaixo.
        </p>

        <div className="space-y-8">
          <a 
            href="https://instagram.com/lucfete" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-gray-300">
              <Instagram className="w-12 h-12 mx-auto text-gray-400 group-hover:text-[#C13584] transition-colors" />
              <p className="pixel-font text-2xl text-gray-800 mt-4">@lucfete</p>
              <p className="body-text text-gray-500">Siga a jornada no Instagram</p>
            </div>
          </a>

          <a 
            href="mailto:contato@volta.com"
            className="group"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl hover:border-gray-300">
              <Mail className="w-12 h-12 mx-auto text-gray-400 group-hover:text-blue-600 transition-colors" />
              <p className="pixel-font text-2xl text-gray-800 mt-4">contato@volta.com</p>
              <p className="body-text text-gray-500">Envie sua mensagem por e-mail</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}