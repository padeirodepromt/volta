
import React from 'react';
import { User } from '@/api/entities';
import { Lesson } from '@/api/entities';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import ReactQuill from 'react-quill';
import FileUpload from '../components/admin/FileUpload';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function EditLessonPage() {
  const [user, setUser] = React.useState(null);
  const [lesson, setLesson] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [formData, setFormData] = React.useState({
    number: 0,
    title: '',
    subtitle: '',
    theory: '',
    theory_audio_url: '',
    meditation_objective: '',
    meditation_script: '',
    meditation_duration_minutes: 0,
    image_url: '',
    audio_url: '',
    duration_minutes: 0,
    is_visible: true,
    concepts: [],
    is_canonical: false // New field added
  });

  const quillRef = React.useRef(null);

  const urlParams = new URLSearchParams(window.location.search);
  const lessonId = urlParams.get('id'); // NEW: prefer editing by ID
  const lessonNumber = urlParams.get('number');
  const isNew = lessonNumber === 'new' || urlParams.get('isNew') === 'true'; // updated detection

  React.useEffect(() => {
    const loadData = async () => {
      try {
        const currentUser = await User.me();
        
        if (currentUser.role !== 'admin') {
          window.location.href = createPageUrl('Dashboard');
          return;
        }
        
        setUser(currentUser);

        if (!isNew) {
          if (lessonId) { // Load by ID if provided
            const byId = await Lesson.filter({ id: lessonId });
            if (byId.length > 0) {
              const lessonData = byId[0];
              setLesson(lessonData);
              
              setFormData({
                number: lessonData.number || 0,
                title: lessonData.title || '',
                subtitle: lessonData.subtitle || '',
                theory: lessonData.theory || '',
                theory_audio_url: lessonData.theory_audio_url || '',
                meditation_objective: lessonData.meditation_objective || '',
                meditation_script: lessonData.meditation_script || '',
                meditation_duration_minutes: lessonData.meditation_duration_minutes || 0,
                image_url: lessonData.image_url || '',
                audio_url: lessonData.audio_url || '',
                duration_minutes: lessonData.duration_minutes || 0,
                is_visible: lessonData.is_visible !== false,
                concepts: lessonData.concepts || [],
                is_canonical: lessonData.is_canonical === true // Updated
              });
            }
          } else if (lessonNumber) { // Fallback to load by number if ID is not provided
            const parsedNumber = parseInt(lessonNumber);
            if (!isNaN(parsedNumber)) {
              // Sort by updated_date to pick the newest if duplicates exist
              const lessons = await Lesson.filter({ number: parsedNumber }, '-updated_date'); 
              if (lessons.length > 0) {
                const lessonData = lessons[0];
                setLesson(lessonData);
                
                setFormData({
                  number: lessonData.number || 0,
                  title: lessonData.title || '',
                  subtitle: lessonData.subtitle || '',
                  theory: lessonData.theory || '',
                  theory_audio_url: lessonData.theory_audio_url || '',
                  meditation_objective: lessonData.meditation_objective || '',
                  meditation_script: lessonData.meditation_script || '',
                  meditation_duration_minutes: lessonData.meditation_duration_minutes || 0,
                  image_url: lessonData.image_url || '',
                  audio_url: lessonData.audio_url || '',
                  duration_minutes: lessonData.duration_minutes || 0,
                  is_visible: lessonData.is_visible !== false,
                  concepts: lessonData.concepts || [],
                  is_canonical: lessonData.is_canonical === true // Updated
                });
              }
            }
          }
        } else { // Logic for creating a new lesson
          const allLessons = await Lesson.list('number');
          const nextNumber = allLessons.length > 0 ? Math.max(...allLessons.map(l => l.number)) + 1 : 1;
          setFormData(prev => ({ ...prev, number: nextNumber }));
        }
      } catch (error) {
        console.error('Erro ao carregar aula:', error);
        User.loginWithRedirect(window.location.href);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [lessonId, lessonNumber, isNew]);

  const handleSave = async () => {
    if (saving) return;
    
    setSaving(true);
    try {
      const dataToSave = {
        ...formData,
        // Ensure number is always parsed as integer from formData
        number: parseInt(formData.number) || 0,
        meditation_duration_minutes: parseInt(formData.meditation_duration_minutes) || 0,
        duration_minutes: parseInt(formData.duration_minutes) || 0,
        is_canonical: !!formData.is_canonical, // Ensure boolean for saving
        concepts: Array.isArray(formData.concepts) ? formData.concepts : []
      };

      // Prevent duplicates on save (unique "number")
      const existingWithSameNumber = await Lesson.filter({ number: dataToSave.number });
      // Check if there's any other lesson with the same number
      // If `isNew`, `lesson?.id` will be undefined, so `l.id !== undefined` will be true for any existing lesson.
      // If `!isNew`, `lesson?.id` will be the ID of the current lesson, so it checks for other lessons.
      const conflict = existingWithSameNumber.some(l => l.id !== (lesson?.id));
      if (conflict) {
        alert(`Já existe outra aula com o número ${dataToSave.number}. Altere o número ou edite a aula correta pelo ID.`);
        setSaving(false);
        return;
      }

      if (isNew) {
        await Lesson.create(dataToSave);
      } else {
        if (!lesson?.id) {
          // This case should ideally not be reached if an existing lesson was supposed to be loaded.
          // It means either lessonId/lessonNumber was invalid or loading failed silently.
          throw new Error("Não foi possível salvar: ID da aula para atualização está faltando.");
        }
        await Lesson.update(lesson.id, dataToSave);
      }
      
      alert('Aula salva com sucesso!');
      window.location.href = createPageUrl('Admin');
    } catch (error) {
      console.error('Erro ao salvar aula:', error);
      alert('Erro ao salvar aula. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  // Função SIMPLES para inserir texto
  const insertText = (text) => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;
    
    const range = editor.getSelection() || { index: editor.getLength() };
    editor.insertText(range.index, text);
    editor.setSelection(range.index + text.length);
  };

  // Função SIMPLES para fonte pixelada
  const makePixelFont = () => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;
    
    const range = editor.getSelection();
    if (range && range.length > 0) {
      editor.formatText(range.index, range.length, 'color', 'rgb(35, 112, 255)');
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      [{ 'size': ['small', false, 'large', 'huge'] }], // Adicionado graduação de fonte
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      ['clean']
    ]
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="pixel-font text-2xl text-gray-800 animate-pulse">CARREGANDO EDITOR...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-12">
      <style>{`
        .ql-editor {
          font-family: 'Poppins', sans-serif;
          font-size: 16px;
          line-height: 1.6;
          min-height: 400px;
        }
        
        .ql-editor [style*="color: rgb(35, 112, 255)"] {
          font-family: 'VT323', monospace !important;
          color: #1A1A1A !important;
          font-size: 18px !important;
          letter-spacing: 1px;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Link to={createPageUrl('Admin')}>
                <Button variant="outline" className="rounded-none">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              </Link>
              <h1 className="text-3xl font-bold magazine-title text-[#1A1A1A]">
                {isNew ? 'Nova Aula' : `Editando Aula #${lessonNumber}`}
              </h1>
            </div>
            
            <div className="flex space-x-3">
              {!isNew && (
                <Link to={createPageUrl(`Lesson?number=${lesson?.number || lessonNumber}`)}>
                  <Button variant="outline" className="rounded-none">
                    <Eye className="w-4 h-4 mr-2" />
                    Visualizar
                  </Button>
                </Link>
              )}
              <Button 
                onClick={handleSave}
                disabled={saving}
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none pixel-font"
              >
                {saving ? 'SALVANDO...' : 'SALVAR AULA'}
                <Save className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="magazine-title">Informações Básicas</CardTitle>
                <CardDescription>Defina os detalhes principais e a visibilidade da aula.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                      NÚMERO (ORDEM)
                    </label>
                    <Input
                      type="number"
                      value={formData.number}
                      onChange={(e) => setFormData({...formData, number: parseInt(e.target.value) || 0})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="md:col-span-2 flex items-end pb-1 justify-between"> {/* Modified classes here */}
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="is_visible"
                        checked={formData.is_visible}
                        onCheckedChange={(checked) => setFormData({...formData, is_visible: checked})}
                      />
                      <Label htmlFor="is_visible" className="body-text text-base">
                        Visível para Alunos
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2"> {/* Added new switch for is_canonical */}
                      <Switch
                        id="is_canonical"
                        checked={formData.is_canonical}
                        onCheckedChange={(checked) => setFormData({...formData, is_canonical: checked})}
                      />
                      <Label htmlFor="is_canonical" className="body-text text-base">
                        Marcar como versão oficial
                      </Label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    TÍTULO DA AULA
                  </label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="Ex: Os 7 Fundamentos da Meditação"
                    className="rounded-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    SUBTÍTULO
                  </label>
                  <Input
                    value={formData.subtitle}
                    onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
                    placeholder="Ex: A base para construir uma prática sólida"
                    className="rounded-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    DURAÇÃO (MINUTOS)
                  </label>
                  <Input
                    type="number"
                    value={formData.duration_minutes}
                    onChange={(e) => setFormData({...formData, duration_minutes: parseInt(e.target.value) || 0})}
                    placeholder="Ex: 25"
                    className="rounded-none"
                  />
                </div>
            
                <FileUpload
                  label="URL DA IMAGEM"
                  value={formData.image_url}
                  onUploadComplete={(url) => setFormData({ ...formData, image_url: url })}
                  accept="image/*"
                />

                <FileUpload
                  label="URL DA ÁUDIO-AULA (TEORIA)"
                  value={formData.theory_audio_url}
                  onUploadComplete={(url) => setFormData({ ...formData, theory_audio_url: url })}
                  accept="audio/*"
                />
              </CardContent>
            </Card>

            {/* Theory Content */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="magazine-title">Conteúdo Teórico</CardTitle>
                
                {/* SÍMBOLOS ESPECIAIS - COM VERSÕES MENORES */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mt-4">
                  <div className="pixel-font text-sm text-gray-700 mb-3">SÍMBOLOS ESPECIAIS:</div>
                  <div className="grid grid-cols-4 gap-2">
                    <Button
                      type="button"
                      onClick={() => insertText('🟨 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-yellow-50 border-yellow-300"
                    >
                      🟨 DESTAQUE
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('🟡 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-yellow-50 border-yellow-200"
                    >
                      🟡 destaque
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('🔵 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-blue-50 border-blue-300"
                    >
                      🔵 NOTA
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('🔷 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-blue-50 border-blue-200"
                    >
                      🔷 nota
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('⚡ ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-purple-50 border-purple-300"
                    >
                      ⚡ INSIGHT
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('🎯 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-red-50 border-red-300"
                    >
                      🎯 FOCO
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => insertText('💡 ')}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-yellow-50 border-yellow-300"
                    >
                      💡 DICA
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={makePixelFont}
                      variant="outline"
                      size="sm"
                      className="h-10 text-xs hover:bg-gray-100 border-gray-400 pixel-font"
                    >
                      PX FONT
                    </Button>
                  </div>
                  
                  <div className="mt-3 text-xs text-gray-500 body-text">
                    <strong>Dica:</strong> Para usar PX FONT, selecione o texto primeiro e clique no botão.
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ReactQuill
                  ref={quillRef}
                  theme="snow"
                  value={formData.theory}
                  onChange={(value) => setFormData({...formData, theory: value})}
                  modules={modules}
                  placeholder="Digite o conteúdo da aula aqui. Use os botões acima para inserir símbolos especiais..."
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Concepts */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="magazine-title">Conceitos Fundamentais</CardTitle>
                <CardDescription>Um por linha.</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={(formData.concepts || []).join('\n')}
                  onChange={(e) => {
                    const arr = e.target.value
                      .split('\n')
                      .map(s => s.trim())
                      .filter(s => s.length > 0);
                    setFormData({...formData, concepts: arr});
                  }}
                  placeholder="Conceito 1&#10;Conceito 2&#10;Conceito 3"
                  className="rounded-none h-32"
                />
              </CardContent>
            </Card>

            {/* Meditation */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="magazine-title">Meditação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    OBJETIVO DA MEDITAÇÃO
                  </label>
                  <Textarea
                    value={formData.meditation_objective}
                    onChange={(e) => setFormData({...formData, meditation_objective: e.target.value})}
                    placeholder="Ex: Experimentar os 7 fundamentos..."
                    className="rounded-none h-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    ROTEIRO DA MEDITAÇÃO
                  </label>
                  <Textarea
                    value={formData.meditation_script}
                    onChange={(e) => setFormData({...formData, meditation_script: e.target.value})}
                    placeholder="Ex: Encontre uma postura confortável..."
                    className="rounded-none h-32"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                    DURAÇÃO DA MEDITAÇÃO (MINUTOS)
                  </label>
                  <Input
                    type="number"
                    value={formData.meditation_duration_minutes}
                    onChange={(e) => setFormData({...formData, meditation_duration_minutes: parseInt(e.target.value) || 0})}
                    placeholder="Ex: 15"
                    className="rounded-none"
                  />
                </div>
                
                <FileUpload
                  label="URL DO ÁUDIO (MEDITAÇÃO)"
                  value={formData.audio_url}
                  onUploadComplete={(url) => setFormData({ ...formData, audio_url: url })}
                  accept="audio/*"
                />
              </CardContent>
            </Card>

            {/* Preview */}
            {formData.image_url && (
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="magazine-title">Preview da Imagem</CardTitle>
                </CardHeader>
                <CardContent>
                  <img 
                    src={formData.image_url} 
                    alt="Preview"
                    className="w-full h-32 object-cover rounded-lg"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
