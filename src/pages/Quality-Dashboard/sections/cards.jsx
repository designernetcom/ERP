import React, { useState, useEffect, useRef } from "react";

const NUM = "'Sora','JetBrains Mono',monospace";
function Counter({ end, duration = 1400, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setVal(Math.floor(ease * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return <span ref={ref}>{prefix}{val.toLocaleString()}{suffix}</span>;
}
const I = {
  Clipboard: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1.5"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
  Shield: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  XCircle: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  Wrench: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  ArrowUp: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 11, height: 11 }}><polyline points="18 15 12 9 6 15"/></svg>,
  ArrowDown: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 11, height: 11 }}><polyline points="6 9 12 15 18 9"/></svg>,
};


const CARDS = [
  { id:"pending",  label:"Pending Inspections", val:142, sub:"Awaiting review",      badge:"QUEUED",  delta:"+12 today",  up:true,  good:false, accent:"#F97316", bg:"linear-gradient(135deg,#FFF7ED 0%,#FFEDD5 100%)", border:"#FED7AA", iconBg:"rgba(249,115,22,0.12)", iconColor:"#EA580C", glow:"rgba(249,115,22,0.18)", numColor:"#C2410C", Icon: I.Clipboard },
  { id:"approved", label:"Approved Today",       val:89,  sub:"Passed QC checks",    badge:"PASSED",  delta:"+7% week",   up:true,  good:true,  accent:"#10B981", bg:"linear-gradient(135deg,#ECFDF5 0%,#D1FAE5 100%)", border:"#6EE7B7", iconBg:"rgba(16,185,129,0.12)",  iconColor:"#059669", glow:"rgba(16,185,129,0.18)",  numColor:"#047857", Icon: I.Shield    },
  { id:"rejected", label:"Rejected Today",       val:23,  sub:"Failed QC standards", badge:"FAILED",  delta:"-3 today",   up:false, good:true,  accent:"#F43F5E", bg:"linear-gradient(135deg,#FFF1F2 0%,#FFE4E6 100%)", border:"#FDA4AF", iconBg:"rgba(244,63,94,0.12)",   iconColor:"#E11D48", glow:"rgba(244,63,94,0.18)",   numColor:"#BE123C", Icon: I.XCircle   },
  { id:"rework",   label:"Rework Pending",       val:37,  sub:"Flagged for rework",  badge:"REWORK",  delta:"+5 flagged",  up:true,  good:false, accent:"#8B5CF6", bg:"linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 100%)", border:"#C4B5FD", iconBg:"rgba(139,92,246,0.12)", iconColor:"#7C3AED", glow:"rgba(139,92,246,0.18)", numColor:"#6D28D9", Icon: I.Wrench    },
];
const TOTAL = 291;
const Card = ({ cards = [], total  }) => {
  const [hovered, setHovered] = useState(null);

  return (
      <div className="cards-grid">
            {CARDS.map((c,i)=>{
              const Icon = c.Icon;
              const pct = Math.round((c.val / TOTAL) * 100);
              const isHov = hovered === c.id;
              return (
                <div
                  key={c.id}
                  className={`card metric-card card-anim d${i}`}
                  onMouseEnter={()=>setHovered(c.id)}
                  onMouseLeave={()=>setHovered(null)}
                  style={{
                    background: c.bg,
                    borderColor: isHov ? c.accent : c.border,
                    borderWidth: isHov ? "1.5px" : "1px",
                    boxShadow: isHov
                      ? `0 20px 50px ${c.glow}, 0 4px 12px rgba(0,0,0,.06)`
                      : "0 2px 10px rgba(15,23,42,.06)",
                    padding: "24px",
                  }}
                >
                  {/* Shine sweep */}
                  <div className="shine"/>

                  {/* Decorative circles */}
                  <div style={{ position:"absolute", top:-30, right:-30, width:110, height:110, borderRadius:"50%", background:`${c.accent}18`, pointerEvents:"none", transition:"transform .3s", transform: isHov?"scale(1.2)":"scale(1)" }}/>
                  <div style={{ position:"absolute", bottom:-20, left:-10, width:70, height:70, borderRadius:"50%", background:`${c.accent}0e`, pointerEvents:"none" }}/>

                  {/* Top row: icon + badge */}
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, position:"relative" }}>
                    <div style={{
                      width:50, height:50, borderRadius:15,
                      background: c.iconBg,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      color: c.accent,
                      boxShadow: `0 4px 14px ${c.glow}`,
                      transition:"transform .25s",
                      transform: isHov ? "rotate(-6deg) scale(1.08)" : "rotate(0) scale(1)",
                    }}>
                      <Icon/>
                    </div>
                    <span style={{ fontSize:10, fontWeight:800, letterSpacing:".08em", color:c.iconColor, background:"rgba(255,255,255,.75)", padding:"4px 10px", borderRadius:20, border:`1px solid ${c.border}`, backdropFilter:"blur(4px)" }}>
                      {c.badge}
                    </span>
                  </div>

                  {/* BIG NUMBER */}
                  <div className="num-pop" style={{ fontSize:"clamp(42px,5vw,58px)", fontWeight:900, fontFamily:NUM, letterSpacing:"-3px", lineHeight:1, color:c.numColor, marginBottom:6, position:"relative" }}>
                    <Counter end={c.val}/>
                  </div>

                  {/* Label */}
                  <div style={{ fontSize:14, fontWeight:700, color:"#1E293B", marginBottom:3, position:"relative" }}>{c.label}</div>
                  <div style={{ fontSize:12, color:"#94A3B8", marginBottom:16, position:"relative" }}>{c.sub}</div>

                  {/* Delta badge */}
                  <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"rgba(255,255,255,.75)", border:`1px solid ${c.border}`, borderRadius:99, padding:"4px 10px", marginBottom:16, backdropFilter:"blur(4px)" }}>
                    <span style={{ color:c.accent }}>{c.up ? <I.ArrowUp/> : <I.ArrowDown/>}</span>
                    <span style={{ fontSize:12, fontWeight:700, color:c.iconColor }}>{c.delta}</span>
                  </div>

                  {/* Progress bar */}
                  <div style={{ position:"relative" }}>
                    <div className="prog-track">
                      <div className="prog-fill" style={{ width:`${pct}%`, background:`linear-gradient(90deg, ${c.accent}, ${c.accent}88)` }}/>
                    </div>
                    <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
                      <span style={{ fontSize:10.5, color:`${c.iconColor}99` }}>of {TOTAL} total</span>
                      <span style={{ fontSize:10.5, fontFamily:NUM, fontWeight:700, color:c.iconColor }}>{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
  );
};

export default Card;