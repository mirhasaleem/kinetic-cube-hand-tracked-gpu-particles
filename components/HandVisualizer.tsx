
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Sphere, Line } from '@react-three/drei';
import { HandData } from '../types';

// Fix for JSX intrinsic errors: Property '...' does not exist on type 'JSX.IntrinsicElements'
const Group = 'group' as any;
const MeshBasicMaterial = 'meshBasicMaterial' as any;

interface HandVisualizerProps {
  hands: HandData[];
}

const HandVisualizer: React.FC<HandVisualizerProps> = ({ hands }) => {
  if (hands.length === 0) return null;

  return (
    <Group>
      {hands.map((hand, hIdx) => (
        <Group key={`${hand.handedness}-${hIdx}`}>
          {/* Render Joint Spheres */}
          {hand.landmarks.map((landmark, lIdx) => {
             // Map landmark [0,1] to scene coordinates
             // MediaPipe landmarks are mirrored and inverted for intuitive use
             const x = (landmark.x - 0.5) * 15;
             const y = -(landmark.y - 0.5) * 15;
             const z = -landmark.z * 5;

             return (
               <Sphere key={lIdx} args={[0.08, 16, 16]} position={[x, y, z]}>
                 <MeshBasicMaterial 
                   color={hand.isPinching ? "#f87171" : "#4ade80"} 
                   transparent 
                   opacity={0.6} 
                 />
               </Sphere>
             );
          })}
        </Group>
      ))}
    </Group>
  );
};

export default HandVisualizer;
