import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

// Triangle shape for each logo piece
function createTriangleShape(flip: boolean = false): THREE.Shape {
  const shape = new THREE.Shape();
  if (!flip) {
    // Upward-pointing wide triangle
    shape.moveTo(-1.4, 0);
    shape.lineTo(1.4, 0);
    shape.lineTo(0, -1.2);
    shape.lineTo(-1.4, 0);
  } else {
    // Downward-pointing tall triangle
    shape.moveTo(-0.8, 0.8);
    shape.lineTo(0, -1.1);
    shape.lineTo(0.8, 0.8);
    shape.lineTo(-0.8, 0.8);
  }
  return shape;
}

type PieceProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  metalness: number;
  roughness: number;
  flip?: boolean;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  floatOffset: number;
};

function LogoPiece({
  position,
  rotation,
  color,
  metalness,
  roughness,
  flip = false,
  mousePos,
  floatOffset,
}: PieceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const basePos = useMemo(() => new THREE.Vector3(...position), [position]);

  const geometry = useMemo(() => {
    const shape = createTriangleShape(flip);
    const extrudeSettings = {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 8,
    };
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, [flip]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    // Subtle float
    meshRef.current.position.y =
      basePos.y + Math.sin(t * 0.4 + floatOffset) * 0.06;
    // Mouse parallax — each piece reacts slightly differently
    const mx = mousePos.current.x * 0.3;
    const my = mousePos.current.y * 0.3;
    meshRef.current.rotation.x = rotation[0] + my * 0.08 + Math.sin(t * 0.3 + floatOffset) * 0.015;
    meshRef.current.rotation.y = rotation[1] + mx * 0.12 + Math.sin(t * 0.2 + floatOffset) * 0.02;
    meshRef.current.rotation.z = rotation[2] + Math.sin(t * 0.15 + floatOffset) * 0.01;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={position} rotation={rotation} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        envMapIntensity={2.5}
      />
    </mesh>
  );
}

function Scene({ mousePos }: { mousePos: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += (mousePos.current.x * 0.05 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-mousePos.current.y * 0.03 - groupRef.current.rotation.x) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Gold piece — top */}
      <LogoPiece
        position={[0, 0.85, 0]}
        rotation={[0, 0, 0]}
        color="#C9A84C"
        metalness={0.95}
        roughness={0.08}
        flip={false}
        mousePos={mousePos}
        floatOffset={0}
      />
      {/* Blue piece — bottom left */}
      <LogoPiece
        position={[-0.85, -0.55, 0.05]}
        rotation={[0, 0, (2 * Math.PI) / 3]}
        color="#2A4A7F"
        metalness={0.9}
        roughness={0.06}
        flip={false}
        mousePos={mousePos}
        floatOffset={2.1}
      />
      {/* Silver piece — bottom right */}
      <LogoPiece
        position={[0.85, -0.55, 0.1]}
        rotation={[0, 0, (-2 * Math.PI) / 3]}
        color="#9CA3AF"
        metalness={0.85}
        roughness={0.12}
        flip={false}
        mousePos={mousePos}
        floatOffset={4.2}
      />
    </group>
  );
}

function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0, 5);
  }, [camera]);
  return null;
}

type Props = {
  className?: string;
};

export default function TrioLogo3D({ className }: Props) {
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        shadows
      >
        <CameraSetup />
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={2}
          castShadow
          color="#fff8e0"
        />
        <directionalLight
          position={[-5, -2, 3]}
          intensity={0.6}
          color="#3060ff"
        />
        <pointLight position={[0, 3, 2]} intensity={1} color="#C9A84C" />
        <Environment preset="studio" />
        <Float speed={0} rotationIntensity={0} floatIntensity={0}>
          <Scene mousePos={mousePos} />
        </Float>
      </Canvas>
    </div>
  );
}
