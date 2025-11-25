import React from 'react';
import { AcupointInfo } from '../types';

interface AcupointModalProps {
  info: AcupointInfo | null;
  loading: boolean;
  onClose: () => void;
  pointName?: string;
}

const AcupointModal: React.FC<AcupointModalProps> = ({ info, loading, onClose, pointName }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="relative w-full max-w-lg bg-[#fdfbf7] border-2 border-[#2c1810] shadow-2xl p-8"
        onClick={(e) => e.stopPropagation()}
        style={{
           backgroundImage: `url("https://www.transparenttextures.com/patterns/rice-paper-2.png")`
        }}
      >
        {/* Corner Decors */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#b91c1c]"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#b91c1c]"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#b91c1c]"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#b91c1c]"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#2c1810] hover:text-[#b91c1c] font-serif text-xl"
        >
          ✕
        </button>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
             <div className="w-12 h-12 border-4 border-[#b91c1c] border-t-transparent rounded-full animate-spin"></div>
             <p className="text-[#8c7b64] font-serif animate-pulse">正在查阅医典...</p>
          </div>
        ) : info ? (
          <div className="space-y-6">
            <header className="text-center border-b-2 border-[#2c1810] pb-4 border-dashed">
               <h2 className="text-4xl font-bold text-[#b91c1c] calligraphy mb-1">{info.name}</h2>
               <span className="text-sm font-serif text-[#5c4f3f] bg-[#e6dcc0] px-2 py-1 rounded">{info.code}</span>
            </header>

            <div className="space-y-4 font-serif text-[#2c1810]">
              <div>
                <h4 className="font-bold text-[#b91c1c] mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#b91c1c] rotate-45 inline-block"></span> 定位
                </h4>
                <p className="pl-4 leading-relaxed text-sm md:text-base">{info.location}</p>
              </div>

              <div>
                <h4 className="font-bold text-[#b91c1c] mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#b91c1c] rotate-45 inline-block"></span> 功效
                </h4>
                <p className="pl-4 leading-relaxed text-sm md:text-base">{info.function}</p>
              </div>

              <div>
                <h4 className="font-bold text-[#b91c1c] mb-1 flex items-center gap-2">
                   <span className="w-2 h-2 bg-[#b91c1c] rotate-45 inline-block"></span> 主治
                </h4>
                <div className="pl-4 bg-[#f4ecd8]/50 p-3 border-l-2 border-[#d4c5a3]">
                  <p className="leading-relaxed text-sm md:text-base">{info.indications}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#b91c1c] mb-1 flex items-center gap-2">
                   <span className="w-2 h-2 bg-[#b91c1c] rotate-45 inline-block"></span> 刺灸法
                </h4>
                <p className="pl-4 text-sm text-[#5c4f3f] italic">{info.technique}</p>
              </div>
            </div>
            
            <div className="text-center pt-4 opacity-50">
               <span className="calligraphy text-2xl text-[#b91c1c]">妙手回春</span>
            </div>
          </div>
        ) : (
           <div className="text-center py-10 text-[#b91c1c]">
             <h3 className="text-xl font-bold mb-2">获取信息失败</h3>
             <p>请检查网络设置或稍后再试。</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default AcupointModal;