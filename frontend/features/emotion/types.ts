export type EmotionType = 
  | 'happy'
  | 'neutral'
  | 'sad'
  | 'angry'
  | 'surprised'
  | 'fearful'
  | 'disgusted';

export interface EmotionDetection {
  emotion: EmotionType;
  confidence: number;
}

export interface EmotionState {
  isDetecting: boolean;
  isModelLoaded: boolean;
  isLowLight: boolean;
  fps: number;
  currentEmotion: EmotionType | null;
  confidence: number;
  history: EmotionDetection[];
  cameraError: string | null;
}

export interface EmotionActions {
  setIsDetecting: (isDetecting: boolean) => void;
  setModelsLoaded: (isLoaded: boolean) => void;
  setLowLight: (isLowLight: boolean) => void;
  setFps: (fps: number) => void;
  setDetectionResult: (emotion: EmotionType, confidence: number) => void;
  setCameraError: (error: string | null) => void;
  clearHistory: () => void;
}

export type EmotionStore = EmotionState & EmotionActions;
