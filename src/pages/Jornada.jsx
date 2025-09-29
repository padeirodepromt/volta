
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom'; // Assuming react-router-dom for Link component

// Placeholder for createPageUrl function, as it's not defined in the original file.
// In a real application, this would likely be imported from a utility file or context.
const createPageUrl = (pageName) => {
  if (pageName === 'Home') {
    return '/';
  }
  // Add other page mappings if necessary
  return `/${pageName.toLowerCase()}`;
};

// --- Configuração de Conteúdo Personalizado ---
const journeyContent = {
  otimizador: {
    title: "A Engenharia do Foco",
    sections: [
      {
        title: "Decodificando a Distração",
        text: "Sua mente é um sistema. A distração é um bug, não um recurso. Vamos identificar o código-fonte da sua falta de foco e reescrevê-lo com intenção.",
        image: "https://images.unsplash.com/photo-1589138676769-34674a6155a3?q=80&w=2940&auto=format&fit=crop"
      },
      {
        title: "O Músculo da Atenção",
        text: "A meditação não é sobre esvaziar a mente, é sobre treiná-la. Cada prática é uma repetição que fortalece o seu músculo atencional, permitindo que você direcione sua energia para onde ela realmente importa.",
        image: "https://images.unsplash.com/photo-1516900448138-898f3213e4b6?q=80&w=2832&auto=format&fit=crop"
      }
    ]
  },
  arquiteto: {
    title: "A Arquitetura do Silêncio",
    sections: [
      {
        title: "O Espaço Entre os Pensamentos",
        text: "Onde sua verdadeira identidade reside? Não nos pensamentos que vêm e vão, mas no silêncio que os observa. Esse espaço é a matéria-prima para uma vida com propósito.",
        image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=2940&auto=format&fit=crop"
      },
      {
        title: "Construindo a Partir do Vazio",
        text: "O ego constrói com ruído e pressa. A alma, com silêncio e paciência. Ao aprender a habitar o silêncio, você não encontra respostas prontas, mas a clareza para construir as suas próprias.",
        image: "https://images.unsplash.com/photo-1604351371999-4a3451508269?q=80&w=2940&auto=format&fit=crop"
      }
    ]
  },
  alivio: {
    title: "O Refúgio Interior",
    sections: [
      {
        title: "Acolhendo a Tempestade",
        text: "A calma não é a ausência de emoções, mas a capacidade de oferecer um espaço seguro para que elas existam sem te dominar. Você é o céu, não a nuvem passageira.",
        image: "https://images.unsplash.com/photo-1534788394245-8a54a4589c74?q=80&w=2940&auto=format&fit=crop"
      },
      {
        title: "A Âncora da Respiração",
        text: "Em meio ao caos, sempre há um ponto de estabilidade: sua respiração. Ela é a âncora que te traz de volta ao presente, o único lugar onde a paz pode ser encontrada.",
        image: "https://images.unsplash.com/photo-1597074866-4628a8d11d15?q=80&w=2940&auto=format&fit=crop"
      }
    ]
  }
};


// --- Componentes de UI ---

const Logo = () => (
  <div className="font-nunito text-7xl lowercase font-bold tracking-wider relative">
    <span className="bg-clip-text text-transparent bg-gradient-to-br from-gray-400 to-gray-700">
      volta
    </span>
  </div>
);

const ChatBubble = ({ children, delay = 0, side = 'left' }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`w-full flex ${side === 'left' ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`max-w-md p-4 rounded-2xl ${
        side === 'left' 
        ? 'bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-800' 
        : 'bg-[var(--color-intent)] text-white'
      }`}>
        {children}
      </div>
    </motion.div>
  </AnimatePresence>
);

const SectionFrame = ({ children, className = '' }) => (
  <section className={`min-h-screen w-full flex items-center justify-center p-4 sm:p-8 ${className}`}>
    {children}
  </section>
);


// --- Página Principal ---

export default function JornadaPage() {
  const [step, setStep] = useState(0);
  const [persona, setPersona] = useState(null);

  useEffect(() => {
    const timeouts = [];
    if (step === 0) {
      timeouts.push(setTimeout(() => setStep(1), 1500));
      timeouts.push(setTimeout(() => setStep(2), 3500));
      timeouts.push(setTimeout(() => setStep(3), 5000));
    }
    return () => timeouts.forEach(clearTimeout);
  }, [step]);

  const handleSelectPersona = (selectedPersona) => {
    setPersona(selectedPersona);
    setStep(4); // Avança para o estado de 'jornada iniciada'
    setTimeout(() => {
      document.getElementById('section-2')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };
  
  const content = persona ? journeyContent[persona] : journeyContent.arquiteto; // Default content

  return (
    <div className="bg-[var(--color-base)] text-[var(--color-structure)]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700&family=Inter:wght@400;700&family=Lora:wght@400;600&display=swap');
        
        :root {
          --color-base: #F7F7F7;
          --color-structure: #6A7A8A;
          --color-depth: #5B4B8A;
          --color-intent: #D9A404;
        }

        .font-nunito { font-family: 'Nunito', sans-serif; }
        .font-title { font-family: 'Inter', sans-serif; }
        .font-body { font-family: 'Lora', serif; }
      `}</style>

      {/* Botão discreto para voltar ao site */}
      <div className="fixed top-6 left-6 z-50">
        <Link to={createPageUrl('Home')}>
          <Button 
            variant="ghost" 
            size="sm"
            className="bg-white/80 backdrop-blur-sm border border-gray-200 hover:bg-white/90 rounded-full px-4 py-2 text-sm font-title text-[var(--color-structure)]"
          >
            ← Voltar ao Site
          </Button>
        </Link>
      </div>

      {/* Ato I: O Portal */}
      <SectionFrame className="bg-gradient-to-r from-white via-[var(--color-base)] to-[var(--color-depth)]/20">
        <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Lado Esquerdo: Chat */}
          <div className="space-y-6">
            {step >= 1 && (
              <ChatBubble delay={0}>
                <p className="font-body text-xl">Olá. Respire fundo.</p>
              </ChatBubble>
            )}
            {step >= 2 && (
              <ChatBubble delay={0.5}>
                <p className="font-body text-xl">O que te move a estar aqui hoje?</p>
              </ChatBubble>
            )}
            {step >= 3 && !persona && (
               <AnimatePresence>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex flex-col items-start space-y-3 pt-4"
                >
                  <Button onClick={() => handleSelectPersona('otimizador')} variant="outline" className="rounded-xl border-gray-400">Busco mais foco e performance.</Button>
                  <Button onClick={() => handleSelectPersona('arquiteto')} variant="outline" className="rounded-xl border-gray-400">Busco mais clareza e significado.</Button>
                  <Button onClick={() => handleSelectPersona('alivio')} variant="outline" className="rounded-xl border-gray-400">Busco mais calma e resiliência.</Button>
                </motion.div>
              </AnimatePresence>
            )}
             {step === 4 && persona && (
                <ChatBubble side="right" delay={0}>
                  <p className="font-body text-xl">{
                    persona === 'otimizador' ? 'Busco mais foco e performance.' :
                    persona === 'arquiteto' ? 'Busco mais clareza e significado.' :
                    'Busco mais calma e resiliência.'
                  }</p>
                </ChatBubble>
             )}
          </div>
          {/* Lado Direito: Logo */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="hidden md:flex items-center justify-center"
          >
            <Logo />
          </motion.div>
        </div>
      </SectionFrame>

      {/* Convite para Rolar */}
      <AnimatePresence>
        {persona && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-center py-16 flex flex-col items-center justify-center"
          >
            <p className="font-body text-lg mb-4">Sua jornada começa agora.</p>
            <ArrowDown className="animate-bounce w-8 h-8 text-[var(--color-intent)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ato II: O Pergaminho */}
      {persona && (
        <>
          {/* Seção 2 */}
          <SectionFrame id="section-2" className="bg-white">
            <div className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <h2 className="font-title text-5xl font-bold text-gray-800">{content.sections[0].title}</h2>
                <p className="font-body text-xl text-gray-600 leading-relaxed">{content.sections[0].text}</p>
              </motion.div>
              <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true, amount: 0.5 }}
                 transition={{ duration: 0.8 }}
              >
                <img src={content.sections[0].image} alt={content.sections[0].title} className="rounded-2xl shadow-2xl object-cover w-full h-96" />
              </motion.div>
            </div>
          </SectionFrame>
          
          {/* Seção 3 */}
          <SectionFrame id="section-3" className="bg-gradient-to-b from-[var(--color-base)] to-[var(--color-structure)]/10">
             <div className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
               <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true, amount: 0.5 }}
                 transition={{ duration: 0.8 }}
                 className="order-last md:order-first"
               >
                <img src={content.sections[1].image} alt={content.sections[1].title} className="rounded-2xl shadow-2xl object-cover w-full h-96" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <h2 className="font-title text-5xl font-bold text-gray-800">{content.sections[1].title}</h2>
                <p className="font-body text-xl text-gray-600 leading-relaxed">{content.sections[1].text}</p>
              </motion.div>
            </div>
          </SectionFrame>

           {/* Seção 4: Nódulo de Interação */}
           <SectionFrame id="section-4" className="bg-white">
               <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, amount: 0.8 }}
                 transition={{ duration: 1 }}
                 className="text-center max-w-3xl"
                >
                  <h3 className="font-title text-4xl text-gray-800 mb-8">Isso ressoa com você?</h3>
                  <div className="flex justify-center gap-4">
                      <Button size="lg" className="rounded-xl bg-[var(--color-intent)] text-gray-900 hover:bg-opacity-80">Sim, profundamente.</Button>
                      <Button size="lg" variant="ghost" className="rounded-xl">Continuar jornada</Button>
                  </div>
              </motion.div>
           </SectionFrame>

           {/* Seção 5: CTA Final */}
            <SectionFrame id="section-5" className="bg-[var(--color-depth)] text-white">
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.7 }}
                    transition={{ duration: 1 }}
                    className="text-center max-w-4xl"
                >
                  <h2 className="font-title text-6xl font-bold mb-6">A jornada para dentro é o trabalho mais importante da sua vida.</h2>
                  <p className="font-body text-2xl text-white/80 mb-12">Você não precisa fazer isso sozinho. A mentoria VOLTA é o mapa e a bússola.</p>
                  <Button size="lg" className="bg-[var(--color-intent)] text-gray-900 hover:scale-105 transition-transform duration-300 rounded-2xl px-12 py-8 text-2xl font-bold font-title">CONHECER A MENTORIA</Button>
              </motion.div>
            </SectionFrame>
        </>
      )}

    </div>
  );
}
