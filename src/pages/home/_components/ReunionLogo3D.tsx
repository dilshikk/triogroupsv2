import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function createTriangleGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-1.4, 0);
  shape.lineTo(1.4, 0);
  shape.lineTo(0, -1.2);
  shape.lineTo(-1.4, 0);
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 8,
  });
}

type PieceProps = {
  color: string;
  metalness: number;
  roughness: number;
  assembledPos: [number, number, number];
  assembledRot: [number, number, number];
  scatteredPos: [number, number, number];
  scatteredRot: [number, number, number];
  progress: React.MutableRefObject<number>; // 0 = scattered, 1 = assembled
  pieceIndex: number;
};

function ReunionPiece({
  color,
  metalness,
  roughness,
  assembledPos,
  assembledRot,
  scatteredPos,
  scatteredRot,
  progress,
  pieceIndex,
}: PieceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => createTriangleGeometry(), []);

  const ap = useMemo(() => new THREE.Vector3(...assembledPos), [assembledPos]);
  const sp = useMemo(() => new THREE.Vector3(...scatteredPos), [scatteredPos]);
  const ar = useMemo(() => new THREE.Euler(...assembledRot), [assembledRot]);
  const sr = useMemo(() => new THREE.Euler(...scatteredRot), [scatteredRot]);

  // Eased lerp \u2014 overshoot slightly at the end for satisfying snap
  const easeInOut = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const raw = progress.current;
    const p = easeInOut(Math.max(0, Math.min(1, raw)));

    const floatAmt = (1 - p) * 0.06;
    const floatY = Math.sin(t * 0.4 + pieceIndex * 2.1) * floatAmt;

    meshRef.current.position.x = sp.x + (ap.x - sp.x) * p;
    meshRef.current.position.y = sp.y + (ap.y - sp.y) * p + floatY;
    meshRef.current.position.z = sp.z + (ap.z - sp.z) * p;

    meshRef.current.rotation.x = sr.x + (ar.x - sr.x) * p;
    meshRef.current.rotation.y = sr.y + (ar.y - sr.y) * p;
    meshRef.current.rotation.z = sr.z + (ar.z - sr.z) * p;

    // Scale pulses to 1.0 exactly when fully assembled
    const s = 1 + (1 - p) * 0.12;
    meshRef.current.scale.setScalar(s);
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        envMapIntensity={3}
      />
    </mesh>
  );
}

function CameraSetup() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0, 5.5);
  }, [camera]);
  return null;
}

const REUNION_PIECES = [
  {
    color: "#C9A84C",
    metalness: 0.95,
    roughness: 0.08,
    assembledPos: [0, 0.85, 0] as [number, number, number],
    assembledRot: [0, 0, 0] as [number, number, number],
    scatteredPos: [0, 3.2, -0.5] as [number, number, number],
    scatteredRot: [0, 0.6, 0.2] as [number, number, number],
  },
  {
    color: "#2A4A7F",
    metalness: 0.9,
    roughness: 0.06,
    assembledPos: [-0.85, -0.55, 0.05] as [number, number, number],
    assembledRot: [0, 0, (2 * Math.PI) / 3] as [number, number, number],
    scatteredPos: [-3.2, -2.0, 0] as [number, number, number],
    scatteredRot: [0.3, -0.6, (2 * Math.PI) / 3 + 0.5] as [number, number, number],
  },
  {
    color: "#9CA3AF",
    metalness: 0.85,
    roughness: 0.12,
    assembledPos: [0.85, -0.55, 0.1] as [number, number, number],
    assembledRot: [0, 0, (-2 * Math.PI) / 3] as [number, number, number],
    scatteredPos: [3.2, -2.0, 0] as [number, number, number],
    scatteredRot: [0.3, 0.6, (-2 * Math.PI) / 3 - 0.5] as [number, number, number],
  },
];

type Props = {
  className?: string;
  progress: React.MutableRefObject<number>;
};

export default function ReunionLogo3D({ className, progress }: Props) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        shadows
      >
        <CameraSetup />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} castShadow color="#fff8e0" />
        <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#3060ff" />
        <pointLight position={[0, 3, 2]} intensity={1.5} color="#C9A84C" />
        <pointLight position={[0, -2, 3]} intensity={0.5} color="#ffffff" />
        <Environment preset="studio" />
        {REUNION_PIECES.map((p, i) => (
          <ReunionPiece key={i} {...p} pieceIndex={i} progress={progress} />
        ))}
      </Canvas>
    </div>
  );
}
