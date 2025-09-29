
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { enrollInAulaInaugural } from "@/api/functions";
import { createPageUrl } from "@/utils"; // Importar createPageUrl

export default function Ponte() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState(false); // Novo estado para controle de sucesso - mantido, mas não usado para renderização de sucesso

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Por favor, insira seu e-mail.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      // Chama a nova função unificada para inscrever o usuário na Aula Inaugural
      const response = await enrollInAulaInaugural({
        name,
        email,
        source: "ponte_landing_page" // Fonte específica para esta landing page
      });

      if (response.success) {
        // PASSO 1: Dar o "passe" de acesso no navegador
        localStorage.setItem('volta-lesson-1-access', 'granted');
        // PASSO 2: Redirecionar imediatamente para a aula
        window.location.href = createPageUrl('Lesson?number=1');
        // Não chamamos setLoading(false) aqui porque a página será redirecionada.
      } else {
        setError(response.error || "Ocorreu um erro ao processar sua inscrição.");
        setLoading(false); // Define o loading para false em caso de erro da API
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Ocorreu um erro inesperado ao enviar seus dados. Por favor, tente novamente.");
      setLoading(false); // Define o loading para false em caso de erro de rede/inesperado
    }
    // O bloco finally foi removido conforme a nova lógica de redirecionamento imediato.
  };

  // Imagens recebidas
  const IMG_SOL = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a680556936de7b29edef08/3cedcc5cc_ChatGPTImage19deagode202521_47_12.png";
  const IMG_ESFERA = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a680556936de7b29edef08/02c802248_ChatGPTImage19deagode202521_47_41.png";
  const IMG_GUIA = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a680556936de7b29edef08/061fcd26a_Gemini_Generated_Image_dkvzcmdkvzcmdkvz.png";
  const IMG_SNEAK_PEEK = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68a680556936de7b29edef08/7cbefa881_Screenshot2025-09-17212553.png";

  // Animação base para seções
  const sectionVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  // Se 'success' fosse usado para mostrar uma tela de sucesso, agora não é mais necessário
  // pois o redirecionamento é imediato. O bloco `if (success) { ... }` foi removido.

  return (
    <div className="bg-[#F7F7F7] text-[#1A1A1A]">
      {/* SEÇÃO 1 — O CONVITE AO APRENDIZADO (HERO) */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="relative min-h-[80vh] flex items-center grid-background overflow-hidden">
        <img
          src={IMG_SOL}
          alt="Sol pixelado - convite ao aprendizado"
          className="absolute inset-0 w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/90" />
        <div className="mx-5 my-12 px-4 relative z-10 max-w-5xl sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl mb-4 font-bold sm:text-4xl md:text-6xl magazine-title leading-tight sm:mb-6">Existe um espaço de clareza entre o barulho e o silêncio. Aprenda a encontrá-lo.



            </h1>
            <p className="text-lg sm:text-xl md:text-2xl body-text text-gray-700 mb-6 sm:mb-8">- Tenha acesso gratuito à Aula Inaugural da Mentoria VOLTA e receba o mapa para iniciar sua jornada. _ Descubra por dentro a metodologia com conteúdo em texto, áudio-aula e meditação guiada criada por mim para você começar a praticar hoje. -


            </p>
            <a href="#cta-primeiro" className="inline-block">
              <Button className="bg-[#1A1A1A] text-white hover:bg-gray-800 rounded-none px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg pixel-font">
                ACESSAR A AULA INAUGURAL
              </Button>
            </a>
          </div>
        </div>
      </motion.section>

      {/* SEÇÃO 2 — NOVO CTA (PRIMEIRO FORMULÁRIO) */}
      <motion.section
        id="cta-primeiro"
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants} className="bg-fuchsia-50 py-10 sm:py-14">

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-4 sm:p-6 md:p-8 shadow-sm">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold magazine-title mb-2">
              Sua Jornada Começa Com Um Gesto Simples
            </h3>
            <p className="body-text text-gray-600 mb-4 sm:mb-6">
              100% gratuito. Você receberá instruções de acesso por e-mail imediatamente.
            </p>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label className="block pixel-font text-sm text-gray-700 mb-2">NOME</label>
                <Input
                  placeholder="Seu nome"
                  className="rounded-md h-10 sm:h-12"
                  value={name}
                  onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className="block pixel-font text-sm text-gray-700 mb-2">SEU MELHOR E-MAIL</label>
                <Input
                  type="email"
                  placeholder="voce@email.com"
                  className="rounded-md h-10 sm:h-12"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} />
              </div>
              {error && <div className="text-red-600 body-text text-sm">{error}</div>}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FFC700] text-gray-900 hover:bg-yellow-400 rounded-md h-12 sm:h-14 text-base sm:text-lg pixel-font">
                {loading ? "PROCESSANDO..." : "QUERO ACESSO À AULA INAUGURAL"}
              </Button>
            </form>
          </div>
        </div>
      </motion.section>

      {/* SEÇÃO 3 — BENEFÍCIOS (A EXPERIÊNCIA INTERNA) */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants} className="bg-zinc-50 py-16 sm:py-20 relative overflow-hidden grid-background">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold magazine-title px-4 sm:px-6">Uma Experiência Para Acessar o Seu Sistema Interno

            </h2>
          </div>

          {/* Imagem à esquerda, itens à direita (equilíbrio de altura) */}
          <div className="mt-12 sm:mt-20 grid lg:grid-cols-2 gap-6 sm:gap-10 items-stretch max-w-5xl mx-auto">
            <div className="order-2 lg:order-1">
              <img
                src={IMG_ESFERA}
                alt="Esfera amarela central" className="w-full h-53 sm:h-64 lg:h-full object-cover opacity-60 rounded-2xl" />

            </div>

            <div className="order-1 lg:order-2 space-y-3 sm:space-y-4">
              {[
              {
                icon: "👁️",
                title: "Reconhecer a \"Matrix Mental\"",
                desc: "Entender como o \"piloto automático\" te mantém em um ciclo de exaustão e te afasta da sua verdadeira essência."
              },
              {
                icon: "🧘‍♀️",
                title: "Dar o Primeiro Passo Real",
                desc: "Sentir na prática a diferença entre reagir e criar, observando suas distrações internas sem se identificar com elas."
              },
              {
                icon: "🧭",
                title: "Receber as Ferramentas Iniciais",
                desc: "Ter o primeiro contato com os fundamentos práticos para usar a meditação como tecnologia de ponta para sua clareza."
              },
              {
                icon: "🎧",
                title: "Sentir a Coerência Interna",
                desc: "Ser guiado(a) em uma meditação para encontrar o espaço de silêncio e paz que já existe dentro de você."
              }].
              map((b, i) =>
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }} className="flex items-start gap-3 sm:gap-4 bg-gray-50 border border-gray-200 p-4 sm:p-5 rounded-md">

                  <div className="text-lg sm:text-xl flex-shrink-0" aria-hidden>{b.icon}</div>
                  <div>
                    <div className="magazine-title text-lg sm:text-xl">{b.title}</div>
                    <p className="body-text text-gray-700 mt-1 text-sm sm:text-base">{b.desc}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* SEÇÃO 4 — ESPREITAR O TEMPLO (SNEAK PEEK) */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 sm:py-20 bg-[#F7F7F7]">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold magazine-title px-4">
              Veja por Dentro: A Experiência <span className="pixel-font">VOLTA</span>
            </h2>
            <p className="body-text text-gray-600 mt-2">Um vislumbre da Aula 01, com teoria, áudio e prática guiada.</p>
          </div>

          <div className="relative max-w-5xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-md h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] ">
            <img
              src={IMG_SNEAK_PEEK}
              alt="Prévia da Aula 01 por dentro"
              className="absolute inset-0 w-full h-full object-cover scale-105 opacity-40" />

            <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-white/30 pointer-events-none" />
          </div>
        </div>
      </motion.section>

      {/* SEÇÃO 5 — CONEXÃO (PARA QUEM É) */}
      <motion.section
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 sm:py-20 bg-[#F7F7F7] grid-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 sm:gap-10 items-center">
          <div className="order-2 lg:order-1">
            <div className="space-y-3 body-text text-base sm:text-lg">
              <h3 className="text-4xl mb-12 magazine-title sm:text-3xl md:text-4xl lg:text-5xl">Para quem é esta jornada?</h3>
              <ul className="space-y-3">
                {[
                "Sente que vive no piloto automático, reagindo constantemente aos estímulos externos sem conseguir se escutar de verdade.",
                "Já tentou meditar, mas se frustrou com a \"tagarelice da mente\" e acreditou que \"não era para você\".",
                "Busca mais do que apenas relaxar: anseia por uma conexão mais profunda consigo mesmo(a), por trás das camadas do Ego."].
                map((t, i) =>
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.12 }}
                  className="flex items-start gap-3">
                    <span className="pixel-font text-green-600 mt-1 flex-shrink-0">✔</span>
                    <span className="text-gray-800 text-base sm:text-base">{t}</span>
                  </motion.li>
                )}
              </ul>
              <p className="text-gray-700 mt-4 pt-6 text-base italic sm:mt-5 sm:text-base">Se você se identifica com isso, é porque provavelmente pertence a um grupo de indivíduos inteligentes que sentem que seu próximo nível não virá de mais esforço, mas de um acesso mais profundo. Se você se reconhece como um "Arquiteto da Realidade" em potencial, que busca alinhar sua vida e seus projetos à sua máxima potencialidade, esta aula é a sua porta de entrada.</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-gray-200 via-gray-400 to-gray-200 opacity-20 blur-xl" />
              <div className="relative">
                <img
                  src={IMG_GUIA}
                  alt="Guia acolhedor da jornada"
                  className="relative w-full rounded-2xl shadow-xl border border-gray-200 object-cover" />
                {/* Quadrado amarelo para cobrir logo no canto inferior direito */}
                <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#FFC700] rounded-sm opacity-98" />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SEÇÃO 6 — CHAMADA À AÇÃO (SEGUNDO FORMULÁRIO) */}
      <motion.section
        id="convite"
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAFAFA] border border-gray-200 rounded-xl p-4 sm:p-6 md:p-8 shadow-sm text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold magazine-title">
              Sua Jornada Começa Com Um Gesto Simples
            </h3>
            <p className="body-text text-gray-600 mt-3 mb-6 sm:mb-8">
              100% gratuito. Você receberá instruções de acesso por e-mail imediatamente.
            </p>

            <form onSubmit={handleSubmit} className="grid gap-4 max-w-xl mx-auto text-left">
              <div>
                <label className="block pixel-font text-sm text-gray-700 mb-2">NOME</label>
                <Input
                  placeholder="Seu nome"
                  className="rounded-md h-10 sm:h-12"
                  value={name}
                  onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className="block pixel-font text-sm text-gray-700 mb-2">SEU MELHOR E-MAIL</label>
                <Input
                  type="email"
                  placeholder="voce@email.com"
                  className="rounded-md h-10 sm:h-12"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)} />
              </div>
              {error && <div className="text-red-600 body-text text-sm">{error}</div>}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FFC700] text-gray-900 hover:bg-yellow-400 rounded-md h-12 sm:h-14 text-base sm:text-lg pixel-font">
                {loading ? "PROCESSANDO..." : "QUERO ACESSO À AULA INAUGURAL"}
              </Button>
              <div className="text-gray-500 body-text text-xs text-center mt-2">
                Prometemos não enviar spam. Você pode se descadastrar a qualquer momento.
              </div>
            </form>
          </div>
        </div>
      </motion.section>
    </div>);

}