import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import Bottle, { BOTTLE_BOTTOM } from "./Bottle.jsx";
import Mountains from "./Mountains.jsx";
import IceCubes from "./IceCubes.jsx";
import { BG, BOTTLE_X, keyframe } from "../story.js";

const bgColors = BG.colors.map((c) => new THREE.Color(c));

function skyAt(p, out) {
  const { at } = BG;
  if (p <= at[0]) return out.copy(bgColors[0]);
  for (let i = 1; i < at.length; i++) {
    if (p <= at[i]) return out.lerpColors(bgColors[i - 1], bgColors[i], (p - at[i - 1]) / (at[i] - at[i - 1]));
  }
  return out.copy(bgColors[bgColors.length - 1]);
}

function Rig({ progress }) {
  const outer = useRef();
  const spin = useRef();
  const amber = useRef();
  const scene = useThree((s) => s.scene);
  const sky = useMemo(() => new THREE.Color(BG.colors[0]), []);

  useMemo(() => {
    scene.background = sky.clone();
    scene.fog = new THREE.Fog(sky.clone(), 9, 24);
  }, [scene, sky]);

  useFrame((state, dt) => {
    const p = progress.get();
    const vw = state.viewport.width;
    const narrow = vw < 4.4; // phones and portrait tablets
    const offset = Math.min(1.75, vw * 0.24);

    const tx = narrow ? 0 : keyframe(p, BOTTLE_X.at, BOTTLE_X.x) * offset;
    const ty = narrow ? 0.66 : keyframe(p, [0.76, 0.86], [-0.08, 0.5]);
    const ts = narrow ? 0.56 : keyframe(p, [0.76, 0.86], [0.84, 0.7]);

    const g = outer.current;
    g.position.x = THREE.MathUtils.damp(g.position.x, tx, 3.2, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, ty, 3.2, dt);
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, ts, 3.2, dt));

    const s = spin.current;
    const turn = 0.45 + p * Math.PI * 2 + state.pointer.x * 0.3;
    s.rotation.y = THREE.MathUtils.damp(s.rotation.y, turn, 4, dt);
    s.rotation.x = THREE.MathUtils.damp(s.rotation.x, -state.pointer.y * 0.1, 4, dt);
    // lean into the sideways move
    s.rotation.z = THREE.MathUtils.damp(s.rotation.z, (g.position.x - tx) * 0.12, 4, dt);

    amber.current.intensity = keyframe(p, [0.55, 0.68, 0.8, 0.92], [0, 14, 14, 0]);

    skyAt(p, sky);
    scene.background.copy(sky);
    scene.fog.color.copy(sky);
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <pointLight ref={amber} position={[-2.2, -0.4, 2.2]} color="#ffad4d" intensity={0} distance={9} />

      <Mountains progress={progress} />
      <IceCubes progress={progress} />
      <Sparkles count={80} scale={[11, 6, 4]} size={2.4} speed={0.35} opacity={0.8} color="#a8d3dd" />

      <group ref={outer} position={[1.6, -0.08, 0]} scale={0.84}>
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35} floatingRange={[-0.05, 0.05]}>
          <group ref={spin}>
            <Bottle />
          </group>
        </Float>
        <ContactShadows
          position={[0, BOTTLE_BOTTOM - 0.06, 0]}
          scale={4}
          blur={2.6}
          far={2.5}
          opacity={0.35}
          resolution={512}
          color="#0f2233"
        />
      </group>
    </>
  );
}

export default function BottleScene({ progress, active, eventSource }) {
  return (
    <Canvas
      className="story__canvas"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.6], fov: 34 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      eventSource={eventSource}
      eventPrefix="client"
    >
      <Suspense fallback={null}>
        <Rig progress={progress} />
        {/* Studio lighting built in code, so nothing is downloaded */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
            <Lightformer form="ring" color="#ffd7a1" intensity={1.5} rotation-y={Math.PI / 2} position={[-6, -1, -4]} scale={6} />
          </group>
          <Lightformer form="rect" intensity={0.7} position={[0, 4, 6]} rotation-x={Math.PI / 5} scale={[6, 1.2, 1]} />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
