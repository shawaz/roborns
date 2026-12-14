"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { PartId } from "./simulation";

export type ViewId = "overview" | "cooling" | "water" | "mineral";

const PRESETS: Record<ViewId, { pos: [number, number, number]; look: [number, number, number] }> = {
  overview: { pos: [14, 10, 14], look: [2, 1, 0] },
  cooling: { pos: [8, 7, 16], look: [0, 1.2, 0] },
  water: { pos: [18, 9, 12], look: [9, 1, -1] },
  mineral: { pos: [20, 8, -4], look: [12, 1, 2] },
};

const COLD = "#4aa3d8";
const WARM = "#e08a45";
const FRESH = "#7dcea0";
const BRINE = "#c4a15a";

function Flow({
  path,
  color,
  speed,
  count = 40,
}: {
  path: [number, number, number][];
  color: string;
  speed: number;
  count?: number;
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p))),
    [path],
  );
  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    return g;
  }, [count]);
  const offsets = useMemo(() => Array.from({ length: count }, (_, i) => i / count), [count]);
  const ref = useRef<THREE.Points>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const attr = ref.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!attr) return;
    for (let i = 0; i < count; i++) {
      offsets[i] = (offsets[i] + dt * speed) % 1;
      curve.getPointAt(offsets[i], tmp);
      attr.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geom}>
      <pointsMaterial color={color} size={0.28} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Block({
  id,
  position,
  size,
  color,
  selected,
  onPick,
}: {
  id: PartId;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  selected: PartId | null;
  onPick: (id: PartId) => void;
}) {
  return (
    <mesh
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onPick(id);
      }}
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={selected === id ? "#8fd0b4" : "#000000"}
        emissiveIntensity={selected === id ? 0.4 : 0}
        roughness={0.75}
      />
    </mesh>
  );
}

export function FacilityScene({
  view,
  flow,
  selected,
  onPick,
  night,
}: {
  view: ViewId;
  flow: number;
  selected: PartId | null;
  onPick: (id: PartId) => void;
  night: boolean;
}) {
  const speed = 0.045 + flow / 500;
  const { camera } = useThree();
  const controls = useRef<OrbitControlsImpl>(null);
  const anim = useRef<{ t: number; from: THREE.Vector3; to: THREE.Vector3; look: THREE.Vector3 } | null>(null);

  useEffect(() => {
    const preset = PRESETS[view];
    anim.current = {
      t: 0,
      from: camera.position.clone(),
      to: new THREE.Vector3(...preset.pos),
      look: new THREE.Vector3(...preset.look),
    };
  }, [view, camera]);

  useFrame((_, dt) => {
    const rig = anim.current;
    const orbit = controls.current;
    if (!rig) {
      if (orbit) orbit.enabled = true;
      return;
    }
    if (orbit) orbit.enabled = false;
    rig.t = Math.min(1, rig.t + dt * 0.85);
    const e = rig.t * rig.t * (3 - 2 * rig.t);
    camera.position.lerpVectors(rig.from, rig.to, e);
    camera.lookAt(rig.look);
    if (orbit) orbit.target.copy(rig.look);
    if (rig.t >= 1) anim.current = null;
  });

  return (
    <>
      <color attach="background" args={[night ? "#07090b" : "#e7e2d8"]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[12, 18, 8]} intensity={1.05} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2, 0, 0]} onClick={() => onPick("intake")}>
        <planeGeometry args={[40, 28]} />
        <meshStandardMaterial color={night ? "#121816" : "#d9d3c6"} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-16, 0.02, 0]}>
        <planeGeometry args={[18, 28]} />
        <meshStandardMaterial color={night ? "#0c3348" : "#8eb8c9"} />
      </mesh>

      <Block id="intake" position={[-8, 0.35, 0]} size={[3.4, 0.3, 0.4]} color={COLD} selected={selected} onPick={onPick} />
      <Block id="pump" position={[-5.2, 0.9, 0]} size={[1.5, 1.8, 1.5]} color="#5c6b73" selected={selected} onPick={onPick} />
      <Block id="halls" position={[0, 1.25, -2.4]} size={[4.2, 2.3, 2.1]} color="#243038" selected={selected} onPick={onPick} />
      <Block id="halls" position={[0, 1.25, 2.4]} size={[4.2, 2.3, 2.1]} color="#243038" selected={selected} onPick={onPick} />
      <Block id="exchanger" position={[5.2, 1.05, 0]} size={[1.7, 1.9, 2.2]} color="#8a5a3a" selected={selected} onPick={onPick} />
      <mesh position={[9.2, 1, 0]} onClick={(e) => { e.stopPropagation(); onPick("ltmed"); }}>
        <cylinderGeometry args={[0.85, 0.85, 2.1, 8]} />
        <meshStandardMaterial color="#6e8f86" emissive={selected === "ltmed" ? "#8fd0b4" : "#000"} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[9.2, 0.9, -2.5]} onClick={(e) => { e.stopPropagation(); onPick("ltmed"); }}>
        <cylinderGeometry args={[0.65, 0.65, 1.6, 8]} />
        <meshStandardMaterial color="#6e8f86" />
      </mesh>
      <mesh position={[12.2, 0.65, -2.2]} onClick={(e) => { e.stopPropagation(); onPick("fresh"); }}>
        <cylinderGeometry args={[0.75, 0.75, 1.1, 8]} />
        <meshStandardMaterial color={FRESH} emissive={selected === "fresh" ? "#8fd0b4" : "#000"} emissiveIntensity={0.25} />
      </mesh>
      <Block id="mineral" position={[12.4, 0.85, 2.2]} size={[2.1, 1.5, 1.9]} color="#8a7344" selected={selected} onPick={onPick} />

      <Flow speed={speed} color={COLD} path={[[-14, 0.45, 0], [-8, 0.5, 0], [-5.2, 0.7, 0], [-1, 1.1, -2.4]]} />
      <Flow speed={speed} color={COLD} path={[[-5.2, 0.7, 0], [-1, 1.1, 2.4]]} />
      <Flow speed={speed * 0.9} color={WARM} path={[[0.6, 1.5, -2.4], [3, 1.4, -1], [5.2, 1.3, 0]]} />
      <Flow speed={speed * 0.85} color={WARM} path={[[0.6, 1.5, 2.4], [3, 1.4, 1], [5.2, 1.2, 0]]} />
      <Flow speed={speed * 0.7} color={FRESH} path={[[5.6, 1.15, 0], [9.2, 1.15, 0], [12.2, 0.85, -2.2]]} />
      <Flow speed={speed * 0.55} color={BRINE} path={[[9.2, 0.7, 0], [11, 0.65, 1.1], [12.4, 0.75, 2.2]]} />

      <OrbitControls
        ref={controls}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={7}
        maxDistance={40}
        target={[2, 1, 0]}
      />
    </>
  );
}
