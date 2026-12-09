// All Three.js code lives here and is loaded after the page text.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { palettes } from '../data';

// Pointer position for the whole window, from -1 to 1
const pointer = { x: 0, y: 0 };
window.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
}, { passive: true });

/* ---------- Background: a rolling field of points ---------- */

function Waves({ color, animate }) {
  const ref = useRef();
  const COLS = 90;
  const ROWS = 50;
  const positions = useMemo(() => {
    const array = new Float32Array(COLS * ROWS * 3);
    for (let x = 0; x < COLS; x++) {
      for (let z = 0; z < ROWS; z++) {
        const i = (x * ROWS + z) * 3;
        array[i] = (x - COLS / 2) * 0.35;
        array[i + 2] = (z - ROWS / 2) * 0.35;
      }
    }
    return array;
  }, []);

  useFrame(({ clock, camera }) => {
    const t = animate ? clock.elapsedTime : 0;
    const attribute = ref.current.geometry.attributes.position;
    const array = attribute.array;
    for (let i = 0; i < array.length; i += 3) {
      array[i + 1] = Math.sin(array[i] * 0.7 + t * 0.9) * 0.28 + Math.cos(array[i + 2] * 0.9 + t * 0.6) * 0.24;
    }
    attribute.needsUpdate = true;
    if (animate) {
      camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.03;
      camera.position.y += (2.2 - pointer.y * 0.5 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
    }
  });

  return (
    <points ref={ref} position={[0, -1.4, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

export function Background({ theme, accent, animate }) {
  return (
    <Canvas
      className="backdrop"
      camera={{ position: [0, 2.2, 7], fov: 55 }}
      dpr={[1, 1.5]}
      frameloop={animate ? 'always' : 'demand'}
      aria-hidden="true"
    >
      <Waves color={palettes[accent][theme][0]} animate={animate} />
    </Canvas>
  );
}

/* ---------- Hero: your photo as a 3D medallion with orbits ---------- */

function Orbit({ radius, tilt, speed, color, animate }) {
  const spin = useRef();
  useFrame((_, delta) => {
    if (animate) spin.current.rotation.z += delta * speed;
  });
  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.008, 8, 128]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <mesh position={[radius, 0, 0]}>
          <icosahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} flatShading />
        </mesh>
      </group>
    </group>
  );
}

function Medallion({ theme, palette, animate, onReady }) {
  const group = useRef();
  const shell = useRef();
  const [texture, setTexture] = useState(null);
  const [accent, dim] = palettes[palette][theme];

  useEffect(() => {
    let loaded;
    new THREE.TextureLoader().load('photo.png', (result) => {
      result.colorSpace = THREE.SRGBColorSpace;
      result.anisotropy = 8;
      loaded = result;
      setTexture(result);
      onReady();
    });
    return () => loaded?.dispose();
  }, [onReady]);

  useFrame(({ clock }, delta) => {
    if (!animate) return;
    group.current.rotation.y += (pointer.x * 0.35 - group.current.rotation.y) * 0.06;
    group.current.rotation.x += (pointer.y * 0.25 - group.current.rotation.x) * 0.06;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.08;
    shell.current.rotation.y += delta * 0.12;
    shell.current.rotation.x += delta * 0.05;
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 3, 4]} intensity={2} />
      <group ref={group}>
        {texture && (
          <mesh position={[0, 0, 0.06]}>
            <circleGeometry args={[1.42, 96]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
        )}
        <mesh>
          <torusGeometry args={[1.45, 0.06, 20, 128]} />
          <meshStandardMaterial color={accent} metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh ref={shell} position={[0, 0, -3.8]}>
          <icosahedronGeometry args={[3.5, 1]} />
          <meshBasicMaterial color={dim} wireframe transparent opacity={0.22} />
        </mesh>
        <Orbit radius={1.9} tilt={[0.88, 0.2, 0]} speed={0.8} color={accent} animate={animate} />
        <Orbit radius={2.15} tilt={[0.82, -0.5, 0.4]} speed={-0.55} color={accent} animate={animate} />
        <Orbit radius={2.3} tilt={[0.3, 0.75, 0]} speed={0.35} color={dim} animate={animate} />
      </group>
    </>
  );
}

export function Portrait({ theme, palette, animate, onReady }) {
  return (
    <Canvas camera={{ position: [0, 0, 6.6], fov: 45 }} dpr={[1, 2]} frameloop={animate ? 'always' : 'demand'}>
      <Medallion theme={theme} palette={palette} animate={animate} onReady={onReady} />
    </Canvas>
  );
}
