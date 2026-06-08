import * as faceapi from 'face-api.js';

const HISTORY_SIZE = 10;
const SCORE_THRESHOLD = 0.4;

class FaceApiService {
  private isLoaded = false;
  private isDetecting = false;
  private expressionHistory: faceapi.FaceExpressions[] = [];

  async loadModels(modelPath = '/models') {
    if (this.isLoaded) return true;
    try {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(modelPath),
        faceapi.nets.faceExpressionNet.loadFromUri(modelPath)
      ]);
      this.isLoaded = true;
      return true;
    } catch (error) {
      console.error('Failed to load face-api models', error);
      return false;
    }
  }

  async detectEmotion(videoElement: HTMLVideoElement) {
    if (!this.isLoaded || videoElement.paused || videoElement.ended || this.isDetecting) {
      return null;
    }

    this.isDetecting = true;
    try {
      const detection = await faceapi
        .detectSingleFace(videoElement, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: SCORE_THRESHOLD }))
        .withFaceExpressions();

      this.isDetecting = false;

      if (detection) {
        const expressions = detection.expressions;
        
        // Push to history
        this.expressionHistory.push(expressions);
        if (this.expressionHistory.length > HISTORY_SIZE) {
          this.expressionHistory.shift();
        }

        // Calculate moving average
        const avgExpressions: Record<string, number> = {};
        for (const exp of this.expressionHistory) {
          for (const [emotion, score] of Object.entries(exp)) {
            avgExpressions[emotion] = (avgExpressions[emotion] || 0) + score;
          }
        }
        
        let maxEmotion = '';
        let maxScore = -1;
        const totalFrames = this.expressionHistory.length;

        for (const emotion in avgExpressions) {
          const avgScore = avgExpressions[emotion] / totalFrames;
          if (avgScore > maxScore) {
            maxScore = avgScore;
            maxEmotion = emotion;
          }
        }

        // Only return if dominant average score is somewhat significant
        if (maxScore > 0.3) {
          return {
            emotion: maxEmotion,
            confidence: maxScore,
            all: avgExpressions
          };
        }
        return null;
      } else {
        // If face is lost briefly, we could clear history, but to prevent flicker,
        // we might slowly drain history. For now, clear it to be safe.
        this.expressionHistory = [];
      }
      return null;
    } catch (e) {
      this.isDetecting = false;
      return null;
    }
  }
}

export const faceApiService = new FaceApiService();
