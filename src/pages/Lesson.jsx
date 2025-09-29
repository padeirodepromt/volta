
import React from 'react';
import { User } from '@/api/entities';
import { Lesson } from '@/api/entities';
import { StudentProgress } from '@/api/entities';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';
import TheorySection from '../components/lesson/TheorySection';
import MeditationSection from '../components/lesson/MeditationSection';
import ConceptsSection from '../components/lesson/ConceptsSection';
import TheoryAudioPlayer from '../components/lesson/TheoryAudioPlayer';
// LeadCapturePopup não é mais necessário aqui

export default function LessonPage() {
  const [user, setUser] = React.useState(null);
  const [lesson, setLesson] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [isCompleted, setIsCompleted] = React.useState(false);
  const [isGuest, setIsGuest] = React.useState(false); // Novo estado para controlar acesso de convidado
  const navigate = useNavigate();

  const urlParams = new URLSearchParams(window.location.search);
  // Using radix 10 and fallback to 1 for the first lesson if param is missing
  const lessonNumber = parseInt(urlParams.get('number'), 10) || 1;

  // Ícones personalizados com o estilo do site
  const TimeIcon = () => (
    <div className="w-5 h-5 border-[1.5px] border-current rounded-full flex items-center justify-center relative">
      <div className="absolute w-[1px] h-1.5 bg-current top-[6px] left-1/2 -translate-x-1/2" />
      <div className="absolute w-1 h-[1px] bg-current top-1/2 left-[8px] -translate-y-1/2" />
    </div>
  );

  const ContentTypeIcon = () => (
    <div className="w-5 h-5 relative flex items-center justify-center">
      <div className="w-[15px] h-[1.5px] bg-current" />
      <div className="absolute w-[1.5px] h-[15px] bg-current" />
    </div>
  );

  React.useEffect(() => {
    const loadData = async () => {
      // Scroll para o topo quando carregar a aula
      window.scrollTo(0, 0);
      
      setLoading(true);
      try {
        // Tenta carregar o usuário logado
        const currentUser = await User.me();
        setUser(currentUser);
        setIsGuest(false);

        // Load newest version of this lesson number
        const matches = await Lesson.filter({ number: lessonNumber }, '-updated_date');
        if (!matches || matches.length === 0) {
          navigate(createPageUrl('Dashboard'));
          return;
        }
        // Prefer canonical record, then visible record; else fallback to newest
        const chosen = matches.find(l => l.is_canonical) || matches.find(l => l.is_visible !== false) || matches[0];
        setLesson(chosen);

        const progress = await StudentProgress.filter({
          user_email: currentUser.email,
          lesson_number: lessonNumber
        });
        setIsCompleted(progress.length > 0);

      } catch (error) {
        // Se não há usuário logado, verifica o acesso de convidado para a Aula 1
        setUser(null);
        if (lessonNumber === 1) {
          const guestAccess = localStorage.getItem('volta-lesson-1-access');
          if (guestAccess === 'granted') {
            setIsGuest(true);
            const matches = await Lesson.filter({ number: 1 }, '-updated_date');
            if (matches.length > 0) {
              const chosen = matches.find(l => l.is_canonical) || matches.find(l => l.is_visible !== false) || matches[0];
              setLesson(chosen); // Load lesson 1 data
            } else {
              // Aula 1 não encontrada, mesmo para convidado
              navigate(createPageUrl('Home')); // Redirect to home if lesson 1 data is missing
            }
          } else {
            // Sem passe de convidado, redireciona para a página de inscrição
            navigate(createPageUrl('Ponte')); // 'Ponte' is the new target for lead capture/signup
          }
        } else {
          // Não é a aula 1 e não está logado, redireciona para a página de vendas
          navigate(createPageUrl('Sales'));
        }
      } finally {
        setLoading(false);
      }
    };

    // Only load if lessonNumber is valid, which is ensured by the || 1 fallback now
    if (lessonNumber) {
      loadData();
    }
  }, [lessonNumber, navigate]);

  const handleCompleteLesson = async () => {
    if (!user || !lesson || isCompleted) return;

    try {
      await StudentProgress.create({
        user_email: user.email,
        lesson_number: lesson.number,
        completed_at: new Date().toISOString(),
      });
      setIsCompleted(true);
      alert("Aula concluída com sucesso! Redirecionando para o painel.");
      navigate(createPageUrl('Dashboard'));
    } catch (error) {
      console.error('Erro ao marcar aula como concluída:', error);
      alert("Não foi possível marcar a aula como concluída. Tente novamente.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="pixel-font text-2xl text-gray-800 animate-pulse">CARREGANDO AULA...</div>
      </div>
    );
  }

  if (!lesson) {
    // This case might be hit if lesson 1 is not found or other errors
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-center">
        <div>
            <h2 className="text-4xl magazine-title text-gray-800 mb-4">Aula não encontrada ou indisponível</h2>
            <Link to={createPageUrl('Home')}>
              <Button className="bg-gray-800 text-white hover:bg-gray-700 rounded-none">
                Voltar à Home
              </Button>
            </Link>
        </div>
      </div>
    );
  }
  
  // A lógica do LeadCapturePopup foi removida daqui

  return (
    <div className="bg-gray-50 grid-background">
      {/* Header */}
      <header className="py-16 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${lesson.image_url})` }}>
        </div>
         <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent"></div>
         <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-300"></div>
        <div className="relative z-10">
            <p className="pixel-font text-gray-600 text-xl">AULA #{lesson.number.toString().padStart(2, '0')}</p>
            <h1 className="text-4xl md:text-6xl font-bold magazine-title text-gray-800 mt-2">
              {lesson.title}
            </h1>
            {lesson.subtitle &&
          <blockquote className="text-xl md:text-2xl body-text text-gray-600 mt-4 max-w-3xl mx-auto">
                "{lesson.subtitle}"
              </blockquote>
          }
          <div className="mt-8 flex justify-center items-center gap-8 body-text text-gray-600">
            {lesson.duration_minutes > 0 && (
              <div className="flex items-center gap-2">
                <TimeIcon />
                <span>{lesson.duration_minutes} min</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <ContentTypeIcon />
              <span>Teoria + Prática</span>
            </div>
          </div>
        </div>
      </header>

      {lesson.image_url &&
      <div className="my-8">
          <img
          src={lesson.image_url}
          alt={`Imagem da aula: ${lesson.title}`} className="mx-auto w-full h-80 object-cover rounded-2xl shadow-xl border border-gray-200 sm:px-6 lg:px-1 max-w-4xl" />
        </div>
      }

      <TheoryAudioPlayer audioUrl={lesson.theory_audio_url} />

      <TheorySection theory={lesson.theory} />

      <ConceptsSection concepts={lesson.concepts} />

      <MeditationSection
        objective={lesson.meditation_objective}
        script={lesson.meditation_script}
        audioUrl={lesson.audio_url}
        duration={lesson.meditation_duration_minutes}
      />


      {/* Completion & Navigation Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t-2 border-dashed border-gray-300 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
             <Link to={user ? createPageUrl('Dashboard') : createPageUrl('Home')}>
                <Button variant="outline" className="rounded-none border-gray-800 hover:bg-gray-800 hover:text-white">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {user ? 'VOLTAR AO DASHBOARD' : 'VOLTAR À HOME'}
                </Button>
             </Link>

             {user ? (
                !isCompleted ? (
                <Button
                  size="lg"
                  onClick={handleCompleteLesson}
                  className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-10 py-8 text-lg group pixel-font">
                        MARCAR COMO CONCLUÍDA
                        <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
                    </Button>
                ) : (
                <div className="inline-flex items-center gap-2 text-lg font-semibold text-green-600 bg-green-50 border border-green-200 px-6 py-3 rounded-lg">
                      <CheckCircle className="w-6 h-6" />
                      <span>AULA CONCLUÍDA</span>
                    </div>
                )
             ) : (
                 <Link to={createPageUrl('Sales')}>
                    <Button size="lg" className="bg-amber-400 text-gray-900 hover:bg-amber-500 rounded-none px-8 py-6 text-lg pixel-font">
                        QUERO ACESSAR TODAS AS AULAS
                    </Button>
                </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
