export default function Logo() {
  return (
    <div style={{ position:"fixed", top:28, left:32, zIndex:50, pointerEvents:"none", display:"flex", alignItems:"center", gap:12 }}>
      <div style={{ width:34, height:34, border:"1px solid rgba(201,168,76,0.35)", display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(5,5,5,0.6)", backdropFilter:"blur(10px)" }}>
        <span style={{ fontFamily:"Cormorant Garamond,serif", fontSize:15, fontStyle:"italic", color:"rgba(201,168,76,0.9)" }}>AC</span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
        <span style={{ fontFamily:"Cormorant Garamond,serif", fontSize:16, fontWeight:300, fontStyle:"italic", color:"rgba(255,255,255,0.82)", lineHeight:1 }}>Galerie de Projets</span>
        <span style={{ fontFamily:"DM Mono,monospace", fontSize:7, letterSpacing:"0.28em", color:"rgba(201,168,76,0.5)", textTransform:"uppercase" }}>Anthonin Chesneau</span>
      </div>
    </div>
  );
}
