import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { keyframe } from "../story.js";

/* Ice cubes drifting upward at different depths. Closer cubes move
   faster, which gives the parallax. They shrink ("melt") by the fire. */

const CUBES = [
  { p: [-5.2, 2.1, -3.2], s: 0.44, sp: 1.3, r: [0.4, 0.2] },
  { p: [3.0, -1.1, -2.0], s: 0.52, sp: 1.0, r: [0.2, 0.5] },
  { p: [-3.3, -1.6, 0.7], s: 0.34, sp: 2.1, r: [0.6, 0.3] },
  { p: [3.4, 1.5, 0.5], s: 0.3, sp: 1.9, r: [0.3, 0.7] },
  { p: [-1.6, -2.4, 1.7], s: 0.26, sp: 2.7, r: [0.8, 0.4] },
  { p: [1.7, 2.4, -0.8], s: 0.3, sp: 1.5, r: [0.5, 0.6] },
  { p: [0.3, -2.9, -1.2], s: 0.4, sp: 1.2, r: [0.3, 0.3] },
];

const SPAN = 7.5; // vertical wrap distance, kept off-screen

export default function IceCubes({ progress }) {
  const refs = useRef([]);

  useFrame((state, dt) => {
    const p = progress.get();
    const t = state.clock.elapsedTime;
    const spread = Math.min(1, state.viewport.width / 7);
    const melt = keyframe(p, [0.55, 0.68, 0.8, 0.92], [1, 0.55, 0.55, 1]);

    refs.current.forEach((m, i) => {
      if (!m) return;
      const c = CUBES[i];
      let y = c.p[1] + p * c.sp * 5 + Math.sin(t * 0.6 + i) * 0.08;
      y = ((((y + SPAN / 2) % SPAN) + SPAN) % SPAN) - SPAN / 2;
      m.position.set(c.p[0] * spread, y, c.p[2]);
      m.rotation.x += dt * c.r[0] * 0.3;
      m.rotation.y += dt * c.r[1] * 0.3;
      const s = THREE.MathUtils.damp(m.scale.x, melt, 4, dt);
      m.scale.setScalar(s);
    });
  });

  return CUBES.map((c, i) => (
    <group key={i} ref={(el) => (refs.current[i] = el)} position={c.p}>
      <RoundedBox args={[c.s, c.s, c.s]} radius={c.s * 0.14} smoothness={3}>
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.6}
          roughness={0.12}
          ior={1.31}
          color="#e4f6fa"
          clearcoat={1}
        />
      </RoundedBox>
    </group>
  ));
}
