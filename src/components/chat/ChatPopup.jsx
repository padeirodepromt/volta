import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, User as UserIcon, Bot, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatMessage = ({ message }) => {
  const isAssistant = message.role === 'assistant';
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className={`flex items-start gap-3 my-4 ${isAssistant ? '' : 'justify-end'}`}
    >
      {isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={`p-3 rounded-xl max-w-sm text-sm body-text ${isAssistant ? 'bg-white border border-gray-200' : 'bg-gray-800 text-white'}`}>
        <p className="leading-relaxed">{message.content}</p>
      </div>
      {!isAssistant && (
        <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <UserIcon className="w-5 h-5 text-gray-600" />
        </div>
      )}
    </motion.div>
  );
};

export default function ChatPopup({ isOpen, onClose, messages, onSendMessage, isLoading, user }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendMessage(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="fixed bottom-28 right-8 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-gray-50/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 flex flex-col origin-bottom-right"
        >
          <header className="p-4 border-b border-gray-200 flex justify-between items-center flex-shrink-0">
            <div>
                <h1 className="font-bold magazine-title text-gray-800">Central de Suporte</h1>
                <p className="text-xs body-text text-gray-500">{user ? 'Conectado como aluno' : 'Conectado como visitante'}</p>
            </div>
            <Button size="icon" variant="ghost" onClick={onClose} className="rounded-full">
              <X className="w-5 h-5" />
            </Button>
          </header>
          
          <div className="flex-grow p-4 overflow-y-auto">
            <AnimatePresence>
              {messages.map((msg, index) => <ChatMessage key={index} message={msg} />)}
            </AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-start gap-3 my-4"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="p-3 rounded-xl bg-white border border-gray-200 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200 bg-white/50 flex-shrink-0">
            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua dúvida..."
                className="flex-grow h-10 rounded-full body-text text-sm"
                disabled={isLoading}
              />
              <Button type="submit" size="icon" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin"/> : <Send className="w-4 h-4" />}
              </Button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}