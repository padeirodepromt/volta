
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { User } from '@/api/entities';
import { Lesson } from '@/api/entities';
import { QnA } from '@/api/entities';
import { ContentBlock as ContentBlockEntity } from '@/api/entities';
import { ArrowRight, BrainCircuit, Zap, Shield, BookOpen, PlayCircle, Headphones, ChevronDown, X, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

import { CustomButton } from '@/api/entities';
import { FeaturedLesson } from '@/api/entities';
import ConfigurableButton from '@/components/cms/ConfigurableButton';
import ContentBlock from '@/components/cms/ContentBlock';
// REMOVIDO: import LeadCapturePopup from '@/components/lead/LeadCapturePopup';

// Custom icons with consistent sizing - smaller for first 3
const IconAula = () => <div className="w-10 h-10 border-2 border-current flex items-center justify-center"><div className="w-3 h-3 bg-current" /></div>;
const IconZoom = () => <div className="w-10 h-10 border-2 border-current flex items-center justify-center"><div className="w-4 h-4 border-2 border-current" /></div>;
const IconAudio = () => <div className="w-10 h-10 border-2 border-current rounded-full flex items-center justify-center"><div className="w-1 h-4 bg-current rounded-full animate-pulse" /></div>;
const IconSuporte = () => <div className="w-16 h-16 flex items-center justify-center"><div className="pixel-font text-5xl text-current">?</div></div>;
const IconMeditacao = () => <div className="w-16 h-16 flex items-center justify-center relative"><div className="w-10 h-10 rounded-full border-2 border-current" /><div className="absolute w-2.5 h-2.5 bg-current rounded-full" /></div>;

// Test change
export default function Home() {
  const [user, setUser] = React.useState(null);
  const [lessons, setLessons] = React.useState([]);
  const [openQuestion, setOpenQuestion] = React.useState(null);
  const [qnaItems, setQnaItems] = React.useState([]);
  const [heroButtons, setHeroButtons] = React.useState([]);
  const [contentBlocks, setContentBlocks] = React.useState({});
  const [isAboutExpanded, setIsAboutExpanded] = React.useState(false);
  // REMOVIDO: const [isPopupOpen, setIsPopupOpen] = React.useState(false);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        setUser(await User.me());
      } catch (error) {
        setUser(null);
      }
      try {
        const btns = await CustomButton.filter({ location: 'home.hero', is_visible: true }, 'order');
        setHeroButtons(btns);

        const featured = await FeaturedLesson.filter({ is_visible: true }, 'order');
        if (featured.length > 0) {
          const selected = [];
          for (const f of featured) {
            const found = await Lesson.filter({ number: f.lesson_number }, '-updated_date');
            if (found.length > 0) {
              const canonical = found.find((l) => l.is_canonical) || found[0];
              selected.push(canonical);
            }
          }
          setLessons(selected);
        } else {
          const fetchedLessons = await Lesson.list('number', 3);
          setLessons(fetchedLessons);
        }

        const fetchedQna = await QnA.list('position');
        setQnaItems(fetchedQna);

        // FIX: alinhar o nome da página para 'Home' (com H maiúsculo), igual ao VisualEditor
        const fetchedContentBlocks = await ContentBlockEntity.filter({ page: 'Home' });
        const blocksMap = fetchedContentBlocks.reduce((acc, block) => {
          // Changed to use block.area as key and block.content as value directly for consistency
          acc[block.area] = block.content;
          return acc;
        }, {});
        setContentBlocks(blocksMap);

      } catch (error) {
        console.error("Failed to load data", error);
      }
    };
    loadData();
  }, []);

  // Changed: parameter name from 'slug' to 'area' for consistency with contentBlocks structure
  const getContent = (area, defaultValue) => {
    return contentBlocks[area] || defaultValue;
  };

  const benefits = [
  { icon: BrainCircuit, title: "Clareza Mental" },
  { icon: Zap, title: "Flow State" },
  { icon: Shield, title: "Resiliência" },
  { icon: BrainCircuit, title: "Neuroplasticidade" },
  { icon: Zap, title: "Menos Ansiedade" },
  { icon: Shield, title: "Propósito" }];


  const offerings = [
  { icon: IconAula, titleSlug: "offering_aulas_title", defaultTitle: "[14] Aulas Profundas", descSlug: "offering_aulas_desc", defaultDesc: "Conteúdo denso para uma transformação real." },
  { icon: IconZoom, titleSlug: "offering_zoom_title", defaultTitle: "[8] Aulas ao Vivo", descSlug: "offering_zoom_desc", defaultDesc: "Encontros comigo via Google Meet para aprofundar, tirar dúvidas e praticar junto." },
  { icon: IconAudio, titleSlug: "offering_audio_title", defaultTitle: "Áudio-Aulas", descSlug: "offering_audio_desc", defaultDesc: "Aprenda e pratique onde estiver, no seu ritmo." },
  { icon: IconMeditacao, titleSlug: "offering_meditacao_title", defaultTitle: "Meditações Exclusivas", descSlug: "offering_meditacao_desc", defaultDesc: "Práticas guiadas para reprogramar sua mente e criar o hábito de meditar." },
  { icon: IconSuporte, titleSlug: "offering_suporte_title", defaultTitle: "Suporte Individual", descSlug: "offering_suporte_desc", defaultDesc: "Contato direto comigo para te guiar em sua jornada." }];



  const voltaItemDefinitions = [
  {
    number: 1,
    slug: "volta_item1_desc",
    defaultText: "2 MESES DE MENTORIA (+1 mês de suporte para enraizar a prática) -> para você se tornar uma pessoa mais saudável em todos os sentidos."
  },
  {
    number: 3,
    slug: "volta_item3_desc",
    defaultText: "8 ENCONTROS AO VIVO COMIGO (1 por semana) -> espaço de aprofundamento, troca e prática guiada"
  },
  {
    number: 2,
    slug: "volta_item2_desc",
    defaultText: "PREPARAÇÃO ANTES DOS ENCONTROS -> você recebe acesso à teoria profunda e meditação guiada para ler/ouvir durante a semana. são 8 aulas + 6 aulas bônus."
  },
  {
    number: 4,
    slug: "volta_item4_desc",
    defaultText: "GRUPO DE SUPORTE ATIVO -> para compartilhar dúvidas, práticas e experiências + 3º MÊS DE ACOMPANHAMENTO -> áudios semanais meus para enraizar a prática no dia a dia"
  }];



  const toggleQuestion = (index) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  const handleLessonClick = (lesson) => {
    if (user) {
      window.location.href = createPageUrl('Dashboard');
    } else {
      // Lógica atualizada: se for aula 1, leva para a página da aula. Senão, para a página de vendas.
      if (lesson.number === 1) {
        window.location.href = createPageUrl('Lesson?number=1');
      } else {
        window.location.href = createPageUrl('Sales');
      }
    }
  };

  return (
    <div className="bg-[#F7F7F7]">
      {/* Hero Section - SEM AMARELO */}
      <section className="py-10 relative min-h-[90vh] flex items-center grid-background">
        <div className="absolute top-0 right-0 w-1/3 h-full" style={{ clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)" }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <ContentBlock
              area="hero_subtitle" // Changed slug to area
              value={getContent("hero_subtitle", "volta o foco, volta para si.")}
              user={user}
              tag="p"
              className="text-amber-300 mb-4 text-xl pixel-font" />

            <ContentBlock
              area="hero_title" // Changed slug to area
              value={getContent("hero_title", "Meditação para uma vida com alta performance e significado.")}
              user={user}
              tag="h1" className="text-5xl md:text-7xl font-bold magazine-title text-[#1A1A1A] mb-6 leading-tight glitch-hover" />


            <ContentBlock
              area="hero_description" // Changed slug to area
              value={getContent("hero_description", "Em 2 meses você vai encontrar o seu oásis de clareza, foco e realização, através do método único da volta, que une espiritualidade e alta performance de forma prática e efetiva.")}
              user={user}
              tag="p" className="text-xl md:text-2xl body-text text-gray-700 mb-10 leading-relaxed" />


            <div className="mt-8 flex flex-wrap gap-3">
              {heroButtons.length > 0 ?
              heroButtons.map((b) => <ConfigurableButton key={b.id} button={b} />) :
              <>
                  {user ?
                <Link to={createPageUrl('Dashboard')}>
                      <Button size="lg" className="whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-16 px-4 py-2 w-50 bg-gray-50 text-gray-800 hover:bg-gray-100 border border-yellow-400 rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                        ACESSAR MENTORIA
                        <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </Link> :
                null /* Removido o botão "QUERO ME INSCREVER" do herói */
                }
                </>
              }
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-24 bg-[#F7F7F7] relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="text-gray-950 mb-8 px-6 py-3 inline-block">
                <ContentBlock
                  area="about_me_subtitle" // Changed slug to area
                  value={getContent("about_me_subtitle", "SOBRE MIM")}
                  user={user}
                  tag="span" className="text-blue-700 text-3xl pixel-font" />


              </div>

              <ContentBlock
                area="about_me_title" // Changed slug to area
                value={getContent("about_me_title", "A vida exige pausa para existir. assim como a mente")}
                user={user}
                tag="h2" className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A] mb-8 leading-tight" />


              <div className="space-y-6 body-text text-lg text-gray-700 leading-relaxed">
                <div className={`relative ${!isAboutExpanded && 'max-h-48 overflow-hidden'}`}>
                  <ContentBlock
                    area="about_me_paragraph1" // Changed slug to area
                    value={getContent("about_me_paragraph1", `A meditação não só mudou a minha vida. De alguma forma, foi ela que a iniciou de verdade.

São mais de 20 anos de prática, uma jornada onde meu conhecimento se tornou cada vez mais profundo e, principalmente, mais prático. Nesse caminho, percebi algo: embora muitos reconheçam a Meditação como a ponte perfeita entre espiritualidade e alta performance, pouquíssimas pessoas conseguem traduzir essa profundidade em um método que realmente funcione no mundo real. A minha obsessão se tornou exatamente esta: destilar décadas de estudo e prática em um caminho direto e efetivo. A Mentoria VOLTA é o resultado. Um treinamento que não apenas te ensina a meditar, mas te entrega um sistema para usar essa prática como a alavanca mais poderosa para o seu foco, seu autoconhecimento e sua máxima potencialidade.`)}
                    user={user}
                    tag="p"
                    className="" />
                  {!isAboutExpanded && <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#F7F7F7] to-transparent"></div>}
                </div>

                <Button variant="link" onClick={() => setIsAboutExpanded(!isAboutExpanded)} className="p-0 text-blue-600 body-text">
                  {isAboutExpanded ? 'Ler menos' : 'Ler mais'}
                </Button>

                <ContentBlock
                  area="about_me_paragraph2" // Changed slug to area
                  value={getContent("about_me_paragraph2", "Estou extremamente animado e grato de ter você comigo. Prepare-se!")}
                  user={user}
                  tag="p"
                  className="" />

                <div className="flex items-center gap-4 pt-4">
                  <div className="">
                    <div className=""></div>
                  </div>
                  <ContentBlock
                    area="about_me_experience" // Changed slug to area
                    value={getContent("about_me_experience", "+20 ANOS DE PRÁTICA")}
                    user={user}
                    tag="span"
                    className="pixel-font text-xl text-[#1A1A1A]" />

                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="">
                <div className="relative absolute -inset-4 bg-gradient-to-br from-gray-200 via-gray-400 to-gray-200 opacity-20 blur-xl"></div>
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/a03069164_IMG-20250820-WA0017.jpg"
                  alt="Mentor meditando" className="w-full relative max-w-md mx-auto rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Ticker */}
      <section className="bg-white text-gray-100 py-12 overflow-hidden border-y border-gray-200">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 20, repeat: Infinity }}>

          {benefits.concat(benefits).map((benefit, i) =>
          <div key={i} className="flex items-center mx-8">
              <benefit.icon className="w-6 h-6 text-gray-200 mr-4" />
              <span className="pixel-font text-2xl">{benefit.title.toUpperCase()}</span>
            </div>
          )}
        </motion.div>
      </section>

      {/* Volta Section - NOVA IMPLEMENTAÇÃO */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A]">
              <span className="text-[#FFC700] tracking-[0.2em] pixel-font text-6xl glitch-hover">
                <ContentBlock
                  area="volta_title" // Changed slug to area
                  value={getContent("volta_title", "VOLTA")}
                  user={user}
                  tag="span"
                  className="glitch-text"
                  data-text={getContent("volta_title", "VOLTA")} />

              </span>
            </h2>
            <ContentBlock
              area="volta_subtitle" // Changed slug to area
              value={getContent("volta_subtitle", "COMO FUNCIONA A MENTORIA QUE VAI IMPLEMENTAR A MEDITAÇÃO NA TUA VIDA")}
              user={user}
              tag="p"
              className="pixel-font text-lg text-gray-500 mt-2" />

          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {voltaItemDefinitions.map((item, index) =>
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }} className="mx-6 px-6 py-8 relative group min-h-[1rem] flex flex-col justify-center hover:border-gray-400 transition-all duration-300 shadow-sm hover:shadow-xl"

              style={{
                background: `
                    linear-gradient(135deg,
                      rgba(255, 199, 0, 0.03) 0%,
                      rgba(240, 240, 240, 0.8) 30%,
                      rgba(255, 230, 180, 0.05) 60%,
                      rgba(250, 250, 250, 0.9) 100%
                    ),
                    repeating-linear-gradient(
                      0deg,
                      rgba(0,0,0,0.01) 0px,
                      rgba(0,0,0,0.01) 1px,
                      transparent 1px,
                      transparent 15px
                    ),
                    repeating-linear-gradient(
                      90deg,
                      rgba(0,0,0,0.01) 0px,
                      rgba(0,0,0,0.01) 1px,
                      transparent 1px,
                      transparent 15px
                    )
                  `
              }}>

                <div className="absolute top-4 left-4 w-8 h-8 flex items-center justify-center border-2 border-gray-800 bg-white/90">
                  <span className="pixel-font text-2xl text-gray-800 font-bold">
                    {item.number}
                  </span>
                </div>
                <div className="body-text text-lg text-gray-800 leading-relaxed max-w-sm ml-auto mt-8">
                  {/* The text inside voltaItems is now dynamic via getContent helper */}
                  <ContentBlock
                  area={item.slug} // Changed slug to area
                  value={getContent(item.slug, item.defaultText)}
                  user={user}
                  tag="p"
                  className="text-[#898080] text-xl leading-7 pixel-font" />

                </div>
              </motion.div>
            )}
          </div>

          <div className="text-center mt-16">
            {user ?
            <Link to={createPageUrl('Dashboard')}>
                <Button size="lg" className="whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-16 px-4 py-2 w-50 bg-gray-50 text-gray-800 hover:bg-gray-100 border border-yellow-400 rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                  ACESSAR MENTORIA
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link> :

            <Link to={createPageUrl('Sales')}>
                <Button size="lg" className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-10 py-8 text-lg group">
                  QUERO ME INSCREVER
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            }
          </div>
        </div>
      </section>

      {/* Journey Hero Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800 mb-4">
              <ContentBlock
                area="journey_title" // Changed slug to area
                value={getContent("journey_title", "A Jornada de")}
                user={user}
                tag="span" className="text-4xl leading-7" />
              
               <span className="pixel-font text-gray-800">VOLTA</span>
            </h2>
            <ContentBlock
              area="journey_subtitle" // Changed slug to area
              value={getContent("journey_subtitle", "SÃO 14 AULAS COM TEORIA PROFUNDA, ÁUDIO-AULA, AULA AO VIVO E MEDITAÇÃO GUIADA EXCLUSIVA")}
              user={user}
              tag="p"
              className="pixel-font text-lg text-gray-500 mt-2" />

          </div>

          {/* Vertical Journey Path */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Road Line */}
            <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-gray-300 transform -translate-x-1/2 z-0 md:left-1/2"></div>

            <div className="space-y-12 md:space-y-6">
              {/* O Método */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="relative flex items-start md:items-center group">

                <div className="w-full pl-12 md:w-1/2 md:pl-0 md:pr-10">
                  <div className="relative p-6 shadow-xl hover:shadow-2xl transition-all duration-300 grid-background overflow-hidden rounded-lg border border-gray-200">
                    <div className="bg-gradient-to-t absolute inset-0 from-gray-50 via-gray-50/80 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-800 flex items-center justify-center text-white text-xl font-bold pixel-font">1</div>
                        <h3 className="pixel-font text-xl text-gray-800">O MÉTODO</h3>
                      </div>
                      <ContentBlock
                        area="method_description" // Changed slug to area
                        value={getContent("method_description", "Um método único, para te tornar mais consciente, alegre e saudável. É a volta para o seu centro.")}
                        user={user}
                        tag="p"
                        className="body-text text-sm text-gray-600 leading-relaxed" />

                    </div>
                  </div>
                </div>
                <div className="bg-[#ffac05] absolute left-4 top-5 md:top-auto md:left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white-800 rounded-full z-10 transition-transform group-hover:scale-125"></div>
              </motion.div>

              {/* O Despertar */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="relative flex items-start md:items-center md:justify-end group">

                <div className="w-full pl-12 md:w-1/2 md:pl-10">
                  <div className="relative p-6 shadow-xl hover:shadow-2xl transition-all duration-300 grid-background overflow-hidden rounded-lg border border-gray-200">
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-700 flex items-center justify-center text-white text-xl font-bold pixel-font">2</div>
                        <h3 className="pixel-font text-xl text-gray-800">O DESPERTAR</h3>
                      </div>
                      <ContentBlock
                        area="despertar_description" // Changed slug to area
                        value={getContent("despertar_description", "Você progride gradualmente na compreensão da meditação e começa a sentir o prazer dos seus efeitos.")}
                        user={user}
                        tag="p"
                        className="body-text text-sm text-gray-600 leading-relaxed" />

                    </div>
                  </div>
                </div>
                <div className="bg-[#ffac05] absolute left-4 top-5 md:top-auto md:left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white-700 rounded-full z-10 transition-transform group-hover:scale-125"></div>
              </motion.div>

              {/* A Prática */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="relative flex items-start md:items-center group">

                <div className="w-full pl-12 md:w-1/2 md:pl-0 md:pr-10">
                  <div className="relative p-6 shadow-xl hover:shadow-2xl transition-all duration-300 grid-background overflow-hidden rounded-lg border border-gray-200">
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-600 flex items-center justify-center text-white text-xl font-bold pixel-font">3</div>
                        <h3 className="pixel-font text-xl text-gray-800">A PRÁTICA</h3>
                      </div>
                      <ContentBlock
                        area="pratica_description" // Changed slug to area
                        value={getContent("pratica_description", "Atraverse os 7 Fundamentos da Meditação e enfrente as 3 distrações que te afastam da sua potencialidade.")}
                        user={user}
                        tag="p"
                        className="body-text text-sm text-gray-600 leading-relaxed" />

                    </div>
                  </div>
                </div>
                <div className="bg-[#ffac05] absolute left-4 top-5 md:top-auto md:left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white-600 rounded-full z-10 transition-transform group-hover:scale-125"></div>
              </motion.div>

              {/* A Transformação */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="relative flex items-start md:items-center md:justify-end group">

                <div className="w-full pl-12 md:w-1/2 md:pl-10">
                  <div className="relative p-6 shadow-xl hover:shadow-2xl transition-all duration-300 grid-background overflow-hidden rounded-lg border border-gray-200">
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-800 flex items-center justify-center text-white text-xl font-bold pixel-font">4</div>
                        <h3 className="pixel-font text-xl text-gray-800">A TRANSFORMAÇÃO</h3>
                      </div>
                      <div className="space-y-2 body-text text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <span className="font-mono">-</span>
                          <ContentBlock
                            area="transformation_stress_anxiety_text" // Changed slug to area
                            value={getContent("transformation_stress_anxiety_text", "estresse, ansiedade e sobrecarga")}
                            user={user}
                            tag="span"
                            className="" />

                        </div>
                        <div className="flex items-center gap-2 text-gray-700 font-semibold">
                          <span className="font-mono">+</span>
                          <ContentBlock
                            area="transformation_clarity_realization_text" // Changed slug to area
                            value={getContent("transformation_clarity_realization_text", "clareza e realização")}
                            user={user}
                            tag="span"
                            className="" />

                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#ffac05] absolute left-4 top-5 md:top-auto md:left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-white-800 rounded-full z-10 transition-transform group-hover:scale-125"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="bg-[#F7F7F7] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800">
              <ContentBlock
                area="offerings_title" // Changed slug to area
                value={getContent("offerings_title", "O que te espera na")}
                user={user}
                tag="span"
                className="" />
              <span className="pixel-font text-gray-800">VOLTA</span>
            </h2>
            <ContentBlock
              area="offerings_subtitle" // Changed slug to area
              value={getContent("offerings_subtitle", "UM ECOSSISTEMA COMPLETO PARA SUA TRANSFORMAÇÃO")}
              user={user}
              tag="p"
              className="pixel-font text-lg text-gray-500 mt-2" />

          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {offerings.map((item, index) =>
            <div key={item.titleSlug} className="border border-gray-300 p-8 text-center bg-white hover:bg-white-400 transition-colors relative hover:border-gray-400">
                <div className="h-20 flex items-center justify-center mb-4 text-gray-800">
                  <item.icon />
                </div>
                <h3 className="text-xl font-semibold body-text mb-2">
                  <ContentBlock
                  area={item.titleSlug} // Changed slug to area
                  value={getContent(item.titleSlug, item.defaultTitle)}
                  user={user}
                  tag="span" />

                </h3>
                <p className="text-gray-600 body-text text-sm">
                  <ContentBlock
                  area={item.descSlug} // Changed slug to area
                  value={getContent(item.descSlug, item.defaultDesc)}
                  user={user}
                  tag="span" />

                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lessons Preview */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-[#0057FF]">
              <ContentBlock
                area="lessons_title_number" // Changed slug to area
                value={getContent("lessons_title_number", "[14]")}
                user={user}
                tag="span"
                className="" />
              <span className="text-[#1A1A1A]">
                <ContentBlock
                  area="lessons_title_text" // Changed slug to area
                  value={getContent("lessons_title_text", "Aulas")}
                  user={user}
                  tag="span"
                  className="" />

              </span>
            </h2>
            <ContentBlock
              area="lessons_subtitle" // Changed slug to area
              value={getContent("lessons_subtitle", "COMECE SUA JORNADA AGORA")}
              user={user}
              tag="p" className="pixel-font text-lg text-gray-500 mt-2" />
            

          </div>
          {/* Admin link */}
          {user?.role === 'admin' &&
          <div className="text-center mb-6">
              <Link to={createPageUrl('EditFeaturedLessons')}>
                <Button variant="outline" className="rounded-none mr-2">Editar Aulas em Destaque</Button>
              </Link>
              <Link to={createPageUrl('Admin')}>
                <Button variant="outline" className="rounded-none">Ir para o Admin</Button>
              </Link>
            </div>
          }
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lessons.map((lesson, index) => {
              const isFirstLessonAndGuest = lesson.number === 1 && !user;

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="relative group cursor-pointer"
                  onClick={() => handleLessonClick(lesson)}>


                  <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl border border-gray-200 hover:border-gray-300">
                    {lesson.image_url &&
                    <div className="relative h-48 overflow-hidden">
                        <img
                        src={lesson.image_url}
                        alt={lesson.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

                        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>

                        <div className="absolute top-4 left-4">
                          <div className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-bold pixel-font">
                            #{lesson.number.toString().padStart(2, '0')}
                          </div>
                        </div>

                        {isFirstLessonAndGuest &&
                      <div className="absolute bottom-4 right-4">
                            <div className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold pixel-font animate-pulse">
                              GRÁTIS
                            </div>
                          </div>
                      }
                      </div>
                    }

                    <div className="p-6">
                      <h3 className="text-xl font-bold magazine-title text-gray-800 mb-2">
                        {lesson.title}
                      </h3>

                      {lesson.subtitle &&
                      <p className="body-text text-gray-600 mb-4 line-clamp-2">
                          {lesson.subtitle}
                        </p>
                      }

                      <div className="border-t border-gray-200 mt-4 pt-4 space-y-3 text-sm text-gray-600">
                        {isFirstLessonAndGuest ?
                        <Button className="w-full bg-amber-400 text-gray-900 hover:bg-amber-500 rounded-none pixel-font">ACESSAR AULA #01 GRÁTIS</Button> :

                        <>
                            <div className="flex items-center"><BookOpen className="w-4 h-4 mr-2" /> Teoria da Aula</div>
                            <div className="flex items-center"><PlayCircle className="w-4 h-4 mr-2" /> Player da Aula</div>
                            <div className="flex items-center"><Headphones className="w-4 h-4 mr-2" /> Meditação Guiada</div>
                          </>
                        }
                      </div>
                    </div>
                  </div>
                </motion.div>);

            })}
          </div>
          <div className="text-center mt-16">
            {user ?
            <Link to={createPageUrl('Dashboard')}>
                <Button size="lg" className="whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-16 px-4 py-2 w-50 bg-gray-50 text-gray-800 hover:bg-gray-100 border border-yellow-400 rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                  ACESSAR CONTEÚDO
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link> :

            <Link to={createPageUrl('Sales')}>
                <Button size="lg" className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-10 py-8 text-lg group">
                  QUERO ME INSCREVER
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            }
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24 bg-white grid-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800">
              <ContentBlock
                area="transformation_section_title" // Changed slug to area
                value={getContent("transformation_section_title", "A Sua Transformação")}
                user={user}
                tag="span"
                className="" />

            </h2>
            <ContentBlock
              area="transformation_section_subtitle" // Changed slug to area
              value={getContent("transformation_section_subtitle", "DO PONTO A AO PONTO B")}
              user={user}
              tag="p"
              className="pixel-font text-lg text-gray-500 mt-2" />

          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="border border-gray-400 p-10 bg-white">
              <h3 className="pixel-font text-3xl text-gray-500 mb-6">
                <ContentBlock
                  area="point_a_title" // Changed slug to area
                  value={getContent("point_a_title", "PONTO A: O que você perde")}
                  user={user}
                  tag="span"
                  className="" />

              </h3>
              <ul className="space-y-4 body-text text-xl">
                <li className="line-through">
                  <ContentBlock
                    area="reactivity_text" // Changed slug to area
                    value={getContent("reactivity_text", "Reatividade e Impulso")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li className="line-through">
                  <ContentBlock
                    area="stress_anxiety_text" // Changed slug to area
                    value={getContent("stress_anxiety_text", "Estresse e Ansiedade Crônica")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li className="line-through">
                  <ContentBlock
                    area="clouded_mind_text" // Changed slug to area
                    value={getContent("clouded_mind_text", "Mente Nublada e Confusão")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li className="line-through">
                  <ContentBlock
                    area="procrastination_text" // Changed slug to area
                    value={getContent("procrastination_text", "Procrastinação e Falta de Foco")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
              </ul>
            </div>
            <div className="p-10 border border-gray-800">
              <h3 className="pixel-font text-3xl text-gray-800 mb-6">
                <ContentBlock
                  area="point_b_title" // Changed slug to area
                  value={getContent("point_b_title", "PONTO B: O que você ganha")}
                  user={user}
                  tag="span"
                  className="" />

              </h3>
              <ul className="space-y-4 body-text text-xl text-gray-800">
                <li>
                  <ContentBlock
                    area="clarity_presence_text" // Changed slug to area
                    value={getContent("clarity_presence_text", "Clareza e Presença")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li>
                  <ContentBlock
                    area="resilience_calm_text" // Changed slug to area
                    value={getContent("resilience_calm_text", "Resiliência e Calma Interior")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li>
                  <ContentBlock
                    area="focus_flow_text" // Changed slug to area
                    value={getContent("focus_flow_text", "Foco e Estado de Flow")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
                <li>
                  <ContentBlock
                    area="leadership_purpose_text" // Changed slug to area
                    value={getContent("leadership_purpose_text", "Liderança e Propósito")}
                    user={user}
                    tag="span"
                    className="" />

                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Q&A Section - Accordion */}
      <section className="py-24 bg-[#F7F7F7] relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800">
              <ContentBlock
                area="faq_title" // Changed slug to area
                value={getContent("faq_title", "Perguntas")}
                user={user}
                tag="span"
                className="" />
              <span className="text-gray-600">
                <ContentBlock
                  area="faq_subtitle_part2" // Changed slug to area
                  value={getContent("faq_subtitle_part2", "Frequentes")}
                  user={user}
                  tag="span"
                  className="" />

              </span>
            </h2>
            <ContentBlock
              area="faq_description" // Changed slug to area
              value={getContent("faq_description", "TIRE TODAS AS SUAS DÚVIDAS")}
              user={user}
              tag="p"
              className="pixel-font text-lg text-gray-500 mt-2" />

          </div>
          {user?.role === 'admin' &&
          <div className="text-center mt-2 mb-8">
              <Link to={createPageUrl('EditQnA?isNew=true')}>
                <Button variant="outline" className="rounded-none mr-2">Nova Pergunta</Button>
              </Link>
              <Link to={createPageUrl('Admin')}>
                <Button variant="outline" className="rounded-none">Gerenciar Q&A</Button>
              </Link>
            </div>
          }

          <div className="max-w-4xl mx-auto space-y-4">
            {qnaItems.map((item, index) =>
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group">

                <div className="absolute inset-0 grid-background opacity-40"></div>
                <div className="relative bg-white border border-gray-300 hover:border-gray-400 transition-all duration-300">
                  <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full p-8 text-left flex justify-between items-center hover:bg-gray-50">

                    <h3 className="text-xl font-bold magazine-title text-gray-800 pr-8">
                      {item.question}
                    </h3>
                    <ChevronDown
                    className={`w-6 h-6 text-gray-600 transition-transform duration-200 ${
                    openQuestion === index ? 'transform rotate-180' : ''}`
                    } />

                  </button>

                  {openQuestion === index &&
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-200 bg-gray-50">

                      <p className="body-text text-lg text-gray-700 leading-relaxed p-8 pt-6">
                        {item.answer}
                      </p>
                    </motion.div>
                }
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#F7F7F7] text-center my-6 py-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContentBlock
            area="final_cta_title" // Changed slug to area
            value={getContent("final_cta_title", "Domine a meditação e dê um salto quântico na sua vida.")}
            user={user}
            tag="h2" className="text-3xl mb-6 font-bold md:text-7xl magazine-title" />


          {user ?
          <Link to={createPageUrl('Dashboard')}>
              <Button size="lg" className="whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-16 px-4 py-2 w-50 bg-gray-50 text-gray-800 hover:bg-gray-100 border border-yellow-400 rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                IR PARA A MENTORIA
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link> :

          <Link to={createPageUrl('Sales')}>
              <Button size="lg" className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-10 py-8 text-lg group mt-8">
                QUERO ME INSCREVER
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          }
        </div>
      </section>
    </div>);

}