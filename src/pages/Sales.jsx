
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, BrainCircuit, Zap, Shield } from 'lucide-react';
import useContentBlock from "@/components/cms/useContentBlock";

const IconAula = () => <div className="w-12 h-12 border-2 border-current flex items-center justify-center"><div className="w-3 h-3 bg-current" /></div>;
const IconZoom = () => <div className="w-12 h-12 border-2 border-current flex items-center justify-center"><div className="w-6 h-6 border-2 border-current" /></div>;
const IconAudio = () => <div className="w-12 h-12 border-2 border-current rounded-full flex items-center justify-center"><div className="w-1 h-4 bg-current rounded-full animate-pulse" /></div>;
const IconSuporte = () => <div className="w-16 h-16 flex items-center justify-center"><div className="pixel-font text-5xl text-current">?</div></div>;
const IconMeditacao = () => <div className="w-16 h-16 flex items-center justify-center relative"><div className="w-10 h-10 rounded-full border-2 border-current" /><div className="absolute w-2.5 h-2.5 bg-current rounded-full" /></div>;

// Helper component to keep Hooks rules intact
function OfferingCard({ item }) {
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "");
  const editableDesc = useContentBlock("Sales", `offerings.${slug}.desc`, item.desc);

  return (
    <div className="border border-gray-300 p-8 text-center bg-white hover:bg-yellow-50 transition-colors relative hover:border-gray-400">
      <div className="h-20 flex items-center justify-center mb-4 text-gray-800">
        <item.icon />
      </div>
      <h3 className="text-xl font-semibold body-text mb-2">{item.title}</h3>
      <p className="text-gray-600 body-text text-sm">{editableDesc}</p>
    </div>);

}

export default function SalesPage() {
  const offerings = [
  { icon: IconAula, title: "[14] Aulas Profundas", desc: "Conteúdo denso para uma transformação real." },
  { icon: IconZoom, title: "Aulas ao Vivo", desc: "São 8 Encontros comigo, via Zoom, para aprofundar e tirar dúvidas." },
  { icon: IconAudio, title: "Áudio-Aulas", desc: "Aprenda e pratique onde estiver, no seu ritmo." },
  { icon: IconMeditacao, title: "Meditações Exclusivas", desc: "Práticas guiadas para reprogramar sua mente." },
  { icon: IconSuporte, title: "Suporte Individual", desc: "Contato direto para te guiar em sua jornada." }];

  return (
    <div className="bg-[#F7F7F7]">
            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center py-20 grid-background">
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold magazine-title text-[#1A1A1A] mb-6 leading-tight">A alta performance que você busca não está no esforço. Está no silêncio.

          </h1>
                    <p className="text-xl md:text-2xl body-text text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto">Em 2 meses você ganha mais foco, clareza e realização. A minha mentoria Volta é a união  entre espiritualidade e alta performance.

          </p>
                    <Link to={createPageUrl('Payment')}>
                        <Button size="lg" className="bg-[#FFC700] text-gray-900 hover:bg-yellow-400 rounded-none px-10 py-8 text-lg group pixel-font">
                            GARANTIR MEU ACESSO
                            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Offerings Section */}
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold magazine-title text-gray-800">O que você recebe na <span className="pixel-font text-gray-800">VOLTA</span></h2>
                        <p className="pixel-font text-lg text-gray-500 mt-2">UM ECOSSISTEMA COMPLETO PARA SUA TRANSFORMAÇÃO</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {offerings.map((item) => <OfferingCard key={item.title} item={item} />)}
                    </div>
                </div>
            </section>
            
            {/* Final CTA */}
            <section className="py-24 bg-[#F7F7F7] text-center grid-background">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl mb-6 font-bold md:text-5x1 magazine-title">Pronto para dar um salto quântico na sua vida?

          </h2>
                    <p className="body-text text-xl text-gray-600 max-w-2xl mx-auto">
                        Junte-se a centenas de pessoas que transformaram suas vidas através da meditação consciente.
                    </p>
                    <Link to={createPageUrl('Payment')}>
                        <Button size="lg" className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-10 py-8 text-lg group mt-8 pixel-font">
                            QUERO INICIAR MINHA JORNADA
                            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </section>
        </div>);

}