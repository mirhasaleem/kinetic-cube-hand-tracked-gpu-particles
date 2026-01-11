
import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Particles from './Particles';
import CubeContainer from './CubeContainer';
import HandVisualizer from './HandVisualizer';
import { useHandTracking } from '../hooks/useHandTracking';
import { AppState } from '../types';

interface ExperienceProps {
  appState: AppState;
  setAppState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Group = 'group' as any;

const Experience: React.FC<ExperienceProps> = ({ appState, setAppState }) => {
  const { hands } = useHandTracking();
  const cubeRef = useRef<THREE.Group>(null);
  const targetPosition = useRef(new THREE.Vector3(0, 0, 0));
  const currentRotation = useRef(new THREE.Euler(0, 0, 0));

  useFrame((state, delta) => {
    if (!cubeRef.current) return;

    // Filter specifically for the Right Hand
    const rightHand = hands.find(h => h.handedness === 'Right');

    if (rightHand) {
      // 1. PINCH: STOP ROTATION
      if (rightHand.isPinching) {
        setAppState(prev => !prev.isGrabbed ? { ...prev, isGrabbed: true } : prev);
        // Do nothing to rotation - effectively "locking" it in place
      } else {
        setAppState(prev => prev.isGrabbed ? { ...prev, isGrabbed: false } : prev);
        
        // 2. FINGER SIDE-TO-SIDE / UP-DOWN: ROTATION
        // Use Index Finger Tip (8) for steering
        const indexTip = rightHand.landmarks[8];
        const rotY = (indexTip.x - 0.5) * Math.PI * 2;
        const rotX = (indexTip.y - 0.5) * Math.PI * 2;
        
        cubeRef.current.rotation.y = THREE.MathUtils.lerp(cubeRef.current.rotation.y, rotY, 0.1);
        cubeRef.current.rotation.x = THREE.MathUtils.lerp(cubeRef.current.rotation.x, rotX, 0.1);
      }

      // 3. PALM OPEN/CLOSE: PUSH/PULL
      if (rightHand.isPalmOpen) {
        targetPosition.current.z = -8; // Push Out
      } else if (rightHand.isFist) {
        targetPosition.current.z = 8;  // Pull In
      } else {
        targetPosition.current.z = 0;  // Reset
      }

      cubeRef.current.position.lerp(targetPosition.current, 0.08);
    } else {
      // Idle animation if no hand detected
      cubeRef.current.rotation.y += delta * 0.2;
      cubeRef.current.position.lerp(new THREE.Vector3(0, 0, 0), 0.05);
      setAppState(prev => prev.isGrabbed ? { ...prev, isGrabbed: false } : prev);
    }
  });

  return (
    <>
      <Group ref={cubeRef}>
        <Particles isContained={appState.isContained} />
        <CubeContainer isGrabbed={appState.isGrabbed} />
      </Group>
      <HandVisualizer hands={hands} />
    </>
  );
};

export default Experience;
