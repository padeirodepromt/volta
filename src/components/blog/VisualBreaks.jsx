
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

// 1. INSIGHT EM DESTAQUE - Card MENOR com gradiente amarelo e grid
export const InsightCard = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="my-8 flex justify-center">
    
    <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 p-6 rounded-xl shadow-lg relative max-w-2xl">
      <div className="absolute inset-0 grid-background opacity-20"></div>
      <div className="absolute top-3 left-3 pixel-font text-lg text-gray-800">[ INSIGHT ]</div>
      <div className="pt-6 relative z-10">
        <Zap className="w-6 h-6 text-gray-800 mb-3" />
        <div className="magazine-title text-lg md:text-xl text-gray-800 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  </motion.div>
);

// 2. AVISO IMPORTANTE - Design de alerta tech
export const WarningBox = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="my-10">
    
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 relative">
      <div className="flex items-start gap-4">
        <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
        <div>
          <div className="pixel-font text-red-800 mb-2">[ ATENÇÃO ]</div>
          <div className="body-text text-gray-800 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// 3. PONTO-CHAVE - Card RETANGULAR com bordas arredondadas
export const KeyPointCard = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="my-12 flex justify-center">
    
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 max-w-lg text-center shadow-lg hover:shadow-xl transition-shadow">
      <Target className="w-8 h-8 text-amber-500 mx-auto mb-4" />
      <div className="pixel-font text-sm text-gray-500 mb-2">[ PONTO-CHAVE ]</div>
      <div className="magazine-title text-lg text-gray-800 leading-tight">
        {children}
      </div>
    </div>
  </motion.div>
);

// 4. DIVISOR GEOMÉTRICO - Linha com elementos tech
export const GeometricDivider = ({ type = "default" }) => {
  const designs = {
    default: (
      <div className="flex items-center justify-center gap-4">
        <div className="w-16 h-px bg-gray-300"></div>
        <div className="w-4 h-4 border-2 border-amber-400 rotate-45"></div>
        <div className="w-16 h-px bg-gray-300"></div>
      </div>
    ),
    tech: (
      <div className="flex items-center justify-center gap-2">
        <div className="pixel-font text-gray-400">[ --- ]</div>
        <div className="w-3 h-3 bg-amber-400"></div>
        <div className="pixel-font text-gray-400">[ --- ]</div>
      </div>
    ),
    minimal: (
      <div className="flex justify-center">
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      </div>
    )
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="my-16">
      {designs[type]}
    </motion.div>
  );
};

// 5. PROGRESS INDICATOR - Mostra progresso no artigo
export const ProgressIndicator = ({ step, total, label }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="my-8 bg-gray-100 rounded-lg p-4">
    
    <div className="flex items-center justify-between mb-2">
      <span className="pixel-font text-sm text-gray-600">[ PROGRESSO ]</span>
      <span className="pixel-font text-sm text-gray-600">{step}/{total}</span>
    </div>
    
    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
      <div 
        className="bg-amber-400 h-2 rounded-full transition-all duration-500"
        style={{ width: `${(step / total) * 100}%` }}
      ></div>
    </div>
    
    {label && (
      <div className="body-text text-sm text-gray-700">{label}</div>
    )}
  </motion.div>
);

// 6. CALL-TO-ACTION INTEGRADO - CTA dentro do conteúdo
export const InlineCallToAction = ({ children, actionText = "Continue lendo" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="my-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center border border-gray-200">
    
    <div className="pixel-font text-sm text-gray-500 mb-4">[ REFLEXÃO ]</div>
    <div className="magazine-title text-xl text-gray-800 leading-relaxed mb-6">
      {children}
    </div>
    
    <div className="inline-flex items-center gap-2 pixel-font text-amber-600 hover:text-amber-700 cursor-pointer">
      {actionText}
      <ArrowRight className="w-4 h-4" />
    </div>
  </motion.div>
);

// 7. BACKGROUND ALTERNATIVO - Para seções especiais
export const BackgroundSection = ({ type = "grid", children }) => {
  const backgrounds = {
    grid: "grid-background",
    dots: "bg-gray-50",
    gradient: "bg-gradient-to-br from-gray-50 to-white"
  };

  return (
    <div className={`py-12 px-8 my-12 rounded-2xl ${backgrounds[type]} relative overflow-hidden`}>
      {type === "dots" && (
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 bg-gray-400 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
