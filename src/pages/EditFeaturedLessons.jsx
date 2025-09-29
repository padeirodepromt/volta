
import React from "react";
import { User } from "@/api/entities";
import { FeaturedLesson } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function EditFeaturedLessons() {
  const [user, setUser] = React.useState(null);
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [form, setForm] = React.useState({ lesson_number: "", order: 1, is_visible: true });
  const navigate = useNavigate();

  React.useEffect(() => {
    const load = async () => {
      try {
        const me = await User.me();
        // Checagem case-insensitive
        const isAdmin = (me?.role || '').toLowerCase() === 'admin';
        if (!isAdmin) {
          navigate(createPageUrl("Dashboard"));
          return;
        }
        setUser(me);
        await reload();
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigate]);

  const reload = async () => {
    const list = await FeaturedLesson.list("order");
    setItems(list);
  };

  const add = async () => {
    if (!form.lesson_number) return;
    await FeaturedLesson.create({
      lesson_number: parseInt(form.lesson_number),
      order: parseInt(form.order) || 0,
      is_visible: form.is_visible !== false
    });
    setForm({ lesson_number: "", order: 1, is_visible: true });
    await reload();
  };

  const remove = async (id) => {
    if (window.confirm("Excluir este destaque?")) {
      await FeaturedLesson.delete(id);
      await reload();
    }
  };

  const toggle = async (it) => {
    await FeaturedLesson.update(it.id, { is_visible: !it.is_visible });
    await reload();
  };

  const move = async (id, dir) => {
    const idx = items.findIndex((i) => i.id === id);
    const swap = idx + dir;
    if (idx < 0 || swap < 0 || swap >= items.length) return;
    const a = items[idx];
    const b = items[swap];
    await FeaturedLesson.update(a.id, { order: b.order || 0 });
    await FeaturedLesson.update(b.id, { order: a.order || 0 });
    await reload();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-10">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl magazine-title">Aulas em Destaque (Home)</h1>
          <Link to={createPageUrl("Home")}><Button variant="outline" className="rounded-none">Ver Home</Button></Link>
        </div>

        <Card className="mb-6">
          <CardHeader><CardTitle>Adicionar Destaque</CardTitle></CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1">Número da Aula</label>
              <Input value={form.lesson_number} onChange={(e) => setForm({ ...form, lesson_number: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm mb-1">Ordem</label>
              <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <input id="vis" type="checkbox" checked={form.is_visible} onChange={(e) => setForm({ ...form, is_visible: e.target.checked })} />
              <label htmlFor="vis">Visível</label>
            </div>
            <div className="md:col-span-3">
              <Button className="bg-[#1A1A1A] text-white rounded-none" onClick={add}>Adicionar</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Lista</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                <div className="text-sm">
                  <div className="font-medium">Aula #{it.lesson_number}</div>
                  <div className="text-slate-600">Ordem: {it.order ?? "-"}</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-none" onClick={() => move(it.id, -1)}>↑</Button>
                  <Button variant="outline" size="sm" className="rounded-none" onClick={() => move(it.id, 1)}>↓</Button>
                  <Button variant="outline" size="sm" className="rounded-none" onClick={() => toggle(it)}>{it.is_visible ? "Ocultar" : "Exibir"}</Button>
                  <Button variant="destructive" size="sm" className="rounded-none" onClick={() => remove(it.id)}>Excluir</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
