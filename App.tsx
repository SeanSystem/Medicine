import React, { useState, useCallback } from 'react';
import { MeridianId, MeridianInfo, Acupoint, AcupointInfo } from './types';
import { MERIDIANS } from './constants';
import BodyMap from './components/BodyMap';
import InfoPanel from './components/InfoPanel';
import Sidebar from './components/Sidebar';
import AcupointModal from './components/AcupointModal';
import { fetchMeridianInfo, fetchAcupointInfo } from './services/geminiService';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<MeridianId | null>(null);
  const [meridianData, setMeridianData] = useState<Record<string, MeridianInfo>>({});
  const [meridianLoading, setMeridianLoading] = useState<boolean>(false);
  
  // Acupoint State
  const [selectedAcupoint, setSelectedAcupoint] = useState<Acupoint | null>(null);
  const [acupointData, setAcupointData] = useState<Record<string, AcupointInfo>>({});
  const [acupointLoading, setAcupointLoading] = useState<boolean>(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSelect = useCallback(async (id: MeridianId) => {
    setSelectedId(id);
    setIsMobileMenuOpen(false); // Close mobile menu on select

    // Check cache first
    if (meridianData[id]) {
      return;
    }

    // Fetch from API
    setMeridianLoading(true);
    const meridianName = MERIDIANS.find(m => m.id === id)?.name || '';
    if (meridianName) {
      const data = await fetchMeridianInfo(meridianName);
      if (data) {
        setMeridianData(prev => ({ ...prev, [id]: data }));
      }
    }
    setMeridianLoading(false);
  }, [meridianData]);

  const handleAcupointClick = useCallback(async (point: Acupoint) => {
    setSelectedAcupoint(point);
    
    // Check cache using unique code (e.g. LU1_L)
    // Note: We strip _L / _R for display but use full key for cache if needed. 
    // Actually, descriptions are same for Left/Right, so we can cache by the base code.
    const baseCode = point.code.replace(/_[LR]$/, '');
    
    if (acupointData[baseCode]) {
      return;
    }

    setAcupointLoading(true);
    const data = await fetchAcupointInfo(point.name, baseCode);
    if (data) {
      setAcupointData(prev => ({ ...prev, [baseCode]: data }));
    }
    setAcupointLoading(false);
  }, [acupointData]);

  const closeAcupointModal = () => {
    setSelectedAcupoint(null);
  };

  // Mobile Select UI
  const MobileSelector = () => (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
       <button 
         onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
         className="w-full bg-[#fdfbf7] text-[#2c1810] p-4 border-2 border-[#2c1810] shadow-lg font-bold flex justify-between items-center calligraphy text-xl"
       >
         <span>{selectedId ? MERIDIANS.find(m => m.id === selectedId)?.name : "选择经脉"}</span>
         <span className={`transform transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`}>▲</span>
       </button>
       
       {isMobileMenuOpen && (
         <div className="absolute bottom-full mb-2 w-full bg-[#fdfbf7] border-2 border-[#2c1810] shadow-2xl max-h-[60vh] overflow-y-auto">
            {MERIDIANS.map(m => (
              <button
                key={m.id}
                onClick={() => handleSelect(m.id)}
                className="block w-full text-left px-4 py-3 text-[#2c1810] hover:bg-[#e6dcc0] border-b border-[#d4c5a3] last:border-0 font-serif"
              >
                 <span className="w-3 h-3 inline-block rounded-full mr-2" style={{backgroundColor: m.color}}></span>
                {m.name}
              </button>
            ))}
         </div>
       )}
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden relative border-[12px] border-[#2c1810]/5 box-border">
      {/* Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] z-50 mix-blend-multiply"></div>

      {/* Left Sidebar (Desktop) */}
      <Sidebar selectedId={selectedId} onSelect={handleSelect} />

      {/* Main Visual Area */}
      <div className="flex-1 flex flex-col relative bg-[#f4ecd8]/50">
        <header className="absolute top-0 left-0 p-8 z-10 pointer-events-none w-full flex flex-col items-center md:items-start">
          <div className="border-b-4 border-[#b91c1c] pb-2 mb-2">
            <h1 className="text-5xl font-black text-[#2c1810] tracking-widest calligraphy drop-shadow-sm">
              人体经脉图
            </h1>
          </div>
          <p className="text-[#5c4f3f] text-lg font-serif italic tracking-wide">
            Traditional Chinese Medicine Meridians
          </p>
          
          {/* Decorative Stamp */}
          <div className="absolute top-6 right-8 opacity-40 md:opacity-80 hidden md:block border-4 border-[#b91c1c] p-2 rounded-sm rotate-12">
             <div className="text-[#b91c1c] text-xs font-bold border border-[#b91c1c] p-1 writing-vertical-rl">
                岐黄之术
             </div>
          </div>
        </header>

        {/* Ancient Map Container */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center">
          <BodyMap 
            selectedId={selectedId} 
            onSelect={handleSelect} 
            onAcupointClick={handleAcupointClick}
          />
        </div>
        
        <MobileSelector />
      </div>

      {/* Right Info Panel */}
      <div className={`
        fixed inset-y-0 right-0 w-full md:w-96 transform transition-transform duration-500 ease-in-out z-40
        ${selectedId ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
        md:relative md:transform-none
        shadow-[-10px_0_20px_rgba(0,0,0,0.1)]
      `}>
         {/* Close button for mobile */}
         <button 
           onClick={() => setSelectedId(null)}
           className="md:hidden absolute top-4 right-4 z-50 text-[#2c1810] p-2 bg-[#fdfbf7] border border-[#2c1810] rounded-full shadow-lg"
         >
           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
           </svg>
         </button>

         <InfoPanel 
           selectedId={selectedId} 
           info={selectedId ? meridianData[selectedId] : null} 
           loading={meridianLoading}
         />
      </div>

      {/* Acupoint Modal Overlay */}
      {selectedAcupoint && (
        <AcupointModal 
          info={selectedAcupoint ? acupointData[selectedAcupoint.code.replace(/_[LR]$/, '')] : null}
          loading={acupointLoading}
          onClose={closeAcupointModal}
          pointName={selectedAcupoint.name}
        />
      )}
    </div>
  );
};

export default App;