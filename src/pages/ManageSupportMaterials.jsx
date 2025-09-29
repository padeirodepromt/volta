
import React from "react";
import { User } from "@/api/entities";
import { SupportMaterial } from "@/api/entities";
import { Lesson } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ManageSupportMaterials() {
  const [user, setUser] = React.useState(null);
  const [materials, setMaterials] = React.useState([]);
  const [lessons, setLessons] = React.useState([]);
  const [form, setForm] = React.useState({ lesson_number: "", title: "", description: "", file_url: "", is_visible: true });
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  React.useEffect(() => {
    (async () => {
      try {
        const me = await User.me();
        // Checagem case-insensitive
        const isAdmin = (me?.role || '').toLowerCase() === 'admin';
        if (!isAdmin) {
          navigate(createPageUrl("Dashboard"));
          return;
        }
        setUser(me);
        const list = await SupportMaterial.list('lesson_number');
        setMaterials(list);
        const lessonList = await Lesson.list('number');
        setLessons(lessonList);
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const reload = async () => {
    const list = await SupportMaterial.list('lesson_number');
    setMaterials(list);
  };

  const add = async () => {
    if (!form.lesson_number || !form.title || !form.file_url) return;
    await SupportMaterial.create({
      lesson_number: parseInt(form.lesson_number),
      title: form.title,
      description: form.description,
      file_url: form.file_url,
      is_visible: form.is_visible !== false
    });
    setForm({ lesson_number: "", title: "", description: "", file_url: "", is_visible: true });
    await reload();
  };

  const remove = async (id) => {
    if (window.confirm("Excluir este material?")) {
      await SupportMaterial.delete(id);
      await reload();
    }
  };

  const toggle = async (it) => {
    await SupportMaterial.update(it.id, { is_visible: !it.is_visible });
    await reload();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-10">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl magazine-title">Materiais de Apoio</h1>
          <Link to={createPageUrl("Admin")}><Button variant="outline" className="rounded-none">Voltar ao Admin</Button></Link>
        </div>

        <Card className="mb-6">
          <CardHeader><CardTitle>Novo Material</CardTitle></CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Aula</label>
              <select className="border px-3 py-2 rounded w-full" value={form.lesson_number} onChange={(e) => setForm({ ...form, lesson_number: e.target.value })}>
                <option value="">Selecione...</option>
                {lessons.map(l => <option key={l.id} value={l.number}>#{l.number.toString().padStart(2, '0')} - {l.title}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Título</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Descrição (opcional)</label>
              <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">URL do Arquivo</label>
              <Input value={form.file_url} onChange={(e) => setForm({ ...form, file_url: e.target.value })} placeholder="https://..." />
            </div>
            <div className="flex items-center gap-2">
              <input id="vis" type="checkbox" checked={form.is_visible} onChange={(e) => setForm({ ...form, is_visible: e.target.checked })} />
              <label htmlFor="vis">Visível</label>
            </div>
            <div className="md:col-span-2">
              <Button className="bg-[#1A1A1A] text-white rounded-none" onClick={add}>Adicionar</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Lista</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {materials.map((it) => (
              <div key={it.id} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                <div className="text-sm">
                  <div className="font-medium">{it.title}</div>
                  <div className="text-slate-600">Aula #{it.lesson_number} • {it.is_visible ? 'Visível' : 'Oculto'}</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-none" onClick={() => toggle(it)}>{it.is_visible ? "Ocultar" : "Exibir"}</Button>
                  <Button variant="destructive" size="sm" className="rounded-none" onClick={() => remove(it.id)}>Excluir</Button>
                </div>
              </div>
            ))}
            {materials.length === 0 && <div className="text-slate-600">Nenhum material cadastrado ainda.</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
