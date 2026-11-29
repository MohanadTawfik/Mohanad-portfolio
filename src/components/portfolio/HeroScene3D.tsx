import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface HeroScene3DProps {
  reducedMotion: boolean;
  onReady: () => void;
}

interface NodeSeed {
  radius: number;
  angle: number;
  yOffset: number;
  scale: number;
  speed: number;
  isAccent: boolean;
}

const ORBIT_NODES: NodeSeed[] = Array.from({ length: 16 }, (_, i) => {
  const t = i / 16;
  return {
    radius: 2.05 + (i % 3) * 0.42,
    angle: t * Math.PI * 2,
    yOffset: Math.sin(i * 1.7) * 0.95,
    scale: 0.032 + (i % 4) * 0.014,
    speed: 0.14 + (i % 5) * 0.035,
    isAccent: i % 3 === 0,
  };
});

function createMicroGrainTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const img = ctx.createImageData(size, size);
    let seed = 1337;
    for (let i = 0; i < img.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const v = 105 + (seed % 52);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 2);
  return texture;
}

function SculpturalCore({ reducedMotion, onReady }: HeroScene3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);
  const readyCalledRef = useRef(false);

  const roughnessMap = useMemo(() => createMicroGrainTexture(), []);

  useEffect(() => {
    return () => {
      roughnessMap.dispose();
    };
  }, [roughnessMap]);

  useFrame((state, rawDelta) => {
    if (!readyCalledRef.current) {
      readyCalledRef.current = true;
      onReady();
    }

    const dt = Math.min(rawDelta, 0.05);
    const damp = 1 - Math.exp(-3.2 * dt);

    if (!reducedMotion) {
      clockRef.current += dt;
      const t = clockRef.current;

      if (knotRef.current) {
        knotRef.current.rotation.y = t * 0.22;
        knotRef.current.rotation.x = Math.sin(t * 0.35) * 0.18 + 0.25;
      }
      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.z = t * 0.14;
        ringOuterRef.current.rotation.x = 1.15 + Math.sin(t * 0.28) * 0.08;
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.z = -t * 0.2;
        ringInnerRef.current.rotation.y = t * 0.12;
      }
      if (nodesGroupRef.current) {
        nodesGroupRef.current.rotation.y = t * 0.11;
        nodesGroupRef.current.position.y = Math.sin(t * 0.6) * 0.08;
      }
    }

    if (rootRef.current) {
      const targetX = reducedMotion ? 0 : state.pointer.y * 0.16;
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.24;
      rootRef.current.rotation.x += (targetX - rootRef.current.rotation.x) * damp;
      rootRef.current.rotation.y += (targetY - rootRef.current.rotation.y) * damp;
    }
  });

  return (
    <group ref={rootRef} position={[1.15, 0.05, -0.4]}>
      <mesh ref={knotRef} scale={0.96}>
        <torusKnotGeometry args={[1.08, 0.28, 160, 28, 2, 3]} />
        <meshPhysicalMaterial
          color="#13131a"
          metalness={0.92}
          roughness={0.22}
          roughnessMap={roughnessMap}
          clearcoat={0.9}
          clearcoatRoughness={0.14}
          reflectivity={0.95}
          envMapIntensity={1.35}
        />
      </mesh>

      <mesh ref={ringOuterRef} rotation={[1.15, 0.32, 0]}>
        <torusGeometry args={[1.95, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#c7a7ff"
          emissive="#a970ff"
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.62}
        />
      </mesh>

      <mesh ref={ringInnerRef} rotation={[-0.78, 0.55, 0.4]}>
        <torusGeometry args={[1.62, 0.008, 12, 112]} />
        <meshStandardMaterial
          color="#d4d4d8"
          metalness={0.9}
          roughness={0.18}
          transparent
          opacity={0.38}
        />
      </mesh>

      <group ref={nodesGroupRef}>
        {ORBIT_NODES.map((node, index) => (
          <mesh
            key={index}
            position={[
              Math.cos(node.angle) * node.radius,
              node.yOffset,
              Math.sin(node.angle) * node.radius,
            ]}
            scale={node.scale}
          >
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={node.isAccent ? "#c7a7ff" : "#e4e4e7"}
              emissive={node.isAccent ? "#a970ff" : "#52525b"}
              emissiveIntensity={node.isAccent ? 0.65 : 0.15}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene3D({ reducedMotion, onReady }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.9], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 4]} intensity={1.15} color="#f5f5ff" />
      <pointLight position={[-3.5, 2.5, 2.5]} intensity={1.8} color="#a970ff" distance={14} />
      <pointLight position={[3.2, -2.5, 2]} intensity={0.9} color="#c7a7ff" distance={12} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2.4, 0, 0]}
          scale={[10, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#a970ff"
          position={[-5, 1.5, 1]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 1.8, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#c7a7ff"
          position={[5, -1, 3]}
          rotation={[0, -Math.PI / 2.5, 0]}
          scale={4}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#d4d4d8"
          position={[0, -5, -2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[12, 6, 1]}
        />
      </Environment>

      <SculpturalCore reducedMotion={reducedMotion} onReady={onReady} />
    </Canvas>
  );
}