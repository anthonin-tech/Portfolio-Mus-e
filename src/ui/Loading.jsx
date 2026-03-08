import { useState, useEffect } from "react";

export default function Loading() {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setFadeOut(true); setTimeout(() => setVisible(false), 800); }, 1800);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div style={{ position:"fixed", inset:0, background:"#050505", zIndex:9999, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:22, opacity:fadeOut?0:1, transition:"opacity 0.8s ease", pointerEvents:fadeOut?"none":"all" }}>
      <div style={{ width:50, height:50, border:"1px solid rgba(201,168,76,0.35)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 20px rgba(201,168,76,0.15)" }}>
        <span style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, fontStyle:"italic", color:"rgba(201,168,76,0.9)" }}>AC</span>
      </div>
      <div style={{ width:160, height:1, background:"rgba(255,255,255,0.05)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,transparent,#c9a84c,transparent)", animation:"sweep 1.4s ease-in-out infinite" }} />
      </div>
      <span style={{ fontFamily:"DM Mono,monospace", fontSize:7, letterSpacing:"0.35em", color:"rgba(201,168,76,0.4)", textTransform:"uppercase" }}>Chargement de la galerie</span>
      <style>{`@keyframes sweep { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }`}</style>
    </div>
  );
}
