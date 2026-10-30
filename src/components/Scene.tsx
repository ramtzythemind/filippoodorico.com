"use client";

import { Line, Stars, Trail } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const FOV = 45;
const CAM_Z = 9;

/** Metà dell'altezza visibile a una certa profondità z. */
const halfHeightAt = (z: number) => Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * (CAM_Z - z);

/** Posizione del mouse normalizzata (-1..1), letta da window: la card copre il canvas. */
const pointer = { x: 0, y: 0 };

/* -------------------------------------------------------------------------- */
/* Camera: segue il mouse con un leggero parallasse                            */
/* -------------------------------------------------------------------------- */

function Rig() {
  useFrame(({ camera }, dt) => {
    const k = 1 - Math.exp(-dt * 2.2);
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * k;
    camera.position.y += (pointer.y * 0.55 - camera.position.y) * k;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* -------------------------------------------------------------------------- */
/* Pianeta con atmosfera, griglia "blueprint" e un satellite in orbita          */
/* -------------------------------------------------------------------------- */

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float f = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.6);
    gl_FragColor = vec4(uColor, f * 0.9);
  }
`;

function Planet({ pace }: { pace: number }) {
  const { size } = useThree();
  const body = useRef<THREE.Group>(null);

  const z = -5;
  const h = halfHeightAt(z);
  const w = h * (size.width / size.height);
  const r = THREE.MathUtils.clamp(w * 0.36, 2.2, 3.4);

  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color("#5b8cff") } }), []);

  useFrame((_, dt) => {
    if (body.current) body.current.rotation.y += dt * 0.05 * pace;
  });

  return (
    <group position={[-w * 0.6, -h * 0.66, z]}>
      <group ref={body} rotation={[0.35, 0, 0.25]}>
        <mesh>
          <sphereGeometry args={[r, 64, 64]} />
          <meshStandardMaterial color="#1c2d5a" roughness={0.9} metalness={0.05} />
        </mesh>
        <mesh>
          <sphereGeometry args={[r * 1.004, 36, 18]} />
          <meshBasicMaterial color="#7aa2ff" wireframe transparent opacity={0.07} />
        </mesh>
      </group>

      <mesh>
        <sphereGeometry args={[r * 1.14, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Satellite radius={r * 1.55} pace={pace} />
    </group>
  );
}

function circlePoints(radius: number, segments = 128) {
  return new THREE.EllipseCurve(0, 0, radius, radius)
    .getPoints(segments)
    .map((p) => new THREE.Vector3(p.x, p.y, 0));
}

function Satellite({ radius, pace }: { radius: number; pace: number }) {
  const orbit = useRef<THREE.Group>(null);
  const craft = useRef<THREE.Group>(null);
  const points = useMemo(() => circlePoints(radius), [radius]);

  useFrame((_, dt) => {
    if (orbit.current) orbit.current.rotation.z += dt * 0.32 * pace;
    if (craft.current) craft.current.rotation.x += dt * 0.6 * pace;
  });

  return (
    <group rotation={[1.15, -0.35, 0.3]}>
      <Line points={points} color="#7aa2ff" lineWidth={1} transparent opacity={0.22} dashed dashSize={0.18} gapSize={0.12} />
      <group ref={orbit}>
        <group ref={craft} position={[radius, 0, 0]} scale={0.85}>
          {/* corpo dorato */}
          <mesh>
            <boxGeometry args={[0.22, 0.22, 0.32]} />
            <meshStandardMaterial color="#d9a441" metalness={0.8} roughness={0.35} />
          </mesh>
          {/* pannelli solari */}
          {[-1, 1].map((side) => (
            <group key={side} position={[0, side * 0.46, 0]}>
              <mesh>
                <boxGeometry args={[0.2, 0.6, 0.012]} />
                <meshStandardMaterial color="#244a9e" metalness={0.6} roughness={0.25} emissive="#0d2b7a" emissiveIntensity={0.4} />
              </mesh>
              <mesh position={[0, -side * 0.17, 0]}>
                <boxGeometry args={[0.02, 0.12, 0.02]} />
                <meshStandardMaterial color="#9aa4b5" metalness={0.9} roughness={0.3} />
              </mesh>
            </group>
          ))}
          {/* antenna */}
          <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.1, 0.1, 20, 1, true]} />
            <meshStandardMaterial color="#e8ecf2" metalness={0.5} roughness={0.4} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0, 0.3]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshBasicMaterial color="#ff5a5a" toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Orbite ellittiche attorno alla card, con "sonde" che lasciano una scia       */
/* -------------------------------------------------------------------------- */

const ORBITS = [
  { a: 4.3, b: 2.8, rotation: [1.2, 0.25, 0.35], speed: 0.42, offset: 0, color: "#7aa2ff" },
  { a: 5.2, b: 3.4, rotation: [1.35, -0.4, -0.55], speed: 0.3, offset: 2.1, color: "#4ef0b0" },
  { a: 3.6, b: 3.3, rotation: [0.6, 0.9, 0.1], speed: 0.55, offset: 4.2, color: "#c4a6ff" },
] as const;

function Orbits({ pace }: { pace: number }) {
  const { size } = useThree();
  const scale = THREE.MathUtils.clamp((size.width / size.height) * 0.75 + 0.35, 0.7, 1);

  return (
    <group scale={scale}>
      {ORBITS.map((o, i) => (
        <Orbit key={i} {...o} pace={pace} />
      ))}
    </group>
  );
}

function Orbit({
  a,
  b,
  rotation,
  speed,
  offset,
  color,
  pace,
}: (typeof ORBITS)[number] & { pace: number }) {
  const probe = useRef<THREE.Mesh>(null);
  const t = useRef(offset);
  const points = useMemo(
    () => new THREE.EllipseCurve(0, 0, a, b).getPoints(160).map((p) => new THREE.Vector3(p.x, p.y, 0)),
    [a, b],
  );

  useFrame((_, dt) => {
    t.current += dt * speed * pace;
    probe.current?.position.set(Math.cos(t.current) * a, Math.sin(t.current) * b, 0);
  });

  return (
    <group rotation={rotation as unknown as [number, number, number]}>
      <Line points={points} color={color} lineWidth={1} transparent opacity={0.16} />
      <Trail width={0.9} length={7} color={color} attenuation={(w) => w * w}>
        <mesh ref={probe} position={[Math.cos(offset) * a, Math.sin(offset) * b, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </Trail>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Razzi: si lanciano cliccando ovunque (tranne sulla card)                     */
/* -------------------------------------------------------------------------- */

type RocketSpec = { id: number; x: number; drift: number };

function Rocket({ spec, onDone }: { spec: RocketSpec; onDone: (id: number) => void }) {
  const ref = useRef<THREE.Group>(null);
  const flame = useRef<THREE.Group>(null);
  const t = useRef(0);
  const h = halfHeightAt(0.5);
  const startY = -h - 1.2;

  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    t.current += dt;
    const s = t.current;

    g.position.set(spec.x + spec.drift * s * s * 0.18, startY + s * 1.1 + s * s * 1.5, 0.5);
    g.rotation.z = -spec.drift * s * 0.12;

    if (flame.current) {
      const f = 0.85 + Math.random() * 0.4;
      flame.current.scale.set(1, f, 1);
    }

    if (g.position.y > h + 3) onDone(spec.id);
  });

  return (
    <Trail width={1.6} length={5} color="#ffb067" attenuation={(w) => w * w * w}>
      <group ref={ref} position={[spec.x, startY, 0.5]} scale={0.85}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.11, 0.13, 0.55, 24]} />
          <meshStandardMaterial color="#f2f4f8" metalness={0.3} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <coneGeometry args={[0.11, 0.26, 24]} />
          <meshStandardMaterial color="#ff5a3c" metalness={0.2} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.45, 0.11]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#7aa2ff" emissive="#3a66ff" emissiveIntensity={0.6} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const angle = (i / 3) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(angle) * 0.14, 0.13, Math.cos(angle) * 0.14]} rotation={[0, angle, 0]}>
              <boxGeometry args={[0.02, 0.2, 0.13]} />
              <meshStandardMaterial color="#ff5a3c" roughness={0.5} />
            </mesh>
          );
        })}
        <group ref={flame} position={[0, 0.07, 0]}>
          <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.09, 0.36, 16]} />
            <meshBasicMaterial color="#ff9a3c" toneMapped={false} transparent opacity={0.9} />
          </mesh>
          <mesh position={[0, -0.13, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.05, 0.2, 16]} />
            <meshBasicMaterial color="#fff2c4" toneMapped={false} />
          </mesh>
        </group>
      </group>
    </Trail>
  );
}

function Launcher({ auto }: { auto: boolean }) {
  const get = useThree((s) => s.get);
  const [rockets, setRockets] = useState<RocketSpec[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const launch = (nx: number) => {
      const id = nextId.current++;
      const { width, height } = get().size;
      const x = nx * halfHeightAt(0.5) * (width / height);
      const drift = (Math.random() - 0.5) * 1.2 - nx * 0.4;
      setRockets((rs) => [...rs.slice(-7), { id, x, drift }]);
    };

    const onDown = (e: globalThis.PointerEvent) => {
      if ((e.target as Element | null)?.closest("a, button, [data-no-launch]")) return;
      launch((e.clientX / window.innerWidth) * 2 - 1);
    };
    window.addEventListener("pointerdown", onDown);

    const timers: ReturnType<typeof setTimeout>[] = [];
    let interval: ReturnType<typeof setInterval> | undefined;
    if (auto) {
      timers.push(setTimeout(() => launch(0.55), 2200));
      interval = setInterval(() => launch((Math.random() * 2 - 1) * 0.8), 13_000);
    }

    return () => {
      window.removeEventListener("pointerdown", onDown);
      timers.forEach(clearTimeout);
      clearInterval(interval);
    };
  }, [auto, get]);

  const remove = (id: number) => setRockets((rs) => rs.filter((r) => r.id !== id));

  return (
    <>
      {rockets.map((r) => (
        <Rocket key={r.id} spec={r} onDone={remove} />
      ))}
    </>
  );
}

/* -------------------------------------------------------------------------- */

export default function Scene() {
  const reduced = useReducedMotion();
  const pace = reduced ? 0.15 : 1;

  useEffect(() => {
    const onMove = (e: globalThis.PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, CAM_Z], fov: FOV }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <ambientLight intensity={0.14} />
      <directionalLight position={[6, 4, 5]} intensity={2.6} color="#fff1dc" />
      <Stars radius={70} depth={45} count={4000} factor={3.2} saturation={0} fade speed={reduced ? 0 : 0.7} />
      <Rig />
      <Planet pace={pace} />
      <Orbits pace={pace} />
      <Launcher auto={!reduced} />
    </Canvas>
  );
}
