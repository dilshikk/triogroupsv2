import { useRef, useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

// --- Shared triangle geometry factory ---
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

// --- Piece that lerps toward a target position/rotation/scale ---
type AnimatedPieceProps = {
  color: string;
  metalness: number;
  roughness: number;
  basePos: [number, number, number];
  baseRot: [number, number, number];
  separatedPos: [number, number, number];
  separatedRot: [number, number, number];
  progress: React.MutableRefObject<number>;
  pieceIndex: number;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
};

function AnimatedPiece({
  color,
  metalness,
  roughness,
  basePos,
  baseRot,
  separatedPos,
  separatedRot,
  progress,
  pieceIndex,
  mousePos,
}: AnimatedPieceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => createTriangleGeometry(), []);

  const bp = useMemo(() => new THREE.Vector3(...basePos), [basePos]);
  const sp = useMemo(() => new THREE.Vector3(...separatedPos), [separatedPos]);
  const br = useMemo(() => new THREE.Euler(...baseRot), [baseRot]);
  const sr = useMemo(() => new THREE.Euler(...separatedRot), [separatedRot]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const p = progress.current;

    // Float offset per piece
    const floatY = Math.sin(t * 0.4 + pieceIndex * 2.1) * 0.05 * (1 - p * 0.5);

    // Lerp position
    meshRef.current.position.x = bp.x + (sp.x - bp.x) * p;
    meshRef.current.position.y = bp.y + (sp.y - bp.y) * p + floatY;
    meshRef.current.position.z = bp.z + (sp.z - bp.z) * p;

    // Lerp rotation — add mouse parallax on base formation only
    const mx = mousePos.current.x * 0.12 * (1 - p);
    const my = mousePos.current.y * 0.08 * (1 - p);
    meshRef.current.rotation.x = br.x + (sr.x - br.x) * p + my;
    meshRef.current.rotation.y = br.y + (sr.y - br.y) * p + mx;
    meshRef.current.rotation.z = br.z + (sr.z - br.z) * p;

    // Scale: pieces grow slightly as they separate
    const s = 1 + p * 0.12;
    meshRef.current.scale.setScalar(s);
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        envMapIntensity={2.5}
      />
    </mesh>
  );
}

function SceneSetup() {
  const { camera } = useThree();
  useEffect(() => {
    (camera as THREE.PerspectiveCamera).fov = 45;
    camera.position.set(0, 0, 5.5);
    camera.updateProjectionMatrix?.();
  }, [camera]);
  return null;
}

type Props = {
  className?: string;
  progress: React.MutableRefObject<number>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
};

// Pieces: base = assembled logo, separated = each flies to its corner
const PIECES = [
  {
    color: "#C9A84C",
    metalness: 0.95,
    roughness: 0.08,
    basePos: [0, 0.85, 0] as [number, number, number],
    baseRot: [0, 0, 0] as [number, number, number],
    separatedPos: [0, 2.4, 0] as [number, number, number],
    separatedRot: [0, 0.4, 0] as [number, number, number],
  },
  {
    color: "#2A4A7F",
    metalness: 0.9,
    roughness: 0.06,
    basePos: [-0.85, -0.55, 0.05] as [number, number, number],
    baseRot: [0, 0, (2 * Math.PI) / 3] as [number, number, number],
    separatedPos: [-2.6, -1.6, 0] as [number, number, number],
    separatedRot: [0.2, -0.4, (2 * Math.PI) / 3 + 0.3] as [number, number, number],
  },
  {
    color: "#9CA3AF",
    metalness: 0.85,
    roughness: 0.12,
    basePos: [0.85, -0.55, 0.1] as [number, number, number],
    baseRot: [0, 0, (-2 * Math.PI) / 3] as [number, number, number],
    separatedPos: [2.6, -1.6, 0] as [number, number, number],
    separatedRot: [0.2, 0.4, (-2 * Math.PI) / 3 - 0.3] as [number, number, number],
  },
];

export default function ScrollLogo3D({ className, progress, mousePos }: Props) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        shadows
      >
        <SceneSetup />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 8, 5]} intensity={2} castShadow color="#fff8e0" />
        <directionalLight position={[-5, -2, 3]} intensity={0.6} color="#3060ff" />
        <pointLight position={[0, 3, 2]} intensity={1} color="#C9A84C" />
        <Environment preset="studio" />
        {PIECES.map((p, i) => (
          <AnimatedPiece key={i} {...p} pieceIndex={i} progress={progress} mousePos={mousePos} />
        ))}
      </Canvas>
    </div>
  );
}
