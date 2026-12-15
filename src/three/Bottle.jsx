import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { createLabelTexture, LABEL_ASPECT } from "./labelTexture.js";

/* Mountain Ice bottle, modelled on the real one:
   rectangular glass with a thick base, amber juice,
   clear neck and a matte black sphere cap. */

const BODY = { w: 1.1, h: 1.45, d: 0.7 };
const TOP = BODY.h / 2;

const glass = {
  transmission: 1,
  thickness: 0.35,
  roughness: 0.03,
  ior: 1.5,
  clearcoat: 1,
  clearcoatRoughness: 0,
  specularIntensity: 1,
  envMapIntensity: 1.3,
  color: "#ffffff",
  attenuationColor: "#eaf7f9",
  attenuationDistance: 2.5,
};

export default function Bottle() {
  const label = useMemo(() => createLabelTexture(), []);
  const labelW = 0.78;

  return (
    <group>
      {/* Glass body */}
      <RoundedBox args={[BODY.w, BODY.h, BODY.d]} radius={0.07} smoothness={5}>
        <meshPhysicalMaterial {...glass} />
      </RoundedBox>

      {/* Amber juice, sitting above the thick glass base */}
      <RoundedBox args={[0.97, 1.02, 0.57]} radius={0.05} smoothness={4} position={[0, 0.06, 0]}>
        <meshPhysicalMaterial
          color="#c0701a"
          roughness={0.08}
          clearcoat={1}
          envMapIntensity={1.4}
          emissive="#6a3000"
          emissiveIntensity={0.3}
        />
      </RoundedBox>

      {/* Dip tube */}
      <mesh position={[0, 0.2, 0.02]}>
        <cylinderGeometry args={[0.012, 0.012, 1.25, 8]} />
        <meshStandardMaterial color="#f1eee8" roughness={0.3} />
      </mesh>

      {/* Front label, printed on the glass */}
      <mesh position={[0, 0.03, BODY.d / 2 + 0.003]}>
        <planeGeometry args={[labelW, labelW / LABEL_ASPECT]} />
        <meshBasicMaterial map={label} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, TOP + 0.09, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.18, 40]} />
        <meshPhysicalMaterial {...glass} thickness={0.4} />
      </mesh>

      {/* Matte black sphere cap */}
      <mesh position={[0, TOP + 0.47, 0]}>
        <sphereGeometry args={[0.36, 64, 64]} />
        <meshPhysicalMaterial color="#17191c" roughness={0.5} metalness={0.15} clearcoat={0.3} clearcoatRoughness={0.6} />
      </mesh>
    </group>
  );
}

export const BOTTLE_BOTTOM = -BODY.h / 2;
