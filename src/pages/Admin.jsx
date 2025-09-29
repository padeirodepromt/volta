
import React from 'react';
import { User } from '@/api/entities';
import { Lesson } from '@/api/entities';
import { QnA } from '@/api/entities';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Edit, Plus, Eye, EyeOff, UserPlus, Info, Trash, Link2, MousePointerClick, BookCopy } from 'lucide-react'; // Importar novo ícone
import { ReleaseSettings } from '@/api/entities';

export default function AdminPage() {
  const [user, setUser] = React.useState(null);
  const [lessons, setLessons] = React.useState([]);
  const [qnaItems, setQnaItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  // Add state for release settings
  const [releaseSettings, setReleaseSettings] = React.useState(null);

  React.useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      
      // Verifica se é admin (case-insensitive)
      const isAdmin = (currentUser?.role || '').toLowerCase() === 'admin';
      if (!isAdmin) {
        window.location.href = createPageUrl('Dashboard');
        return;
      }
      
      setUser(currentUser);
      const allLessons = await Lesson.list('number');
      setLessons(allLessons);
      const allQnA = await QnA.list('position');
      setQnaItems(allQnA);
      // Load release settings (use first or create defaults in state)
      const rs = await ReleaseSettings.list('-created_date', 1);
      setReleaseSettings(rs && rs.length > 0 ? rs[0] : { mode: 'automatic', course_start_date: '', full_access_emails: [] });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      User.loginWithRedirect(window.location.href);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteQnA = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir esta pergunta e resposta?")) {
      try {
        await QnA.delete(id);
        loadData(); // Reload data after deletion
      } catch (error) {
        console.error("Erro ao excluir Q&A:", error);
        alert("Erro ao excluir Q&A. Tente novamente.");
      }
    }
  };

  // Add delete handler for lessons
  const handleDeleteLesson = async (id) => {
    if (!id) return;
    if (window.confirm('Tem certeza que deseja excluir esta aula?')) {
      try {
        await Lesson.delete(id);
        loadData();
      } catch (error) {
        console.error("Erro ao excluir aula:", error);
        alert("Erro ao excluir aula. Tente novamente.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="body-text text-slate-600">Carregando painel admin...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-12 grid-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 relative overflow-hidden">
            <div className="absolute inset-0 grid-background opacity-10"></div>
            <div className="relative z-10">
              <h1 className="text-4xl font-bold magazine-title text-[#1A1A1A] mb-2">
                Painel de Administração
              </h1>
              <p className="body-text text-gray-600 text-lg">
                Gerencie o conteúdo e os alunos do curso VOLTA
              </p>
            </div>
          </div>
        </div>

        {/* Gerenciamento de Links e Conteúdo */}
        <div className="mb-12">
            <div className="mb-4">
                <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A]">Links e Conteúdo</h2>
                <p className="body-text text-gray-600">Edite os links, botões e textos principais do site.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <Card className="border border-gray-200">
                    <CardHeader>
                        <CardTitle className="magazine-title flex items-center"><Link2 className="w-5 h-5 mr-3 text-gray-500"/>Gerenciar Links de Navegação</CardTitle>
                        <CardDescription className="body-text">Edite os links do menu principal (desktop e mobile) e do rodapé.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link to={createPageUrl('ManageNavigation')}>
                            <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Editar Links do Site</Button>
                        </Link>
                    </CardContent>
                </Card>
                <Card className="border border-gray-200">
                    <CardHeader>
                        <CardTitle className="magazine-title flex items-center"><MousePointerClick className="w-5 h-5 mr-3 text-gray-500"/>Gerenciar Botões (CTAs)</CardTitle>
                        <CardDescription className="body-text">Personalize os botões de ação em locais específicos, como no topo da Home.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link to={createPageUrl('ManageButtons?location=home.hero')}>
                            <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Editar Botões da Home</Button>
                        </Link>
                    </CardContent>
                </Card>
                <Card className="border border-gray-200">
                    <CardHeader>
                        <CardTitle className="magazine-title flex items-center"><BookCopy className="w-5 h-5 mr-3 text-gray-500"/>Documento da Home</CardTitle>
                        <CardDescription className="body-text">Visualize e copie todo o conteúdo textual da página principal.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link to={createPageUrl('HomeContentDocument')}>
                            <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Ver Documento</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>

        {/* Quick Stats & Management */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title flex items-center"><UserPlus className="w-5 h-5 mr-3 text-gray-500"/>Gerenciar Alunos</CardTitle>
              <CardDescription className="body-text">Como dar acesso e gerenciar seus alunos.</CardDescription>
            </CardHeader>
            <CardContent className="body-text text-gray-700 space-y-4">
              <p>O acesso dos alunos é gerenciado diretamente pela plataforma base44.</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Vá para a seção <strong>"Data"</strong> no menu à esquerda.</li>
                <li>Selecione a tabela <strong>"User"</strong>.</li>
                <li>Clique em <strong>"Invite User"</strong> no canto superior direito.</li>
                <li>Insira o e-mail do aluno e defina o `role` como <strong>user</strong>.</li>
              </ol>
              <p>O aluno receberá um convite por e-mail para criar sua conta e acessar o curso.</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title flex items-center"><Info className="w-5 h-5 mr-3 text-gray-500"/>Funcionamento das Aulas</CardTitle>
              <CardDescription className="body-text">Entenda como as aulas são liberadas para os alunos.</CardDescription>
            </CardHeader>
            <CardContent className="body-text text-gray-700 space-y-3">
              <p>A liberação das aulas é <strong>automática e sequencial</strong> para garantir a melhor jornada de aprendizado.</p>
              <ul className="list-disc list-inside space-y-2">
                  <li>A <strong>Aula #01</strong> está sempre disponível para novos alunos.</li>
                  <li>Uma nova aula é desbloqueada assim que o aluno marca a aula anterior como <strong>"Concluída"</strong>.</li>
                  <li>Você não precisa liberar ou bloquear aulas manualmente. O sistema cuida de tudo!</li>
              </ul>
            </CardContent>
          </Card>

          {/* New card for Support Materials */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Materiais de Apoio</CardTitle>
              <CardDescription className="body-text">Adicione PDFs, áudios e arquivos por aula.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={createPageUrl('ManageSupportMaterials')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Gerenciar Materiais de Apoio</Button>
              </Link>
            </CardContent>
          </Card>

          {/* New card for Admin Full Access */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Acesso Total (Admin)</CardTitle>
              <CardDescription className="body-text">Garanta acesso a todas as aulas para você.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none"
                onClick={async () => {
                  try {
                    const me = await User.me();
                    const rs = await ReleaseSettings.list('-created_date', 1);
                    let current = rs && rs.length > 0 ? rs[0] : await ReleaseSettings.create({ mode: 'automatic', full_access_emails: [] });
                    
                    const list = current.full_access_emails || [];
                    if (!list.includes(me.email)) {
                      // Ensure a shallow copy for React state update and correct type for full_access_emails
                      const updatedSettings = { ...current, full_access_emails: [...list, me.email] };
                      const updated = await ReleaseSettings.update(current.id, updatedSettings);
                      setReleaseSettings(updated); // Update local state with the new settings
                      alert('Acesso total concedido ao seu email.');
                    } else {
                      alert('Seu email já possui acesso total.');
                    }
                  } catch (e) {
                    console.error(e);
                    alert('Não foi possível conceder acesso. Tente novamente.');
                  }
                }}
              >
                Conceder Acesso Total a Mim
              </Button>
            </CardContent>
          </Card>

          {/* New card for Agent Documents */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Documentos do Agente</CardTitle>
              <CardDescription className="body-text">Gerencie PDFs que o agente pode consultar.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={createPageUrl('ManageAgentDocuments')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Gerenciar Documentos PDF</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Gestão de Conteúdo Rápida */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Aulas em Destaque (Home)</CardTitle>
              <CardDescription className="body-text">Escolha quais aulas aparecem na Home.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={createPageUrl('EditFeaturedLessons')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">Editar Aulas em Destaque</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Release Settings & Calendar */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Modo de Liberação</CardTitle>
              <CardDescription className="body-text">Escolha entre liberação manual ou automática das aulas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="body-text">Modo</label>
                <select
                  className="border px-3 py-2 rounded"
                  value={releaseSettings?.mode || 'automatic'}
                  onChange={(e) => setReleaseSettings({ ...(releaseSettings || {}), mode: e.target.value })}
                >
                  <option value="manual">Manual</option>
                  <option value="automatic">Automático</option>
                </select>
              </div>
              <div>
                <label className="block body-text mb-1">Data de Início do Curso</label>
                <input
                  type="date"
                  className="border px-3 py-2 rounded w-full"
                  value={releaseSettings?.course_start_date || ''}
                  onChange={(e) => setReleaseSettings({ ...(releaseSettings || {}), course_start_date: e.target.value })}
                />
              </div>
              <div>
                <label className="block body-text mb-1">Emails com Acesso Total (separados por vírgula)</label>
                <textarea
                  className="border px-3 py-2 rounded w-full"
                  rows={2}
                  value={(releaseSettings?.full_access_emails || []).join(', ')}
                  onChange={(e) =>
                    setReleaseSettings({
                      ...(releaseSettings || {}),
                      full_access_emails: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter((s) => s.length > 0)
                    })
                  }
                />
              </div>
              <Button
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none"
                onClick={async () => {
                  try {
                    if (releaseSettings?.id) {
                      await ReleaseSettings.update(releaseSettings.id, releaseSettings);
                    } else {
                      const created = await ReleaseSettings.create(releaseSettings || { mode: 'automatic' });
                      setReleaseSettings(created);
                    }
                    alert('Configurações salvas.');
                  } catch (error) {
                    console.error("Erro ao salvar configurações de liberação:", error);
                    alert("Erro ao salvar configurações. Tente novamente.");
                  }
                }}
              >
                Salvar Configurações
              </Button>
            </CardContent>
          </Card>

          {/* Placeholder for Calendar Admin (criação manual dos eventos) */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Calendário (Aulas & Eventos)</CardTitle>
              <CardDescription className="body-text">Gerencie próximas aulas e links de Meet na aba de Dados (CourseCalendarEvent).</CardDescription>
            </CardHeader>
            <CardContent className="body-text text-gray-700 space-y-3">
              <p>Para adicionar aulas ao vivo, datas de liberação de módulos ou outros eventos importantes:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Vá para a seção <strong>"Data"</strong> no menu à esquerda da plataforma.</li>
                <li>Selecione a tabela <strong>"CourseCalendarEvent"</strong>.</li>
                <li>Crie um novo registro com título, data/hora, e se for uma aula ao vivo, marque a opção e adicione o link do Meet.</li>
              </ol>
              <p>Os eventos aparecerão automaticamente no Calendário e nos avisos da Área do Aluno.</p>
            </CardContent>
          </Card>
        </div>

        {/* Lessons Management */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 relative overflow-hidden mb-12">
          <div className="absolute inset-0 grid-background opacity-5"></div>
          <div className="relative z-10 p-8">
            {/* Duplicate numbers warning */}
            {(() => {
              const map = {};
              lessons.forEach(l => {
                const key = String(l.number || '');
                map[key] = map[key] || [];
                map[key].push(l);
              });
              const dups = Object.entries(map)
                .filter(([num, arr]) => num !== '' && arr.length > 1);

              if (dups.length === 0) return null;
              return (
                <div className="mb-6 p-4 border border-amber-300 bg-amber-50 rounded-lg">
                  <div className="font-semibold text-amber-800 mb-2">Atenção: Aulas duplicadas (mesmo número)</div>
                  <ul className="list-disc list-inside text-amber-900 body-text">
                    {dups.map(([num, arr]) => (
                      <li key={num} className="mb-1">
                        Aula #{num} possui {arr.length} registros. Edite pelo ID para corrigir:
                        <div className="mt-1 flex flex-wrap gap-2">
                          {arr.map(item => (
                            <Link key={item.id} to={createPageUrl(`EditLesson?id=${item.id}`)}>
                              <Button size="sm" variant="outline" className="rounded-none">
                                Editar (ID {item.id.slice(0,6)}…)
                              </Button>
                            </Link>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })()}

            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A]">
                Gerenciar Aulas
              </h2>
              <Link to={createPageUrl('EditLesson?isNew=true')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none pixel-font">
                  <Plus className="w-4 h-4 mr-2" />
                  NOVA AULA
                </Button>
              </Link>
            </div>

            <div className="grid gap-4">
              {lessons.map((lesson) => (
                <div 
                  key={lesson.id}
                  className="flex items-center justify-between p-4 pr-6 border border-gray-200 hover:border-gray-300 transition-colors rounded-lg bg-white/50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-100 border border-gray-300 flex items-center justify-center">
                      <span className="pixel-font text-lg font-bold">
                        {lesson.number.toString().padStart(2, '0')}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                       {lesson.is_visible ? (
                          <Eye className="w-5 h-5 text-green-600 flex-shrink-0" />
                       ) : (
                          <EyeOff className="w-5 h-5 text-gray-400 flex-shrink-0" />
                       )}
                      <div>
                        <h3 className="text-lg font-semibold magazine-title text-[#1A1A1A]">
                          {lesson.title}
                        </h3>
                        <p className="body-text text-gray-600 text-sm">
                          {lesson.subtitle || 'Sem subtítulo'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Link to={createPageUrl(`Lesson?number=${lesson.number}`)} target="_blank">
                      <Button variant="outline" size="sm" className="rounded-none">
                        <Eye className="w-4 h-4 mr-2" />
                        Visualizar
                      </Button>
                    </Link>
                    <Link to={createPageUrl(`EditLesson?id=${lesson.id}`)}>
                      <Button size="sm" className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </Button>
                    </Link>
                    <Button size="sm" variant="destructive" className="rounded-none" onClick={() => handleDeleteLesson(lesson.id)}>
                      <Trash className="w-4 h-4 mr-2" />
                        Excluir
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Q&A Management */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 grid-background opacity-5"></div>
          <div className="relative z-10 p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold magazine-title text-[#1A1A1A]">
                Gerenciar Perguntas e Respostas (Q&A)
              </h2>
              <Link to={createPageUrl('EditQnA?isNew=true')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none pixel-font">
                  <Plus className="w-4 h-4 mr-2" />
                  NOVA PERGUNTA
                </Button>
              </Link>
            </div>

            <div className="grid gap-4">
              {qnaItems.length === 0 ? (
                <p className="body-text text-gray-600">Nenhuma pergunta e resposta cadastrada.</p>
              ) : (
                qnaItems.map((qna) => (
                  <div
                    key={qna.id}
                    className="flex items-center justify-between p-4 pr-6 border border-gray-200 hover:border-gray-300 transition-colors rounded-lg bg-white/50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 border border-gray-300 flex items-center justify-center">
                        <span className="pixel-font text-lg font-bold">
                          {qna.position.toString().padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        {qna.is_visible ? (
                          <Eye className="w-5 h-5 text-green-600 flex-shrink-0" />
                        ) : (
                          <EyeOff className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                        <div>
                          <h3 className="text-lg font-semibold magazine-title text-[#1A1A1A]">
                            {qna.question}
                          </h3>
                          <p className="body-text text-gray-600 text-sm">
                            {qna.answer ? qna.answer.substring(0, 50) + (qna.answer.length > 50 ? '...' : '') : 'Sem resposta'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <Link to={createPageUrl(`EditQnA?id=${qna.id}`)}>
                        <Button size="sm" className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none">
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </Button>
                      </Link>
                      <Button size="sm" variant="destructive" className="rounded-none" onClick={() => handleDeleteQnA(qna.id)}>
                        <Trash className="w-4 h-4 mr-2" />
                        Excluir
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
