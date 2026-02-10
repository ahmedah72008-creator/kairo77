
import React from 'react';

const MissionCard: React.FC<{ 
  title: string; 
  description: string; 
  progress: number; 
  status: 'active' | 'completed' | 'locked';
  icon: string;
}> = ({ title, description, progress, status, icon }) => {
  return (
    <div className={`p-6 bg-slate-900/40 border ${status === 'locked' ? 'border-slate-800 opacity-60' : 'border-cyan-500/20'} rounded-xl backdrop-blur-md relative overflow-hidden group hover:border-cyan-500/50 transition-all`}>
      {status === 'completed' && (
        <div className="absolute top-0 left-0 bg-green-500 text-slate-950 text-[10px] font-bold px-3 py-1 uppercase tracking-tighter">
          مكتملة
        </div>
      )}
      
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded bg-slate-800 flex items-center justify-center text-xl ${status === 'locked' ? 'text-slate-600' : 'text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]'}`}>
          <i className={`fa-solid ${status === 'locked' ? 'fa-lock' : icon}`}></i>
        </div>
        <div className="flex-1">
          <h3 className={`font-bold mb-1 ${status === 'locked' ? 'text-slate-500' : 'text-white'}`}>{title}</h3>
          <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
          <span>التقدم</span>
          <span className={status === 'locked' ? '' : 'text-cyan-400'}>{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${status === 'locked' ? 'bg-slate-700' : 'bg-cyan-500'}`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

const MissionsPage: React.FC = () => {
  return (
    <div className="w-full max-w-5xl z-10 animate-in slide-in-from-bottom-8 duration-500 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white font-['Orbitron'] mb-4 uppercase tracking-tighter">
          سجل <span className="text-cyan-400">المهمات</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          المهام الجارية والمجدولة لنظام "كايرو". قم بإكمال المهام لترقية البروتوكولات الأمنية والحصول على ميزات جديدة.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MissionCard 
          title="دمج الأنظمة الأساسية" 
          description="تثبيت واجهات البرمجة الأساسية وربطها بقاعدة البيانات المركزية لضمان استقرار النظام."
          progress={100}
          status="completed"
          icon="fa-network-wired"
        />
        <MissionCard 
          title="تطوير الوعي الاصطناعي" 
          description="تدريب النماذج اللغوية لفهم السياق التقني وتقديم إجابات أكثر دقة وسرعة للمستخدمين."
          progress={85}
          status="active"
          icon="fa-brain"
        />
        <MissionCard 
          title="ترقية جدار الحماية" 
          description="تعزيز طبقات التشفير لمنع الهجمات السيبرانية من الفئة الرابعة وحماية بيانات النواة."
          progress={40}
          status="active"
          icon="fa-shield-virus"
        />
        <MissionCard 
          title="التشفير الكمي" 
          description="مهمة سرية تتطلب مستوى وصول 'المشرف الأعلى'. البيانات مشفرة حالياً."
          progress={0}
          status="locked"
          icon="fa-key"
        />
      </div>

      <div className="mt-12 p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-cyan-500/50 flex items-center justify-center text-cyan-500 animate-[spin_10s_linear_infinite]">
            <i className="fa-solid fa-rotate"></i>
          </div>
          <div>
            <h4 className="font-bold text-cyan-400">تحديث تلقائي</h4>
            <p className="text-xs text-slate-500">يتم تحديث قائمة المهمات كل 24 ساعة بناءً على أداء النظام.</p>
          </div>
        </div>
        <button className="px-6 py-2 bg-cyan-500 text-slate-950 font-bold rounded hover:bg-cyan-400 transition-colors uppercase text-sm tracking-widest font-['Orbitron']">
          تحميل المزيد
        </button>
      </div>
    </div>
  );
};

export default MissionsPage;
