import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Bot, User, ChevronsRight, Square, CheckSquare, BrainCircuit, Heart, BarChart, Send } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- DADOS DA JORNADA ---
const journeyData = {
  otimizador: {
    protocol: "Protocolo de Otimização Cognitiva",
    icon: BrainCircuit,
    modules: ["Mapeamento de Foco", "Ciclos de Deep Work", "Neuroplasticidade Aplicada", "Resiliência Mental"],
    challenges: ["Procrastinação Crônica", "Dispersão Digital", "Fadiga de Decisão", "Falta de Flow State"]
  },
  arquiteto: {
    protocol: "Arquitetura do Propósito",
    icon: Heart,
    modules: ["Desconstrução do Ego", "Intuição como Data-Point", "Construção de Narrativa", "Manifestação de Intenção"],
    challenges: ["Conflito de Identidade", "Busca por Validação Externa", "Falta de Clareza nos Valores", "Inércia Criativa"]
  },
  alivio: {
    protocol: "Sistema de Equilíbrio Emocional",
    icon: BarChart,
    modules: ["Análise de Gatilhos", "Regulação do Sistema Nervoso", "Prática de Autocompaixão", "Construção de Coerência"],
    challenges: ["Ciclos de Ansiedade", "Reatividade e Irritabilidade", "Apatia e Falta de Energia", "Insegurança e Medo"]
  }
};

// --- COMPONENTES DA UI ---
const Header = () => (
  <header className="flex justify-between items-center p-4 border-b border-gray-700">
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
      <p className="font-mono text-sm text-gray-400">STATUS: CONECTADO</p>
    </div>
    <Link to={createPageUrl('Home')}>
      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-800">
        SAIR
      </Button>
    </Link>
  </header>
);

const DataPanel = ({ persona }) => {
  const data = persona ? journeyData[persona] : null;
  const Icon = data?.icon || Square;

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <Icon className="w-6 h-6 text-amber-400" />
        <h2 className="font-mono text-lg text-amber-400 tracking-widest uppercase">
          {data ? data.protocol : "Aguardando Input"}
        </h2>
      </div>
      <AnimatePresence>
        {data && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-grow space-y-4"
          >
            <h3 className="text-gray-400 font-mono text-sm uppercase">Módulos da Jornada:</h3>
            <ul className="space-y-3">
              {data.modules.map((module, i) => (
                <motion.li
                  key={module}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <CheckSquare className="w-4 h-4 text-green-400" />
                  <span>{module}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Message = ({ text, sender, delay }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    className={cn("flex items-start gap-4 my-3", sender === 'user' && 'justify-end')}
  >
    {sender === 'bot' && <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-800"><Bot className="w-5 h-5 text-amber-400" /></div>}
    <div className={cn(
      "max-w-md rounded-lg p-4 text-gray-200",
      sender === 'bot' ? 'bg-gray-800' : 'bg-amber-600/20 border border-amber-600/30'
    )}>
      <p className="leading-relaxed">{text}</p>
    </div>
    {sender === 'user' && <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-700"><User className="w-5 h-5 text-gray-300" /></div>}
  </motion.div>
);

const OptionButton = ({ text, onClick, delay }) => (
  <motion.button
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    onClick={onClick}
    className="w-full text-left p-3 rounded-lg border border-gray-700 bg-gray-800/50 hover:bg-gray-800 hover:border-amber-400 transition-colors flex items-center justify-between group"
  >
    <span className="text-gray-300">{text}</span>
    <ChevronsRight className="w-5 h-5 text-gray-600 group-hover:text-amber-400 transition-colors" />
  </motion.button>
);


// --- PÁGINA PRINCIPAL ---
export default function SantuarioPage() {
  const [stage, setStage] = useState(0);
  const [messages, setMessages] = useState([]);
  const [activeOptions, setActiveOptions] = useState([]);
  const [persona, setPersona] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeOptions]);

  useEffect(() => {
    const runConversation = () => {
      switch (stage) {
        case 0:
          addMessage("Iniciando conexão...", 'bot', 0.5);
          addMessage("Olá. Eu sou o sistema-guia da VOLTA. Estou aqui para te ajudar a mapear sua jornada.", 'bot', 1.5);
          setTimeout(() => {
            setActiveOptions([
              { text: "Busco otimizar minha performance e foco.", value: "otimizador" },
              { text: "Busco clareza sobre meu propósito e significado.", value: "arquiteto" },
              { text: "Busco equilíbrio emocional e resiliência.", value: "alivio" },
            ]);
            addMessage("Para começar, selecione o objetivo principal que te trouxe aqui:", 'bot', 2.5);
          }, 2500);
          break;

        case 1: // Persona selecionada
          const challenges = journeyData[persona]?.challenges || [];
          addMessage("Entendido. Protocolo selecionado. Agora, identifique seu principal desafio atual:", 'bot', 1);
          setTimeout(() => {
            setActiveOptions(challenges.map(c => ({ text: c, value: c })));
          }, 1500);
          break;
        
        case 2: // Desafio selecionado
           addMessage("Análise completa. Sua jornada personalizada foi delineada. Os módulos estão disponíveis para consulta.", 'bot', 1);
           addMessage("A VOLTA é a ferramenta para construir a realidade que você busca. A mentoria te dará acesso ao sistema completo.", 'bot', 2.5);
           setTimeout(() => {
            setActiveOptions([{ text: "Explorar a Mentoria Completa", value: "sales" }]);
           }, 3000);
          break;

        default:
          break;
      }
    };
    runConversation();
  }, [stage, persona]);

  const addMessage = (text, sender, delay = 0) => {
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + Math.random(), text, sender }]);
    }, delay * 1000);
  };
  
  const handleOptionClick = (option) => {
    addMessage(option.text, 'user');
    setActiveOptions([]);

    if (stage === 0) {
      setPersona(option.value);
      setStage(1);
    } else if (stage === 1) {
      setStage(2);
    } else if (stage === 2) {
        if(option.value === 'sales') {
            window.location.href = createPageUrl('Sales');
        }
    }
  };

  return (
    <div className="bg-[#111827] min-h-screen text-gray-200 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&family=Inter:wght@400;600&family=Lora:wght@400&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-serif { font-family: 'Lora', serif; }
        .font-mono { font-family: 'Roboto Mono', monospace; }
        .grid-bg {
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 2rem 2rem;
        }
      `}</style>
      <div className="grid-bg fixed inset-0"></div>

      <div className="relative min-h-screen grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
        {/* Coluna do Chat (ocupa 2/3) */}
        <div className="md:col-span-2 bg-gray-900/50 border border-gray-800 rounded-lg flex flex-col h-[calc(100vh-4rem)]">
          <Header />
          <div className="flex-grow p-6 overflow-y-auto">
            <AnimatePresence>
              {messages.map(msg => (
                <Message key={msg.id} text={msg.text} sender={msg.sender} />
              ))}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>
          <div className="p-6 border-t border-gray-700">
            <div className="space-y-3">
              <AnimatePresence>
                {activeOptions.map((opt, i) => (
                  <OptionButton
                    key={i}
                    text={opt.text}
                    onClick={() => handleOptionClick(opt)}
                    delay={i * 0.1}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Coluna de Dados (ocupa 1/3) */}
        <div className="md:col-span-1 h-[calc(100vh-4rem)]">
          <DataPanel persona={persona} />
        </div>
      </div>
    </div>
  );
}