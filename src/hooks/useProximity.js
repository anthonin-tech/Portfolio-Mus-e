import { useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PAINTING_DEFS } from "../data/projects";
 
const PROX = 3.2;
 
export function useProximity(playerState) {
  const [nearIdx, setNearIdx] = useState(null);
 
  useFrame(() => {
    const pos = playerState.current.pos;
    let closest = null, cd = PROX;
 
    PAINTING_DEFS.forEach((def, i) => {
      const d = pos.distanceTo(new THREE.Vector3(...def.pos));
      if (d < cd) { cd = d; closest = i; }
    });
 
    setNearIdx(prev => prev !== closest ? closest : prev);
  });
 
  return nearIdx;
}
