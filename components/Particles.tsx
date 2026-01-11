
import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { PARTICLE_COUNT, CUBE_SIZE } from '../constants.tsx';

const Points = 'points' as any;
const BufferGeometry = 'bufferGeometry' as any;
const BufferAttribute = 'bufferAttribute' as any;
const ShaderMaterial = 'shaderMaterial' as any;

interface ParticlesProps {
  isContained: boolean;
}

const vertexShader = `
  uniform float uTime;
  uniform float uBoxSize;
  uniform float uIsContained;
  
  attribute vec3 aVelocity;
  attribute vec3 aOffset;
  attribute float aSize;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = aOffset;
    float time = uTime * 0.6;
    
    if (uIsContained > 0.5) {
      float s = uBoxSize;
      pos.x = abs(mod(aOffset.x + aVelocity.x * time + s, s * 4.0) - s * 2.0) - s;
      pos.y = abs(mod(aOffset.y + aVelocity.y * time + s, s * 4.0) - s * 2.0) - s;
      pos.z = abs(mod(aOffset.z + aVelocity.z * time + s, s * 4.0) - s * 2.0) - s;
    } else {
      pos += aVelocity * time * 0.4;
      pos = mod(pos + 25.0, 50.0) - 25.0;
    }

    float speed = length(aVelocity);
    vColor = mix(vec3(0.1, 0.4, 1.0), vec3(1.0, 0.2, 0.1), clamp(speed / 4.0, 0.0, 1.0));
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    // Increased size factor from 300 to 800 for much bigger particles
    gl_PointSize = aSize * (800.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    
    vAlpha = 1.0 - clamp(length(pos) / 30.0, 0.0, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;
    
    // Glowing core effect
    float strength = 1.0 - (dist * 2.0);
    strength = pow(strength, 1.5);
    
    gl_FragColor = vec4(vColor, vAlpha * strength);
  }
`;

const Particles: React.FC<ParticlesProps> = ({ isContained }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const attributes = useMemo(() => {
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const offsets = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    const half = CUBE_SIZE;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      offsets[i * 3 + 0] = (Math.random() - 0.5) * half * 2;
      offsets[i * 3 + 1] = (Math.random() - 0.5) * half * 2;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * half * 2;

      velocities[i * 3 + 0] = (Math.random() - 0.5) * 6.0;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 6.0;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 6.0;

      // Base size increased
      sizes[i] = Math.random() * 0.4 + 0.2;
    }

    return { velocities, offsets, sizes };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const material = pointsRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.getElapsedTime();
      material.uniforms.uIsContained.value = isContained ? 1.0 : 0.0;
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uBoxSize: { value: CUBE_SIZE },
    uIsContained: { value: 1.0 }
  }), []);

  return (
    <Points ref={pointsRef}>
      <BufferGeometry>
        <BufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={new Float32Array(PARTICLE_COUNT * 3)}
          itemSize={3}
        />
        <BufferAttribute
          attach="attributes-aVelocity"
          count={PARTICLE_COUNT}
          array={attributes.velocities}
          itemSize={3}
        />
        <BufferAttribute
          attach="attributes-aOffset"
          count={PARTICLE_COUNT}
          array={attributes.offsets}
          itemSize={3}
        />
        <BufferAttribute
          attach="attributes-aSize"
          count={PARTICLE_COUNT}
          array={attributes.sizes}
          itemSize={1}
        />
      </BufferGeometry>
      <ShaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

export default Particles;
