
import React from 'react';
import { Box } from '@react-three/drei';
import * as THREE from 'three';
import { CUBE_SIZE } from '../constants.tsx';

// Fix for JSX intrinsic errors: Property '...' does not exist on type 'JSX.IntrinsicElements'
const Group = 'group' as any;
const MeshBasicMaterial = 'meshBasicMaterial' as any;

interface CubeContainerProps {
  isGrabbed: boolean;
}

const CubeContainer: React.FC<CubeContainerProps> = ({ isGrabbed }) => {
  const size = CUBE_SIZE * 2;
  
  return (
    <Group>
      {/* Outer Wireframe */}
      <Box args={[size, size, size]}>
        <MeshBasicMaterial 
          color={isGrabbed ? "#60a5fa" : "#3b82f6"} 
          wireframe 
          transparent 
          opacity={isGrabbed ? 0.8 : 0.2} 
        />
      </Box>

      {/* Glow Edges when grabbed */}
      {isGrabbed && (
        <Box args={[size + 0.05, size + 0.05, size + 0.05]}>
          <MeshBasicMaterial 
            color="#93c5fd" 
            wireframe 
            transparent 
            opacity={0.3} 
          />
        </Box>
      )}

      {/* Decorative inner corners */}
      <Box args={[size, size, size]}>
         <MeshBasicMaterial color="#ffffff" wireframe transparent opacity={0.05} />
      </Box>
    </Group>
  );
};

export default CubeContainer;
