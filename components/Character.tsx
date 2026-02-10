
import React, { useRef, useEffect, useState } from 'react';

interface CharacterProps {
  mousePos: { x: number; y: number };
  isThinking?: boolean;
  showGreeting?: boolean;
}

const Character: React.FC<CharacterProps> = ({ mousePos, isThinking = false, showGreeting = false }) => {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isDizzy, setIsDizzy] = useState(false);
  const [dizzyProgress, setDizzyProgress] = useState(0); // يتراوح من 0 إلى 2000 ملي ثانية
  
  const leftEyeRef = useRef<SVGCircleElement>(null);
  const rightEyeRef = useRef<SVGCircleElement>(null);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastTime = useRef(Date.now());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // منطق تتبع حركة الماوس للعين
    const calculateOffset = (eyeRef: React.RefObject<SVGCircleElement>) => {
      if (!eyeRef.current) return { x: 0, y: 0 };
      const rect = eyeRef.current.getBoundingClientRect();
      const eyeX = rect.left + rect.width / 2;
      const eyeY = rect.top + rect.height / 2;
      const dx = mousePos.x - eyeX;
      const dy = mousePos.y - eyeY;
      const angle = Math.atan2(dy, dx);
      const maxDist = 8;
      const dist = Math.min(maxDist, Math.sqrt(dx * dx + dy * dy) / 15);
      return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist };
    };

    if (!isDizzy) {
      setEyeOffset(calculateOffset(leftEyeRef));
    }

    // منطق حساب "الدوار"
    const now = Date.now();
    const dt = now - lastTime.current;
    
    if (dt > 0 && containerRef.current && !isDizzy) {
      const rect = containerRef.current.getBoundingClientRect();
      const headCenterX = rect.left + rect.width / 2;
      const headCenterY = rect.top + rect.height / 3;

      const distToHead = Math.sqrt(Math.pow(mousePos.x - headCenterX, 2) + Math.pow(mousePos.y - headCenterY, 2));
      
      // إذا كان الماوس قريباً من الرأس (نطاق 160 بكسل)
      if (distToHead < 160) {
        const moveDist = Math.sqrt(
          Math.pow(mousePos.x - lastMousePos.current.x, 2) + 
          Math.pow(mousePos.y - lastMousePos.current.y, 2)
        );
        const velocity = moveDist / dt; // السرعة بكسل/ملي ثانية

        // إذا كانت الحركة سريعة بما يكفي (عتبة السرعة)
        if (velocity > 1.0) {
          setDizzyProgress(prev => {
            const next = prev + dt;
            if (next >= 2000) { // الوصول لثانيتين (2000ms)
              setIsDizzy(true);
              // إنهاء حالة الدوار بعد 5 ثوانٍ
              setTimeout(() => {
                setIsDizzy(false);
                setDizzyProgress(0);
              }, 5000);
              return 2000;
            }
            return next;
          });
        } else {
          // إذا كانت الحركة بطيئة أو توقفت، يتناقص العداد تدريجياً
          setDizzyProgress(prev => Math.max(0, prev - dt * 0.8));
        }
      } else {
        // إذا ابتعد الماوس عن الرأس، ينقص العداد بسرعة
        setDizzyProgress(prev => Math.max(0, prev - dt * 1.5));
      }
    }

    lastMousePos.current = { ...mousePos };
    lastTime.current = now;
  }, [mousePos, isDizzy]);

  // منطق الرمش العشوائي
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (!isDizzy) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 4000 + Math.random() * 3000);
    return () => clearInterval(blinkInterval);
  }, [isDizzy]);

  return (
    <div ref={containerRef} className="relative flex flex-col items-center">
      
      {/* نجوم الدوار */}
      {isDizzy && (
        <div className="absolute -top-10 z-30 pointer-events-none">
          <div className="relative w-32 h-16 animate-[spin_3s_linear_infinite]">
             <i className="fa-solid fa-star text-yellow-400 text-xs absolute top-0 left-0 animate-pulse"></i>
             <i className="fa-solid fa-star text-yellow-500 text-[10px] absolute bottom-0 right-0 animate-pulse delay-75"></i>
             <i className="fa-solid fa-star text-yellow-300 text-xs absolute top-4 left-1/2 animate-pulse delay-150"></i>
             <i className="fa-solid fa-star text-yellow-200 text-[8px] absolute bottom-2 left-1/4 animate-pulse delay-300"></i>
          </div>
        </div>
      )}

      {/* شريط تقدم الدوار (تلميح بصري دقيق) */}
      {!isDizzy && dizzyProgress > 300 && (
        <div className="absolute -top-6 w-24 h-1 bg-slate-800/20 rounded-full overflow-hidden border border-slate-700/30">
          <div className="h-full bg-yellow-400/50 shadow-[0_0_8px_rgba(250,204,21,0.3)]" style={{ width: `${(dizzyProgress/2000)*100}%` }}></div>
        </div>
      )}

      {/* هالة الضوء خلف الروبوت */}
      <div className={`absolute inset-0 bg-cyan-400/20 rounded-full blur-[60px] transition-opacity duration-500 ${isThinking || isDizzy ? 'opacity-100' : 'opacity-0'}`}></div>
      
      <svg 
        width="280" 
        height="280" 
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`drop-shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-transform duration-500 ${isThinking ? 'scale-105' : 'scale-100'}`}
      >
        {/* الظل */}
        <ellipse cx="100" cy="185" rx="50" ry="8" fill="rgba(0,0,0,0.4)" />

        {/* الجسم (ثابت تماماً بدون اهتزاز) */}
        <path 
          d="M60 140C60 140 40 130 40 90C40 50 60 40 100 40C140 40 160 50 160 90C160 130 140 140 140 140L145 165H55L60 140Z" 
          fill="#1e293b" 
          stroke={isThinking ? "#22d3ee" : isDizzy ? "#facc15" : "#0ea5e9"} 
          strokeWidth="2"
        />
        
        {/* لوحة الصدر */}
        <rect x="75" y="145" width="50" height="15" rx="4" fill="#334155" stroke={isDizzy ? "#facc15" : "#0ea5e9"} strokeWidth="1" />
        <circle cx="100" cy="152.5" r="3" fill={isDizzy ? "#facc15" : "#0ea5e9"} className={isThinking ? "animate-ping" : ""} />

        {/* شاشة الوجه */}
        <path 
          d="M55 95C55 70 70 55 100 55C130 55 145 70 145 95C145 120 130 130 100 130C70 130 55 120 55 95Z" 
          fill="#0f172a" 
          stroke={isThinking ? "#22d3ee" : isDizzy ? "#facc15" : "#06b6d4"} 
          strokeWidth="3"
        />

        {/* مقابس العيون */}
        <ellipse cx="80" cy="95" rx="18" ry="22" fill="#e2e8f0" />
        <ellipse cx="120" cy="95" rx="18" ry="22" fill="#e2e8f0" />

        {/* العيون (تتحول لدوامات حلزونية عند الدوار) */}
        {!isDizzy ? (
          <g>
            <g style={{ transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`, transition: 'transform 0.1s ease-out' }}>
              <circle ref={leftEyeRef} cx="80" cy="95" r="10" fill="#0f172a" />
              <circle cx="83" cy="92" r="3" fill="white" fillOpacity="0.8" />
              <circle ref={rightEyeRef} cx="120" cy="95" r="10" fill="#0f172a" />
              <circle cx="123" cy="92" r="3" fill="white" fillOpacity="0.8" />
            </g>
            {/* جفن الرمش */}
            <g style={{ transform: isBlinking ? 'scaleY(1)' : 'scaleY(0)', transformOrigin: 'center 95px', transition: 'transform 0.1s ease-in-out' }}>
               <ellipse cx="80" cy="95" rx="19" ry="23" fill="#0f172a" />
               <ellipse cx="120" cy="95" rx="19" ry="23" fill="#0f172a" />
            </g>
          </g>
        ) : (
          <g>
            {/* عين يسرى حلزونية دوارة */}
            <g className="animate-spin-fast" style={{ transformOrigin: '80px 95px' }}>
               <path d="M80 85C85 85 90 90 90 95C90 100 85 105 80 105C75 105 70 100 70 95C70 92 72 90 75 88" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
            {/* عين يمنى حلزونية دوارة */}
            <g className="animate-spin-fast" style={{ transformOrigin: '120px 95px' }}>
               <path d="M120 85C125 85 130 90 130 95C130 100 125 105 120 105C115 105 110 100 110 95C110 92 112 90 115 88" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* الهوائيات */}
        <path d="M55 75L40 60" stroke={isDizzy ? "#facc15" : "#06b6d4"} strokeWidth="4" strokeLinecap="round" />
        <path d="M145 75L160 60" stroke={isDizzy ? "#facc15" : "#06b6d4"} strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="60" r="4" fill={isDizzy ? "#facc15" : "#06b6d4"} className={isThinking ? "animate-pulse" : ""} />
        <circle cx="160" cy="60" r="4" fill={isDizzy ? "#facc15" : "#06b6d4"} className={isThinking ? "animate-pulse" : ""} />

        {/* الفم */}
        <path 
          d={isDizzy ? "M85 115C90 112 110 112 115 115" : "M85 118C85 118 90 122 100 122C110 122 115 118 115 118"} 
          stroke={isThinking || isDizzy ? (isDizzy ? "#facc15" : "#22d3ee") : "#06b6d4"} 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
      </svg>
    </div>
  );
};

export default Character;
