
import React, { useState, useEffect, useCallback } from 'react';
import { User } from '@/api/entities';
import { CustomButton } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export default function ManageButtons() {
  const [user, setUser] = useState(null);
  const [buttons, setButtons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const urlParams = new URLSearchParams(window.location.search);
  const location = urlParams.get('location') || 'home.hero';

  const reloadButtons = useCallback(async () => {
    const fetchedButtons = await CustomButton.filter({ location }, 'order');
    setButtons(fetchedButtons);
  }, [location]); // Added location to dependencies

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const me = await User.me();
        if (me.role !== 'admin') {
          navigate(createPageUrl('Dashboard'));
          return;
        }
        setUser(me);
        await reloadButtons();
      } catch (e) {
        navigate(createPageUrl('Home'));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [navigate, location, reloadButtons]); // Added reloadButtons to dependencies

  const handleFieldChange = (id, field, value) => {
    setButtons(prev =>
      prev.map(btn => (btn.id === id ? { ...btn, [field]: value } : btn))
    );
  };

  const saveButton = async (id) => {
    const buttonData = buttons.find(b => b.id === id);
    if (!buttonData) return;
    const { id: btnId, ...dataToUpdate } = buttonData;
    await CustomButton.update(btnId, dataToUpdate);
    alert('Botão salvo!');
  };

  const addNewButton = async () => {
    const newOrder = buttons.length > 0 ? Math.max(...buttons.map(b => b.order)) + 1 : 1;
    await CustomButton.create({
      location,
      label: 'Novo Botão',
      order: newOrder,
      is_visible: true,
      variant: 'default',
      size: 'lg',
      class_name: 'rounded-none pixel-font'
    });
    await reloadButtons();
  };

  const deleteButton = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este botão?')) {
      await CustomButton.delete(id);
      await reloadButtons();
    }
  };

  const moveButton = async (index, direction) => {
    if (index + direction < 0 || index + direction >= buttons.length) return;
    
    const newButtons = [...buttons];
    const [movedButton] = newButtons.splice(index, 1);
    newButtons.splice(index + direction, 0, movedButton);

    // Re-assign order and update
    const updatePromises = newButtons.map((btn, idx) => 
      CustomButton.update(btn.id, { order: idx + 1 })
    );
    await Promise.all(updatePromises);
    await reloadButtons();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl magazine-title">Gerenciar Botões: <span className="text-purple-700">{location}</span></h1>
          <Link to={createPageUrl("Admin")}>
            <Button variant="outline" className="rounded-none">Voltar ao Admin</Button>
          </Link>
        </div>

        <div className="space-y-6">
          {buttons.map((btn, index) => (
            <Card key={btn.id}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Botão: {btn.label}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => moveButton(index, -1)} disabled={index === 0}>
                      <ArrowUp className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => moveButton(index, 1)} disabled={index === buttons.length - 1}>
                      <ArrowDown className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteButton(btn.id)}>
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm pixel-font mb-1">Rótulo (Texto)</label>
                  <Input value={btn.label} onChange={e => handleFieldChange(btn.id, 'label', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Link (URL Externa)</label>
                  <Input value={btn.url || ''} onChange={e => handleFieldChange(btn.id, 'url', e.target.value)} placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Página Interna</label>
                  <Input value={btn.page_name || ''} onChange={e => handleFieldChange(btn.id, 'page_name', e.target.value)} placeholder="Ex: Sales" />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Variante (Estilo)</label>
                  <Select value={btn.variant} onValueChange={val => handleFieldChange(btn.id, 'variant', val)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Padrão</SelectItem>
                      <SelectItem value="destructive">Destrutivo</SelectItem>
                      <SelectItem value="outline">Contorno</SelectItem>
                      <SelectItem value="secondary">Secundário</SelectItem>
                      <SelectItem value="ghost">Fantasma</SelectItem>
                      <SelectItem value="link">Link</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Tamanho</label>
                  <Select value={btn.size} onValueChange={val => handleFieldChange(btn.id, 'size', val)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Padrão</SelectItem>
                      <SelectItem value="sm">Pequeno</SelectItem>
                      <SelectItem value="lg">Grande</SelectItem>
                      <SelectItem value="icon">Ícone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end pb-2 gap-4">
                   <div className="flex items-center gap-2">
                     <Checkbox id={`visible-${btn.id}`} checked={btn.is_visible} onCheckedChange={val => handleFieldChange(btn.id, 'is_visible', val)} />
                     <label htmlFor={`visible-${btn.id}`} className="body-text">Visível</label>
                   </div>
                   <Button onClick={() => saveButton(btn.id)} className="bg-[#1A1A1A] text-white rounded-none">Salvar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Button onClick={addNewButton} className="bg-blue-600 hover:bg-blue-700 text-white rounded-none">
            <Plus className="w-4 h-4 mr-2" /> Adicionar Novo Botão
          </Button>
        </div>
      </div>
    </div>
  );
}
