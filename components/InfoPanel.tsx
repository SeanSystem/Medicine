import React from 'react';
import { MeridianId, MeridianInfo } from '../types';
import { MERIDIANS } from '../constants';

interface InfoPanelProps {
  selectedId: MeridianId | null;
  info: MeridianInfo | null;
  loading: boolean;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ selectedId, info, loading }) => {
  const meta = MERIDIANS.find((m) => m.id === selectedId);

  if (!selectedId) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-[#8c7b64] p-8 text-center bg-[#fdfbf7] border-l-2 border-[#d4c5a3] paper-panel">
        <div className="border-4 border-[#d4c5a3] p-6 rounded-full opacity-50 mb-4">
          <span className="text-4xl calligraphy text-[#d4c5a3]">气</span>
        </div>
        <p className="text-xl font-serif mb-2">请点击经脉查看详情</p>
        <p className="text-sm font-light italic">"经脉者，所以能决死生，处百病，调虚实，不可不通。"</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-8 overflow-y-auto bg-[#fdfbf7] border-l-2 border-[#d4c5a3] paper-panel custom-scrollbar relative">
      {/* Background seal */}
      <div className="absolute top-10 right-10 opacity-5 pointer-events-none">
         <div className="w-32 h-32 border-4 border-[#2c1810] rounded-full flex items-center justify-center">
            <span className="text-6xl calligraphy font-black">通</span>
         </div>
      </div>

      <div className="mb-8 border-b-2 border-[#2c1810] pb-4">
        <div className="flex items-center gap-3 mb-2">
           <span className="px-2 py-0.5 border border-[#2c1810] text-[#2c1810] text-xs font-serif bg-[#e6dcc0]">
             {meta?.category}
           </span>
           <div className="h-px bg-[#2c1810] flex-1 opacity-20"></div>
        </div>
        <h2 className="text-4xl font-bold text-[#b91c1c] calligraphy tracking-widest drop-shadow-sm">{meta?.name}</h2>
      </div>

      {loading ? (
        <div className="space-y-8 animate-pulse opacity-60">
          <div className="h-4 bg-[#d4c5a3] rounded w-3/4"></div>
          <div className="h-24 bg-[#e6dcc0] rounded border border-[#d4c5a3]"></div>
          <div className="h-4 bg-[#d4c5a3] rounded w-1/2"></div>
          <div className="h-24 bg-[#e6dcc0] rounded border border-[#d4c5a3]"></div>
        </div>
      ) : info ? (
        <div className="space-y-8 animate-fadeIn pb-8 relative z-10">
          <section>
            <h3 className="text-lg font-bold text-[#2c1810] mb-2 calligraphy border-l-4 border-[#b91c1c] pl-3">经脉简介</h3>
            <p className="text-[#2c1810] leading-loose text-lg font-serif text-justify indent-8">
              {info.description}
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-[#2c1810] mb-2 calligraphy border-l-4 border-[#b91c1c] pl-3">循行走向</h3>
            <div className="bg-[#f4ecd8] p-5 border border-[#d4c5a3] shadow-inner">
              <p className="text-[#4a3b2a] text-base leading-relaxed font-serif italic">
                {info.direction}
              </p>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-bold text-[#2c1810] mb-2 calligraphy border-l-4 border-[#b91c1c] pl-3">主要治症</h3>
            <p className="text-[#2c1810] leading-relaxed font-serif">
              {info.indications}
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-[#2c1810] mb-2 calligraphy border-l-4 border-[#b91c1c] pl-3">重点穴位</h3>
            <div className="flex flex-wrap gap-3">
              {info.keyPoints.map((point, i) => (
                <span key={i} className="px-4 py-1 bg-[#b91c1c] text-[#fdfbf7] text-sm font-serif rounded-sm shadow-sm">
                  {point}
                </span>
              ))}
            </div>
          </section>

          {/* Visualized Acupoints Section */}
          {meta && meta.acupoints && meta.acupoints.length > 0 && (
            <section className="pt-6 border-t border-dashed border-[#d4c5a3]">
              <h3 className="text-lg font-bold text-[#2c1810] mb-4 calligraphy border-l-4 border-[#b91c1c] pl-3">分布穴位</h3>
              <div className="grid grid-cols-2 gap-4">
                {meta.acupoints.map((p) => (
                  <div key={p.code} className="bg-[#fff] p-3 border border-[#d4c5a3] flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                    <span className="text-xs text-[#8c7b64] font-serif tracking-tighter">{p.code}</span>
                    <span className="text-lg font-bold text-[#2c1810] calligraphy">{p.name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="text-[#b91c1c] p-4 border border-[#b91c1c] bg-[#fff0f0] rounded font-serif">
          获取数据失败，请检查网络或 API Key 设置。
        </div>
      )}
    </div>
  );
};

export default InfoPanel;