import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
 
const EYE_H = 1.65;
const MARGIN = 0.55;
const HW = 11, HD = 8.5; 
const MAX_SPEED = 4.5;
 
export function useFirstPerson() {
  const state = useRef({
    pos:     new THREE.Vector3(0, EYE_H, 4),
    yaw:     0,
    pitch:   0,
    speed:   0,
    animT:   0,
  });
 
  const keys     = useRef({});
  const drag     = useRef({ active: false, lastX: 0, lastY: 0 });
 
  useEffect(() => {
    const onKeyDown = e => { keys.current[e.code] = true; };
    const onKeyUp   = e => { keys.current[e.code] = false; };
 
    const onMouseDown = e => {
      drag.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    };
    const onMouseUp = () => { drag.current.active = false; };
    const onMouseMove = e => {
      if (!drag.current.active) return;
      const dx = e.clientX - drag.current.lastX;
      const dy = e.clientY - drag.current.lastY;
      drag.current.lastX = e.clientX;
      drag.current.lastY = e.clientY;
      state.current.yaw   -= dx * 0.003;
      state.current.pitch -= dy * 0.003;
      state.current.pitch = Math.max(-1.2,
        Math.min(1.2, state.current.pitch));
    };
 
    window.addEventListener("keydown",   onKeyDown);
    window.addEventListener("keyup",     onKeyUp);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup",   onMouseUp);
    window.addEventListener("mousemove", onMouseMove);
 
    return () => {
      window.removeEventListener("keydown",   onKeyDown);
      window.removeEventListener("keyup",     onKeyUp);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup",   onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useFrame((three, dt) => {
    const { yaw, pitch } = state.current;
    const k = keys.current;

    if (k["ArrowLeft"])  state.current.yaw  += dt * 1.8;
    if (k["ArrowRight"]) state.current.yaw  -= dt * 1.8;
    if (k["ArrowUp"])    state.current.pitch = Math.min(1.2, pitch + dt*1.8);
    if (k["ArrowDown"])  state.current.pitch = Math.max(-1.2,pitch - dt*1.8);

    const sy = Math.sin(state.current.yaw);
    const cy = Math.cos(state.current.yaw);
    const fwdX = -sy, fwdZ = -cy; // avant
    const rgtX =  cy, rgtZ = -sy; // droite
 
    let dx = 0, dz = 0;
    if (k["KeyW"] || k["KeyZ"]) { dx += fwdX; dz += fwdZ; }
    if (k["KeyS"])               { dx -= fwdX; dz -= fwdZ; }
    if (k["KeyA"] || k["KeyQ"]) { dx -= rgtX; dz -= rgtZ; }
    if (k["KeyD"])               { dx += rgtX; dz += rgtZ; }
 
    const moving = dx !== 0 || dz !== 0;
    if (moving) {
      const l = Math.sqrt(dx*dx+dz*dz); dx/=l; dz/=l;
      state.current.speed = Math.min(MAX_SPEED,
        state.current.speed + dt*14);
      const sp = state.current.speed * dt;
      state.current.pos.x = Math.max(-HW+MARGIN,
        Math.min(HW-MARGIN, state.current.pos.x + dx*sp));
      state.current.pos.z = Math.max(-HD+MARGIN,
        Math.min(HD-MARGIN, state.current.pos.z + dz*sp));
      state.current.animT += dt * 5;
    } else {
      state.current.speed = Math.max(0, state.current.speed - dt*20);
    }

    const bob = moving
      ? Math.sin(state.current.animT*2)*0.016
        *(state.current.speed/MAX_SPEED)
      : 0;

    three.camera.position.set(
      state.current.pos.x, EYE_H + bob, state.current.pos.z
    );
    three.camera.rotation.order = "YXZ";
    three.camera.rotation.y = state.current.yaw;
    three.camera.rotation.x = state.current.pitch;
  });
 
  return state;
}
