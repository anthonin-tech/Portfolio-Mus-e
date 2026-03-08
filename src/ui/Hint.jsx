import { useState, useEffect } from "react";

export default function Hint({ nearIdx, isOpen }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(nearIdx !== null && !isOpen); }, [nearIdx, isOpen]);

  return (
    <div style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%, calc(-50% + 65px))", zIndex:30, pointerEvents:"none", opacity:visible?1:0, transition:"opacity 0.35s ease" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(5,5,5,0.78)", border:"1px solid rgba(201,168,76,0.22)", backdropFilter:"blur(18px)", padding:"10px 20px" }}>
        <span style={{ fontFamily:"DM Mono,monospace", fontSize:9, color:"rgba(201,168,76,0.85)", border:"1px solid rgba(201,168,76,0.3)", padding:"2px 8px" }}>E</span>
        <span style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:"rgba(255,255,255,0.3)", letterSpacing:"0.2em", textTransform:"uppercase" }}>Examiner</span>
      </div>
    </div>
  );
}
