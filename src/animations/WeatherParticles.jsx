import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const particleConfig = {
  rain: { count: 700, color: '#9bdcff', size: 0.035, speed: 0.045, spread: [9, 8, 5] },
  stormRain: { count: 950, color: '#bfd7ff', size: 0.04, speed: 0.065, spread: [9, 8, 5] },
  thunderstorm: { count: 1100, color: '#e0e7ff', size: 0.042, speed: 0.074, spread: [10, 9, 6] },
  snow: { count: 560, color: '#eff6ff', size: 0.06, speed: 0.014, spread: [10, 8, 5] },
  fog: { count: 380, color: '#dbeafe', size: 0.085, speed: 0.006, spread: [9, 5, 4] },
  stars: { count: 340, color: '#dbeafe', size: 0.032, speed: 0.002, spread: [10, 8, 5] },
  clouds: { count: 240, color: '#dbeafe', size: 0.055, speed: 0.004, spread: [10, 6, 5] },
  sun: { count: 260, color: '#fde68a', size: 0.045, speed: 0.004, spread: [9, 6, 5] },
};

const getConfig = (effect, intensity) => {
  const base = particleConfig[effect] ?? particleConfig.clouds;
  const multiplier = intensity === 'heavy' ? 1.25 : intensity === 'light' ? 0.72 : 1;

  return {
    ...base,
    count: Math.round(base.count * multiplier),
    speed: base.speed * (intensity === 'heavy' ? 1.18 : intensity === 'light' ? 0.78 : 1),
  };
};

const ParticleField = ({ effect, intensity }) => {
  const pointsRef = useRef();
  const config = getConfig(effect, intensity);
  const positions = useMemo(() => {
    const values = new Float32Array(config.count * 3);
    const [spreadX, spreadY, spreadZ] = config.spread;

    for (let i = 0; i < config.count; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * spreadX;
      values[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
      values[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
    }

    return values;
  }, [config.count, config.spread]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) {
      return;
    }

    const geometryPositions = pointsRef.current.geometry.attributes.position.array;
    const wind = Math.sin(clock.elapsedTime * 0.18) * 0.004;
    const falling = ['rain', 'stormRain', 'thunderstorm', 'snow'].includes(effect);

    for (let i = 0; i < geometryPositions.length; i += 3) {
      if (falling) {
        geometryPositions[i + 1] -= config.speed;
        geometryPositions[i] += effect === 'snow' ? Math.sin(clock.elapsedTime + i) * 0.0025 : wind;

        if (geometryPositions[i + 1] < -4.5) {
          geometryPositions[i + 1] = 4.5;
          geometryPositions[i] = (Math.random() - 0.5) * config.spread[0];
        }
      } else {
        geometryPositions[i] += config.speed + wind;

        if (geometryPositions[i] > 5) {
          geometryPositions[i] = -5;
        }
      }
    }

    pointsRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.08;
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={new THREE.Color(config.color)}
        size={config.size}
        sizeAttenuation
        transparent
        opacity={effect === 'fog' ? 0.42 : 0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const WeatherParticles = ({ theme, intensity }) => (
  <div className="particle-canvas" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true }}>
      <ambientLight intensity={0.7} />
      <ParticleField effect={theme?.effect ?? 'clouds'} intensity={intensity} />
    </Canvas>
  </div>
);

export default WeatherParticles;
