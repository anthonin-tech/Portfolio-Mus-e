export default function Counter({ nearIdx, total }) {
  return (
    <div style={{ position:"fixed", top:28, right:32, zIndex:50, pointerEvents:"none", display:"flex", alignItems:"center", gap:8 }}>
      <span style={{ fontFamily:"DM Mono,monospace", fontSize:22, fontWeight:300, color:nearIdx!==null?"rgba(201,168,76,0.95)":"rgba(255,255,255,0.12)", textShadow:nearIdx!==null?"0 0 14px rgba(201,168,76,0.4)":"none", transition:"color 0.4s, text-shadow 0.4s", lineHeight:1 }}>
        {nearIdx!==null ? String(nearIdx+1).padStart(2,"0") : "—"}
      </span>
      <span style={{ fontFamily:"DM Mono,monospace", fontSize:9, color:"rgba(201,168,76,0.28)", letterSpacing:"0.15em" }}>/ {String(total).padStart(2,"0")}</span>
    </div>
  );
}
