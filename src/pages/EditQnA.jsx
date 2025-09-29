
import React from 'react';
import { User } from '@/api/entities';
import { QnA } from '@/api/entities';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Save } from 'lucide-react';

export default function EditQnAPage() {
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [qna, setQna] = React.useState(null);
  const [formData, setFormData] = React.useState({ question: '', answer: '', position: 0 });

  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id');
  const isNew = urlParams.get('isNew') === 'true';

  React.useEffect(() => {
    const load = async () => {
      try {
        const me = await User.me();
        // Checagem case-insensitive
        const isAdmin = (me?.role || '').toLowerCase() === 'admin';
        if (!isAdmin) {
          navigate(createPageUrl('Dashboard'));
          return;
        }
        if (isNew) {
          const all = await QnA.list('position');
          const next = all.length ? Math.max(...all.map(a => a.position)) + 1 : 1;
          setFormData(prev => ({ ...prev, position: next }));
        } else if (id) {
          const item = await QnA.get(id);
          setQna(item);
          setFormData({ question: item.question || '', answer: item.answer || '', position: item.position || 0 });
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isNew, navigate]);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    const data = { ...formData, position: parseInt(formData.position) || 0 };
    try {
      if (isNew) {
        await QnA.create(data);
      } else if (qna?.id) {
        await QnA.update(qna.id, data);
      }
      alert('Salvo com sucesso!');
      navigate(createPageUrl('Admin'));
    } catch (e) {
      alert('Erro ao salvar. Tente novamente.');
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <Link to={createPageUrl('Admin')}>
            <Button variant="outline" className="rounded-none">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <Button onClick={handleSave} disabled={saving} className="bg-[#1A1A1A] text-white rounded-none">
            {saving ? 'SALVANDO...' : 'SALVAR'}
            <Save className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{isNew ? 'Nova Pergunta' : 'Editar Pergunta'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Posição</label>
              <Input type="number" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pergunta</label>
              <Input value={formData.question} onChange={(e) => setFormData({ ...formData, question: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resposta</label>
              <Textarea value={formData.answer} onChange={(e) => setFormData({ ...formData, answer: e.target.value })} className="h-40" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
