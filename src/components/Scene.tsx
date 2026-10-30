"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Posizione del mouse normalizzata (-1..1), letta da window: la card copre il canvas. */
const pointer = { x: 0, y: 0 };

/* -------------------------------------------------------------------------- */
/* Campo di flusso: curve di livello di un rumore che scorre lentamente,       */
/* come le isobare di una galleria del vento. Il cursore fa da "ostacolo".     */
/* -------------------------------------------------------------------------- */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform vec2 uMouse;
  uniform vec3 uAccent;
  varying vec2 vUv;

  // Simplex noise 3D (Ashima Arts / Stefan Gustavson)
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + 2.0 * C.xxx;
    vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
      i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
      i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * snoise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  float isoline(float v, float width) {
    float f = abs(fract(v) - 0.5);
    float w = fwidth(v) * width;
    return 1.0 - smoothstep(0.5 - w, 0.5, f);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    vec2 m = uMouse * 0.5 * vec2(uAspect, 1.0);

    // il cursore spinge via il campo, come un corpo immerso nel flusso
    vec2 d = p - m;
    float r = length(d);
    float push = exp(-r * r * 9.0);
    p += normalize(d + 1e-4) * push * 0.08;

    float t = uTime * 0.035;
    vec2 flow = vec2(t * 1.6, 0.0); // il campo scorre lentamente verso destra
    vec2 q = vec2(fbm(vec3(p * 0.9 - flow, t)), fbm(vec3(p * 0.9 + 4.7 - flow, t)));
    float h = fbm(vec3(p * 0.85 + q * 0.75 - flow, t * 1.4));

    float minor = isoline(h * 16.0, 1.0);
    float major = isoline(h * 16.0 / 4.0, 1.4);

    float vignette = smoothstep(1.25, 0.15, length((vUv - 0.5) * vec2(uAspect * 0.8, 1.0)));
    float ink = (minor * 0.075 + major * 0.16) * vignette;

    vec3 base = vec3(0.039, 0.039, 0.043);
    vec3 line = mix(vec3(0.92), uAccent, smoothstep(0.42, 0.0, r) * 0.9);
    vec3 col = base + line * ink * (1.0 + push * 1.5);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function FlowField({ pace }: { pace: number }) {
  const size = useThree((s) => s.size);
  const material = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAccent: { value: new THREE.Color("#ff6a2b") },
    }),
    [],
  );

  useFrame((_, dt) => {
    const u = material.current?.uniforms;
    if (!u) return;
    const k = 1 - Math.exp(-dt * 3);
    mouse.current.x += (pointer.x - mouse.current.x) * k;
    mouse.current.y += (pointer.y - mouse.current.y) * k;
    u.uTime.value += dt * pace;
    u.uAspect.value = size.width / size.height;
    u.uMouse.value.copy(mouse.current);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */

export default function Scene() {
  const reduced = useReducedMotion();

  useEffect(() => {
    // parte da un punto "fuori scena", così all'avvio il campo non ha buchi al centro
    pointer.x = 0.9;
    pointer.y = 0.9;
    const onMove = (e: globalThis.PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas dpr={[1, 1.5]} gl={{ antialias: false, alpha: false }} aria-hidden>
      <FlowField pace={reduced ? 0.1 : 1} />
    </Canvas>
  );
}
