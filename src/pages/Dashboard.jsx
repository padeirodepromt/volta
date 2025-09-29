
import React from 'react';
import { User } from '@/api/entities';
import { Lesson } from '@/api/entities';
import { StudentProgress } from '@/api/entities';
import { SupportMaterial } from '@/api/entities';
import { CourseCalendarEvent } from '@/api/entities';
import { ReleaseSettings } from '@/api/entities';
import { UserAccess } from '@/api/entities'; // Nova entidade
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Award } from 'lucide-react';
import { CalendarDays, List, LayoutGrid } from 'lucide-react'; // New icons for toggle

// Ícones Personalizados
const IconCheckCircle = () => <div className="w-6 h-6 flex items-center justify-center relative"><div className="w-full h-full rounded-full border-2 border-current"></div><div className="w-2 h-3 border-r-2 border-b-2 border-current transform rotate-45 -translate-y-px"></div></div>;
const IconClock = () => <div className="w-6 h-6 flex items-center justify-center relative"><div className="w-full h-full rounded-full border-2 border-current"></div><div className="w-[2px] h-2 bg-current absolute top-[7px] left/2 -translate-x-1/2"></div><div className="w-2 h-[2px] bg-current absolute top-1/2 left-[11px] -translate-y-1/2"></div></div>;
const IconBookOpen = () => <div className="w-6 h-6 flex items-center justify-center relative"><div className="w-full h-[2px] bg-current absolute bottom-1"></div><div className="w-5 h-4 border-2 border-b-0 border-current rounded-t-sm"></div></div>;
const IconPlay = () => <div style={{width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: '9px solid currentColor', marginLeft: '2px' }} />;
const IconLock = () => <div className="w-5 h-5 relative"><div className="absolute bottom-0 left-0 w-full h-3 rounded-sm border-2 border-current"></div><div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-t-full border-t-2 border-l-2 border-r-2 border-current"></div></div>;


export default function Dashboard() {
  const [user, setUser] = React.useState(null);
  const [lessons, setLessons] = React.useState([]);
  const [progress, setProgress] = React.useState([]);
  const [materials, setMaterials] = React.useState([]);
  const [events, setEvents] = React.useState([]);
  const [liveSessions, setLiveSessions] = React.useState([]);
  const [releaseSettings, setReleaseSettings] = React.useState(null); // New state
  const [userAccess, setUserAccess] = React.useState(null); // Novo state
  const [viewMode, setViewMode] = React.useState('grid'); // 'grid' | 'list'
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadData();
  }, []);

  // Helper to determine if user has admin/full access
  const isAdmin = (email) => {
    // This should be dynamically managed, e.g., from user roles fetched from backend.
    // For now, using a placeholder check. Replace with actual logic.
    const adminEmails = ['your_admin_email@example.com']; // Placeholder admin email(s)
    return email && adminEmails.includes(email);
  };

  // Helper to pick a lesson by number from the loaded lessons
  const pickLesson = (lessonNumber) => {
    return lessons.find(l => l.number === lessonNumber);
  };

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      // NOVO: Verificar tipo de acesso do usuário
      const accessRecords = await UserAccess.filter({ user_email: currentUser.email });
      const access = accessRecords.length > 0 ? accessRecords[0] : null;
      setUserAccess(access);

      // New: Fetch Release Settings
      const rs = await ReleaseSettings.list('-created_date', 1);
      setReleaseSettings(rs && rs.length > 0 ? rs[0] : { mode: 'automatic', course_start_date: '', full_access_emails: [] });

      const allLessons = await Lesson.list('number');
      
      // NOVO: Filtrar aulas baseado no tipo de acesso
      let filteredLessons = allLessons;
      if (access && access.access_type === 'aula_inaugural') {
        // Usuários da Aula Inaugural só veem a Aula 1
        filteredLessons = allLessons.filter(lesson => lesson.number === 1);
      }
      setLessons(filteredLessons);

      const userProgress = await StudentProgress.filter({ user_email: currentUser.email }, '-lesson_number');
      setProgress(userProgress);

      // Fetch support materials (replace old Material)
      const allMaterials = await SupportMaterial.list('lesson_number');
      
      // NOVO: Filtrar materiais baseado no acesso
      let filteredMaterials = allMaterials;
      if (access && access.access_type === 'aula_inaugural') {
        // Usuários da Aula Inaugural só veem materiais da Aula 1
        filteredMaterials = allMaterials.filter(material => material.lesson_number === 1);
      }
      setMaterials(filteredMaterials);

      // Fetch events (replace old LiveSession)
      const allEvents = await CourseCalendarEvent.list('start_datetime');
      setEvents(allEvents);

      // Build upcoming live sessions from events
      const futureLive = allEvents
        .filter(e => e.is_live)
        .filter(e => new Date(e.start_datetime) > new Date())
        .sort((a, b) => new Date(a.start_datetime) - new Date(b.start_datetime));
      setLiveSessions(futureLive);

    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      User.loginWithRedirect(window.location.href);
    } finally {
      setLoading(false);
    }
  };

  // New: Memoized check for full access users
  const fullAccess = React.useMemo(() => {
    // Admin sempre tem acesso completo
    if (user?.role === 'admin') return true;
    
    // Usuários com acesso à mentoria completa
    if (userAccess && userAccess.access_type === 'mentoria_completa') return true;
    
    // Emails na lista de acesso completo
    const emails = releaseSettings?.full_access_emails || [];
    return user?.email && emails.includes(user.email);
  }, [releaseSettings, user, userAccess]);

  // Determine nextLive for the banner based on proximity
  const nextLive = React.useMemo(() => {
    if (!liveSessions || liveSessions.length === 0) return null;

    const now = new Date();
    // The first session in liveSessions is the most imminent future session due to sorting.
    const firstSession = liveSessions[0];
    const startTime = new Date(firstSession.start_datetime);

    // Consider a session "imminent" for the banner if it starts within the next 2 hours.
    const TWOHOURS_MS = 2 * 60 * 60 * 1000;

    if (startTime.getTime() - now.getTime() <= TWOHOURS_MS) {
      return firstSession;
    }

    return null; // No session is imminent enough for the banner
  }, [liveSessions]);


  const getCompletedLessons = () => {
    return progress.map((p) => p.lesson_number);
  };

  // Adjusted to consider only visible lessons and find the next *sequential* one
  const getNextAvailableLesson = () => {
    const visibleLessons = lessons.filter(l => l.is_visible);
    const numbers = visibleLessons.map(l => l.number);
    if (numbers.length === 0) return null;
    const completed = getCompletedLessons();
    const sortedNumbers = [...new Set(numbers)].sort((a, b) => a - b);
    // Find the first lesson number that is visible and not completed
    for (const n of sortedNumbers) {
      if (!completed.includes(n)) {
        return n;
      }
    }
    return null; // All visible lessons are completed
  };

  // Check availability considering release mode and calendar
  const isLessonAvailable = (lesson) => {
    if (!lesson || !lesson.is_visible) return false;
    if (user?.role === 'admin' || fullAccess) return true;

    // NOVO: Para usuários da Aula Inaugural, apenas Aula 1 está disponível
    if (userAccess && userAccess.access_type === 'aula_inaugural') {
      return lesson.number === 1;
    }

    const mode = releaseSettings?.mode || 'automatic';
    if (mode === 'manual') return true;

    const completed = getCompletedLessons();
    const sequentialAvailable = lesson.number === 1 || completed.includes(lesson.number - 1);

    const hasCalendarRelease = events.some(e =>
      e.lesson_number === lesson.number && new Date(e.start_datetime) <= new Date()
    );

    return sequentialAvailable || hasCalendarRelease;
  };

  const isLessonCompleted = (lessonNumber) => {
    return getCompletedLessons().includes(lessonNumber);
  };

  const getProgressPercentage = () => {
    // Calculate percentage based only on visible lessons
    const visibleLessons = lessons.filter(l => l.is_visible);
    if (visibleLessons.length === 0) return 0; // Avoid division by zero

    // Count completed lessons that are part of the visible sequence
    const completedVisible = getCompletedLessons().filter(n => visibleLessons.some(l => l.number === n)).length;

    return Math.round((completedVisible / visibleLessons.length) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="body-text text-slate-600">Carregando sua jornada...</p>
        </div>
      </div>);

  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold magazine-title text-slate-800 mb-4">Acesso Restrito</h2>
          <p className="body-text text-slate-600 mb-6">Você precisa estar logado para acessar as aulas.</p>
          <Button onClick={() => User.login()} className="bg-[#1A1A1A] hover:bg-gray-800 text-white">
            Fazer Login
          </Button>
        </div>
      </div>);

  }

  // Filter lessons for display based on visibility AND user access
  const visibleLessons = lessons.filter(l => l.is_visible);
  const totalVisibleLessons = visibleLessons.length;
  const completedLessonsCount = getCompletedLessons().filter(n => visibleLessons.some(l => l.number === n)).length;

  // Helper: small thumbnail for support material
  const MaterialThumb = ({ m }) => (
    <a href={m.file_url} target="_blank" rel="noopener noreferrer" className="w-36 h-24 border border-gray-200 rounded-lg overflow-hidden bg-white hover:shadow-md transition-all flex items-center justify-center text-center p-2">
      <div>
        <div className="pixel-font text-xs text-gray-500">Aula #{String(m.lesson_number).padStart(2, '0')}</div>
        <div className="body-text text-sm line-clamp-2">{m.title}</div>
      </div>
    </a>
  );

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-12 grid-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Live banner if session soon */}
        {nextLive && (
          <div className="mb-6 p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="pixel-font text-indigo-700 text-sm">Próxima Aula ao Vivo</div>
              <div className="magazine-title text-lg text-[#1A1A1A]">{nextLive.title}</div>
              <div className="body-text text-sm text-gray-700">
                {new Date(nextLive.start_datetime).toLocaleString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            {nextLive.meet_url && (
              <a href={nextLive.meet_url} target="_blank" rel="noopener noreferrer">
                <Button className="bg-[#1A1A1A] text-white rounded-none">Entrar na Sala</Button>
              </a>
            )}
          </div>
        )}

        {/* Header */}
        <div className="mb-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200 relative overflow-hidden">
            <div className="absolute inset-0 grid-background opacity-10"></div>
            <div className="relative z-10 flex flex-col lg:flex-row gap-6 justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold magazine-title text-[#1A1A1A] mb-2">
                  Bem-vindo, <span className="text-gray-700">{user.full_name}</span>
                </h1>
                
                {/* NOVO: Mostrar tipo de acesso */}
                {userAccess && userAccess.access_type === 'aula_inaugural' && (
                  <div className="inline-block bg-amber-100 border border-amber-300 rounded-lg px-3 py-1 mb-2">
                    <span className="pixel-font text-amber-800 text-sm">🎓 AULA INAUGURAL</span>
                  </div>
                )}
                
                <p className="body-text text-gray-600 text-lg">
                  {userAccess && userAccess.access_type === 'aula_inaugural' 
                    ? "Bem-vindo à Aula Inaugural VOLTA - Sua primeira experiência na jornada de autoconhecimento"
                    : "Continue sua jornada de autoconhecimento"
                  }
                </p>

                {/* View toggle */}
                <div className="mt-4 flex items-center gap-2">
                  <Button variant={viewMode === 'grid' ? 'default' : 'outline'} className="rounded-none text-sm" onClick={() => setViewMode('grid')}>
                    <LayoutGrid className="mr-2 h-4 w-4" /> Grade
                  </Button>
                  <Button variant={viewMode === 'list' ? 'default' : 'outline'} className="rounded-none text-sm" onClick={() => setViewMode('list')}>
                    <List className="mr-2 h-4 w-4" /> Lista
                  </Button>
                </div>
              </div>

              <div className="text-center lg:text-right">
                <div className="mb-4">
                  <div className="text-3xl font-bold magazine-title text-[#1A1A1A]">
                    {completedLessonsCount}/{totalVisibleLessons}
                  </div>
                  <div className="pixel-font text-gray-500">AULAS CONCLUÍDAS</div>
                </div>
                <Progress value={getProgressPercentage()} className="w-48 h-2 mx-auto lg:ml-auto" indicatorClassName="bg-[#1A1A1A]" />
                <div className="pixel-font text-sm text-gray-500 mt-2">
                  {getProgressPercentage()}% COMPLETO
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Materiais de Apoio - topo direita */}
        <div className="mb-10 flex items-start justify-between gap-6">
          <div className="flex-1 hidden md:block">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 grid-background opacity-10"></div>
                <div className="relative z-10 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 border border-gray-300 flex items-center justify-center text-[#1A1A1A]">
                    <IconCheckCircle />
                  </div>
                  <div>
                    <div className="text-2xl font-bold magazine-title text-[#1A1A1A]">
                      {completedLessonsCount}
                    </div>
                    <div className="pixel-font text-gray-500">CONCLUÍDAS</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 grid-background opacity-10"></div>
                <div className="relative z-10 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 border border-gray-300 flex items-center justify-center text-[#1A1A1A]">
                    <IconClock />
                  </div>
                  <div>
                    <div className="text-2xl font-bold magazine-title text-[#1A1A1A]">
                      {getNextAvailableLesson() !== null ? getNextAvailableLesson() : '-'}
                    </div>
                    <div className="pixel-font text-gray-500">PRÓXIMA AULA</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 grid-background opacity-10"></div>
                <div className="relative z-10 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 border border-gray-300 flex items-center justify-center text-[#1A1A1A]">
                    <IconBookOpen />
                  </div>
                  <div>
                    <div className="text-2xl font-bold magazine-title text-[#1A1A1A]">
                      {totalVisibleLessons - completedLessonsCount}
                    </div>
                    <div className="pixel-font text-gray-500">RESTANTES</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[480px]">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
              <h2 className="text-xl font-bold magazine-title text-[#1A1A1A] mb-3">Materiais de Apoio</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {materials
                  .filter(m => {
                    const lessonForMaterial = lessons.find(l => l.number === m.lesson_number);
                    // Material is visible if:
                    // 1. User is admin or has full access, AND material is not explicitly hidden (is_visible !== false)
                    // 2. OR, the lesson it belongs to is available, AND material is not explicitly hidden.
                    return (user?.role === 'admin' || fullAccess) ? m.is_visible !== false : (lessonForMaterial && isLessonAvailable(lessonForMaterial) && m.is_visible !== false);
                  })
                  .slice(0, 9) // Limit to 9 for thumbnail display
                  .map(m => <MaterialThumb key={m.id} m={m} />)}
              </div>
              {materials.filter(m => {
                    const lessonForMaterial = lessons.find(l => l.number === m.lesson_number);
                    return (user?.role === 'admin' || fullAccess) ? m.is_visible !== false : (lessonForMaterial && isLessonAvailable(lessonForMaterial) && m.is_visible !== false);
                  }).length === 0 && <div className="body-text text-gray-600 text-sm">Nenhum material disponível no momento.</div>}
            </div>
          </div>
        </div>

        {/* Próximas Aulas ao Vivo (more detailed list) */}
        {liveSessions.length > 0 && (
          <div className="mb-10">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 grid-background opacity-5"></div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A] mb-4">Próximas Aulas ao Vivo</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {liveSessions
                    .filter(session => !nextLive || session.id !== nextLive.id) // Filter out the session shown in the main banner
                    .map(session => (
                    <a key={session.id} href={session.meet_url} target="_blank" rel="noopener noreferrer" className="block border border-gray-200 rounded-xl p-4 hover:shadow-md bg-gray-50 transition-shadow">
                      <div className="pixel-font text-gray-500 text-sm">
                        {new Date(session.start_datetime).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                      <div className="magazine-title text-lg mt-1">{session.title}</div>
                      {session.description && <div className="body-text text-gray-600 text-sm mt-1 line-clamp-2">{session.description}</div>}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Calendário / Agenda do Curso */}
        <div className="mb-10">
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
            <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A] mb-4 flex items-center gap-2"><CalendarDays className="h-6 w-6" /> Calendário do Curso</h2>
            <div className="space-y-3">
              {events.length === 0 ? (
                <div className="body-text text-gray-600">Nenhum evento no calendário ainda.</div>
              ) : (
                events
                  .slice()
                  .sort((a, b) => new Date(a.start_datetime) - new Date(b.start_datetime))
                  .map(ev => (
                    <div key={ev.id} className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                      <div>
                        <div className="pixel-font text-gray-500 text-sm">
                          {new Date(ev.start_datetime).toLocaleString('pt-BR')}
                        </div>
                        <div className="magazine-title text-base">{ev.title}</div>
                        {ev.lesson_number && (
                          <div className="body-text text-sm text-gray-600">Aula #{String(ev.lesson_number).padStart(2, '0')}</div>
                        )}
                      </div>
                      {ev.meet_url && (
                        <a href={ev.meet_url} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" className="rounded-none">Abrir Meet</Button>
                        </a>
                      )}
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>

        {/* Lessons - Grid/List */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A]">Aulas</h2>
          <div className="pixel-font text-sm text-gray-600">
            {/* Removed redundant view mode display here as it's in the header buttons */}
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lessons.map((lesson) => {
              if (!lesson.is_visible) return null; // Only render visible lessons
              const isAvailable = isLessonAvailable(lesson);
              const isCompleted = isLessonCompleted(lesson.number);
              const isCurrent = lesson.number === getNextAvailableLesson();

              return (
                <div
                  key={lesson.id} className={`relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 transition-all duration-300 group ${!isAvailable && 'filter grayscale opacity-70'}`}>
                  {lesson.image_url &&
                  <div className="relative h-48 overflow-hidden">
                      <img
                      src={lesson.image_url}
                      alt={lesson.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                      {/* Status Badge */}
                      <div className="absolute top-4 right-4">
                        {isCompleted ?
                      <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                            <IconCheckCircle />
                          </div> :
                      isAvailable ?
                      <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                            <IconPlay />
                          </div> :

                      <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                            <IconLock />
                          </div>
                      }
                      </div>

                      {/* Lesson Number or Bonus Badge */}
                      <div className="absolute top-4 left-4">
                        <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                          {lesson.bonus_for_lesson_number ? (
                            <span className="text-white text-sm font-bold pixel-font flex items-center gap-1">
                              <Award size={14} /> BÔNUS
                            </span>
                          ) : (
                            <span className="text-white text-sm font-bold pixel-font">
                              #{lesson.number.toString().padStart(2, '0')}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Current Badge */}
                      {isCurrent && !isCompleted && isAvailable &&
                    <div className="absolute bottom-4 left-4">
                          <div className="bg-[#1A1A1A] text-white px-3 py-1 rounded-full text-xs font-medium pixel-font">
                            PRÓXIMA AULA
                          </div>
                        </div>
                    }
                    </div>
                  }

                  <div className="p-6 relative overflow-hidden">
                    <div className="absolute inset-0 grid-background opacity-5"></div>
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold magazine-title text-[#1A1A1A] mb-2">
                        {lesson.title}
                      </h3>

                      {lesson.subtitle &&
                      <p className="body-text text-gray-600 mb-4 line-clamp-2">
                          {lesson.subtitle}
                        </p>
                      }

                      {isAvailable ?
                      <Link to={createPageUrl(`Lesson?number=${lesson.number}`)}>
                          <Button className="w-full bg-gray-50 text-gray-800 hover:bg-gray-100 border border-gray-200 rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                            {isCompleted ? 'REVISAR' : 'INICIAR'} AULA
                            <IconPlay />
                          </Button>
                        </Link> :

                      <Button disabled className="w-full rounded-lg pixel-font text-base inline-flex items-center justify-center gap-2">
                          <IconLock />
                          BLOQUEADA
                        </Button>
                      }
                    </div>
                  </div>
                </div>);

            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4">
            {lessons.filter(l => l.is_visible).map(lesson => {
              const isAvailable = isLessonAvailable(lesson);
              const isCompleted = isLessonCompleted(lesson.number);
              return (
                <div key={lesson.id} className="flex items-center justify-between border-b last:border-0 py-3 px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 border border-gray-300 flex items-center justify-center">
                      <span className="pixel-font text-lg font-bold">#{lesson.number.toString().padStart(2, '0')}</span>
                    </div>
                    <div>
                      <div className="magazine-title">{lesson.title}</div>
                      {lesson.subtitle && <div className="body-text text-gray-600 text-sm line-clamp-1">{lesson.subtitle}</div>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isCompleted && <span className="pixel-font text-green-600">Concluída</span>}
                    {isAvailable ? (
                      <Link to={createPageUrl(`Lesson?number=${lesson.number}`)}>
                        <Button size="sm" className="rounded-none">Abrir</Button>
                      </Link>
                    ) : (
                      <Button size="sm" variant="outline" disabled className="rounded-none">Bloqueada</Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Motivational Message */}
        {getCompletedLessons().length > 0 && getNextAvailableLesson() !== null &&
        <div className="mt-12 text-center">
            <div className="bg-[#1A1A1A] rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 grid-background opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold magazine-title mb-4">
                  Parabéns pelo seu progresso! 🎉
                </h3>
                <p className="body-text text-gray-300 mb-6">
                  Cada aula concluída é um passo mais próximo da sua essência verdadeira.
                </p>
                {getNextAvailableLesson() !== null &&
              <Link to={createPageUrl(`Lesson?number=${getNextAvailableLesson()}`)}>
                    <Button
                  size="lg"
                  className="bg-white text-[#1A1A1A] hover:bg-gray-200 rounded-none pixel-font inline-flex items-center justify-center gap-2">

                      <IconPlay />
                      CONTINUAR JORNADA
                    </Button>
                  </Link>
              }
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  );
}
