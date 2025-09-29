
import React, { useState, useEffect } from 'react';
import { User } from '@/api/entities';
import { Lead } from '@/api/entities';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { ArrowRight, Code } from 'lucide-react';

export default function InstitucionalPage() {
  const [user, setUser] = useState(null);
  const [isJornadaExpanded, setIsJornadaExpanded] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');


  useEffect(() => {
    const loadUser = async () => {
      try {
        setUser(await User.me());
      } catch (error) {
        setUser(null);
      }
    };
    loadUser();
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitMessage('');
    try {
      await Lead.create({ email: newsletterEmail, source: 'institucional_newsletter' });
      setSubmitMessage('Obrigado! Você foi inscrito com sucesso.');
      setNewsletterEmail('');
    } catch (error) {
      if (error.message && typeof error.message === 'string' && error.message.includes('duplicate key')) {
        setSubmitMessage('Este e-mail já está na nossa lista. Obrigado!');
      } else {
        setSubmitMessage('Ocorreu um erro. Tente novamente.');
      }
      console.error("Newsletter submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const blueColor = '#0057FF';

  return (
    <div className="bg-[#F9F9F9] text-[#2d2d2d]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=VT323&family=Poppins:wght@300;400;500;600&family=Playfair+Display:wght@400;700&family=Crimson+Text:wght@400;600&display=swap');
        
        .mono-title {
          font-family: 'VT323', monospace;
        }
        
        .body-text {
          font-family: 'Crimson Text', serif;
          line-height: 1.7;
        }

        .serif-title {
          font-family: 'Playfair Display', serif;
        }

        .meta-text {
          font-family: 'Poppins', sans-serif;
        }

        .animated-gradient {
          background-size: 200% 200%;
          background-image: linear-gradient(45deg, ${blueColor}, #4C8EFF, #A1C4FD);
          animation: gradient-animation 8s ease infinite;
        }

        @keyframes gradient-animation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .text-reveal {
          background: linear-gradient(90deg, transparent 0%, #2d2d2d 50%, transparent 100%);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: text-reveal 2s ease-out forwards;
        }

        @keyframes text-reveal {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

      {/* 1. SEÇÃO DE TOPO - DESIGN RESPONSIVO REFINADO */}
      <section className="pt-12 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, #d1d1d1 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          
          {/* LAYOUT MOBILE: Imagem + Nome em destaque, depois texto */}
          <div className="lg:hidden mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-8 -mx-4 sm:-mx-6 lg:-mx-8">

              <div className="relative group">
                <div className="absolute -inset-4 animated-gradient rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/a03069164_IMG-20250820-WA0017.jpg"
                  alt="Lucas Ferreira" className="pr-2 pl-2 relative w-full h-[70vh] object-cover rounded-xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700" />


                <div className="bg-white/95 pr-6 pl-6 absolute bottom-6 left-6 right-6 backdrop-blur-sm rounded-lg shadow-xl opacity-80">
                  <h1 className="mono-title text-4xl font-bold leading-tight" style={{ color: blueColor }}>Lucas Ferreira.

                  </h1>
                  <p className="text-gray-700 pb-1 text-xl serif-title">&gt; Arquiteto de Sistemas Internos

                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center">

              <p className="text-xl mx-4 font-normal body-text leading-relaxed">Facilito o acesso à sua consciência para você enxergar a sua máxima potencialidade e viver em alta performance e com significado.

              </p>
              
              <div className="mt-8">
                <Link to={createPageUrl('Home')}>
                  <Button size="lg" className="bg-slate-900 text-white px-8 py-4 text-lg font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-11 hover:bg-indigo-700 rounded-lg pixel-font">
                    CONHECER MENTORIA DE MEDITAÇÃO
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* LAYOUT DESKTOP: Grid equilibrado e conectado */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-16 lg:items-center">
            
            {/* Coluna do Texto - Mais espaço */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 relative">

              <div className="space-y-6">
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="meta-text text-sm tracking-[0.3em] text-gray-500 font-light">

                  &gt; Arquiteto de Sistemas Internos
                </motion.p>
                
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                  className="mono-title text-7xl xl:text-8xl font-bold leading-none text-reveal"
                  style={{ color: blueColor }}>

                  Lucas Ferreira
                </motion.h1>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.9 }}
                  className="h-1 w-20 animated-gradient rounded-full">
                </motion.div>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="body-text text-xl xl:text-2xl text-gray-700 leading-relaxed max-w-xl">

                  Facilito o acesso à sua consciência para você enxergar a sua máxima potencialidade e viver em alta performance e com significado.
                </motion.p>
              </div>
            </motion.div>

            {/* Coluna da Imagem - Conectada e integrada */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="lg:col-span-5 relative">

              <div className="relative group">
                {/* Elementos decorativos conectados */}
                <div className="absolute -top-8 -left-8 w-24 h-24 border border-gray-300 rotate-12 opacity-30"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full border-2 border-gray-300 opacity-20"></div>
                
                {/* Gradiente animado */}
                <div className="absolute -inset-4 animated-gradient rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition duration-1000"></div>
                
                {/* Imagem principal */}
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/a03069164_IMG-20250820-WA0017.jpg"
                  alt="Lucas Ferreira"
                  className="relative w-full rounded-xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700" />

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO MANIFESTO - MANTENDO CONTEÚDO ORIGINAL */}
      <section className="bg-white pt-10 pb-8 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="serif-title text-4xl lg:text-6xl font-bold text-center mb-16 leading-tight"
            style={{ color: blueColor }}>

                Uma Nova Tese Sobre Potencialidade
            </motion.h2>
            
            <div className="prose prose-xl max-w-none">
                <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, staggerChildren: 0.2 }}
              viewport={{ once: true }}
              className="body-text text-xl text-gray-700 space-y-8 leading-relaxed">

                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="body-text text-xl text-gray-700 space-y-8 leading-relaxed">A mudança começa quando paramos de focar apenas no esforço, e passamos a focar em acessar o que ainda não conhecemos. Dentro de cada uno de nós existe um sistema operacional vasto e poderoso: a nossa consciência.

              </motion.p>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} viewport={{ once: true }} className="">O problema é que a maioria de nós vive a vida inteira usando apenas o "modo de segurança" da mente, presos no piloto automático, reagindo a um pequeno e conhecido mundo de pensamentos e crenças.

              </motion.p>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }} className="">A pausa se faz cada vez mais necessária. A meditação, no meu universo, não é um calmante. É um Reset. É a tecnologia de ponta que nos dá o login e a senha para este sistema operacional completo, permitindo expandir nossa visão.

              </motion.p>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} viewport={{ once: true }} className="">Aqui, descobrimos que o não fazer é fazer muito. É uma desconstrução total.

              </motion.p>
                    <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }} className="">A promessa, portanto, não é a paz, mas sim a Potencialidade. O resultado final desta prática não é a ausência de problemas, mas o acesso a uma fonte de clareza, criatividade e poder para arquitetar a sua realidade com intenção.

              </motion.p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* 3. SEÇÃO "SOBRE MIM" - MANTENDO CONTEÚDO ORIGINAL */}
      <section className="bg-[#F9F9F9] pt-10 pb-10 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
             <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }} className="text-4xl mb-16 px-5 font-bold serif-title lg:text-6xl leading-tight"

            style={{ color: blueColor }}>Minha Jornada Até Aqui


          </motion.h2>
            <div
            className="body-text text-xl text-gray-700 space-y-8 leading-relaxed">

                <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
                    A meditação não só mudou a minha vida. De alguma forma, foi ela que a iniciou de verdade. São mais de 20 anos de prática, uma jornada onde meu conhecimento se tornou cada vez mais profundo e, principalmente, mais prático.
                </motion.p>
                <div className={`relative overflow-hidden transition-all duration-700 ease-in-out ${isJornadaExpanded ? 'max-h-[1000px]' : 'max-h-0'}`}>
                    <div className="space-y-8">
                        <p>
                            Nesse caminho, percebi algo: embora muitos reconheçam a Meditação como a ponte perfeita entre espiritualidade e alta performance, pouquíssimas pessoas conseguem traduzir essa profundidade em um método que realmente funcione no mundo real.
                        </p>
                        <p>
                            A minha obsessão se tornou exatamente esta: destilar décadas de estudo e prática em um caminho direto e efetivo. A Mentoria VOLTA é o resultado. Um treinamento que não apenas te ensina a meditar, mas te entrega um sistema para usar essa prática como a alavanca mais poderosa para o seu foco, seu autoconhecimento e sua máxima potencialidade.
                        </p>
                    </div>
                </div>

                <Button variant="link" onClick={() => setIsJornadaExpanded(!isJornadaExpanded)} className="text-gray-900 text-lg font-bold underline-offset-4 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:underline h-10 body-text hover:text-blue-800 ">
                    {isJornadaExpanded ? 'Ler menos' : 'Ler mais...'}
                </Button>
            </div>
        </div>
      </section>
      
      {/* 4. SEÇÃO MENTORIA VOLTA - DESIGN ORIGINAL RECUPERADO */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="bg-[#222] border border-gray-700/50 rounded-3xl p-8 lg:p-16 shadow-2xl relative overflow-hidden text-center">

            <div className="absolute top-0 left-0 w-full h-2 animated-gradient"></div>
            <div className="bg-neutral-100 absolute -inset-1 animated-gradient rounded-3xl blur-3xl opacity-40"></div>

            <h3 className="text-zinc-50 mb-6 mono-title md:text-7xl relative z-10">Mentoria VOLTA

            </h3>
            
            <p className="serif-title text-2xl md:text-3xl text-gray-300 font-light mb-10 max-w-3xl mx-auto leading-relaxed relative z-10">O sistema prático para você acessar sua consciência e arquitetar uma realidade com máxima potencialidade, através da meditação.

            </p>

            <p className="body-text text-gray-400 max-w-3xl mx-auto mb-12 text-left leading-relaxed text-lg relative z-10">
              A Mentoria VOLTA é o meu principal veículo de transformação. É a destilação de mais de 20 anos de prática em uma jornada de 2 meses, desenhada para quem está pronto para ir além da teoria. Em uma comunidade de "Arquitetos da Realidade", unimos os 7 Fundamentos da meditação com ferramentas práticas de alta performance. O resultado não é apenas aprender a meditar, mas ter um sistema para aplicar essa clareza na sua carreira, nos seus relacionamentos e nos seus projetos mais importantes.
              <br /><br />
              Se você busca a ponte entre a profundidade espiritual e a aplicação no mundo real, sua jornada começa aqui.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link to={createPageUrl('Sales')} className="inline-block">
                <Button size="lg" className="bg-amber-400 text-gray-900 hover:bg-amber-300 rounded-none px-10 py-6 text-lg group mono-title tracking-wider shadow-lg">
                  Conhecer a Mentoria Completa
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              
              <Link to={createPageUrl('Lesson?number=1')} className="inline-block">
                <Button size="lg" variant="outline" className="border-gray-400 text-gray-300 hover:bg-gray-700 hover:text-white rounded-none px-10 py-6 text-lg group mono-title tracking-wider">
                  Aula Gratuita
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 text-center">
            
            <p className="body-text text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
              Não tem certeza se é para você? Comece pela <strong>Aula Inaugural gratuita</strong> e sinta a diferença que 20 anos de prática podem fazer na sua jornada.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* 5. SEÇÃO DE SOLUÇÕES - DIVIDIDA EM DOIS CARDS */}
      <section className="bg-amber-400 text-white pt-6 pb-16 lg:py-32 grid-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }} className="text-4xl mb-16 font-bold text-center serif-title lg:text-6xl leading-tight">Conheça o meu método


          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Card 1: Mentoria Completa */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#222] border border-gray-700/50 rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col">
              
              <h3 className="text-3xl lg:text-4xl mono-title text-amber-400 mb-4">Mentoria VOLTA</h3>
              <p className="serif-title text-xl text-gray-300 font-light mb-6">A experiência completa para acessar sua máxima potencialidade.</p>
              <div className="mt-auto">
                <Link to={createPageUrl('Sales')} className="inline-block w-full">
                  <Button size="lg" className="w-full bg-amber-400 text-gray-900 hover:bg-amber-300 rounded-none px-10 py-6 text-lg group mono-title tracking-wider shadow-lg">
                    Conhecer a Mentoria
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Card 2: Aula Inaugural Gratuita */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-black/10 border border-amber-300/30 rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col">
              
              <h3 className="text-3xl lg:text-4xl mono-title text-white mb-4">Aula Inaugural</h3>
              <p className="serif-title text-xl text-amber-100 font-light mb-6">Não tem certeza? Comece pela experiência 100% gratuita.</p>
              <div className="mt-auto">
                <Link to={createPageUrl('Lesson?number=1')} className="inline-block w-full">
                   <Button size="lg" variant="outline" className="bg-background text-gray-700 px-10 py-6 text-lg font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-11 w-full border-white hover:bg-white hover:text-gray-900 rounded-none group mono-title tracking-wider opacity-60">
                    Acessar Aula Gratuita
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* 6. SEÇÃO NEWSLETTER */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="serif-title text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Insights Semanais
          </h2>
          <p className="body-text text-lg text-gray-600 mb-8 leading-relaxed">
            Receba reflexões, práticas e novidades sobre a mentoria diretamente no seu e-mail. Sem spam, apenas conteúdo que transforma.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="flex-grow h-14 text-lg rounded-md border-gray-300" />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-14 px-8 text-lg bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-md mono-title">

                {isSubmitting ? 'Enviando...' : 'Inscrever'}
              </Button>
            </div>
            {submitMessage &&
            <p className={`mt-4 text-sm ${submitMessage.includes('erro') ? 'text-red-600' : 'text-green-600'}`}>
                {submitMessage}
              </p>
            }
          </form>
        </div>
      </section>
    </div>);

}