
export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16'
}

export type CharacterCategory = 'Utama' | 'Mentor & Militer' | 'Musuh' | 'Monster' | 'Pendukung';

export interface Character {
  id: string;
  name: string;
  power: string;
  description: string;
  color: string;
  category: CharacterCategory;
}

export interface Team {
  id: string;
  name: string;
  members: string[];
  description: string;
  color: string;
}

export interface Scene {
  id: string;
  name: string;
  description: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}
