
export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface HandData {
  landmarks: HandLandmark[];
  handedness: 'Left' | 'Right';
  isPinching: boolean;
  isPalmOpen: boolean;
  isCupped: boolean;
  isFist: boolean;
  score: number;
}

export interface AppState {
  isContained: boolean;
  isGrabbed: boolean;
  particleCount: number;
  fps: number;
}

export enum Gesture {
  NONE = 'NONE',
  GRAB = 'GRAB',
  PUSH = 'PUSH',
  PULL = 'PULL',
  SWIPE = 'SWIPE'
}
