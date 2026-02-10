
import React from 'react';

interface StatusPanelProps {
  title: string;
  value: number;
  color: 'cyan' | 'blue' | 'red';
  icon: string;
  className?: string;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ title, value, color, icon, className = "" }) => {
  const colorMap = {
    cyan: 'bg-cyan-500',
    blue: 'bg-blue-500',
    red: 'bg-red-500',
  };

  const textMap = {
    cyan: 'text-cyan-400',
    blue: 'text-blue-400',
    red: 'text-red-400',
  };

  const borderMap = {
    cyan: 'border-cyan-500/20',
    blue: 'border-blue-500/20',
    red: 'border-red-500/20',
  };

  return (
    <div className={`p-4 bg-slate-900/40 backdrop-blur-md border ${borderMap[color]} rounded-lg neon-border min-w-[240px] ${className}`}>
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded bg-slate-800 flex items-center justify-center ${textMap[color]}`}>
            <i className={`fa-solid ${icon}`}></i>
          </div>
          <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{title}</span>
        </div>
        <span className={`text-xs font-bold font-['Orbitron'] ${textMap[color]}`}>{value}%</span>
      </div>
      
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorMap[color]} transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(6,182,212,0.3)]`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StatusPanel;
