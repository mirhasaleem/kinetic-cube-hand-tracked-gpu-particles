
import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stats } from '@react-three/drei';
import Experience from './components/Experience';
import Overlay from './components/Overlay';
import { AppState } from './types';
import { PARTICLE_COUNT } from './constants.tsx';

// Fix for JSX intrinsic errors: Property '...' does not exist on type 'JSX.IntrinsicElements'
const Color = 'color' as any;
const AmbientLight = 'ambientLight' as any;
const PointLight = 'pointLight' as any;

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    isContained: true,
    isGrabbed: false,
    particleCount: PARTICLE_COUNT,
    fps: 0,
  });

  const [showCalibration, setShowCalibration] = useState(true);

  const toggleMode = () => {
    setAppState(prev => ({ ...prev, isContained: !prev.isContained }));
  };

  return (
    <div className="w-full h-screen bg-black">
      {/* 3D Scene */}
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: false }}>
        <Color attach="background" args={['#050505']} />
        <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={50} />
        <Experience appState={appState} setAppState={setAppState} />
        <AmbientLight intensity={0.5} />
        <PointLight position={[10, 10, 10]} intensity={1} />
      </Canvas>

      {/* UI Overlay */}
      <Overlay 
        appState={appState} 
        toggleMode={toggleMode}
        showCalibration={showCalibration}
        closeCalibration={() => setShowCalibration(false)}
      />

      {/* Performance Stats in development style */}
      <div className="fixed bottom-4 left-4 pointer-events-none opacity-50 text-[10px] font-mono">
        RENDER_ENGINE: THREE_JS<br/>
        PHYSICS_CORE: GPU_SHADERS<br/>
        TRACKING: MEDIAPIPE_V2
      </div>
    </div>
  );
};

export default App;
