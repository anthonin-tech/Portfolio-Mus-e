// Modal tableau — fond sombre mais texte très lisible
export default function Modal({ project: proj, index, total, onClose }) {
  if (!proj) return null;

  return (
    <div onClick={e => { if(e.target===e.currentTarget) onClose(); }} style={{ position:"fixed", inset:0, background:"rgba(3,3,3,0.94)", backdropFilter:"blur(40px) brightness(0.22)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:300 }}>
      <div style={{ width:600, maxWidth:"94vw", background:"#111009", border:"1px solid rgba(201,168,76,0.18)", boxShadow:"0 60px 140px rgba(0,0,0,0.98)", overflow:"hidden" }}>

        {/* Barre dorée */}
        <div style={{ height:2, background:`linear-gradient(90deg,${proj.color},${proj.accent},${proj.color})`, boxShadow:"0 0 10px rgba(201,168,76,0.4)" }} />

        <div style={{ padding:"28px 36px 36px" }}>
          {/* En-tête */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
            <div>
              <p style={{ fontFamily:"DM Mono,monospace", fontSize:9, color:"rgba(201,168,76,0.55)", letterSpacing:"0.25em", textTransform:"uppercase", marginBottom:10 }}>
                {String(index+1).padStart(2,"0")} / {String(total).padStart(2,"0")}
              </p>
              <h2 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:38, fontWeight:300, fontStyle:"italic", color:"rgba(255,255,255,0.96)", lineHeight:1.1 }}>
                {proj.title}
              </h2>
            </div>
            <button onClick={onClose} style={{ width:34, height:34, background:"transparent", border:"1px solid rgba(201,168,76,0.18)", color:"rgba(201,168,76,0.5)", fontSize:13, cursor:"pointer" }}>✕</button>
          </div>

          <hr style={{ borderColor:"rgba(201,168,76,0.1)", margin:"0 0 22px" }} />

          {/* Description — lisible */}
          <p style={{ fontFamily:"DM Mono,monospace", fontSize:13, color:"rgba(255,255,255,0.72)", lineHeight:2.0, marginBottom:24 }}>
            {proj.desc}
          </p>

          {/* Tags */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:28 }}>
            {proj.tags.map(t => (
              <span key={t} style={{ fontFamily:"DM Mono,monospace", fontSize:9, letterSpacing:"0.12em", textTransform:"uppercase", padding:"5px 13px", border:"1px solid rgba(201,168,76,0.22)", color:"rgba(201,168,76,0.75)", background:"rgba(201,168,76,0.06)" }}>{t}</span>
            ))}
          </div>

          {/* Bouton */}
          <a href={proj.docUrl} target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", padding:"17px 24px", background:"transparent", border:"1px solid rgba(201,168,76,0.28)", color:"rgba(201,168,76,0.85)", fontFamily:"DM Mono,monospace", fontSize:9.5, letterSpacing:"0.22em", textTransform:"uppercase", textDecoration:"none", cursor:"pointer" }}>
            Voir le projet
            <span style={{ opacity:0.5, fontSize:14 }}>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
