import { useState, useEffect, useRef } from "react";

export default function Cursor() {
  const [pos,  setPos]  = useState({ x: 0, y: 0 });
  const [ring, setRing] = useState({ x: 0, y: 0 });
  const animRef = useRef();
  const target  = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = e => {
      target.current = { x: e.clientX, y: e.clientY };
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.11;
      current.current.y += (target.current.y - current.current.y) * 0.11;
      setRing({ x: current.current.x, y: current.current.y });
      animRef.current = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(animRef.current); };
  }, []);

  return (
    <>
      <div style={{ position:"fixed", width:5, height:5, background:"#c9a84c", borderRadius:"50%", pointerEvents:"none", zIndex:9999, transform:"translate(-50%,-50%)", left:pos.x, top:pos.y, boxShadow:"0 0 8px #c9a84c, 0 0 18px rgba(201,168,76,0.5)" }} />
      <div style={{ position:"fixed", width:30, height:30, border:"1px solid rgba(201,168,76,0.5)", borderRadius:"50%", pointerEvents:"none", zIndex:9998, transform:"translate(-50%,-50%)", left:ring.x, top:ring.y, transition:"width .3s, height .3s" }} />
    </>
  );
}
