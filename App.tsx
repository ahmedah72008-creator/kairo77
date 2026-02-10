
import React, { useState, useEffect, useRef } from 'react';
import Character from './components/Character';
import Header from './components/Header';
import StatusPanel from './components/StatusPanel';
import ChatInterface from './components/ChatInterface';
import MissionsPage from './components/MissionsPage';
import { GoogleGenAI, Chat } from "@google/genai";

export interface Message {
  role: 'user' | 'bot';
  text: string;
  image?: string;
  sources?: { web: { uri: string, title: string } }[];
}

export type AIMode = 'standard' | 'gemini-search' | 'nano-banana';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'missions' | 'gemini' | 'nano-pro'>('home');
  const [activeMode, setActiveMode] = useState<AIMode>('standard');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isThinking, setIsThinking] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // مؤقت لإخفاء رسالة الترحيب بعد 7 ثوانٍ
    const greetingTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 7000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(greetingTimer);
    };
  }, []);

  const handleSendMessage = async (input: string) => {
    if (!input.trim()) return;
    if (showGreeting) setShowGreeting(false); // إخفاء الترحيب فور بدء المستخدم في الكتابة

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setIsThinking(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      if (activeMode === 'nano-banana' || currentPage === 'nano-pro') {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: [{ parts: [{ text: input }] }],
          config: { imageConfig: { aspectRatio: "1:1" } }
        });

        let imageUrl = '';
        let botText = "إليك الصورة التي تم توليدها بواسطة نانو بنانا.";
        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          else if (part.text) botText = part.text;
        }
        setMessages(prev => [...prev, { role: 'bot', text: botText, image: imageUrl }]);

      } else if (activeMode === 'gemini-search' || currentPage === 'gemini') {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: input,
          config: {
            tools: [{ googleSearch: {} }],
            systemInstruction: "أنت محرك Gemini المتقدم. استخدم البحث لتقديم معلومات دقيقة وحديثة."
          }
        });
        
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        setMessages(prev => [...prev, { role: 'bot', text: response.text || "لم أجد نتائج محددة.", sources }]);

      } else {
        if (!chatRef.current) {
          chatRef.current = ai.chats.create({
            model: 'gemini-3-pro-preview',
            config: {
              systemInstruction: `أنت 'كايرو'. نظام ذكاء اصطناعي تفاعلي. وجه المستخدم لاستخدام Gemini للبحث أو Nano Banana للصور من القائمة العلوية.`,
              thinkingConfig: { thinkingBudget: 32768 },
            },
          });
        }
        const result = await chatRef.current.sendMessage({ message: input });
        setMessages(prev => [...prev, { role: 'bot', text: result.text || "فشل الاتصال." }]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "حدث خطأ في البروتوكول. يرجى المحاولة لاحقاً." }]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleNavigate = (page: any) => {
    setCurrentPage(page);
    setMessages([]); 
    if (page === 'gemini') setActiveMode('gemini-search');
    else if (page === 'nano-pro') setActiveMode('nano-banana');
    else setActiveMode('standard');
  };

  const renderContent = () => {
    if (currentPage === 'missions') return <MissionsPage />;

    const isLabPage = currentPage === 'gemini' || currentPage === 'nano-pro';

    return (
      <div className={`z-10 w-full max-w-7xl flex flex-col ${isLabPage ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center justify-center gap-8 lg:gap-12 animate-in fade-in duration-500`}>
        <div className={`flex flex-col items-center gap-6 ${isLabPage ? 'lg:w-1/4' : 'lg:w-1/3'}`}>
           {!isLabPage && (
             <div className="w-full grid grid-cols-1 gap-3">
               <StatusPanel title="الدرع الطاقي" value={85} color="cyan" icon="fa-shield-halved" />
               <StatusPanel title="نواة النطاق" value={98} color="blue" icon="fa-microchip" />
             </div>
           )}
           
           <div className={`relative transition-all duration-500 ${isLabPage ? 'scale-75 opacity-50' : 'mt-4'}`}>
              <Character mousePos={mousePos} isThinking={isThinking} showGreeting={showGreeting} />
              {isThinking && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-500/20 text-cyan-400 text-[10px] px-3 py-1 rounded border border-cyan-500/50 animate-pulse font-['Orbitron'] tracking-widest uppercase">
                  Active Link
                </div>
              )}
           </div>
           
           {isLabPage && (
             <div className="text-center">
               <h3 className="text-xl font-bold font-['Orbitron'] text-white opacity-80 uppercase tracking-tighter">
                 {currentPage === 'gemini' ? 'Gemini Lab' : 'Banana Lab'}
               </h3>
               <div className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Dedicated Channel</div>
             </div>
           )}
        </div>

        <div className={`w-full ${isLabPage ? 'lg:w-3/4' : 'lg:w-2/3'} flex flex-col h-[700px]`}>
          <div className="mb-4 flex items-center gap-4">
             <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
             <h2 className="text-sm font-bold font-['Orbitron'] text-slate-400 uppercase tracking-[0.3em]">
               {currentPage === 'home' ? 'Central Command' : currentPage === 'gemini' ? 'Neural Search' : 'Visual Engine'}
             </h2>
             <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
          </div>
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isThinking={isThinking} 
            activeMode={activeMode}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen w-full tech-grid overflow-hidden flex flex-col">
      <div className="scanline"></div>
      
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]"></div>

      <Header onNavigate={handleNavigate} activePage={currentPage} />

      <main className="flex-1 flex flex-col items-center justify-center p-4 relative">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] border border-cyan-500/5 rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute w-[600px] h-[600px] border border-blue-500/5 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>
        </div>

        {renderContent()}
      </main>

      <footer className="p-4 border-t border-slate-800 bg-slate-950/80 backdrop-blur-md z-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs sm:text-sm">
          <div className="font-['Orbitron'] tracking-tighter">&copy; Kairo Cybernetics - Gemini & Nano Banana Labs</div>
          <div className="flex gap-4 sm:gap-6 font-['Orbitron'] uppercase tracking-widest text-[9px]">
            <span className={currentPage === 'gemini' ? 'text-blue-400' : ''}>[ Gemini Lab ]</span>
            <span className={currentPage === 'nano-pro' ? 'text-yellow-400' : ''}>[ Banana Lab ]</span>
            <span>Secure Access: v4.4</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
