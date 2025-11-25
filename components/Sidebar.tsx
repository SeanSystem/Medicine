import React from 'react';
import { MERIDIANS } from '../constants';
import { MeridianId } from '../types';

interface SidebarProps {
  selectedId: MeridianId | null;
  onSelect: (id: MeridianId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="h-full overflow-y-auto p-4 border-r-2 border-[#d4c5a3] bg-[#fdfbf7] w-72 hidden md:flex flex-col relative shadow-[inset_-5px_0_15px_rgba(0,0,0,0.05)]">
      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 right-2 w-px bg-[#d4c5a3] border-r border-dashed border-[#c2b280]"></div>

      <div className="mb-8 text-center border-b-2 border-[#2c1810] pb-4 mx-4">
        <h1 className="text-3xl font-bold text-[#2c1810] calligraphy tracking-widest">经络目录</h1>
        <div className="text-xs text-[#8c7b64] mt-1 font-serif uppercase tracking-widest">Index of Meridians</div>
      </div>
      
      <div className="space-y-3 px-2 flex-1 relative z-10">
        {MERIDIANS.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            className={`w-full text-left px-4 py-3 transition-all duration-300 flex items-center justify-between group relative overflow-hidden border ${
              selectedId === m.id
                ? 'bg-[#e6dcc0] border-[#2c1810] shadow-sm'
                : 'bg-transparent border-transparent hover:border-[#d4c5a3] hover:bg-[#faf6eb]'
            }`}
          >
            {/* Ink drop indicator */}
            {selectedId === m.id && (
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#b91c1c]"></div>
            )}

            <span className={`text-lg font-serif ${selectedId === m.id ? 'text-[#2c1810] font-bold' : 'text-[#5c4f3f] group-hover:text-[#2c1810]'}`}>
              {m.name}
            </span>
            
            {/* Traditional color dot */}
            <div 
              className={`w-3 h-3 rounded-full border border-black/20`}
              style={{ backgroundColor: m.color }}
            />
          </button>
        ))}
      </div>
      
      <div className="mt-8 text-center text-[#8c7b64] text-xs font-serif opacity-70">
        <p>黄帝内经 • 灵枢</p>
      </div>
    </div>
  );
};

export default Sidebar;