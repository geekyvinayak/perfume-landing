import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WARMTH, keyframe } from "../story.js";

/* Three ridges at different depths. Each one sinks at its own speed
   as you scroll (parallax) and warms from ice-blue to amber. */

const LAYERS = [
  { z: -9,   y: -1.0, w: 44, peaks: 11, h: 2.4, seed: 3,  speed: 0.5, ice: "#cfe3e9", warm: "#efdcc6" },
  { z: -6,   y: -1.6, w: 34, peaks: 8,  h: 2.0, seed: 7,  speed: 1.0, ice: "#b2d2db", warm: "#e3c3a2" },
  { z: -3.5, y: -2.25, w: 26, peaks: 7, h: 1.5, seed: 11, speed: 1.7, ice: "#8db7c3", warm: "#c99f76" },
];

function rng(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ridgeShape({ w, peaks, h, seed }) {
  const r = rng(seed);
  const s = new THREE.Shape();
  const step = w / peaks;
  s.moveTo(-w / 2, -12);
  s.lineTo(-w / 2, r() * h * 0.5);
  for (let i = 0; i < peaks; i++) {
    const x = -w / 2 + i * step;
    // shoulder, summit, valley: gives a jagged alpine profile
    s.lineTo(x + step * (0.25 + r() * 0.1), h * (0.35 + r() * 0.3));
    s.lineTo(x + step * (0.45 + r() * 0.1), h * (0.65 + r() * 0.35));
    s.lineTo(x + step * (0.62 + r() * 0.1), h * (0.4 + r() * 0.25));
    s.lineTo(x + step, h * (0.05 + r() * 0.25));
  }
  s.lineTo(w / 2, -12);
  s.closePath();
  return s;
}

export default function Mountains({ progress }) {
  const refs = useRef([]);
  const geos = useMemo(() => LAYERS.map((l) => new THREE.ShapeGeometry(ridgeShape(l))), []);
  const ice = useMemo(() => LAYERS.map((l) => new THREE.Color(l.ice)), []);
  const warm = useMemo(() => LAYERS.map((l) => new THREE.Color(l.warm)), []);

  useFrame((state, dt) => {
    const p = progress.get();
    const k = keyframe(p, WARMTH.at, WARMTH.v);
    refs.current.forEach((m, i) => {
      if (!m) return;
      const l = LAYERS[i];
      const ty = l.y - p * l.speed * 0.9;
      m.position.y = THREE.MathUtils.damp(m.position.y, ty, 5, dt);
      m.position.x = THREE.MathUtils.damp(m.position.x, -state.pointer.x * l.speed * 0.15, 3, dt);
      m.material.color.lerpColors(ice[i], warm[i], k);
    });
  });

  return LAYERS.map((l, i) => (
    <mesh key={i} ref={(el) => (refs.current[i] = el)} geometry={geos[i]} position={[0, l.y, l.z]}>
      <meshBasicMaterial color={l.ice} toneMapped={false} />
    </mesh>
  ));
}
