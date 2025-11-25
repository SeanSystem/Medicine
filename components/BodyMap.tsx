import React, { useState } from 'react';
import { BODY_SILHOUETTE, BODY_MUSCLES, BODY_FEATURES, MERIDIANS } from '../constants';
import { MeridianId, Acupoint } from '../types';

interface BodyMapProps {
  selectedId: MeridianId | null;
  onSelect: (id: MeridianId) => void;
  onAcupointClick: (point: Acupoint) => void;
}

const BodyMap: React.FC<BodyMapProps> = ({ selectedId, onSelect, onAcupointClick }) => {
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null);

  // Helper to format displayed code
  const getDisplayCode = (code: string) => code.replace(/_[LR]$/, '');

  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox="0 0 300 600"
        className="h-full w-auto max-h-[90vh]"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Paper Texture Filter for Body */}
          <filter id="paperRoughness">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
            <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="2">
              <feDistantLight azimuth="45" elevation="60" />
            </feDiffuseLighting>
            <feComposite operator="in" in2="SourceGraphic" />
          </filter>

          {/* Ink Stroke Gradient */}
          <linearGradient id="inkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c1810" />
            <stop offset="100%" stopColor="#4a3b2a" />
          </linearGradient>

          {/* Acupoint Glow */}
          <filter id="pointGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- MAIN BODY (Line Art Style) --- */}
        <g className="body-layer">
          {/* Shadow/Depth behind body */}
          <path
            d={BODY_SILHOUETTE}
            fill="#e6dcc0"
            transform="translate(4, 4)"
            opacity="0.3"
            filter="blur(4px)"
          />

          {/* Main Body Shape - Warm Paper Color */}
          <path
            d={BODY_SILHOUETTE}
            fill="#f9f5eb" 
            stroke="#2c1810"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Muscle Definitions - Subtle Ink Wash */}
          {BODY_MUSCLES.map((d, i) => (
            <path
              key={`muscle-${i}`}
              d={d}
              fill="none"
              stroke="#8c7b64"
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.4"
            />
          ))}

          {/* Body Features - Navel & Nipples */}
          <path d={BODY_FEATURES.navel} fill="none" stroke="#8c7b64" strokeWidth="1" opacity="0.6"/>
          {BODY_FEATURES.nipples.map((n, i) => (
             <circle key={`nipple-${i}`} cx={n.cx} cy={n.cy} r={n.r} fill="none" stroke="#8c7b64" strokeWidth="1" opacity="0.5" />
          ))}

          {/* Face - Clean Artistic Lines */}
          <g className="face-features" opacity="0.8">
            {/* Ears */}
            {BODY_FEATURES.ears.map((d, i) => (
              <path key={`ear-${i}`} d={d} fill="#f9f5eb" stroke="#2c1810" strokeWidth="1" />
            ))}
            {/* Eyebrows */}
            {BODY_FEATURES.eyebrows.map((d, i) => (
               <path key={`brow-${i}`} d={d} fill="none" stroke="#2c1810" strokeWidth="1.5" strokeLinecap="round" />
            ))}
            {/* Closed/Meditative Eyes */}
             {BODY_FEATURES.eyes.map((eye, i) => (
               <path key={`eye-${i}`} d={eye.sclera} fill="none" stroke="#2c1810" strokeWidth="1.2" strokeLinecap="round" />
             ))}
            {/* Nose */}
            <path d={BODY_FEATURES.nose} fill="none" stroke="#8c7b64" strokeWidth="1" opacity="0.6" />
            {/* Lips */}
            <path d={BODY_FEATURES.lips} fill="none" stroke="#b91c1c" strokeWidth="1" opacity="0.5" />
          </g>
        </g>

        {/* --- MERIDIANS --- */}
        <g className="meridians-layer">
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
                {/* Hit Area */}
                <path
                  d={meridian.path}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="20"
                />

                {/* Meridian Line */}
                <path
                  d={meridian.path}
                  fill="none"
                  stroke={isSelected ? meridian.color : '#2c1810'} // Inactive lines look like ink
                  strokeWidth={isSelected ? "2.5" : "1"}
                  strokeLinecap="round"
                  strokeDasharray={isSelected ? "none" : "4 4"}
                  opacity={isSelected ? 1 : 0.3}
                />

                {/* Acupoints (Only show on active meridian) */}
                {isSelected && meridian.acupoints.map((point) => (
                  <g 
                    key={point.code}
                    className="group/point"
                    onMouseEnter={() => setHoveredPoint(point.code)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent re-triggering meridian select
                      onAcupointClick(point);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                     {/* Halo effect */}
                     {hoveredPoint === point.code && (
                       <circle
                         cx={point.x}
                         cy={point.y}
                         r="10"
                         fill={meridian.color}
                         opacity="0.2"
                         filter="url(#pointGlow)"
                       />
                     )}
                     
                     {/* The Point (Cinnabar Dot style) */}
                     <circle 
                       cx={point.x} 
                       cy={point.y} 
                       r={hoveredPoint === point.code ? 5 : 3} 
                       fill={meridian.color} // Use meridian color or Cinnabar Red #b91c1c
                       stroke="#fff"
                       strokeWidth="1"
                       className="transition-all duration-200"
                     />

                     {/* Tooltip */}
                     <g 
                      className={`transition-all duration-200 ${hoveredPoint === point.code ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} pointer-events-none`}
                      transform={`translate(${point.x}, ${point.y - 12})`}
                     >
                       <g transform="translate(-30, -28)">
                          <rect width="60" height="24" rx="2" fill="#2c1810" />
                          <path d="M25 24 L30 29 L35 24 Z" fill="#2c1810" />
                          <text 
                            x="30" 
                            y="16" 
                            textAnchor="middle" 
                            fill="#fdfbf7" 
                            fontSize="12" 
                            fontWeight="bold"
                            fontFamily="sans-serif"
                          >
                            {getDisplayCode(point.code)} {point.name}
                          </text>
                       </g>
                     </g>
                  </g>
                ))}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export default BodyMap;