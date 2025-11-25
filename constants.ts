import { MeridianId, MeridianData } from './types';

// =====================================================================
// ANATOMICAL PATHS (Classic Acupuncture Model Style)
// Coordinate System: 300x600, Center X: 150
// =====================================================================

// Simplified, Symmetrical Body Silhouette
export const BODY_SILHOUETTE = "M150 20 C130 20 115 35 115 60 C115 80 120 95 125 100 C95 110 75 125 70 155 L65 240 C63 260 55 280 45 320 L35 350 C32 360 35 370 42 370 L52 360 L62 370 L68 340 C78 300 88 270 98 250 L98 350 C98 380 100 420 103 450 L108 550 L103 570 L135 570 L138 450 L142 350 L158 350 L162 450 L165 570 L197 570 L192 550 L197 450 C200 420 202 380 202 350 L202 250 C212 270 222 300 232 340 L238 370 L248 360 L258 370 C265 370 268 360 265 350 L255 320 C245 280 235 260 235 240 L230 155 C225 125 205 110 175 100 C180 95 185 80 185 60 C185 35 170 20 150 20 Z";

// No realistic hair needed for this style
export const BODY_HAIR = ""; 

// Stylized Muscle/Anatomical Lines (Gongbi style)
export const BODY_MUSCLES = [
  // Clavicles (Simple Curve)
  "M125 110 Q150 120 175 110",
  // Pectorals (Clean Arcs)
  "M120 160 Q150 180 180 160",
  "M150 120 L150 210", // Midline
  // Ribcage Arch
  "M130 220 Q150 200 170 220",
  // Navel area
  "M140 250 Q150 260 160 250",
  // Knees (Simple Circles/Arcs)
  "M118 450 Q128 460 138 450", // Left
  "M162 450 Q172 460 182 450", // Right
];

// Simplified Body Features (Line Art)
export const BODY_FEATURES = {
  nipples: [
    { cx: 130, cy: 160, r: 2 }, // Left
    { cx: 170, cy: 160, r: 2 }  // Right
  ],
  navel: "M148 250 A2 2 0 1 0 152 250 A2 2 0 1 0 148 250", // Simple circle
  eyes: [
    { sclera: "M135 65 Q140 60 145 65", iris: { cx: 0, cy: 0, r: 0 } }, // Left Closed Eye (Meditative)
    { sclera: "M155 65 Q160 60 165 65", iris: { cx: 0, cy: 0, r: 0 } }  // Right Closed Eye
  ],
  eyebrows: [
    "M133 58 Q140 54 147 58", // Simple Arcs
    "M153 58 Q160 54 167 58"
  ],
  nose: "M150 60 L148 75 L152 75", // Minimalist nose
  lips: "M145 85 Q150 88 155 85", // Minimalist smile
  ears: [
    "M115 60 Q110 70 118 80",
    "M185 60 Q190 70 182 80"
  ]
};

export const MERIDIANS: MeridianData[] = [
  {
    id: MeridianId.Lung,
    name: '手太阴肺经',
    category: 'Hand Yin',
    color: '#5c7a8a', // Traditional Blue-Grey (Metal)
    // Right: 170 start. Left: 130 start.
    path: "M170 140 Q190 140 200 150 T220 180 T240 250 T260 350 T270 450 M130 140 Q110 140 100 150 T80 180 T60 250 T40 350 T30 450", 
    acupoints: [
      { code: 'LU1_R', name: '中府', x: 170, y: 140 }, { code: 'LU1_L', name: '中府', x: 130, y: 140 },
      { code: 'LU5_R', name: '尺泽', x: 220, y: 180 }, { code: 'LU5_L', name: '尺泽', x: 80, y: 180 },
      { code: 'LU7_R', name: '列缺', x: 250, y: 320 }, { code: 'LU7_L', name: '列缺', x: 50, y: 320 },
      { code: 'LU9_R', name: '太渊', x: 260, y: 350 }, { code: 'LU9_L', name: '太渊', x: 40, y: 350 },
      { code: 'LU11_R', name: '少商', x: 270, y: 450 }, { code: 'LU11_L', name: '少商', x: 30, y: 450 },
    ]
  },
  {
    id: MeridianId.LargeIntestine,
    name: '手阳明大肠经',
    category: 'Hand Yang',
    color: '#7ba3cd', // Light Indigo
    // Right: 265 start. Left: 35 start.
    path: "M265 450 Q255 350 235 250 T215 150 T190 100 T170 70 M35 450 Q45 350 65 250 T85 150 T110 100 T130 70",
    acupoints: [
      { code: 'LI1_R', name: '商阳', x: 265, y: 450 }, { code: 'LI1_L', name: '商阳', x: 35, y: 450 },
      { code: 'LI4_R', name: '合谷', x: 258, y: 380 }, { code: 'LI4_L', name: '合谷', x: 42, y: 380 },
      { code: 'LI11_R', name: '曲池', x: 235, y: 250 }, { code: 'LI11_L', name: '曲池', x: 65, y: 250 },
      { code: 'LI15_R', name: '肩髃', x: 215, y: 150 }, { code: 'LI15_L', name: '肩髃', x: 85, y: 150 },
      { code: 'LI20_R', name: '迎香', x: 170, y: 70 }, { code: 'LI20_L', name: '迎香', x: 130, y: 70 },
    ]
  },
  {
    id: MeridianId.Stomach,
    name: '足阳明胃经',
    category: 'Foot Yang',
    color: '#d4af37', // Earth Gold
    // Right: 160 start. Left: 140 start.
    path: "M160 60 L160 100 L170 150 L170 250 L180 350 L180 550 M140 60 L140 100 L130 150 L130 250 L120 350 L120 550",
    acupoints: [
      { code: 'ST1_R', name: '承泣', x: 160, y: 60 }, { code: 'ST1_L', name: '承泣', x: 140, y: 60 },
      { code: 'ST25_R', name: '天枢', x: 170, y: 250 }, { code: 'ST25_L', name: '天枢', x: 130, y: 250 },
      { code: 'ST36_R', name: '足三里', x: 175, y: 380 }, { code: 'ST36_L', name: '足三里', x: 125, y: 380 },
      { code: 'ST40_R', name: '丰隆', x: 178, y: 450 }, { code: 'ST40_L', name: '丰隆', x: 122, y: 450 },
      { code: 'ST45_R', name: '厉兑', x: 180, y: 550 }, { code: 'ST45_L', name: '厉兑', x: 120, y: 550 },
    ]
  },
  {
    id: MeridianId.Spleen,
    name: '足太阴脾经',
    category: 'Foot Yin',
    color: '#c98a4b', // Ochre
    // Right: 175 start (foot). Left: 125 start.
    path: "M175 550 L175 350 L165 250 L180 180 L185 140 M125 550 L125 350 L135 250 L120 180 L115 140",
    acupoints: [
      { code: 'SP1_R', name: '隐白', x: 175, y: 550 }, { code: 'SP1_L', name: '隐白', x: 125, y: 550 },
      { code: 'SP6_R', name: '三阴交', x: 175, y: 450 }, { code: 'SP6_L', name: '三阴交', x: 125, y: 450 },
      { code: 'SP10_R', name: '血海', x: 170, y: 300 }, { code: 'SP10_L', name: '血海', x: 130, y: 300 },
      { code: 'SP15_R', name: '大横', x: 175, y: 230 }, { code: 'SP15_L', name: '大横', x: 125, y: 230 },
      { code: 'SP21_R', name: '大包', x: 185, y: 140 }, { code: 'SP21_L', name: '大包', x: 115, y: 140 },
    ]
  },
  {
    id: MeridianId.Heart,
    name: '手少阴心经',
    category: 'Hand Yin',
    color: '#b91c1c', // Cinnabar Red
    // Right: 180 start. Left: 120 start.
    path: "M180 145 Q200 160 215 200 T230 300 T245 400 T250 450 M120 145 Q100 160 85 200 T70 300 T55 400 T50 450",
    acupoints: [
      { code: 'HT1_R', name: '极泉', x: 180, y: 145 }, { code: 'HT1_L', name: '极泉', x: 120, y: 145 },
      { code: 'HT3_R', name: '少海', x: 215, y: 200 }, { code: 'HT3_L', name: '少海', x: 85, y: 200 },
      { code: 'HT7_R', name: '神门', x: 245, y: 400 }, { code: 'HT7_L', name: '神门', x: 55, y: 400 },
      { code: 'HT8_R', name: '少府', x: 248, y: 425 }, { code: 'HT8_L', name: '少府', x: 52, y: 425 },
      { code: 'HT9_R', name: '少冲', x: 250, y: 450 }, { code: 'HT9_L', name: '少冲', x: 50, y: 450 },
    ]
  },
  {
    id: MeridianId.SmallIntestine,
    name: '手太阳小肠经',
    category: 'Hand Yang',
    color: '#d67c8c', // Light Rouge
    // Right: 255 start. Left: 45 start.
    path: "M255 450 Q250 350 230 250 T200 140 T180 80 M45 450 Q50 350 70 250 T100 140 T120 80",
    acupoints: [
      { code: 'SI1_R', name: '少泽', x: 255, y: 450 }, { code: 'SI1_L', name: '少泽', x: 45, y: 450 },
      { code: 'SI3_R', name: '后溪', x: 252, y: 400 }, { code: 'SI3_L', name: '后溪', x: 48, y: 400 },
      { code: 'SI8_R', name: '小海', x: 230, y: 250 }, { code: 'SI8_L', name: '小海', x: 70, y: 250 },
      { code: 'SI9_R', name: '肩贞', x: 215, y: 180 }, { code: 'SI9_L', name: '肩贞', x: 85, y: 180 },
      { code: 'SI19_R', name: '听宫', x: 180, y: 80 }, { code: 'SI19_L', name: '听宫', x: 120, y: 80 },
    ]
  },
  {
    id: MeridianId.Bladder,
    name: '足太阳膀胱经',
    category: 'Foot Yang',
    color: '#2c4b78', // Deep Indigo
    // Redefined for bilateral accuracy: Eye -> Head -> Back -> Leg -> Foot Pinky
    // Right: 160(Eye) -> 160(Back) -> 165(Leg) -> 190(Foot Outer)
    // Left: 140(Eye) -> 140(Back) -> 135(Leg) -> 110(Foot Outer)
    path: "M160 60 L160 150 L165 300 L165 450 L190 550 M140 60 L140 150 L135 300 L135 450 L110 550",
    acupoints: [
      { code: 'BL1_R', name: '睛明', x: 160, y: 60 }, { code: 'BL1_L', name: '睛明', x: 140, y: 60 },
      { code: 'BL13_R', name: '肺俞', x: 160, y: 150 }, { code: 'BL13_L', name: '肺俞', x: 140, y: 150 },
      { code: 'BL23_R', name: '肾俞', x: 162, y: 220 }, { code: 'BL23_L', name: '肾俞', x: 138, y: 220 },
      { code: 'BL40_R', name: '委中', x: 165, y: 300 }, { code: 'BL40_L', name: '委中', x: 135, y: 300 },
      { code: 'BL67_R', name: '至阴', x: 190, y: 550 }, { code: 'BL67_L', name: '至阴', x: 110, y: 550 },
    ]
  },
  {
    id: MeridianId.Kidney,
    name: '足少阴肾经',
    category: 'Foot Yin',
    color: '#4f5d95', // Muted Blue
    // Inner leg. Right: 175 start. Left: 125 start.
    path: "M175 550 L165 400 L160 300 L155 200 L155 120 M125 550 L135 400 L140 300 L145 200 L145 120",
    acupoints: [
      { code: 'KI1_R', name: '涌泉', x: 175, y: 550 }, { code: 'KI1_L', name: '涌泉', x: 125, y: 550 },
      { code: 'KI3_R', name: '太溪', x: 168, y: 480 }, { code: 'KI3_L', name: '太溪', x: 132, y: 480 },
      { code: 'KI10_R', name: '阴谷', x: 160, y: 300 }, { code: 'KI10_L', name: '阴谷', x: 140, y: 300 },
      { code: 'KI16_R', name: '肓俞', x: 155, y: 250 }, { code: 'KI16_L', name: '肓俞', x: 145, y: 250 },
      { code: 'KI27_R', name: '俞府', x: 155, y: 120 }, { code: 'KI27_L', name: '俞府', x: 145, y: 120 },
    ]
  },
  {
    id: MeridianId.Pericardium,
    name: '手厥阴心包经',
    category: 'Hand Yin',
    color: '#a66b96', // Purple Haze
    // Right: 160 start. Left: 140 start.
    path: "M160 140 Q180 150 200 200 T220 300 T240 400 T260 450 M140 140 Q120 150 100 200 T80 300 T60 400 T40 450",
    acupoints: [
      { code: 'PC1_R', name: '天池', x: 160, y: 140 }, { code: 'PC1_L', name: '天池', x: 140, y: 140 },
      { code: 'PC3_R', name: '曲泽', x: 200, y: 200 }, { code: 'PC3_L', name: '曲泽', x: 100, y: 200 },
      { code: 'PC6_R', name: '内关', x: 230, y: 350 }, { code: 'PC6_L', name: '内关', x: 70, y: 350 },
      { code: 'PC8_R', name: '劳宫', x: 250, y: 425 }, { code: 'PC8_L', name: '劳宫', x: 50, y: 425 },
      { code: 'PC9_R', name: '中冲', x: 260, y: 450 }, { code: 'PC9_L', name: '中冲', x: 40, y: 450 },
    ]
  },
  {
    id: MeridianId.SanJiao,
    name: '手少阳三焦经',
    category: 'Hand Yang',
    color: '#9e8460', // Bronze
    // Right: 262 start. Left: 38 start.
    path: "M262 450 Q250 350 230 250 T210 140 T190 70 M38 450 Q50 350 70 250 T90 140 T110 70",
    acupoints: [
      { code: 'TE1_R', name: '关冲', x: 262, y: 450 }, { code: 'TE1_L', name: '关冲', x: 38, y: 450 },
      { code: 'TE5_R', name: '外关', x: 240, y: 380 }, { code: 'TE5_L', name: '外关', x: 60, y: 380 },
      { code: 'TE14_R', name: '肩髎', x: 215, y: 160 }, { code: 'TE14_L', name: '肩髎', x: 85, y: 160 },
      { code: 'TE17_R', name: '翳风', x: 200, y: 100 }, { code: 'TE17_L', name: '翳风', x: 100, y: 100 },
      { code: 'TE23_R', name: '丝竹空', x: 190, y: 70 }, { code: 'TE23_L', name: '丝竹空', x: 110, y: 70 },
    ]
  },
  {
    id: MeridianId.GallBladder,
    name: '足少阳胆经',
    category: 'Foot Yang',
    color: '#6e8a4f', // Bamboo Green
    // Right: 175 start. Left: 125 start.
    path: "M175 60 Q190 70 185 100 T190 150 T195 250 T195 400 T190 550 M125 60 Q110 70 115 100 T110 150 T105 250 T105 400 T110 550",
    acupoints: [
      { code: 'GB1_R', name: '瞳子髎', x: 175, y: 60 }, { code: 'GB1_L', name: '瞳子髎', x: 125, y: 60 },
      { code: 'GB20_R', name: '风池', x: 185, y: 90 }, { code: 'GB20_L', name: '风池', x: 115, y: 90 },
      { code: 'GB30_R', name: '环跳', x: 195, y: 250 }, { code: 'GB30_L', name: '环跳', x: 105, y: 250 },
      { code: 'GB34_R', name: '阳陵泉', x: 195, y: 320 }, { code: 'GB34_L', name: '阳陵泉', x: 105, y: 320 },
      { code: 'GB44_R', name: '足窍阴', x: 190, y: 550 }, { code: 'GB44_L', name: '足窍阴', x: 110, y: 550 },
    ]
  },
  {
    id: MeridianId.Liver,
    name: '足厥阴肝经',
    category: 'Foot Yin',
    color: '#3d6e53', // Pine Green
    // Right: 170 start. Left: 130 start.
    path: "M170 550 L170 350 L160 280 L165 200 M130 550 L130 350 L140 280 L135 200",
    acupoints: [
      { code: 'LR1_R', name: '大敦', x: 170, y: 550 }, { code: 'LR1_L', name: '大敦', x: 130, y: 550 },
      { code: 'LR3_R', name: '太冲', x: 170, y: 500 }, { code: 'LR3_L', name: '太冲', x: 130, y: 500 },
      { code: 'LR8_R', name: '曲泉', x: 165, y: 350 }, { code: 'LR8_L', name: '曲泉', x: 135, y: 350 },
      { code: 'LR13_R', name: '章门', x: 162, y: 240 }, { code: 'LR13_L', name: '章门', x: 138, y: 240 },
      { code: 'LR14_R', name: '期门', x: 165, y: 200 }, { code: 'LR14_L', name: '期门', x: 135, y: 200 },
    ]
  },
  {
    id: MeridianId.Du,
    name: '督脉',
    category: 'Extra',
    color: '#444444', // Dark Ink
    // Midline - Single Path
    path: "M150 300 L150 150 L150 20",
    acupoints: [
      { code: 'GV1', name: '长强', x: 150, y: 300 },
      { code: 'GV4', name: '命门', x: 150, y: 250 },
      { code: 'GV14', name: '大椎', x: 150, y: 100 },
      { code: 'GV20', name: '百会', x: 150, y: 20 },
      { code: 'GV26', name: '水沟', x: 150, y: 65 },
    ]
  },
  {
    id: MeridianId.Ren,
    name: '任脉',
    category: 'Extra',
    color: '#8c8c8c', // Light Ink
    // Midline - Single Path
    path: "M150 320 L150 150 L150 80",
    acupoints: [
      { code: 'CV1', name: '会阴', x: 150, y: 320 },
      { code: 'CV4', name: '关元', x: 150, y: 290 },
      { code: 'CV6', name: '气海', x: 150, y: 270 },
      { code: 'CV12', name: '中脘', x: 150, y: 200 },
      { code: 'CV17', name: '膻中', x: 150, y: 150 },
    ]
  },
];