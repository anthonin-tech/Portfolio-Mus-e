import { useState } from "react";

const TABS = ["Présentation", "CV", "Contacts"];
const TAB_ICONS = ["◈", "◉", "◎"];

// ── Couleurs & styles constants ──────────────────────────────────────────────
const C = {
  gold:     "rgba(201,168,76,1)",
  goldMid:  "rgba(201,168,76,0.7)",
  goldDim:  "rgba(201,168,76,0.45)",
  goldFaint:"rgba(201,168,76,0.18)",
  text:     "rgba(255,255,255,0.88)",     // texte principal — très lisible
  textSub:  "rgba(255,255,255,0.58)",     // texte secondaire
  textMut:  "rgba(255,255,255,0.36)",     // texte discret
  bg:       "#0e0b04",
  bgCard:   "rgba(201,168,76,0.05)",
  border:   "rgba(201,168,76,0.14)",
};

function S(base, extra={}) { return { ...base, ...extra }; }

// ── Composants réutilisables ─────────────────────────────────────────────────
function SectionTitle({ children }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14, marginTop:4 }}>
      <span style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:C.goldMid, letterSpacing:"0.28em", textTransform:"uppercase", whiteSpace:"nowrap" }}>{children}</span>
      <div style={{ flex:1, height:1, background:C.goldFaint }} />
    </div>
  );
}

function Tag({ children, color }) {
  const c = color || C.goldMid;
  return (
    <span style={{ fontFamily:"DM Mono,monospace", fontSize:9, letterSpacing:"0.1em", textTransform:"uppercase", padding:"4px 12px", border:`1px solid ${c}40`, color:c, background:`${c}0d`, borderRadius:1 }}>
      {children}
    </span>
  );
}

function Timeline({ date, title, sub, color, desc }) {
  return (
    <div style={{ display:"flex", gap:16, marginBottom:16 }}>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", paddingTop:4, flexShrink:0 }}>
        <div style={{ width:8, height:8, borderRadius:"50%", background:color, boxShadow:`0 0 8px ${color}` }} />
        <div style={{ width:1, flex:1, background:`${color}30`, minHeight:16, marginTop:4 }} />
      </div>
      <div style={{ paddingBottom:8 }}>
        <p style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:`${color}90`, letterSpacing:"0.15em", marginBottom:3 }}>{date}</p>
        <p style={{ fontFamily:"Cormorant Garamond,serif", fontSize:17, fontWeight:400, color:C.text, marginBottom:3, lineHeight:1.2 }}>{title}</p>
        <p style={{ fontFamily:"DM Mono,monospace", fontSize:10, color:C.textSub, marginBottom:desc?6:0 }}>{sub}</p>
        {desc && <p style={{ fontFamily:"DM Mono,monospace", fontSize:10.5, color:C.textMut, lineHeight:1.85 }}>{desc}</p>}
      </div>
    </div>
  );
}

function SkillBlock({ label, skills, color }) {
  return (
    <div style={{ border:`1px solid ${C.border}`, padding:"14px 16px", background:C.bgCard }}>
      <p style={{ fontFamily:"DM Mono,monospace", fontSize:7.5, letterSpacing:"0.22em", textTransform:"uppercase", color:C.goldDim, marginBottom:10 }}>{label}</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {skills.map(s => <span key={s} style={{ fontFamily:"DM Mono,monospace", fontSize:11, color:C.textSub }}>{s}</span>)}
      </div>
    </div>
  );
}

function NeonInput({ placeholder, value, onChange }) {
  const [focus, setFocus] = useState(false);
  return (
    <input value={value} onChange={e=>onChange(e.target.value)} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} placeholder={placeholder}
      style={{ flex:1, padding:"11px 14px", fontFamily:"DM Mono,monospace", fontSize:11, background:"rgba(201,168,76,0.04)", border:`1px solid ${focus?"rgba(201,168,76,0.42)":"rgba(201,168,76,0.14)"}`, color:C.text, outline:"none", transition:"all 0.2s", "::placeholder":{color:C.textMut} }} />
  );
}

function NeonTextarea({ placeholder, value, onChange }) {
  const [focus, setFocus] = useState(false);
  return (
    <textarea value={value} onChange={e=>onChange(e.target.value)} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} placeholder={placeholder} rows={4}
      style={{ width:"100%", padding:"11px 14px", fontFamily:"DM Mono,monospace", fontSize:11, background:"rgba(201,168,76,0.04)", border:`1px solid ${focus?"rgba(201,168,76,0.42)":"rgba(201,168,76,0.14)"}`, color:C.text, outline:"none", resize:"none", transition:"all 0.2s" }} />
  );
}

// ── Pages ────────────────────────────────────────────────────────────────────
function PagePresentation() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:28 }}>

      {/* Avatar + intro */}
      <div style={{ display:"flex", gap:24, alignItems:"flex-start" }}>
        <div style={{ flexShrink:0, width:88, height:88, border:`1px solid rgba(201,168,76,0.4)`, background:"rgba(201,168,76,0.06)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
          <span style={{ fontFamily:"Cormorant Garamond,serif", fontSize:30, fontStyle:"italic", color:"rgba(201,168,76,0.9)" }}>AC</span>
          <div style={{ position:"absolute", bottom:-1, right:-1, width:14, height:14, borderBottom:`2px solid #c9a84c`, borderRight:`2px solid #c9a84c` }} />
        </div>
        <div style={{ flex:1 }}>
          <p style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:C.goldDim, letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:8 }}>Développeur Full-Stack</p>
          <h3 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:30, fontWeight:300, fontStyle:"italic", color:C.text, marginBottom:8, lineHeight:1 }}>Anthonin Chesneau</h3>
          <p style={{ fontFamily:"DM Mono,monospace", fontSize:11, color:C.textSub, lineHeight:1.9 }}>
            Étudiant à l'EPSI — passionné par le développement web<br/>
            et la création d'expériences numériques immersives.
          </p>
        </div>
      </div>

      <hr style={{ border:"none", borderTop:`1px solid ${C.border}` }} />

      {/* À propos */}
      <div>
        <SectionTitle>À propos</SectionTitle>
        <p style={{ fontFamily:"DM Mono,monospace", fontSize:12, color:C.textSub, lineHeight:2.0 }}>
          Je suis Anthonin Chesneau, développeur full-stack en formation à l'EPSI.
          Curieux et créatif, j'aime construire des interfaces qui sortent de l'ordinaire —
          des expériences web qui surprennent, que ce soit via WebGL, des APIs robustes
          ou des architectures modernes.
        </p>
      </div>

      {/* Stack */}
      <div>
        <SectionTitle>Stack technique</SectionTitle>
        <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
          {["React","Node.js","Three.js","MySQL","Docker","TypeScript","MongoDB","Express","Git","Figma"].map(s => <Tag key={s}>{s}</Tag>)}
        </div>
      </div>

      {/* Formation */}
      <div>
        <SectionTitle>Formation</SectionTitle>
        <Timeline date="2023 — présent" title="Bachelor Développeur Web" sub="EPSI — École d'ingénierie informatique" color="#c9a84c" />
        <Timeline date="2023" title="Baccalauréat STI2D" sub="Lycée technique" color="#a07830" />
      </div>
    </div>
  );
}

function PageCV() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <p style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:C.goldDim, letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:6 }}>Curriculum Vitae</p>
          <h3 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:300, fontStyle:"italic", color:C.text }}>Anthonin Chesneau</h3>
        </div>
        <a href="#" style={{ fontFamily:"DM Mono,monospace", fontSize:9, color:C.goldMid, letterSpacing:"0.2em", textTransform:"uppercase", textDecoration:"none", border:`1px solid rgba(201,168,76,0.28)`, padding:"9px 18px", display:"flex", alignItems:"center", gap:8 }}>
          ↓ Télécharger
        </a>
      </div>

      <hr style={{ border:"none", borderTop:`1px solid ${C.border}` }} />

      <SectionTitle>Expériences</SectionTitle>
      <Timeline date="2025 — en cours" title="Développeur Web — Stage" sub="Projet personnel & projets EPSI" color="#c9a84c"
        desc="Développement d'applications web full-stack, intégration d'APIs REST, création d'interfaces Three.js immersives." />
      <Timeline date="2024" title="Projet AirBnB Clone" sub="EPSI — Projet académique" color="#a07830"
        desc="Modélisation et implémentation d'une base de données MySQL complète pour une plateforme de location." />

      <SectionTitle>Formation</SectionTitle>
      <Timeline date="2023 — présent" title="Bachelor Développeur Web" sub="EPSI" color="#c9a84c" />
      <Timeline date="2023" title="Bac STI2D" sub="Lycée technique" color="#a07830" />

      <SectionTitle>Compétences clés</SectionTitle>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
        <SkillBlock label="Frontend" skills={["React","Three.js","TypeScript","CSS"]} />
        <SkillBlock label="Backend"  skills={["Node.js","Express","MySQL","MongoDB"]} />
        <SkillBlock label="DevOps"   skills={["Docker","Git","CI/CD"]} />
        <SkillBlock label="Design"   skills={["Figma","UI/UX","WebGL"]} />
      </div>
    </div>
  );
}

function PageContacts() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", message:"" });

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
      <div>
        <p style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:C.goldDim, letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:6 }}>Me contacter</p>
        <h3 style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:300, fontStyle:"italic", color:C.text, marginBottom:10 }}>Travaillons ensemble</h3>
        <p style={{ fontFamily:"DM Mono,monospace", fontSize:12, color:C.textSub, lineHeight:1.9 }}>
          Disponible pour des projets freelance, des stages ou toute collaboration intéressante.
        </p>
      </div>

      <hr style={{ border:"none", borderTop:`1px solid ${C.border}` }} />

      {/* Liens */}
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {[
          { icon:"✉", label:"Email",    value:"anthonin@exemple.com",      href:"mailto:anthonin@exemple.com" },
          { icon:"⌥", label:"GitHub",   value:"github.com/Anthonin-tech",  href:"https://github.com/Anthonin-tech" },
          { icon:"◈", label:"LinkedIn", value:"linkedin.com/in/anthonin",  href:"#" },
        ].map(({ icon, label, value, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" style={{ display:"flex", alignItems:"center", gap:14, padding:"13px 18px", background:"rgba(201,168,76,0.04)", border:`1px solid rgba(201,168,76,0.14)`, textDecoration:"none", transition:"all 0.2s" }}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(201,168,76,0.09)";e.currentTarget.style.borderColor="rgba(201,168,76,0.3)";}}
            onMouseLeave={e=>{e.currentTarget.style.background="rgba(201,168,76,0.04)";e.currentTarget.style.borderColor="rgba(201,168,76,0.14)";}}>
            <span style={{ fontSize:17, color:C.goldMid }}>{icon}</span>
            <div>
              <p style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:C.goldDim, letterSpacing:"0.2em", textTransform:"uppercase", marginBottom:3 }}>{label}</p>
              <p style={{ fontFamily:"DM Mono,monospace", fontSize:12, color:C.textSub }}>{value}</p>
            </div>
            <span style={{ marginLeft:"auto", color:C.textMut, fontSize:13 }}>→</span>
          </a>
        ))}
      </div>

      {/* Formulaire */}
      {!sent ? (
        <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:4 }}>
          <SectionTitle>Envoyer un message</SectionTitle>
          <div style={{ display:"flex", gap:12 }}>
            <NeonInput placeholder="Votre nom" value={form.name} onChange={v=>setForm(p=>({...p,name:v}))} />
            <NeonInput placeholder="Votre email" value={form.email} onChange={v=>setForm(p=>({...p,email:v}))} />
          </div>
          <NeonTextarea placeholder="Votre message..." value={form.message} onChange={v=>setForm(p=>({...p,message:v}))} />
          <button onClick={()=>setSent(true)}
            style={{ alignSelf:"flex-end", fontFamily:"DM Mono,monospace", fontSize:9, letterSpacing:"0.22em", textTransform:"uppercase", color:C.goldMid, background:"rgba(201,168,76,0.06)", border:"1px solid rgba(201,168,76,0.28)", padding:"13px 28px", cursor:"pointer", transition:"all 0.2s" }}
            onMouseEnter={e=>{e.target.style.background="rgba(201,168,76,0.13)";e.target.style.boxShadow="0 0 18px rgba(201,168,76,0.15)";}}
            onMouseLeave={e=>{e.target.style.background="rgba(201,168,76,0.06)";e.target.style.boxShadow="none";}}>
            Envoyer →
          </button>
        </div>
      ) : (
        <div style={{ textAlign:"center", padding:"36px", border:`1px solid rgba(201,168,76,0.2)`, background:"rgba(201,168,76,0.04)" }}>
          <div style={{ fontSize:28, marginBottom:14, color:C.goldMid }}>◈</div>
          <p style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, fontStyle:"italic", color:C.text, marginBottom:8 }}>Message envoyé !</p>
          <p style={{ fontFamily:"DM Mono,monospace", fontSize:11, color:C.textSub, letterSpacing:"0.08em" }}>Je vous répondrai dans les plus brefs délais.</p>
        </div>
      )}
    </div>
  );
}

// ── Modal principale ─────────────────────────────────────────────────────────
export default function BookModal({ onClose }) {
  const [activeTab, setActiveTab] = useState(0);
  const pages = [<PagePresentation key="p"/>, <PageCV key="cv"/>, <PageContacts key="c"/>];

  return (
    <div onClick={e=>{if(e.target===e.currentTarget)onClose();}}
      style={{ position:"fixed", inset:0, background:"rgba(2,1,0,0.96)", backdropFilter:"blur(50px) brightness(0.18)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:400 }}>

      <div style={{ width:680, maxWidth:"96vw", maxHeight:"90vh", display:"flex", flexDirection:"column", background:"#100d04", border:`1px solid rgba(201,168,76,0.2)`, boxShadow:"0 0 0 1px rgba(201,168,76,0.06), 0 0 60px rgba(201,168,76,0.08), 0 80px 160px rgba(0,0,0,0.98)", overflow:"hidden" }}>

        {/* Barre dorée */}
        <div style={{ height:2, background:"linear-gradient(90deg,#a07830,#c9a84c,#e8c46a,#c9a84c,#a07830)", boxShadow:"0 0 12px rgba(201,168,76,0.4)", flexShrink:0 }} />

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"18px 30px 0", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontFamily:"Cormorant Garamond,serif", fontSize:14, fontStyle:"italic", color:"rgba(201,168,76,0.6)" }}>Carnet de bord</span>
            <div style={{ width:1, height:13, background:"rgba(201,168,76,0.2)" }} />
            <span style={{ fontFamily:"DM Mono,monospace", fontSize:8, color:"rgba(255,255,255,0.3)", letterSpacing:"0.2em", textTransform:"uppercase" }}>Anthonin Chesneau</span>
          </div>
          <button onClick={onClose} style={{ width:32, height:32, background:"transparent", border:`1px solid rgba(201,168,76,0.2)`, color:"rgba(201,168,76,0.5)", fontSize:13, cursor:"pointer", transition:"all 0.2s" }}
            onMouseEnter={e=>{e.target.style.borderColor="rgba(201,168,76,0.5)";e.target.style.color="rgba(201,168,76,0.9)";}}
            onMouseLeave={e=>{e.target.style.borderColor="rgba(201,168,76,0.2)";e.target.style.color="rgba(201,168,76,0.5)";}}>✕</button>
        </div>

        {/* Onglets */}
        <div style={{ display:"flex", borderBottom:`1px solid rgba(201,168,76,0.1)`, padding:"0 30px", marginTop:14, flexShrink:0 }}>
          {TABS.map((tab, i) => (
            <button key={tab} onClick={()=>setActiveTab(i)}
              style={{ fontFamily:"DM Mono,monospace", fontSize:9, letterSpacing:"0.18em", textTransform:"uppercase", color:activeTab===i?"rgba(201,168,76,0.95)":"rgba(255,255,255,0.3)", background:"transparent", border:"none", cursor:"pointer", padding:"10px 20px 13px", borderBottom:activeTab===i?"2px solid #c9a84c":"2px solid transparent", marginBottom:-1, transition:"all 0.2s", display:"flex", alignItems:"center", gap:7 }}>
              <span style={{ opacity:0.5, fontSize:10 }}>{TAB_ICONS[i]}</span>
              {tab}
            </button>
          ))}
        </div>

        {/* Contenu scrollable */}
        <div style={{ flex:1, overflowY:"auto", padding:"26px 30px 30px", scrollbarWidth:"thin", scrollbarColor:"rgba(201,168,76,0.2) transparent" }}>
          {pages[activeTab]}
        </div>

        {/* Footer */}
        <div style={{ borderTop:`1px solid rgba(201,168,76,0.08)`, padding:"11px 30px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
          <span style={{ fontFamily:"DM Mono,monospace", fontSize:7.5, color:"rgba(255,255,255,0.2)", letterSpacing:"0.2em" }}>
            {String(activeTab+1).padStart(2,"0")} / {String(TABS.length).padStart(2,"0")}
          </span>
          <div style={{ display:"flex", gap:7 }}>
            {TABS.map((_,i) => (
              <div key={i} onClick={()=>setActiveTab(i)} style={{ width:i===activeTab?20:5, height:4, background:i===activeTab?"#c9a84c":"rgba(255,255,255,0.15)", boxShadow:i===activeTab?"0 0 8px rgba(201,168,76,0.5)":"none", cursor:"pointer", transition:"all 0.3s" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
