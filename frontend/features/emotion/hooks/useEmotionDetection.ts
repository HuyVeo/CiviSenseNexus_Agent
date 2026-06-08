import { useEffect, useRef, useCallback } from 'react';
import { useEmotionStore } from '../store/useEmotionStore';
import { faceApiService } from '../services/faceApiService';
import { EmotionType } from '../types';

export function useEmotionDetection(intervalMs = 150) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const loopTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastLightCheckTime = useRef<number>(0);
  
  const { 
    setIsDetecting, 
    setModelsLoaded, 
    setDetectionResult, 
    setCameraError,
    setLowLight,
    setFps,
    isModelLoaded
  } = useEmotionStore();

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
      setCameraError(null);
    } catch (err) {
      console.error('Error accessing camera:', err);
      setCameraError('Không thể truy cập Camera. Vui lòng cấp quyền.');
    }
  }, [setCameraError]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  const checkLowLight = useCallback((video: HTMLVideoElement) => {
    const now = Date.now();
    // Only check every 1 second to save CPU
    if (now - lastLightCheckTime.current < 1000) return;
    lastLightCheckTime.current = now;

    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
    }
    const canvas = canvasRef.current;
    canvas.width = 64; // Small size for fast processing
    canvas.height = 48;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let brightnessSum = 0;
    // Calculate average brightness
    for (let i = 0; i < data.length; i += 4) {
      // Perceived brightness formula
      const brightness = (data[i] * 299 + data[i+1] * 587 + data[i+2] * 114) / 1000;
      brightnessSum += brightness;
    }
    
    const avgBrightness = brightnessSum / (data.length / 4);
    // Threshold for low light is around 40
    setLowLight(avgBrightness < 40);
  }, [setLowLight]);

  const detectLoop = useCallback(async () => {
    if (!videoRef.current || !isModelLoaded) {
      loopTimeoutRef.current = setTimeout(detectLoop, intervalMs);
      return;
    }

    const startMs = Date.now();
    
    // Check light
    checkLowLight(videoRef.current);

    // Detect Emotion
    const result = await faceApiService.detectEmotion(videoRef.current);
    if (result && result.emotion) {
      setDetectionResult(result.emotion as EmotionType, result.confidence);
    }

    const elapsed = Date.now() - startMs;
    // Calculate FPS approximation based on loop time + inference
    const currentFps = Math.min(1000 / intervalMs, 1000 / (elapsed || 1));
    setFps(Math.round(currentFps));

    // Adaptive interval to ensure we don't block the main thread
    const nextTick = Math.max(0, intervalMs - elapsed);
    loopTimeoutRef.current = setTimeout(detectLoop, nextTick);
  }, [isModelLoaded, setDetectionResult, intervalMs, checkLowLight, setFps]);

  useEffect(() => {
    // 1. Load models
    let isMounted = true;
    faceApiService.loadModels().then((loaded) => {
      if (isMounted) setModelsLoaded(loaded);
    });

    return () => {
      isMounted = false;
    };
  }, [setModelsLoaded]);

  useEffect(() => {
    // 2. Start Camera on mount
    startCamera();
    
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  useEffect(() => {
    // 3. Start Detection Loop
    let isActive = false;
    if (isModelLoaded && videoRef.current) {
      setIsDetecting(true);
      isActive = true;
      detectLoop();
    }

    return () => {
      if (loopTimeoutRef.current) {
        clearTimeout(loopTimeoutRef.current);
      }
      if (isActive) {
        setIsDetecting(false);
      }
    };
  }, [isModelLoaded, detectLoop, setIsDetecting]);

  return { videoRef };
}
