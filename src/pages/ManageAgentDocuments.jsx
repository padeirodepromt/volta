import React from 'react';
import { User } from '@/api/entities';
import { AgentDocument } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Upload, FileText, Eye, EyeOff, Trash2 } from 'lucide-react';
import FileUpload from '../components/admin/FileUpload';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function ManageAgentDocuments() {
  const [user, setUser] = React.useState(null);
  const [documents, setDocuments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    file_url: '',
    category: 'outros',
    is_active: true
  });

  React.useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await User.me();
      
      if (currentUser.role !== 'admin') {
        window.location.href = createPageUrl('Dashboard');
        return;
      }
      
      setUser(currentUser);
      const docs = await AgentDocument.list('-created_date');
      setDocuments(docs);
    } catch (error) {
      console.error('Erro ao carregar documentos:', error);
      User.loginWithRedirect(window.location.href);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.title || !formData.file_url || saving) return;
    
    setSaving(true);
    try {
      await AgentDocument.create(formData);
      setFormData({
        title: '',
        description: '',
        file_url: '',
        category: 'outros',
        is_active: true
      });
      await loadData();
      alert('Documento adicionado com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar documento:', error);
      alert('Erro ao salvar documento. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (doc) => {
    try {
      await AgentDocument.update(doc.id, { is_active: !doc.is_active });
      await loadData();
    } catch (error) {
      console.error('Erro ao alterar status:', error);
      alert('Erro ao alterar status. Tente novamente.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este documento?')) return;
    
    try {
      await AgentDocument.delete(id);
      await loadData();
    } catch (error) {
      console.error('Erro ao excluir documento:', error);
      alert('Erro ao excluir documento. Tente novamente.');
    }
  };

  const getCategoryLabel = (category) => {
    const labels = {
      manifesto: 'Manifesto',
      conteudo_curso: 'Conteúdo do Curso',
      marketing: 'Marketing',
      processo: 'Processos',
      outros: 'Outros'
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category) => {
    const colors = {
      manifesto: 'bg-purple-100 text-purple-800',
      conteudo_curso: 'bg-blue-100 text-blue-800',
      marketing: 'bg-green-100 text-green-800',
      processo: 'bg-orange-100 text-orange-800',
      outros: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.outros;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="pixel-font text-2xl text-gray-800 animate-pulse">CARREGANDO...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Link to={createPageUrl('Admin')}>
                <Button variant="outline" className="rounded-none">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar ao Admin
                </Button>
              </Link>
              <h1 className="text-3xl font-bold magazine-title text-[#1A1A1A]">
                Documentos do Agente
              </h1>
            </div>
          </div>
          <p className="body-text text-gray-600">
            Gerencie os PDFs que o agente "Mark" pode consultar para gerar conteúdo e responder perguntas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form para adicionar novo documento */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Adicionar Novo Documento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                  TÍTULO DO DOCUMENTO
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Ex: Manifesto VOLTA 2024"
                  className="rounded-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                  CATEGORIA
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full border border-gray-300 rounded-none px-3 py-2"
                >
                  <option value="manifesto">Manifesto</option>
                  <option value="conteudo_curso">Conteúdo do Curso</option>
                  <option value="marketing">Marketing</option>
                  <option value="processo">Processos</option>
                  <option value="outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
                  DESCRIÇÃO
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Descreva o conteúdo do documento..."
                  className="rounded-none h-24"
                />
              </div>

              <FileUpload
                label="ARQUIVO PDF"
                value={formData.file_url}
                onUploadComplete={(url) => setFormData({ ...formData, file_url: url })}
                accept=".pdf"
              />

              <div className="flex items-center space-x-2">
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({...formData, is_active: checked})}
                />
                <Label htmlFor="is_active" className="body-text">
                  Ativo para consulta do agente
                </Label>
              </div>

              <Button 
                onClick={handleSave}
                disabled={saving || !formData.title || !formData.file_url}
                className="w-full bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none pixel-font"
              >
                {saving ? 'SALVANDO...' : 'ADICIONAR DOCUMENTO'}
                <Upload className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Estatísticas */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="magazine-title">Estatísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold pixel-font text-[#1A1A1A]">
                    {documents.length}
                  </div>
                  <p className="body-text text-gray-600">Total de Documentos</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold pixel-font text-green-600">
                    {documents.filter(d => d.is_active).length}
                  </div>
                  <p className="body-text text-gray-600">Ativos</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-2">
                <h4 className="font-semibold body-text">Por Categoria:</h4>
                {['manifesto', 'conteudo_curso', 'marketing', 'processo', 'outros'].map(cat => {
                  const count = documents.filter(d => d.category === cat).length;
                  if (count === 0) return null;
                  return (
                    <div key={cat} className="flex justify-between items-center">
                      <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(cat)}`}>
                        {getCategoryLabel(cat)}
                      </span>
                      <span className="body-text text-gray-600">{count}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Documentos */}
        <Card className="border border-gray-200 mt-8">
          <CardHeader>
            <CardTitle className="magazine-title">Documentos Carregados</CardTitle>
          </CardHeader>
          <CardContent>
            {documents.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="body-text text-gray-600">Nenhum documento carregado ainda.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
                      doc.is_active ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-300 opacity-60'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <FileText className={`w-8 h-8 ${doc.is_active ? 'text-red-500' : 'text-gray-400'}`} />
                      
                      <div className="flex-1">
                        <h3 className="font-semibold body-text text-[#1A1A1A]">
                          {doc.title}
                        </h3>
                        {doc.description && (
                          <p className="body-text text-gray-600 text-sm mt-1">
                            {doc.description}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`px-2 py-1 rounded text-xs ${getCategoryColor(doc.category)}`}>
                            {getCategoryLabel(doc.category)}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(doc.created_date).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleActive(doc)}
                        className="rounded-none"
                      >
                        {doc.is_active ? (
                          <>
                            <EyeOff className="w-4 h-4 mr-1" />
                            Desativar
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 mr-1" />
                            Ativar
                          </>
                        )}
                      </Button>
                      
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(doc.id)}
                        className="rounded-none"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}