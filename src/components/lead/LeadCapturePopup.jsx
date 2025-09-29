import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lead } from '@/api/entities';
import { createPageUrl } from '@/utils';
import { X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LeadCapturePopup({ isOpen, onClose, lesson }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);

    try {
      await Lead.create({
        name,
        email,
        source: `popup-aula-${lesson?.number || 1}`,
      });
      // Redirect to the lesson page after successful lead capture
      window.location.href = createPageUrl(`Lesson?number=${lesson?.number || 1}`);
    } catch (error) {
      console.error("Failed to capture lead:", error);
      alert('Ocorreu um erro. Tente novamente.');
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full"
          >
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              className="absolute top-3 right-3 rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
            
            <div className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold magazine-title text-gray-800 mb-2">Acesse a Aula #01 Grátis</h2>
              <p className="body-text text-gray-600 mb-6">Deixe seu e-mail para desbloquear a primeira aula da jornada VOLTA e sentir o poder da transformação.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-none text-center"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Seu melhor e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 rounded-none text-center"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gray-800 text-white hover:bg-gray-700 rounded-none h-14 text-lg pixel-font"
                  disabled={loading}
                >
                  {loading ? <Loader2 className="animate-spin" /> : 'ACESSAR AULA AGORA'}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}