
export type Shape = 'circle' | 'square' | 'triangle';
export type AnimationMode = 'breathing' | 'pulse' | 'float';

export interface MessageData {
  id: string;
  category: string;
  label: string;
  icon: string;
  speech: string;
  conceptronParams: {
    color: string;
    shape: Shape;
    toneHz: number;
    asciiChar: string;
    luminosityBase: number;
    opacityBase: number;
    layer: number;
    animationMode: AnimationMode;
  };
}

export interface Conceptron {
  id: number;
  label: string;
  color: string;
  shape: Shape;
  toneHz: number;
  asciiChar: string;
  asciiCode: number;
  luminosityBase: number;
  opacityBase: number;
  layer: number;
  animationMode: AnimationMode;
  timestamp: string;
}
