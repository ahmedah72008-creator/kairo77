
import React, { useState, useRef, useEffect } from 'react';
import { Message, AIMode } from '../App';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isThinking: boolean;
  activeMode: AIMode;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isThinking, activeMode }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isThinking) {
      onSendMessage(input);
      setInput('');
    }
  };

  const getEngineColor = () => {
    switch (activeMode) {
      case 'gemini-search': return 'text-blue-500 border-blue-500/30 shadow-blue-500/10';
      case 'nano-banana': return 'text-yellow-500 border-yellow-500/30 shadow-yellow-500/10';
      default: return 'text-cyan-500 border-cyan-500/30 shadow-cyan-500/10';
    }
  };

  const getEngineIcon = () => {
    switch (activeMode) {
      case 'gemini-search': return 'fa-brain';
      case 'nano-banana': return 'fa-wand-magic-sparkles';
      default: return 'fa-microchip';
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-xl overflow-hidden shadow-2xl neon-border">
      {/* Terminal Header */}
      <div className="p-3 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full animate-pulse bg-current ${getEngineColor().split(' ')[0]}`}></div>
          <div className={`text-[10px] font-['Orbitron'] tracking-widest uppercase flex items-center gap-2 ${getEngineColor().split(' ')[0]}`}>
            <i className={`fa-solid ${getEngineIcon()}`}></i>
            {activeMode === 'gemini-search' ? 'Gemini Neural Link' : activeMode === 'nano-banana' ? 'Banana Visual Engine' : 'Kairo Core'}
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-1000">
            <div className={`w-20 h-20 rounded-full bg-slate-950 border flex items-center justify-center mb-6 shadow-2xl transition-all duration-500 ${getEngineColor()}`}>
              <i className={`fa-solid ${getEngineIcon()} text-3xl animate-pulse`}></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-['Orbitron'] tracking-wide">
              {activeMode === 'gemini-search' ? 'Neuro-Search Active' : activeMode === 'nano-banana' ? 'Visual Lab Ready' : 'System Initialized'}
            </h3>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
              {activeMode === 'gemini-search' ? 'اسأل Gemini عن أي معلومة من الويب وسيقوم بالبحث عنها فوراً.' : 
               activeMode === 'nano-banana' ? 'اطلب وصفاً لأي صورة وسيقوم محرك نانو بنانا بتوليدها لك.' :
               'تحدث مع نظام كايرو الأساسي أو انتقل للأقسام المتخصصة من القائمة.'}
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col ${msg.role === 'user' ? 'items-start' : 'items-end'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-[90%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${
              msg.role === 'user' 
                ? 'bg-slate-800/80 text-slate-100 rounded-tl-none border-l-4 border-slate-500' 
                : `bg-slate-900/90 text-slate-100 rounded-tr-none border-r-4 ${activeMode === 'gemini-search' ? 'border-blue-500' : activeMode === 'nano-banana' ? 'border-yellow-500' : 'border-cyan-500'}`
            }`}>
              <div className={`text-[10px] uppercase font-bold tracking-widest mb-2 opacity-60 font-['Orbitron'] flex items-center gap-2 ${msg.role === 'user' ? 'text-slate-400' : activeMode === 'gemini-search' ? 'text-blue-400' : activeMode === 'nano-banana' ? 'text-yellow-400' : 'text-cyan-400'}`}>
                <i className={`fa-solid ${msg.role === 'user' ? 'fa-terminal' : getEngineIcon()}`}></i>
                {msg.role === 'user' ? 'User' : activeMode.split('-')[0].toUpperCase()}
              </div>
              <div className="whitespace-pre-wrap mb-3">{msg.text}</div>
              
              {msg.image && (
                <div className="mt-4 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 group relative">
                  <img src={msg.image} alt="Generated Content" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-2 right-2 bg-slate-950/80 text-[8px] text-yellow-500 px-2 py-1 rounded font-['Orbitron']">BANANA_RENDER_v2.5</div>
                </div>
              )}

              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <div className="text-[9px] uppercase font-bold text-blue-400 mb-2 tracking-widest">المصادر المكتشفة:</div>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((source, sIdx) => (
                      <a 
                        key={sIdx} 
                        href={source.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] bg-blue-500/10 text-blue-300 px-2 py-1 rounded border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                      >
                        {source.web.title || 'Source ' + (sIdx + 1)}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex justify-end animate-pulse">
            <div className={`p-4 rounded-2xl rounded-tr-none border-r-4 bg-slate-950/50 ${getEngineColor()}`}>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-['Orbitron'] uppercase tracking-widest">Processing</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-slate-950/80 border-t border-slate-800/50 backdrop-blur-md">
        <div className="relative flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={activeMode === 'gemini-search' ? "ما الذي تريد البحث عنه اليوم؟" : activeMode === 'nano-banana' ? "صف الصورة التي تتخيلها..." : "تحدث مع كايرو..."}
            className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-5 py-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all placeholder:text-slate-600"
            disabled={isThinking}
          />
          <button 
            type="submit"
            disabled={isThinking || !input.trim()}
            className={`w-12 h-12 rounded-xl transition-all disabled:opacity-30 flex items-center justify-center shadow-lg active:scale-95 ${
              activeMode === 'gemini-search' ? 'bg-blue-600 hover:bg-blue-500' : activeMode === 'nano-banana' ? 'bg-yellow-600 hover:bg-yellow-500' : 'bg-cyan-600 hover:bg-cyan-500'
            } text-slate-950`}
          >
            <i className={`fa-solid ${isThinking ? 'fa-spinner fa-spin' : 'fa-bolt'} text-lg`}></i>
          </button>
        </div>
        <div className="mt-2 text-[8px] text-slate-600 text-center uppercase tracking-[0.2em] font-['Orbitron']">
          {activeMode === 'gemini-search' ? 'Gemini 3 Flash Neural Stream' : activeMode === 'nano-banana' ? 'Nano Banana Visual Render' : 'Kairo Central Core'}
        </div>
      </form>
    </div>
  );
};

export default ChatInterface;
