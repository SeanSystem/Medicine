import { MeridianId, MeridianData } from './types';

// =====================================================================
// ANATOMICAL PATHS (TCM Bronze Man Style)
// Coordinate System: 300x600, Center X: 150
// =====================================================================

// Main Body Silhouette - Detailed with hands/feet/ears
export const BODY_SILHOUETTE = "M150 25 C132 25 120 38 120 60 C120 75 125 85 132 90 C105 100 85 115 80 145 L75 240 C72 260 60 280 50 320 L40 350 L35 360 C35 365 38 370 45 365 L55 355 L65 365 L70 340 C80 300 90 270 100 250 L100 350 L105 450 L110 550 L105 565 L140 565 L140 380 L160 380 L160 565 L195 565 L190 550 L195 450 L200 350 L200 250 C210 270 220 300 230 340 L235 365 L245 355 L255 365 C262 370 265 365 265 360 L260 350 L250 320 C240 280 228 260 225 240 L220 145 C215 115 195 100 168 90 C175 85 180 75 180 60 C180 38 168 25 150 25 Z";

// Muscle Contours & Definition (Shadows)
export const BODY_MUSCLES = [
  // Neck muscles (Sternocleidomastoid)
  "M135 90 Q142 110 150 115 Q158 110 165 90",
  // Clavicles
  "M130 100 Q150 110 170 100",
  // Pectorals
  "M120 150 Q150 170 180 150",
  "M150 115 L150 200", // Center line
  // Abdominals (Six pack hint)
  "M135 200 Q150 210 165 200",
  "M135 230 Q150 240 165 230",
  // Navel
  "M148 250 A2 2 0 1 0 152 250 A2 2 0 1 0 148 250",
  // Groin lines
  "M110 300 Q150 320 190 300",
  // Knees
  "M115 450 Q125 460 135 450 Q125 440 115 450", // Left
  "M165 450 Q175 460 185 450 Q175 440 165 450", // Right
  // Elbows (Inner)
  "M80 240 Q75 250 85 250", // Left
  "M215 250 Q225 250 220 240", // Right
];

// Facial Features
export const BODY_FACE = [
  // Eyebrows
  "M135 55 Q140 50 145 55",
  "M155 55 Q160 50 165 55",
  // Closed Eyes
  "M136 60 Q140 62 144 60",
  "M156 60 Q160 62 164 60",
  // Nose
  "M150 55 L148 68 L152 68 Z",
  // Mouth
  "M145 78 Q150 82 155 78",
  // Ears
  "M120 55 Q115 65 122 75",
  "M180 55 Q185 65 178 75",
];

export const MERIDIANS: MeridianData[] = [
  {
    id: MeridianId.Lung,
    name: '手太阴肺经',
    category: 'Hand Yin',
    color: '#5c7a8a', // Traditional Blue-Grey (Metal)
    path: "M170 140 Q190 140 200 150 T220 180 T240 250 T260 350 T270 450", 
    acupoints: [
      { code: 'LU1', name: '中府', x: 170, y: 140 },
      { code: 'LU5', name: '尺泽', x: 220, y: 180 },
      { code: 'LU7', name: '列缺', x: 250, y: 320 },
      { code: 'LU9', name: '太渊', x: 260, y: 350 },
      { code: 'LU11', name: '少商', x: 270, y: 450 },
    ]
  },
  {
    id: MeridianId.LargeIntestine,
    name: '手阳明大肠经',
    category: 'Hand Yang',
    color: '#7ba3cd', // Light Indigo
    path: "M265 450 Q255 350 235 250 T215 150 T190 100 T170 70",
    acupoints: [
      { code: 'LI1', name: '商阳', x: 265, y: 450 },
      { code: 'LI4', name: '合谷', x: 258, y: 380 },
      { code: 'LI11', name: '曲池', x: 235, y: 250 },
      { code: 'LI15', name: '肩髃', x: 215, y: 150 },
      { code: 'LI20', name: '迎香', x: 170, y: 70 },
    ]
  },
  {
    id: MeridianId.Stomach,
    name: '足阳明胃经',
    category: 'Foot Yang',
    color: '#d4af37', // Earth Gold
    path: "M160 60 L160 100 L170 150 L170 250 L180 350 L180 550",
    acupoints: [
      { code: 'ST1', name: '承泣', x: 160, y: 60 },
      { code: 'ST25', name: '天枢', x: 170, y: 250 },
      { code: 'ST36', name: '足三里', x: 175, y: 380 },
      { code: 'ST40', name: '丰隆', x: 178, y: 450 },
      { code: 'ST45', name: '厉兑', x: 180, y: 550 },
    ]
  },
  {
    id: MeridianId.Spleen,
    name: '足太阴脾经',
    category: 'Foot Yin',
    color: '#c98a4b', // Ochre
    path: "M175 550 L175 350 L165 250 L180 180 L185 140",
    acupoints: [
      { code: 'SP1', name: '隐白', x: 175, y: 550 },
      { code: 'SP6', name: '三阴交', x: 175, y: 450 },
      { code: 'SP10', name: '血海', x: 170, y: 300 },
      { code: 'SP15', name: '大横', x: 175, y: 230 },
      { code: 'SP21', name: '大包', x: 185, y: 140 },
    ]
  },
  {
    id: MeridianId.Heart,
    name: '手少阴心经',
    category: 'Hand Yin',
    color: '#b91c1c', // Cinnabar Red
    path: "M180 145 Q200 160 215 200 T230 300 T245 400 T250 450",
    acupoints: [
      { code: 'HT1', name: '极泉', x: 180, y: 145 },
      { code: 'HT3', name: '少海', x: 215, y: 200 },
      { code: 'HT7', name: '神门', x: 245, y: 400 },
      { code: 'HT8', name: '少府', x: 248, y: 425 },
      { code: 'HT9', name: '少冲', x: 250, y: 450 },
    ]
  },
  {
    id: MeridianId.SmallIntestine,
    name: '手太阳小肠经',
    category: 'Hand Yang',
    color: '#d67c8c', // Light Rouge
    path: "M255 450 Q250 350 230 250 T200 140 T180 80",
    acupoints: [
      { code: 'SI1', name: '少泽', x: 255, y: 450 },
      { code: 'SI3', name: '后溪', x: 252, y: 400 },
      { code: 'SI8', name: '小海', x: 230, y: 250 },
      { code: 'SI9', name: '肩贞', x: 215, y: 180 },
      { code: 'SI19', name: '听宫', x: 180, y: 80 },
    ]
  },
  {
    id: MeridianId.Bladder,
    name: '足太阳膀胱经',
    category: 'Foot Yang',
    color: '#2c4b78', // Deep Indigo
    path: "M140 60 Q130 30 150 20 Q170 30 160 60 L160 150 L155 300 L135 450 L130 550",
    acupoints: [
      { code: 'BL1', name: '睛明', x: 140, y: 60 },
      { code: 'BL13', name: '肺俞', x: 160, y: 150 },
      { code: 'BL23', name: '肾俞', x: 158, y: 220 },
      { code: 'BL40', name: '委中', x: 155, y: 300 },
      { code: 'BL67', name: '至阴', x: 130, y: 550 },
    ]
  },
  {
    id: MeridianId.Kidney,
    name: '足少阴肾经',
    category: 'Foot Yin',
    color: '#4f5d95', // Muted Blue
    path: "M125 550 L135 400 L140 300 L145 200 L145 120",
    acupoints: [
      { code: 'KI1', name: '涌泉', x: 125, y: 550 },
      { code: 'KI3', name: '太溪', x: 132, y: 480 },
      { code: 'KI10', name: '阴谷', x: 140, y: 300 },
      { code: 'KI16', name: '肓俞', x: 145, y: 250 },
      { code: 'KI27', name: '俞府', x: 145, y: 120 },
    ]
  },
  {
    id: MeridianId.Pericardium,
    name: '手厥阴心包经',
    category: 'Hand Yin',
    color: '#a66b96', // Purple Haze
    path: "M160 140 Q180 150 200 200 T220 300 T240 400 T260 450",
    acupoints: [
      { code: 'PC1', name: '天池', x: 160, y: 140 },
      { code: 'PC3', name: '曲泽', x: 200, y: 200 },
      { code: 'PC6', name: '内关', x: 230, y: 350 },
      { code: 'PC8', name: '劳宫', x: 250, y: 425 },
      { code: 'PC9', name: '中冲', x: 260, y: 450 },
    ]
  },
  {
    id: MeridianId.SanJiao,
    name: '手少阳三焦经',
    category: 'Hand Yang',
    color: '#9e8460', // Bronze
    path: "M262 450 Q250 350 230 250 T210 140 T190 70",
    acupoints: [
      { code: 'TE1', name: '关冲', x: 262, y: 450 },
      { code: 'TE5', name: '外关', x: 240, y: 380 },
      { code: 'TE14', name: '肩髎', x: 215, y: 160 },
      { code: 'TE17', name: '翳风', x: 200, y: 100 },
      { code: 'TE23', name: '丝竹空', x: 190, y: 70 },
    ]
  },
  {
    id: MeridianId.GallBladder,
    name: '足少阳胆经',
    category: 'Foot Yang',
    color: '#6e8a4f', // Bamboo Green
    path: "M175 60 Q190 70 185 100 T190 150 T195 250 T195 400 T190 550",
    acupoints: [
      { code: 'GB1', name: '瞳子髎', x: 175, y: 60 },
      { code: 'GB20', name: '风池', x: 185, y: 90 },
      { code: 'GB30', name: '环跳', x: 195, y: 250 },
      { code: 'GB34', name: '阳陵泉', x: 195, y: 320 },
      { code: 'GB44', name: '足窍阴', x: 190, y: 550 },
    ]
  },
  {
    id: MeridianId.Liver,
    name: '足厥阴肝经',
    category: 'Foot Yin',
    color: '#3d6e53', // Pine Green
    path: "M170 550 L170 350 L160 280 L165 200",
    acupoints: [
      { code: 'LR1', name: '大敦', x: 170, y: 550 },
      { code: 'LR3', name: '太冲', x: 170, y: 500 },
      { code: 'LR8', name: '曲泉', x: 165, y: 350 },
      { code: 'LR13', name: '章门', x: 162, y: 240 },
      { code: 'LR14', name: '期门', x: 165, y: 200 },
    ]
  },
  {
    id: MeridianId.Du,
    name: '督脉',
    category: 'Extra',
    color: '#444444', // Dark Ink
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