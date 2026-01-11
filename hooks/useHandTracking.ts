
import { useEffect, useRef, useState } from 'react';
import { HandData, HandLandmark } from '../types';
import { PINCH_THRESHOLD, PALM_OPEN_THRESHOLD } from '../constants.tsx';

declare const Hands: any;
declare const Camera: any;
declare const drawConnectors: any;
declare const drawLandmarks: any;
declare const HAND_CONNECTIONS: any;

export const useHandTracking = () => {
  const [handsData, setHandsData] = useState<HandData[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handsRef = useRef<any>(null);

  useEffect(() => {
    videoRef.current = document.getElementById('webcam-source') as HTMLVideoElement;
    canvasRef.current = document.getElementById('landmark-canvas') as HTMLCanvasElement;

    if (!videoRef.current || !canvasRef.current) return;

    const onResults = (results: any) => {
      if (!canvasRef.current) return;
      const canvasCtx = canvasRef.current.getContext('2d');
      if (!canvasCtx) return;

      canvasCtx.save();
      canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

      const processedHands: HandData[] = [];

      if (results.multiHandLandmarks) {
        for (let i = 0; i < results.multiHandLandmarks.length; i++) {
          const landmarks = results.multiHandLandmarks[i];
          const handedness = results.multiHandedness[i].label as 'Left' | 'Right';
          
          // Gesture Logic
          // Pinch: Index tip (8) and Thumb tip (4) distance
          const dx = landmarks[8].x - landmarks[4].x;
          const dy = landmarks[8].y - landmarks[4].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const isPinching = dist < PINCH_THRESHOLD;

          // Palm Open: distance from wrist (0) to middle finger tip (12)
          const midFingerTip = landmarks[12];
          const wrist = landmarks[0];
          const palmDist = Math.sqrt(Math.pow(midFingerTip.x - wrist.x, 2) + Math.pow(midFingerTip.y - wrist.y, 2));
          const isPalmOpen = palmDist > 0.4;
          
          // Fist (Palm Closed): Fingers curled in
          // Check if fingertips are lower than their respective PIP joints (y is inverted)
          const isFist = landmarks[8].y > landmarks[6].y && 
                         landmarks[12].y > landmarks[10].y && 
                         landmarks[16].y > landmarks[14].y && 
                         landmarks[20].y > landmarks[18].y;

          const isCupped = !isPalmOpen && !isPinching && !isFist;

          processedHands.push({
            landmarks,
            handedness,
            isPinching,
            isPalmOpen,
            isCupped,
            isFist,
            score: results.multiHandedness[i].score
          });

          // Draw landmarks on 2D overlay
          drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, { color: isPalmOpen ? '#3b82f6' : '#ef4444', lineWidth: 2 });
          drawLandmarks(canvasCtx, landmarks, { color: isPinching ? '#ffffff' : '#4ade80', radius: 2 });
        }
      }
      
      setHandsData(processedHands);
      canvasCtx.restore();
    };

    const hands = new Hands({
      locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
    });

    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    hands.onResults(onResults);
    handsRef.current = hands;

    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        if (handsRef.current && videoRef.current) {
          await handsRef.current.send({ image: videoRef.current });
        }
      },
      width: 640,
      height: 480
    });

    camera.start();

    return () => {
      camera.stop();
      hands.close();
    };
  }, []);

  return { hands: handsData, videoElement: videoRef.current };
};
