
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TheorySection({ theory }) {
  const containerRef = useRef(null);
  const textContentRef = useRef(null);
  const lastTouchY = useRef(0); // Added for touch events

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [textHeight, setTextHeight] = useState(0);
  const [viewHeight, setViewHeight] = useState(0);

  // Mede a altura do texto e da área visível do card
  useEffect(() => {
    const measure = () => { // Encapsulated measure logic
      if (textContentRef.current) {
        setTextHeight(textContentRef.current.scrollHeight);
        setViewHeight(textContentRef.current.clientHeight);
      }
    };
    measure(); // Initial measurement
    window.addEventListener('resize', measure); // Listen to resize events
    return () => window.removeEventListener('resize', measure); // Cleanup resize listener
  }, [theory]);

  // Observa se a seção está visível na tela
  useEffect(() => {
    const currentContainer = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.5 }
    );
    if (currentContainer) observer.observe(currentContainer);
    return () => {
      if (currentContainer) observer.unobserve(currentContainer);
    };
  }, []);

  // Lógica de scroll compartilhada
  const updateScrollProgress = useCallback((delta) => {
    // Only update if text is taller than the viewable area
    if (textHeight > viewHeight) {
      setScrollProgress(prev => {
        // 'sensitivity' value from original code (50) is now directly here
        const newProgress = prev + delta / (textHeight - viewHeight + 50);
        return Math.max(0, Math.min(1, newProgress));
      });
    }
  }, [textHeight, viewHeight]); // Dependencies for useCallback

  // Efeito para rolagem com RODA DO MOUSE (Desktop)
  useEffect(() => {
    const handleWheel = (e) => {
      const scrollDown = e.deltaY > 0;
      const scrollUp = e.deltaY < 0;
      
      // Check if intersecting and if there's room to scroll up/down
      if (isIntersecting && ((scrollDown && scrollProgress < 1) || (scrollUp && scrollProgress > 0))) {
        e.preventDefault();
        e.stopPropagation();
        updateScrollProgress(e.deltaY);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isIntersecting, scrollProgress, updateScrollProgress]); // Corrected dependencies

  // Efeito para rolagem com TOQUE (Mobile)
  useEffect(() => {
    const handleTouchStart = (e) => {
      // Only capture touch start if the section is intersecting
      if (isIntersecting) {
        lastTouchY.current = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      // Return early if not intersecting or if lastTouchY hasn't been set (e.g., touch started outside)
      if (!isIntersecting || lastTouchY.current === 0) return;

      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY.current - currentY; // Delta positive for scrolling content "up" (finger moving down)
      lastTouchY.current = currentY; // Update last touch position for next move event

      const scrollDown = deltaY > 0; // Content needs to move down (finger moved up)
      const scrollUp = deltaY < 0;   // Content needs to move up (finger moved down)

      // Only prevent default and update scroll if there's room to scroll
      if ((scrollDown && scrollProgress < 1) || (scrollUp && scrollProgress > 0)) {
        e.preventDefault();
        e.stopPropagation();
        updateScrollProgress(deltaY * 1.5); // * 1.5 to adjust touch sensitivity
      }
    };
    
    const handleTouchEnd = () => {
        lastTouchY.current = 0; // Reset last touch Y on touch end
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isIntersecting, scrollProgress, updateScrollProgress]); // Corrected dependencies
  
  const textTranslateY = -scrollProgress * (textHeight - viewHeight);
  
  const processTheoryContent = (rawText) => {
    if (!rawText) return "";
    
    let processedText = rawText;

    // Preserva as marcações de fonte pixelada antes de limpar
    processedText = processedText.replace(/<span[^>]*color:\s*rgb\(35,\s*112,\s*255\)[^>]*>(.*?)<\/span>/gi, '[PIXEL]$1[/PIXEL]');

    // Converte headers do Quill para nossa formatação
    processedText = processedText.replace(/<h1[^>]*>(.*?)<\/h1>/gi, '\n\n[HEADER1]$1[/HEADER1]\n\n');
    processedText = processedText.replace(/<h2[^>]*>(.*?)<\/h2>/gi, '\n\n[HEADER2]$1[/HEADER2]\n\n');
    processedText = processedText.replace(/<h3[^>]*>(.*?)<\/h3>/gi, '\n\n[HEADER3]$1[/HEADER3]\n\n');

    // Preserva formatações importantes (inline)
    processedText = processedText.replace(/<strong[^>]*>(.*?)<\/strong>/gi, '[BOLD]$1[/BOLD]');
    processedText = processedText.replace(/<em[^>]*>(.*?)<\/em>/gi, '[ITALIC]$1[/ITALIC]');
    processedText = processedText.replace(/<u[^>]*>(.*?)<\/u>/gi, '[UNDERLINE]$1[/UNDERLINE]');

    // Processa listas
    processedText = processedText.replace(/<ol[^>]*>(.*?)<\/ol>/gis, '\n[ORDERED_LIST]$1[/ORDERED_LIST]\n');
    processedText = processedText.replace(/<ul[^>]*>(.*?)<\/ul>/gis, '\n[UNORDERED_LIST]$1[/UNORDERED_LIST]\n');
    processedText = processedText.replace(/<li[^>]*>(.*?)<\/li>/gi, '[LIST_ITEM]$1[/LIST_ITEM]');

    // Processa recuos
    processedText = processedText.replace(/<p[^>]*class="[^"]*ql-indent-3[^"]*"[^>]*>(.*?)<\/p>/gi, '[INDENT3]$1[/INDENT3]');
    processedText = processedText.replace(/<p[^>]*class="[^"]*ql-indent-2[^"]*"[^>]*>(.*?)<\/p>/gi, '[INDENT2]$1[/INDENT2]');
    processedText = processedText.replace(/<p[^>]*class="[^"]*ql-indent-1[^"]*"[^>]*>(.*?)<\/p>/gi, '[INDENT1]$1[/INDENT1]');
    
    // CORRIGIDO: Preserva <br> como [BR] antes de remover outras tags
    processedText = processedText.replace(/<br\s*\/?>/gi, '[BR]');
    
    // Remove tags de parágrafo
    processedText = processedText.replace(/<p>/gi, "");
    processedText = processedText.replace(/<\/p>/gi, "\n\n");
    processedText = processedText.replace(/<[^>]+>/g, '');
    processedText = processedText.replace(/&nbsp;/g, ' ');
    
    // Converte [BR] de volta para quebras de linha
    processedText = processedText.replace(/\[BR\]/g, '\n');
    
    // Normaliza múltiplas quebras de linha
    processedText = processedText.replace(/\n\n+/g, '\n\n');
    processedText = processedText.replace(/^\n+|\n+$/g, '');

    return processedText.trim();
  };
  
  const theoryText = processTheoryContent(theory);

  const renderFormattedText = (text) => {
    if (!text) return null;

    const parts = text.split(/(\[PIXEL\].*?\[\/PIXEL\]|\[BOLD\].*?\[\/BOLD\]|\[ITALIC\].*?\[\/ITALIC\]|\[UNDERLINE\].*?\[\/UNDERLINE\])/g);
    
    return parts.map((part, idx) => {
      if (part.startsWith('[PIXEL]') && part.endsWith('[/PIXEL]')) {
        const pixelText = part.replace(/\[PIXEL\]|\[\/PIXEL\]/g, '');
        return (
          <span key={idx} className="pixel-font text-xl" style={{ letterSpacing: '1px' }}>
            {renderFormattedText(pixelText)}
          </span>
        );
      }
      if (part.startsWith('[BOLD]') && part.endsWith('[/BOLD]')) {
        const boldText = part.replace(/\[BOLD\]|\[\/BOLD\]/g, '');
        return <strong key={idx}>{renderFormattedText(boldText)}</strong>;
      }
      if (part.startsWith('[ITALIC]') && part.endsWith('[/ITALIC]')) {
        const italicText = part.replace(/\[ITALIC\]|\[\/ITALIC\]/g, '');
        return <em key={idx}>{renderFormattedText(italicText)}</em>;
      }
      if (part.startsWith('[UNDERLINE]') && part.endsWith('[/UNDERLINE]')) {
        const underlineText = part.replace(/\[UNDERLINE\]|\[\/UNDERLINE\]/g, '');
        return <u key={idx}>{renderFormattedText(underlineText)}</u>;
      }
      return part;
    });
  };

  const formattedContent = theoryText.split('\n\n').map((paragraph, i) => {
    const trimmed = paragraph.trim();
    if (!trimmed) return null;

    // Marcadores especiais - VERSÕES GRANDES - RENDERIZANDO QUADRADOS
    if (trimmed.startsWith('🟨')) {
      return (
        <div key={i} className="flex items-start mb-6">
          <span className="text-[#FFC700] mr-4 mt-1 text-2xl font-bold">■</span>
          <span className="body-text text-gray-800 text-lg leading-relaxed">
            {renderFormattedText(trimmed.substring(2).trim())}
          </span>
        </div>
      );
    }
    if (trimmed.startsWith('🔵')) {
      return (
        <div key={i} className="flex items-start mb-6">
          <span className="text-[#0057FF] mr-4 mt-1 text-2xl font-bold">■</span>
          <span className="body-text text-gray-800 text-lg leading-relaxed">
            {renderFormattedText(trimmed.substring(2).trim())}
          </span>
        </div>
      );
    }

    // Marcadores especiais - VERSÕES MENORES - RENDERIZANDO QUADRADOS
    if (trimmed.startsWith('🟡')) {
      return (
        <div key={i} className="flex items-start mb-4">
          <span className="text-[#FFC700] mr-3 mt-1 text-base font-bold">■</span>
          <span className="body-text text-gray-800 text-base leading-relaxed">
            {renderFormattedText(trimmed.substring(2).trim())}
          </span>
        </div>
      );
    }
    if (trimmed.startsWith('🔷')) {
      return (
        <div key={i} className="flex items-start mb-4">
          <span className="text-[#0057FF] mr-3 mt-1 text-base font-bold">■</span>
          <span className="body-text text-gray-800 text-base leading-relaxed">
            {renderFormattedText(trimmed.substring(2).trim())}
          </span>
        </div>
      );
    }

    // Headers
    if (trimmed.includes('[HEADER1]')) {
      const headerText = trimmed.replace(/\[HEADER1\]|\[\/HEADER1\]/g, '');
      return (
        <h1 key={i} className="text-5xl magazine-title text-[#1A1A1A] mt-16 mb-8 first:mt-0">
          {renderFormattedText(headerText)}
        </h1>
      );
    }
    if (trimmed.includes('[HEADER2]')) {
      const headerText = trimmed.replace(/\[HEADER2\]|\[\/HEADER2\]/g, '');
      return (
        <h2 key={i} className="text-4xl magazine-title text-[#1A1A1A] mt-12 mb-6 first:mt-0">
          {renderFormattedText(headerText)}
        </h2>
      );
    }
    if (trimmed.includes('[HEADER3]')) {
      const headerText = trimmed.replace(/\[HEADER3\]|\[\/HEADER3\]/g, '');
      return (
        <h3 key={i} className="text-3xl magazine-title text-[#1A1A1A] mt-10 mb-4 first:mt-0">
          {renderFormattedText(headerText)}
        </h3>
      );
    }

    // Listas ordenadas e não ordenadas
    if (trimmed.includes('[ORDERED_LIST]')) {
      const listContent = trimmed.replace(/\[ORDERED_LIST\]|\[\/ORDERED_LIST\]/g, '');
      const items = listContent.split('[LIST_ITEM]').filter(item => item.replace('[/LIST_ITEM]', '').trim());
      return (
        <ol key={i} className="list-decimal ml-8 mb-6 space-y-2">
          {items.map((item, itemIdx) => (
            <li key={itemIdx} className="body-text text-gray-800">
              {renderFormattedText(item.replace('[/LIST_ITEM]', ''))}
            </li>
          ))}
        </ol>
      );
    }
    
    if (trimmed.includes('[UNORDERED_LIST]')) {
      const listContent = trimmed.replace(/\[UNORDERED_LIST\]|\[\/UNORDERED_LIST\]/g, '');
      const items = listContent.split('[LIST_ITEM]').filter(item => item.replace('[/LIST_ITEM]', '').trim());
      return (
        <ul key={i} className="list-disc ml-8 mb-6 space-y-2">
          {items.map((item, itemIdx) => (
            <li key={itemIdx} className="body-text text-gray-800">
              {renderFormattedText(item.replace('[/LIST_ITEM]', ''))}
            </li>
          ))}
        </ul>
      );
    }

    // Recuos
    if (trimmed.includes('[INDENT1]')) {
      const indentText = trimmed.replace(/\[INDENT1\]|\[\/INDENT1\]/g, '');
      return (
        <p key={i} className="body-text text-gray-800 leading-relaxed mb-6 ml-8">
          {renderFormattedText(indentText)}
        </p>
      );
    }
    if (trimmed.includes('[INDENT2]')) {
      const indentText = trimmed.replace(/\[INDENT2\]|\[\/INDENT2\]/g, '');
      return (
        <p key={i} className="body-text text-gray-800 leading-relaxed mb-6 ml-16">
          {renderFormattedText(indentText)}
        </p>
      );
    }
    if (trimmed.includes('[INDENT3]')) {
      const indentText = trimmed.replace(/\[INDENT3\]|\[\/INDENT3\]/g, '');
      return (
        <p key={i} className="body-text text-gray-800 leading-relaxed mb-6 ml-24">
          {renderFormattedText(indentText)}
        </p>
      );
    }

    // Parágrafos normais - CORRIGIDO para renderizar quebras de linha
    return (
      <p key={i} className="body-text text-gray-800 leading-relaxed mb-6 text-lg">
        {trimmed.split('\n').map((line, index) => (
          <React.Fragment key={index}>
            {renderFormattedText(line)}
            {index < trimmed.split('\n').length - 1 && <br />}
          </React.Fragment>
        ))}
      </p>
    );
  }).filter(Boolean);

  return (
    <section ref={containerRef} className="min-h-screen bg-[#F7F7F7] flex items-center justify-center">
      <div className="relative w-[90%] max-w-4xl h-[80vh] bg-white shadow-2xl rounded-2xl border border-gray-200">
          {/* Decoração e Overlays */}
          <div className="absolute top-0 left-0 p-8 z-20 pointer-events-none"><div className="w-16 h-16 border-l-4 border-t-4 border-[#FFC700]"></div></div>
          <div className="absolute bottom-0 right-0 p-8 z-20 pointer-events-none"><div className="w-16 h-16 border-r-4 border-b-4 border-[#1A1A1A]"></div></div>
          <div className="absolute inset-0 grid-background opacity-5 pointer-events-none"></div>
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none"></div>
          
          {/* Container do texto que esconde o overflow */}
          <div ref={textContentRef} className="relative h-full overflow-hidden p-12 md:p-24">
            <motion.div 
              className="relative z-0"
              animate={{ y: textTranslateY }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="prose prose-xl max-w-none">
                {formattedContent}
              </div>
            </motion.div>
          </div>

          {/* Dica de Scroll */}
          <AnimatePresence>
            {scrollProgress < 1 && (
              <motion.div 
                initial={{ opacity: 1 }}
                animate={{ opacity: isIntersecting ? 1 : 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
              >
                <div className="pixel-font text-gray-600 text-center">
                  <div className="text-sm mb-2">CONTINUE ROLANDO</div>
                  <div className="w-1 h-8 bg-gray-400 mx-auto animate-pulse"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
      </div>
    </section>
  );
}
