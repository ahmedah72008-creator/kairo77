
import React, { useState, useRef, useEffect } from 'react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'missions' | 'gemini' | 'nano-pro') => void;
  activePage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activePage }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="p-6 flex flex-wrap justify-between items-center z-20 gap-y-4">
      {/* Kairo Styled Logo */}
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
        <div className="relative w-11 h-11 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-cyan-500/40 rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-in-out"></div>
          <div className="absolute inset-2 border border-cyan-400/20 rounded-sm -rotate-12 group-hover:rotate-0 transition-transform duration-500"></div>
          <span className="text-xl font-black text-white font-['Orbitron'] z-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">K</span>
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-black tracking-tight text-white font-['Orbitron'] leading-none">
            KAIRO<span className="text-cyan-500 animate-pulse text-3xl">.</span>
          </h1>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-ping"></div>
            <span className="text-[9px] text-cyan-600 font-bold uppercase tracking-[0.25em]">Central Core</span>
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-4 sm:gap-8 order-last sm:order-none w-full sm:w-auto justify-center">
        <button 
          onClick={() => onNavigate('home')} 
          className={`font-medium transition-colors text-xs uppercase tracking-widest font-['Orbitron'] border-b-2 pb-1 ${
            activePage === 'home' ? 'text-cyan-400 border-cyan-400' : 'text-slate-300 border-transparent hover:border-slate-500'
          }`}
        >
          الرئيسية
        </button>
        <button 
          onClick={() => onNavigate('gemini')} 
          className={`font-medium transition-colors text-xs uppercase tracking-widest font-['Orbitron'] border-b-2 pb-1 ${
            activePage === 'gemini' ? 'text-blue-400 border-blue-400 shadow-[0_4px_10px_-4px_rgba(59,130,246,0.5)]' : 'text-slate-300 border-transparent hover:border-blue-500'
          }`}
        >
          Gemini
        </button>
        <button 
          onClick={() => onNavigate('nano-pro')} 
          className={`font-medium transition-colors text-xs uppercase tracking-widest font-['Orbitron'] border-b-2 pb-1 ${
            activePage === 'nano-pro' ? 'text-yellow-400 border-yellow-400 shadow-[0_4px_10px_-4px_rgba(234,179,8,0.5)]' : 'text-slate-300 border-transparent hover:border-yellow-500'
          }`}
        >
          Nano Banana
        </button>
        <button 
          onClick={() => onNavigate('missions')} 
          className={`font-medium transition-colors text-xs uppercase tracking-widest font-['Orbitron'] border-b-2 pb-1 ${
            activePage === 'missions' ? 'text-cyan-400 border-cyan-400' : 'text-slate-300 border-transparent hover:border-slate-500'
          }`}
        >
          المهمات
        </button>
      </nav>

      <div className="flex items-center gap-6 relative" ref={dropdownRef}>
        <div className="hidden lg:block text-right">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest">معدل الاتصال</div>
          <div className="text-cyan-400 font-bold font-['Orbitron']">99.9 MS</div>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              isProfileOpen ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10' : 'border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-400'
            }`}
          >
            <i className="fa-solid fa-user"></i>
          </button>

          {isProfileOpen && (
            <div className="absolute left-0 mt-3 w-64 bg-slate-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-50 overflow-hidden animate-in fade-in zoom-in duration-200 origin-top-left">
              <div className="p-4 border-b border-slate-800 bg-slate-950/50">
                <div className="text-[10px] text-cyan-500 font-bold uppercase tracking-widest mb-1">ملف المستخدم</div>
                <div className="text-white font-bold font-['Orbitron']">AHMED AL-HABSI</div>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-cyan-500">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="text-[9px] text-slate-500 uppercase font-bold">البريد الإلكتروني</div>
                    <div className="text-xs text-slate-300 truncate">ahmed.ah7@gmail.com</div>
                  </div>
                </div>
              </div>
              <div className="p-2 bg-slate-950/80 border-t border-slate-800">
                <button className="w-full py-2 text-[10px] text-red-500/70 hover:text-red-500 font-bold uppercase tracking-widest transition-colors">
                  تسجيل الخروج
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
