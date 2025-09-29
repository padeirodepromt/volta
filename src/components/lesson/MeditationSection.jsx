import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

const TimeIcon = () =>
<div className="w-4 h-4 border-[1.5px] border-current rounded-full flex items-center justify-center relative">
      <div className="absolute w-[1px] h-1 bg-current top-[4px] left-1/2 -translate-x-1/2" />
      <div className="absolute w-0.5 h-[1px] bg-current top-1/2 left-[6px] -translate-y-1/2" />
    </div>;


export default function MeditationSection({ objective, script, audioUrl, duration }) {
  const [isPlayerVisible, setPlayerVisible] = useState(false);

  return (
    <section className="py-20 bg-gray-50 grid-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {!isPlayerVisible &&
        <Button
          size="lg"
          onClick={() => setPlayerVisible(true)} className="bg-[#FFC700] text-stone-600 mb-8 px-8 py-6 text-lg font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-11 hover:bg-yellow-400 rounded-full body-text shadow-lg hover:shadow-xl transition-all">


                <Play className="w-5 h-5 mr-3" />
                Iniciar Meditação
            </Button>
        }

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12 text-left">
            <h2 className="text-3xl font-bold magazine-title text-gray-800 mb-8">
                Meditação Guiada
            </h2>

            {objective &&
          <div className="mb-8">
                <h3 className="pixel-font text-lg text-gray-500 mb-2">OBJETIVO:</h3>
                <p className="body-text text-gray-700 leading-relaxed">
                  {objective}
                </p>
              </div>
          }
            
            {script &&
          <div className="mb-8">
                <h3 className="pixel-font text-lg text-gray-500 mb-2">ROTEIRO:</h3>
                <div className="body-text text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {script}
                </div>
              </div>
          }
            
            {duration > 0 &&
          <div className="flex items-center gap-2 body-text text-gray-600 mb-8">
                    <TimeIcon />
                    <span>Duração: {duration} min</span>
                </div>
          }

            {isPlayerVisible &&
          <AudioPlayer audioUrl={audioUrl} />
          }
        </div>

      </div>
    </section>);

}