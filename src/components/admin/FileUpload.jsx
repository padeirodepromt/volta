import React, { useState, useRef } from 'react';
import { UploadFile } from '@/api/integrations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Link as LinkIcon, Loader2 } from 'lucide-react';

export default function FileUpload({ label, value, onUploadComplete, accept }) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const result = await UploadFile({ file });
      onUploadComplete(result.file_url);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Falha no upload. Tente novamente.');
    } finally {
      setUploading(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2 pixel-font">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <div className="relative flex-grow">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            readOnly
            value={value || ''}
            placeholder="Nenhum arquivo selecionado"
            className="rounded-none pl-10"
          />
        </div>
        <Button
          type="button"
          onClick={handleButtonClick}
          variant="outline"
          className="rounded-none"
          disabled={uploading}
        >
          {uploading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Upload className="w-4 h-4 mr-2" />
          )}
          {uploading ? 'Enviando...' : 'Enviar'}
        </Button>
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept={accept}
      />
    </div>
  );
}