import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, Sparkles, BrainCircuit } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello! I am S45.AI Analyst. Ask me about current IPO subscriptions, GMP trends, or for a quick verdict on open issues.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    try {
      const responseText = await sendMessageToGemini(userMsg.text, history);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
        console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center h-14 w-14 rounded-full bg-s45-dark text-white shadow-xl shadow-s45-teal/30 hover:bg-s45-teal border border-s45-accent/30 transition-all hover:scale-105"
        >
          <Sparkles size={24} className="text-s45-accent" />
        </button>
      )}

      {isOpen && (
        <div className="flex flex-col w-[350px] sm:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-s45-border overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-4 bg-s45-dark text-white">
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-s45-teal/30 rounded-lg border border-s45-accent/20">
                <BrainCircuit size={18} className="text-s45-accent" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-serif tracking-wide">S45.AI Analyst</h3>
                <span className="text-[10px] text-gray-400 block">Powered by Gemini 3.0</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-s45-offwhite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-s45-dark text-white rounded-tr-none'
                      : 'bg-white text-s45-dark border border-s45-border rounded-tl-none'
                  }`}
                >
                  {msg.role === 'model' ? (
                      <div className="prose prose-sm max-w-none prose-p:text-s45-dark prose-headings:text-s45-dark">
                         {msg.text.split('\n').map((line, i) => <p key={i} className="mb-1 last:mb-0">{line}</p>)}
                      </div>
                  ) : (
                      msg.text
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-s45-border flex items-center space-x-2">
                  <div className="w-2 h-2 bg-s45-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-s45-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-s45-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-s45-border">
            <div className="flex items-center space-x-2 bg-s45-offwhite rounded-xl border border-s45-border px-4 py-2.5 focus-within:ring-2 focus-within:ring-s45-accent/50 focus-within:border-s45-accent/50 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask S45.AI..."
                className="flex-1 bg-transparent border-none focus:outline-none text-sm text-s45-dark placeholder:text-gray-400"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-2 rounded-lg bg-s45-dark text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-s45-teal transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-[10px] text-center text-gray-400 mt-2">
              S45.AI can make mistakes. Not financial advice.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChat;
