
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { User } from '@/api/entities';
import { ContentBlock } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { debounce } from 'lodash';

export default function VisualEditor() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [blocks, setBlocks] = useState([]);
  const navigate = useNavigate();
  const [newBlock, setNewBlock] = useState({ area: '', type: 'text', content: '', is_visible: true });

  const urlParams = new URLSearchParams(window.location.search);
  const pageName = urlParams.get('page');

  const loadData = useCallback(async () => {
    if (!pageName) {
      setBlocks([]);
      return;
    }
    setLoading(true);
    try {
      const me = await User.me();
      if (me.role !== 'admin') {
        navigate(createPageUrl('Dashboard'));
        return;
      }
      setUser(me);
      const pageBlocks = await ContentBlock.filter({ page: pageName }, 'area');
      setBlocks(pageBlocks);
    } catch (e) {
      navigate(createPageUrl('Home'));
    } finally {
      setLoading(false);
    }
  }, [pageName, navigate]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const debouncedUpdate = useMemo(
    () => debounce(async (id, content) => {
      try {
        await ContentBlock.update(id, { content });
      } catch (error) {
        console.error("Failed to save content block", error);
      }
    }, 500),
    []
  );

  const handleContentChange = (id, newContent) => {
    setBlocks(prevBlocks =>
      prevBlocks.map(block =>
        block.id === id ? { ...block, content: newContent } : block
      )
    );
    debouncedUpdate(id, newContent);
  };

  if (!pageName) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="body-text text-lg">Nenhuma página selecionada para edição.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-10">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8 pb-4 border-b">
          <h1 className="text-3xl magazine-title">
            Editor Visual: <span className="text-purple-700">{pageName}</span>
          </h1>
          <a href={createPageUrl(pageName)} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="rounded-none">
              Visualizar Página
            </Button>
          </a>
        </div>

        {/* Novo: Criar bloco */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-8">
          <h2 className="magazine-title text-xl mb-3">Adicionar Bloco</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1 pixel-font">Área (ex: hero_title)</label>
              <Input
                value={newBlock.area}
                onChange={(e) => setNewBlock({ ...newBlock, area: e.target.value })}
                placeholder="hero_title"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 pixel-font">Tipo</label>
              <select
                className="border px-3 py-2 rounded w-full"
                value={newBlock.type}
                onChange={(e) => setNewBlock({ ...newBlock, type: e.target.value })}
              >
                <option value="text">text</option>
                <option value="html">html</option>
                <option value="image">image</option>
                <option value="button">button</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button
                className="rounded-none bg-[#1A1A1A] text-white"
                onClick={async () => {
                  if (!pageName || !newBlock.area) return;
                  const created = await ContentBlock.create({
                    page: pageName,
                    area: newBlock.area,
                    type: newBlock.type,
                    content: newBlock.content || '',
                    is_visible: newBlock.is_visible !== false,
                  });
                  setBlocks((prev) => [...prev, created]);
                  setNewBlock({ area: '', type: 'text', content: '', is_visible: true });
                }}
              >
                Criar
              </Button>
            </div>
          </div>
          <div className="mt-3">
            <label className="block text-sm text-gray-600 mb-1 pixel-font">Conteúdo</label>
            <Textarea
              value={newBlock.content}
              onChange={(e) => setNewBlock({ ...newBlock, content: e.target.value })}
              rows={2}
            />
          </div>
        </div>

        {blocks.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border">
            <h2 className="text-xl font-semibold magazine-title">Nenhum bloco de conteúdo encontrado.</h2>
            <p className="body-text text-gray-600 mt-2">Use o formulário acima para criar, por exemplo: hero_subtitle, hero_title e hero_description.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {blocks.map(block => (
              <div key={block.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <label className="block text-sm font-medium text-gray-500 pixel-font mb-2">
                  {block.area}
                </label>
                <Textarea
                  value={block.content || ''}
                  onChange={e => handleContentChange(block.id, e.target.value)}
                  className="w-full body-text text-base rounded-md"
                  rows={block.content?.length > 100 ? 5 : 2}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
