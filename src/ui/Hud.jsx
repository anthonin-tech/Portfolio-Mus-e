const items = [
  { key:"ZQSD",    lbl:"Déplacer" },
  { key:"Glisser", lbl:"Regarder" },
  { key:"E",       lbl:"Examiner" },
  { key:"ESC",     lbl:"Fermer"   },
];

export default function Hud() {
  return (
    <div style={{ position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)", display:"flex", alignItems:"stretch", border:"1px solid rgba(201,168,76,0.12)", background:"rgba(5,5,5,0.78)", backdropFilter:"blur(20px)", zIndex:20, pointerEvents:"none" }}>
      {items.map(({ key, lbl }, i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:9, padding:"11px 20px", borderLeft: i ? "1px solid rgba(201,168,76,0.08)" : "none" }}>
          <span style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:"rgba(201,168,76,0.75)", border:"1px solid rgba(201,168,76,0.25)", padding:"2px 7px" }}>{key}</span>
          <span style={{ fontFamily:"DM Mono,monospace", fontSize:7, color:"rgba(255,255,255,0.22)", letterSpacing:"0.18em", textTransform:"uppercase" }}>{lbl}</span>
        </div>
      ))}
    </div>
  );
}
