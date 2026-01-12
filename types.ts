
export enum CopyMode {
  STANDARD = 'standard',
  ADULT = 'adult'
}

export type CopyLength = 'short' | 'long';

export interface CopyOutput {
  headline: string;
  body: string;
  cta: string;
  analysis: string;
}

export interface SavedCopy extends CopyOutput {
  id: string;
  date: string;
  mode: CopyMode;
  length: CopyLength;
}

export interface FormState {
  persona: string;
  goal: string;
  tone: string;
  triggers: string[];
  rawCopy: string;
  useEmojis: boolean;
  copyLength: CopyLength;
}

export const TRIGGER_OPTIONS = [
  "Escassez",
  "Urgência",
  "Prova Social",
  "Curiosidade",
  "Autoridade",
  "Reciprocidade",
  "Medo de Perder (FOMO)",
  "Exclusividade",
  "Inimigo Comum",
  "Desejo Primário",
  "Luxúria Extrema",
  "Dominação",
  "Pecado/Proibido"
];

export const TONE_OPTIONS = [
  "Autoritário",
  "Empático",
  "Provocador",
  "Luxuoso",
  "Misterioso",
  "Agressivo",
  "Depravado",
  "Submisso",
  "Dominante"
];
