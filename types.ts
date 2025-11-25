export enum MeridianId {
  Lung = 'lung',
  LargeIntestine = 'large_intestine',
  Stomach = 'stomach',
  Spleen = 'spleen',
  Heart = 'heart',
  SmallIntestine = 'small_intestine',
  Bladder = 'bladder',
  Kidney = 'kidney',
  Pericardium = 'pericardium',
  SanJiao = 'sanjiao',
  GallBladder = 'gallbladder',
  Liver = 'liver',
  Du = 'du', // Governor Vessel
  Ren = 'ren', // Conception Vessel
}

export interface Acupoint {
  code: string; // e.g., LU1
  name: string; // e.g., 中府
  x: number;
  y: number;
}

export interface MeridianData {
  id: MeridianId;
  name: string;
  category: 'Hand Yin' | 'Hand Yang' | 'Foot Yin' | 'Foot Yang' | 'Extra';
  color: string;
  path: string; // SVG path data
  acupoints: Acupoint[];
}

export interface MeridianInfo {
  description: string;
  direction: string;
  indications: string;
  keyPoints: string[];
}

export interface AcupointInfo {
  name: string;
  code: string;
  location: string;
  function: string; // Traditional functions (e.g. Clears Heat)
  indications: string; // Symptoms treated
  technique: string; // Needling method
}