import React, { useState, useEffect, useCallback } from 'react';
import { User } from '@/api/entities';
import { NavigationLink } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export default function ManageNavigation() {
  const [user, setUser] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const urlParams = new URLSearchParams(window.location.search);
  const locationFilter = urlParams.get('location') || 'header_desktop';

  const reloadLinks = useCallback(async () => {
    const fetchedLinks = await NavigationLink.filter({ location: locationFilter }, 'order');
    setLinks(fetchedLinks);
  }, [locationFilter]);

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
        await reloadLinks();
      } catch (e) {
        navigate(createPageUrl('Home'));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [navigate, locationFilter, reloadLinks]);

  const handleFieldChange = (id, field, value) => {
    setLinks(prev =>
      prev.map(link => (link.id === id ? { ...link, [field]: value } : link))
    );
  };

  const saveLink = async (id) => {
    const linkData = links.find(l => l.id === id);
    if (!linkData) return;
    const { id: linkId, ...dataToUpdate } = linkData;
    await NavigationLink.update(linkId, dataToUpdate);
    alert('Link salvo!');
  };

  const addNewLink = async () => {
    const newOrder = links.length > 0 ? Math.max(...links.map(l => l.order)) + 10 : 10;
    await NavigationLink.create({
      location: locationFilter,
      label: 'Novo Link',
      order: newOrder,
      is_visible: true,
    });
    await reloadLinks();
  };

  const deleteLink = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este link?')) {
      await NavigationLink.delete(id);
      await reloadLinks();
    }
  };

  const moveLink = async (index, direction) => {
    const newLinks = [...links];
    if (index + direction < 0 || index + direction >= newLinks.length) return;
    
    // Simples troca de ordem com o vizinho
    const otherIndex = index + direction;
    const currentOrder = newLinks[index].order;
    newLinks[index].order = newLinks[otherIndex].order;
    newLinks[otherIndex].order = currentOrder;

    await Promise.all([
      NavigationLink.update(newLinks[index].id, { order: newLinks[index].order }),
      NavigationLink.update(newLinks[otherIndex].id, { order: newLinks[otherIndex].order })
    ]);
    await reloadLinks();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl magazine-title">Gerenciar Links de Navegação</h1>
          <Link to={createPageUrl("Admin")}>
            <Button variant="outline" className="rounded-none">Voltar ao Admin</Button>
          </Link>
        </div>

        <div className="mb-6 flex gap-2 border-b">
            <Link to={createPageUrl('ManageNavigation?location=header_desktop')}>
                <Button variant={locationFilter === 'header_desktop' ? 'default' : 'ghost'} className="rounded-none">Menu (Desktop)</Button>
            </Link>
            <Link to={createPageUrl('ManageNavigation?location=header_mobile')}>
                <Button variant={locationFilter === 'header_mobile' ? 'default' : 'ghost'} className="rounded-none">Menu (Mobile)</Button>
            </Link>
            <Link to={createPageUrl('ManageNavigation?location=footer')}>
                <Button variant={locationFilter === 'footer' ? 'default' : 'ghost'} className="rounded-none">Rodapé</Button>
            </Link>
        </div>

        <div className="space-y-6">
          {links.map((link, index) => (
            <Card key={link.id}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Link: {link.label}</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => moveLink(index, -1)} disabled={index === 0}>
                      <ArrowUp className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => moveLink(index, 1)} disabled={index === links.length - 1}>
                      <ArrowDown className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteLink(link.id)}>
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm pixel-font mb-1">Rótulo (Texto)</label>
                  <Input value={link.label} onChange={e => handleFieldChange(link.id, 'label', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Página Interna</label>
                  <Input value={link.page_name || ''} onChange={e => handleFieldChange(link.id, 'page_name', e.target.value)} placeholder="Ex: Sales" />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Link (URL Externa)</label>
                  <Input value={link.url || ''} onChange={e => handleFieldChange(link.id, 'url', e.target.value)} placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm pixel-font mb-1">Ordem</label>
                  <Input type="number" value={link.order} onChange={e => handleFieldChange(link.id, 'order', parseInt(e.target.value, 10))} />
                </div>
                <div className="col-span-1 md:col-span-2 lg:col-span-3 space-y-2">
                    <div className="flex items-center gap-2"><Checkbox id={`visible-${link.id}`} checked={link.is_visible} onCheckedChange={val => handleFieldChange(link.id, 'is_visible', val)} /><label htmlFor={`visible-${link.id}`} className="body-text">Visível</label></div>
                    <div className="flex items-center gap-2"><Checkbox id={`auth-${link.id}`} checked={link.requires_auth} onCheckedChange={val => handleFieldChange(link.id, 'requires_auth', val)} /><label htmlFor={`auth-${link.id}`} className="body-text">Requer Login</label></div>
                    <div className="flex items-center gap-2"><Checkbox id={`admin-${link.id}`} checked={link.requires_admin} onCheckedChange={val => handleFieldChange(link.id, 'requires_admin', val)} /><label htmlFor={`admin-${link.id}`} className="body-text">Requer Admin</label></div>
                    <div className="flex items-center gap-2"><Checkbox id={`noauth-${link.id}`} checked={link.hide_on_auth} onCheckedChange={val => handleFieldChange(link.id, 'hide_on_auth', val)} /><label htmlFor={`noauth-${link.id}`} className="body-text">Esconder se Logado</label></div>
                </div>
                <div className="flex items-end pb-2">
                   <Button onClick={() => saveLink(link.id)} className="bg-[#1A1A1A] text-white rounded-none">Salvar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Button onClick={addNewLink} className="bg-blue-600 hover:bg-blue-700 text-white rounded-none">
            <Plus className="w-4 h-4 mr-2" /> Adicionar Novo Link
          </Button>
        </div>
      </div>
    </div>
  );
}