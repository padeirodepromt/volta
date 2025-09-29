import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ShieldCheck, UserCheck, Handshake, Award } from 'lucide-react';

export default function GarantiaPage() {
  return (
    <div className="bg-[#F7F7F7] py-20 sm:py-28 grid-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-amber-400"></div>
          <div className="text-center mb-10">
            <ShieldCheck className="w-16 h-16 text-amber-500 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A] mb-4">
              A Nossa Garantia de Compromisso Mútuo: A Travessia VOLTA
            </h1>
          </div>
          
          <p className="body-text text-lg text-gray-700 leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            A minha confiança na transformação que a VOLTA proporciona é absoluta, porque esta é a jornada que eu mesmo vivi. Por isso, quero que a sua decisão de entrar seja leve e segura. O risco é todo meu.
          </p>

          <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-8 mb-12 text-center">
            <p className="body-text text-gray-800 leading-relaxed">
              Funciona assim: se você mergulhar de cabeça na mentoria, participar ativamente dos nossos encontros, realizar as práticas essenciais e, ao final da nossa jornada juntos, sentir honestamente que não deu um passo transformador em direção a uma vida com mais clareza e potencialidade, <strong>eu devolvo 100% do seu investimento.</strong>
            </p>
            <p className="pixel-font text-gray-600 mt-4 text-sm">
              A única condição é o seu compromisso total com o seu próprio processo. Porque isto não é um produto que se consome, é uma realidade que co-criamos juntos.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="text-lg body-text text-blue-700 hover:no-underline justify-center">
                  [+] Como funciona o nosso Compromisso Mútuo na prática?
                </AccordionTrigger>
                <AccordionContent className="pt-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-8">
                    <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A] mb-6">
                      Os Pilares do Seu Sucesso na VOLTA
                    </h2>
                    <p className="body-text text-gray-600 mb-8">
                      A nossa garantia foi desenhada para garantir que você tenha a maior transformação possível. Para isso, o nosso acordo de compromisso mútuo se baseia em três pilares essenciais da sua jornada:
                    </p>
                    <ol className="space-y-8">
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <UserCheck className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold body-text text-lg text-gray-800">1. Presença e Mergulho</h3>
                          <p className="body-text text-gray-600 mt-1">
                            A transformação acontece na partilha e na prática conjunta. O seu compromisso é estar presente em, no mínimo, <strong>80% dos nossos encontros ao vivo</strong>. A sua presença é a matéria-prima.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                           <Award className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold body-text text-lg text-gray-800">2. A Prática no Mundo Real</h3>
                          <p className="body-text text-gray-600 mt-1">
                            A clareza nasce do hábito. O seu compromisso é <strong>realizar as práticas-chave de meditação</strong> e os exercícios de reflexão propostos entre os encontros. A sua transformação acontece aqui.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <Handshake className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold body-text text-lg text-gray-800">3. O Diálogo Aberto e Honesto</h3>
                          <p className="body-text text-gray-600 mt-1">
                            A sua jornada é única. Se, após ter mergulhado na presença e na prática, você sentir que a VOLTA não é a sua travessia, o nosso compromisso final é ter um <strong>diálogo de 15 minutos</strong> ao final do processo, para que eu possa ouvir a sua experiência e aprender consigo.
                          </p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          
          <div className="border-t border-dashed border-gray-300 mt-12 pt-8 text-center">
            <p className="body-text text-gray-800 leading-relaxed max-w-2xl mx-auto">
              Este é o nosso acordo. Eu comprometo-me 100% com a sua transformação. Se você se comprometer 100% com o seu processo, o seu investimento está totalmente seguro.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}