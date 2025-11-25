import React, { useState } from 'react';
import { BODY_SILHOUETTE, BODY_MUSCLES, BODY_FACE, MERIDIANS } from '../constants';
import { MeridianId } from '../types';

interface BodyMapProps {
  selectedId: MeridianId | null;
  onSelect: (id: MeridianId) => void;
}

const BodyMap: React.FC<BodyMapProps> = ({ selectedId, onSelect }) => {
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox="0 0 300 600"
        className="h-full w-auto max-h-[85vh] ink-shadow"
        style={{ overflow: 'visible' }}
      >
        {/* Gradients & Filters for Bronze Man Effect */}
        <defs>
          <filter id="roughPaper">
            <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
          </filter>
          
          <filter id="inkStroke">
             <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="turbulence" />
             <feDisplacementMap in2="turbulence" in="SourceGraphic" scale="1" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Bronze Skin Gradient */}
          <radialGradient id="bronzeSkin" cx="0.4" cy="0.4" r="0.8">
            <stop offset="0%" stopColor="#e5c185" /> {/* Light Bronze/Gold */}
            <stop offset="50%" stopColor="#cd7f32" /> {/* Bronze */}
            <stop offset="100%" stopColor="#8b5a2b" /> {/* Dark Bronze */}
          </radialGradient>
          
          {/* Shadow Gradient for Body Volume */}
          <linearGradient id="bodyShade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3d2b1f" stopOpacity="0.4" />
            <stop offset="20%" stopColor="#3d2b1f" stopOpacity="0.1" />
            <stop offset="80%" stopColor="#3d2b1f" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3d2b1f" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Floor Shadow */}
        <ellipse cx="150" cy="570" rx="60" ry="10" fill="#2c1810" opacity="0.3" filter="blur(4px)" />

        {/* --- BRONZE MAN BODY --- */}
        <g filter="url(#roughPaper)">
          {/* Main Silhouette */}
          <path
            d={BODY_SILHOUETTE}
            fill="url(#bronzeSkin)"
            stroke="#5c4033"
            strokeWidth="1"
            className="drop-shadow-lg"
          />
          
          {/* Volume Shading Overlay */}
           <path
            d={BODY_SILHOUETTE}
            fill="url(#bodyShade)"
            stroke="none"
            style={{ mixBlendMode: 'multiply' }}
          />

          {/* Muscle Definitions (Anatomy) */}
          {BODY_MUSCLES.map((d, i) => (
            <path
              key={`muscle-${i}`}
              d={d}
              fill="none"
              stroke="#5c4033" // Dark Brown Stroke
              strokeWidth="0.5"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />
          ))}

          {/* Facial Features */}
          {BODY_FACE.map((d, i) => (
             <path
              key={`face-${i}`}
              d={d}
              fill="none"
              stroke="#3e2723"
              strokeWidth="1"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Meridian Lines */}
        {MERIDIANS.map((meridian) => {
          const isSelected = selectedId === meridian.id;
          const isDimmed = selectedId !== null && !isSelected;

          return (
            <g
              key={meridian.id}
              onClick={() => onSelect(meridian.id)}
              className="cursor-pointer group"
              style={{
                opacity: isDimmed ? 0.1 : 1,
                transition: 'opacity 0.4s ease',
              }}
            >
              {/* Invisible Hit Area */}
              <path
                d={meridian.path}
                fill="none"
                stroke="transparent"
                strokeWidth="25"
                className="z-10"
              />

              {/* Ink Line */}
              <path
                d={meridian.path}
                fill="none"
                stroke={meridian.color}
                strokeWidth={isSelected ? "3" : "1.5"}
                strokeLinecap="round"
                strokeDasharray={isSelected ? "none" : "2 2"} // Dashed when not selected like old diagrams
                filter="url(#inkStroke)"
                className="transition-all duration-300 ease-out"
              />
              
              {/* Acupoints (Cinnabar Dots) */}
              {isSelected && meridian.acupoints.map((point) => (
                <g 
                  key={point.code}
                  className="group/point z-20"
                  onMouseEnter={() => setHoveredPoint(point.code)}
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                   {/* Cinnabar Dot Halo */}
                   <circle
                     cx={point.x}
                     cy={point.y}
                     r="5"
                     fill="#b91c1c" // Cinnabar Red
                     fillOpacity="0.2"
                     className="transition-opacity duration-300"
                   />
                   {/* Solid Ink Dot */}
                   <circle 
                     cx={point.x} 
                     cy={point.y} 
                     r="2.5" 
                     fill="#b91c1c"
                     stroke="none"
                     className="transition-transform duration-200 group-hover/point:scale-150"
                   />
                   
                   {/* Tooltip Label - Vertical Text Style */}
                   <g 
                    className={`transition-opacity duration-200 ${hoveredPoint === point.code ? 'opacity-100' : 'opacity-0'} pointer-events-none`}
                    transform={`translate(${point.x + 10}, ${point.y - 10})`}
                   >
                     <rect x="0" y="-5" width="20" height="60" fill="#fdfbf7" stroke="#2c1810" strokeWidth="1" />
                     <text 
                       x="10" 
                       y="5" 
                       textAnchor="middle" 
                       fill="#2c1810" 
                       fontSize="12" 
                       fontFamily="Ma Shan Zheng, cursive"
                       style={{ writingMode: "vertical-rl" }}
                     >
                       {point.name}
                     </text>
                   </g>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default BodyMap;