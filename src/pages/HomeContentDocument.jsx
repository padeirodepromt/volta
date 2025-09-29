import React, { useState, useEffect } from 'react';
import { ContentBlock } from '@/api/entities';
import { QnA } from '@/api/entities';
import { User } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Copy, Loader2, ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const sectionTitles = {
  hero: "Seção Principal (Hero)",
  about: "Sobre Mim",
  volta: "Como Funciona a Mentoria (VOLTA)",
  journey: "A Jornada VOLTA (Timeline Vertical)",
  offerings: "O Que Te Espera (Ecossistema)",
  lessons: "Prévia das Aulas",
  transformation: "Sua Transformação (Ponto A/B)",
  faq: "Perguntas Frequentes (FAQ)",
  final_cta: "Chamada Final para Ação (CTA)"
};

const contentMap = {
  // Hero
  hero_subtitle: { section: "hero", label: "Subtítulo (pixel font)", defaultValue: "volta o foco, volta para si." },
  hero_title: { section: "hero", label: "Título Principal", defaultValue: "Meditação para uma vida com alta performance e significado." },
  hero_description: { section: "hero", label: "Descrição", defaultValue: "Em 2 meses você vai encontrar o seu oásis de clareza, foco e realização, através do método único da volta, que une espiritualidade e alta performance de forma prática e efetiva." },
  
  // About
  about_me_subtitle: { section: "about", label: "Subtítulo (SOBRE MIM)", defaultValue: "SOBRE MIM" },
  about_me_title: { section: "about", label: "Título", defaultValue: "A vida exige pausa para existir. assim como a mente" },
  about_me_paragraph1: { section: "about", label: "Parágrafo 1", defaultValue: "A meditação não só mudou a minha vida. De alguma forma, foi ela que a iniciou de verdade..." },
  about_me_paragraph2: { section: "about", label: "Parágrafo 2", defaultValue: "Estou extremamente animado e grato de ter você comigo. Prepare-se!" },
  about_me_experience: { section: "about", label: "Texto de Experiência", defaultValue: "+20 ANOS DE PRÁTICA" },

  // Volta
  volta_title: { section: "volta", label: "Título (VOLTA)", defaultValue: "VOLTA" },
  volta_subtitle: { section: "volta", label: "Subtítulo", defaultValue: "COMO FUNCIONA A MENTORIA QUE VAI IMPLEMENTAR A MEDITAÇÃO NA TUA VIDA" },
  volta_item1_desc: { section: "volta", label: "Item 1", defaultValue: "2 MESES DE MENTORIA..." },
  volta_item2_desc: { section: "volta", label: "Item 2", defaultValue: "PREPARAÇÃO ANTES DOS ENCONTROS..." },
  volta_item3_desc: { section: "volta", label: "Item 3", defaultValue: "8 ENCONTROS AO VIVO COMIGO..." },
  volta_item4_desc: { section: "volta", label: "Item 4", defaultValue: "GRUPO DE SUPORTE ATIVO..." },

  // Journey
  journey_title: { section: "journey", label: "Título (A Jornada de)", defaultValue: "A Jornada de" },
  journey_subtitle: { section: "journey", label: "Subtítulo", defaultValue: "SÃO 14 AULAS COM TEORIA PROFUNDA, ÁUDIO-AULA, AULA AO VIVO E MEDITAÇÃO GUIADA EXCLUSIVA" },
  method_description: { section: "journey", label: "Fase 1: O Método", defaultValue: "Um método único, para te tornar mais consciente, alegre e saudável. É a volta para o seu centro." },
  despertar_description: { section: "journey", label: "Fase 2: O Despertar", defaultValue: "Você progride gradualmente na compreensão da meditação e começa a sentir o prazer dos seus efeitos." },
  pratica_description: { section: "journey", label: "Fase 3: A Prática", defaultValue: "Atraverse os 7 Fundamentos da Meditação e enfrente as 3 distrações que te afastam da sua potencialidade." },
  transformation_stress_anxiety_text: { section: "journey", label: "Fase 4: Transformação (-)", defaultValue: "estresse, ansiedade e sobrecarga" },
  transformation_clarity_realization_text: { section: "journey", label: "Fase 4: Transformação (+)", defaultValue: "clareza e realização" },

  // Offerings
  offerings_title: { section: "offerings", label: "Título", defaultValue: "O que te espera na" },
  offerings_subtitle: { section: "offerings", label: "Subtítulo", defaultValue: "UM ECOSSISTEMA COMPLETO PARA SUA TRANSFORMAÇÃO" },
  offering_aulas_title: { section: "offerings", label: "Oferta 1 Título", defaultValue: "[14] Aulas Profundas" },
  offering_aulas_desc: { section: "offerings", label: "Oferta 1 Descrição", defaultValue: "Conteúdo denso para uma transformação real." },
  offering_zoom_title: { section: "offerings", label: "Oferta 2 Título", defaultValue: "[8] Aulas ao Vivo" },
  offering_zoom_desc: { section: "offerings", label: "Oferta 2 Descrição", defaultValue: "Encontros comigo via Google Meet para aprofundar, tirar dúvidas e praticar junto." },
  offering_audio_title: { section: "offerings", label: "Oferta 3 Título", defaultValue: "Áudio-Aulas" },
  offering_audio_desc: { section: "offerings", label: "Oferta 3 Descrição", defaultValue: "Aprenda e pratique onde estiver, no seu ritmo." },
  offering_meditacao_title: { section: "offerings", label: "Oferta 4 Título", defaultValue: "Meditações Exclusivas" },
  offering_meditacao_desc: { section: "offerings", label: "Oferta 4 Descrição", defaultValue: "Práticas guiadas para reprogramar sua mente e criar o hábito de meditar." },
  offering_suporte_title: { section: "offerings", label: "Oferta 5 Título", defaultValue: "Suporte Individual" },
  offering_suporte_desc: { section: "offerings", label: "Oferta 5 Descrição", defaultValue: "Contato direto comigo para te guiar em sua jornada." },
  
  // Lessons
  lessons_title_number: { section: "lessons", label: "Título (Número)", defaultValue: "[14]" },
  lessons_title_text: { section: "lessons", label: "Título (Texto)", defaultValue: "Aulas" },
  lessons_subtitle: { section: "lessons", label: "Subtítulo", defaultValue: "COMECE SUA JORNADA AGORA" },

  // Transformation A/B
  transformation_section_title: { section: "transformation", label: "Título", defaultValue: "A Sua Transformação" },
  transformation_section_subtitle: { section: "transformation", label: "Subtítulo", defaultValue: "DO PONTO A AO PONTO B" },
  point_a_title: { section: "transformation", label: "Ponto A Título", defaultValue: "PONTO A: O que você perde" },
  reactivity_text: { section: "transformation", label: "Ponto A Item 1", defaultValue: "Reatividade e Impulso" },
  stress_anxiety_text: { section: "transformation", label: "Ponto A Item 2", defaultValue: "Estresse e Ansiedade Crônica" },
  clouded_mind_text: { section: "transformation", label: "Ponto A Item 3", defaultValue: "Mente Nublada e Confusão" },
  procrastination_text: { section: "transformation", label: "Ponto A Item 4", defaultValue: "Procrastinação e Falta de Foco" },
  point_b_title: { section: "transformation", label: "Ponto B Título", defaultValue: "PONTO B: O que você ganha" },
  clarity_presence_text: { section: "transformation", label: "Ponto B Item 1", defaultValue: "Clareza e Presença" },
  resilience_calm_text: { section: "transformation", label: "Ponto B Item 2", defaultValue: "Resiliência e Calma Interior" },
  focus_flow_text: { section: "transformation", label: "Ponto B Item 3", defaultValue: "Foco e Estado de Flow" },
  leadership_purpose_text: { section: "transformation", label: "Ponto B Item 4", defaultValue: "Liderança e Propósito" },

  // FAQ
  faq_title: { section: "faq", label: "Título (Perguntas)", defaultValue: "Perguntas" },
  faq_subtitle_part2: { section: "faq", label: "Título (Frequentes)", defaultValue: "Frequentes" },
  faq_description: { section: "faq", label: "Descrição", defaultValue: "TIRE TODAS AS SUAS DÚVIDAS" },

  // Final CTA
  final_cta_title: { section: "final_cta", label: "Título CTA Final", defaultValue: "Domine a meditação e dê um salto quântico na sua vida." },
};

const ContentItem = ({ label, value }) => (
  <div className="mb-4">
    <h3 className="text-sm font-semibold text-gray-500 pixel-font mb-1">{label}</h3>
    <p className="body-text text-gray-800 bg-gray-50 p-3 rounded-md">{value}</p>
  </div>
);

export default function HomeContentDocument() {
  const [content, setContent] = useState({});
  const [qnaContent, setQnaContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        await User.me(); // Admin check
        const blocks = await ContentBlock.filter({ page: 'Home' });
        const qna = await QnA.list('position');
        
        const contentData = {};
        for (const key in contentMap) {
          const block = blocks.find(b => b.area === key);
          contentData[key] = block ? block.content : contentMap[key].defaultValue;
        }
        
        setContent(contentData);
        setQnaContent(qna);

      } catch (error) {
        navigate(createPageUrl('Home'));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [navigate]);

  const copyAllToClipboard = () => {
    let fullText = "";

    for (const sectionKey in sectionTitles) {
      fullText += `--- ${sectionTitles[sectionKey].toUpperCase()} ---\n\n`;
      
      Object.keys(contentMap).forEach(key => {
        if (contentMap[key].section === sectionKey) {
          fullText += `${contentMap[key].label}:\n${content[key] || contentMap[key].defaultValue}\n\n`;
        }
      });

      if (sectionKey === 'faq') {
        qnaContent.forEach(item => {
          fullText += `Pergunta FAQ:\n${item.question}\n\n`;
          fullText += `Resposta FAQ:\n${item.answer}\n\n`;
        });
      }
    }

    navigator.clipboard.writeText(fullText);
    alert('Todo o conteúdo da Home foi copiado para a área de transferência!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Loader2 className="w-12 h-12 animate-spin text-gray-600" />
      </div>
    );
  }

  return (
    <div className="bg-[#F7F7F7] py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="sticky top-0 bg-[#F7F7F7] py-4 z-10 border-b mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold magazine-title text-[#1A1A1A]">Documento de Conteúdo: Home</h1>
              <p className="body-text text-gray-600">Todo o texto da sua página principal em um só lugar.</p>
            </div>
            <div className="flex gap-2">
                <Link to={createPageUrl('Admin')}>
                    <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2"/>Voltar ao Admin</Button>
                </Link>
                <Button onClick={copyAllToClipboard} className="bg-[#1A1A1A] hover:bg-gray-800 text-white">
                  <Copy className="w-4 h-4 mr-2" /> Copiar Tudo
                </Button>
            </div>
          </div>
        </div>
        
        <div className="space-y-12">
          {Object.entries(sectionTitles).map(([key, title]) => (
            <div key={key} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold magazine-title mb-6 pb-2 border-b">{title}</h2>
              <div className="space-y-4">
                {Object.entries(contentMap)
                  .filter(([, value]) => value.section === key)
                  .map(([contentKey, contentValue]) => (
                    <ContentItem 
                      key={contentKey}
                      label={contentValue.label}
                      value={content[contentKey] || contentValue.defaultValue} 
                    />
                  ))
                }
                {key === 'faq' && qnaContent.map(item => (
                  <div key={item.id}>
                    <ContentItem label="Pergunta FAQ" value={item.question} />
                    <ContentItem label="Resposta FAQ" value={item.answer} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}