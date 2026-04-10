import { useState, useMemo, useEffect, useRef } from "react";
import React from "react";
import { Link } from "react-router-dom";
/* ─────────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root {
  --bg:#eef2f7; --surface:#ffffff; --surface2:#f7f9fc;
  --border:#e4eaf2; --border2:#d0daea;
  --t1:#0d1b2a; --t2:#3d5166; --t3:#7a90a8;
  --blue:#2563eb; --blue-l:#eff6ff; --blue-ll:#dbeafe;
  --orange:#f97316; --orange-l:#fff7ed; --orange-ll:#ffedd5;
  --green:#16a34a; --green-l:#f0fdf4; --green-ll:#dcfce7;
  --red:#dc2626;   --red-l:#fef2f2;   --red-ll:#fee2e2;
  --purple:#9333ea;--purple-l:#faf5ff;--purple-ll:#f3e8ff;
  --r:14px; --rl:20px;
}

@keyframes fadeUp   {from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn   {from{opacity:0}to{opacity:1}}
@keyframes scaleIn  {from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes progIn   {from{width:0}to{}}
@keyframes countUp  {from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse2   {0%,100%{opacity:1}50%{opacity:.45}}
@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
@keyframes orbFloat {0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(8px,-8px) scale(1.05)}}
@keyframes shimmer  {0%{background-position:-600px 0}100%{background-position:600px 0}}
@keyframes ripple   {to{transform:scale(4);opacity:0}}

.im-wrap {animation:fadeIn .35s ease; font-family:'Outfit',sans-serif;}

/* Cards */
.m-card {
  animation: fadeUp .55s ease both;
  transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease;
}
.m-card:hover {transform:translateY(-7px) scale(1.018);}
.m-card:hover .c-orb {animation:orbFloat 3s ease infinite;}
.m-card:hover .c-icon {transform:scale(1.12) rotate(-6deg);}
.m-card:hover .c-num  {letter-spacing:-.04em;}
.c-icon {transition:transform .3s cubic-bezier(.34,1.56,.64,1);}
.c-num  {transition:letter-spacing .2s ease;}
.c-orb  {position:absolute;border-radius:50%;pointer-events:none;opacity:.08;}
.prog-fill{animation:progIn 1.3s cubic-bezier(.4,0,.2,1) both;}

/* Table */
.i-row {transition:background .12s;}
.i-row:hover td {background:#f4f8ff !important;}
.i-row td:first-child{border-left:3px solid transparent;transition:border-color .15s;}
.i-row:hover td:first-child{border-left-color:var(--blue)!important;}

/* Act buttons */
.ab {
  position:relative; overflow:hidden;
  transition:transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s;
}
.ab:hover{transform:translateY(-2px) scale(1.1);}
.ab .rip{position:absolute;border-radius:50%;width:80px;height:80px;margin:-40px;
  animation:ripple .5s linear;pointer-events:none;background:rgba(255,255,255,.3);}

/* Filter */
.f-body{animation:slideDown .22s ease;}
.ftgl{transition:background .15s;}
.ftgl:hover{background:var(--surface2)!important;}

/* Tabs */
.t-pill{transition:all .2s cubic-bezier(.4,0,.2,1);}

/* Dropdown */
.a-menu{animation:scaleIn .18s cubic-bezier(.34,1.56,.64,1);transform-origin:top right;}
.a-mi{transition:background .1s,padding-left .1s;}
.a-mi:hover{background:var(--surface2)!important;padding-left:18px!important;}

/* Badge */
.s-badge{transition:transform .15s;}
.s-badge:hover{transform:scale(1.07);}

/* Focus */
.im-inp:focus,.im-sel:focus{outline:none;border-color:var(--blue)!important;box-shadow:0 0 0 3px rgba(37,99,235,.13);}

/* Scrollbar */
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-thumb{background:#c5d0dc;border-radius:3px;}

/* Responsive */
@media(max-width:960px){
  .c-grid{grid-template-columns:repeat(2,1fr)!important;}
  .f-grid{grid-template-columns:repeat(2,1fr)!important;}
}
@media(max-width:560px){
  .c-grid{grid-template-columns:1fr!important;}
  .f-grid{grid-template-columns:1fr!important;}
  .pg-hdr{flex-direction:column!important;align-items:flex-start!important;}
  .tb-top{flex-direction:column!important;align-items:flex-start!important;}
  .ut-row{flex-wrap:wrap!important;}
  .pag-row{flex-direction:column!important;}
}
`;

/* ── Icons ── */
const P = {
  clipboard:"M9 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-2M9 2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2H9V2zM9 12h6M9 16h4",
  clock:    "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zM12 6v6l4 2",
  checkC:   "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
  alert:    "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  filter:   "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  search:   "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
  cD:       "M6 9l6 6 6-6",cU:"M18 15l-6-6-6 6",cL:"M15 18l-6-6 6-6",cR:"M9 18l6-6-6-6",
  eye:      "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  edit:     "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  play:     "M5 3l14 9-14 9V3z",
  thumbUp:  "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3",
  printer:  "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6v-8z",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  refresh:  "M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15",
  moreV:    "M12 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  undo:     "M9 14L4 9l5-5M20 20v-7a4 4 0 0 0-4-4H4",
  plus:     "M12 5v14M5 12h14",
  tag:      "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01",
};
const I = ({ n, s=16, c="currentColor", w=1.8 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w}
    strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
    {P[n]?.split("M").filter(Boolean).map((d,i)=><path key={i} d={`M${d}`}/>)}
  </svg>
);

/* ── Data ── */
const DATA = [
  {id:"INS-2024-001",date:"2024-06-01",wo:"WO-8821",product:"Bearing Housing A", tQ:200,aQ:192,rQ:8,  status:"Approved",        by:"Rohan Singh"},
  {id:"INS-2024-002",date:"2024-06-03",wo:"WO-8834",product:"Gear Shaft B2",      tQ:150,aQ:0,  rQ:0,  status:"Draft",            by:"Anil Mehta"},
  {id:"INS-2024-003",date:"2024-06-05",wo:"WO-8842",product:"Valve Body V7",      tQ:300,aQ:0,  rQ:0,  status:"Waiting Approval", by:"Priya Kumar"},
  {id:"INS-2024-004",date:"2024-06-07",wo:"WO-8857",product:"Spindle Unit S3",    tQ:100,aQ:72, rQ:28, status:"Rejected",         by:"Rohan Singh"},
  {id:"INS-2024-005",date:"2024-06-09",wo:"WO-8861",product:"Piston Ring PR4",    tQ:500,aQ:480,rQ:20, status:"Approved",         by:"Seema Desai"},
  {id:"INS-2024-006",date:"2024-06-11",wo:"WO-8879",product:"Housing Cover HC1",  tQ:80, aQ:60, rQ:20, status:"Rework",           by:"Anil Mehta"},
  {id:"INS-2024-007",date:"2024-06-12",wo:"WO-8885",product:"Bearing Housing A",  tQ:120,aQ:0,  rQ:0,  status:"Waiting Approval", by:"Priya Kumar"},
  {id:"INS-2024-008",date:"2024-06-14",wo:"WO-8901",product:"Gear Shaft B2",      tQ:75, aQ:0,  rQ:0,  status:"Draft",            by:"Seema Desai"},
  {id:"INS-2024-009",date:"2024-06-15",wo:"WO-8912",product:"Valve Body V7",      tQ:250,aQ:235,rQ:15, status:"Approved",         by:"Rohan Singh"},
  {id:"INS-2024-010",date:"2024-06-16",wo:"WO-8928",product:"Spindle Unit S3",    tQ:90, aQ:65, rQ:25, status:"Rework",           by:"Anil Mehta"},
  {id:"INS-2024-011",date:"2024-06-17",wo:"WO-8933",product:"Piston Ring PR4",    tQ:400,aQ:0,  rQ:0,  status:"Waiting Approval", by:"Priya Kumar"},
  {id:"INS-2024-012",date:"2024-06-18",wo:"WO-8945",product:"Housing Cover HC1",  tQ:60, aQ:58, rQ:2,  status:"Approved",         by:"Seema Desai"},
];
const PRODUCTS   = ["All Products","Bearing Housing A","Gear Shaft B2","Valve Body V7","Spindle Unit S3","Piston Ring PR4","Housing Cover HC1"];
const STATUSES   = ["All Statuses","Draft","Waiting Approval","Approved","Rejected","Rework"];
const INSPECTORS = ["All Inspectors","Rohan Singh","Anil Mehta","Priya Kumar","Seema Desai"];
const SM = {
  "Draft":            {bg:"#f1f5f9",tx:"#475569",bd:"#cbd5e1",dot:"#94a3b8", gl:"rgba(100,116,139,.14)"},
  "Waiting Approval": {bg:"#fff7ed",tx:"#c2410c",bd:"#fed7aa",dot:"#f97316", gl:"rgba(249,115,22,.14)"},
  "Approved":         {bg:"#f0fdf4",tx:"#15803d",bd:"#86efac",dot:"#22c55e", gl:"rgba(34,197,94,.14)"},
  "Rejected":         {bg:"#fef2f2",tx:"#b91c1c",bd:"#fca5a5",dot:"#ef4444", gl:"rgba(239,68,68,.14)"},
  "Rework":           {bg:"#faf5ff",tx:"#7e22ce",bd:"#d8b4fe",dot:"#a855f7", gl:"rgba(168,85,247,.14)"},
};
const rPct=(r,t)=>t>0?((r/t)*100).toFixed(1):"0.0";

/* ── Status Badge ── */
const Badge=({status})=>{const m=SM[status]||SM["Draft"];return(
  <span className="s-badge" style={{display:"inline-flex",alignItems:"center",gap:5,
    padding:"4px 12px",borderRadius:20,background:m.bg,color:m.tx,
    border:`1px solid ${m.bd}`,fontSize:11.5,fontWeight:600,
    letterSpacing:".03em",whiteSpace:"nowrap",boxShadow:`0 2px 8px ${m.gl}`}}>
    <span style={{width:6,height:6,borderRadius:"50%",background:m.dot,flexShrink:0,
      animation:"pulse2 2s ease infinite"}}/>
    {status}
  </span>
);};

/* ── Action Button ── */
const AB=({tip,icon,ac,bg,hbg,onClick})=>{
  const[h,sH]=useState(false);
  const add=e=>{const b=e.currentTarget,el=document.createElement("span");
    el.className="rip";const r=b.getBoundingClientRect();
    el.style.left=`${e.clientX-r.left}px`;el.style.top=`${e.clientY-r.top}px`;
    b.appendChild(el);setTimeout(()=>el.remove(),500);};
  return(
    <button title={tip} className="ab" onClick={e=>{add(e);onClick&&onClick(e);}}
      onMouseEnter={()=>sH(true)} onMouseLeave={()=>sH(false)}
      style={{width:30,height:30,borderRadius:8,cursor:"pointer",
        border:`1.5px solid ${h?ac+"55":"#e4eaf2"}`,
        background:h?hbg:bg,color:h?ac:"#94a3b8",
        display:"flex",alignItems:"center",justifyContent:"center",
        boxShadow:h?`0 4px 14px ${ac}30`:"none",transition:"border .15s,background .15s,box-shadow .15s"}}>
      <I n={icon} s={13} c={h?ac:"#94a3b8"}/>
    </button>
  );
};

/* ── Field Label ── */
const Lbl=({c})=><div style={{fontSize:11.5,fontWeight:700,color:"#7a90a8",
  letterSpacing:".07em",textTransform:"uppercase",marginBottom:6}}>{c}</div>;

const fld={width:"100%",height:40,padding:"0 13px",borderRadius:10,
  border:"1.5px solid #e4eaf2",background:"#fff",color:"#0d1b2a",
  fontSize:13.5,fontFamily:"'Outfit',sans-serif",transition:"border-color .2s,box-shadow .2s"};
const sel={...fld,appearance:"none",
  backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%237a90a8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",paddingRight:32};

/* ── Metric Card ── */
const MCard=({label,value,icon,accent,lb,bc,badge,bbg,btx,orb,total,delay})=>{
  const pct=total>0?(value/total)*100:0;
  return(
    <div className="m-card" style={{background:"#fff",borderRadius:22,padding:"24px 24px 20px",
      border:`1.5px solid ${bc}`,animationDelay:`${delay}ms`,
      boxShadow:`0 4px 24px rgba(13,27,42,.07),0 1px 4px rgba(13,27,42,.04)`,
      position:"relative",overflow:"hidden"}}>

      {/* Decorative orbs */}
      <div className="c-orb" style={{width:140,height:140,background:orb,right:-35,bottom:-35}}/>
      <div className="c-orb" style={{width:70,height:70,background:orb,right:60,top:-20,opacity:.05,animationDelay:"1s"}}/>

      {/* Top row */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",
        position:"relative",zIndex:2,marginBottom:18}}>
        <div className="c-icon" style={{width:50,height:50,borderRadius:15,
          background:`linear-gradient(135deg,${lb},${bc})`,
          display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:`0 6px 18px ${accent}22`,border:`1.5px solid ${bc}`}}>
          <I n={icon} s={22} c={accent} w={2}/>
        </div>
        <span style={{padding:"4px 12px",borderRadius:20,background:bbg,color:btx,
          fontSize:10.5,fontWeight:700,letterSpacing:".04em",border:`1px solid ${bc}`}}>
          {badge}
        </span>
      </div>

      {/* Value */}
      <div style={{position:"relative",zIndex:2,marginBottom:16}}>
        <div className="c-num" style={{fontSize:40,fontWeight:800,color:"#0d1b2a",
          lineHeight:1,letterSpacing:"-.03em",
          animation:`countUp .65s ${delay+180}ms ease both`}}>{value}</div>
        <div style={{fontSize:14,color:"#3d5166",fontWeight:500,marginTop:5}}>{label}</div>
      </div>

      {/* Progress */}
      <div style={{position:"relative",zIndex:2}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
          <span style={{fontSize:11.5,color:"#a0aec0",fontWeight:500}}>Share of total</span>
          <span style={{fontSize:11.5,color:accent,fontWeight:700}}>{pct.toFixed(0)}%</span>
        </div>
        <div style={{height:7,borderRadius:10,background:lb,overflow:"hidden",
          boxShadow:`inset 0 1px 3px ${accent}18`}}>
          <div className="prog-fill" style={{height:"100%",width:`${pct}%`,borderRadius:10,
            background:`linear-gradient(90deg,${accent}80,${accent})`,
            animationDelay:`${delay+400}ms`,boxShadow:`0 2px 8px ${accent}40`}}/>
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:3,
        background:`linear-gradient(90deg,transparent,${accent}60,transparent)`}}/>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN
───────────────────────────────────────────────────────────── */
export default function InspectionManagement() {
  const[fOpen,setFOpen]=useState(true);
  const[draft,setDraft]=useState({dateFrom:"",dateTo:"",product:"All Products",status:"All Statuses",inspector:"All Inspectors",search:""});
  const[applied,setApplied]=useState({...draft});
  const[tab,setTab]=useState("all");
  const[page,setPage]=useState(1);
  const[perPage,setPerPage]=useState(10);
  const[openMenu,setOpenMenu]=useState(null);

  useEffect(()=>{
    const id="im-css";
    if(!document.getElementById(id)){
      const s=document.createElement("style");s.id=id;s.textContent=GLOBAL_CSS;
      document.head.appendChild(s);
    }
  },[]);

  const filtered=useMemo(()=>DATA.filter(r=>{
    if(tab==="pending"   &&!["Draft","Waiting Approval"].includes(r.status))return false;
    if(tab==="completed" &&!["Approved","Rejected","Rework"].includes(r.status))return false;
    if(applied.product!=="All Products"  &&r.product!==applied.product)return false;
    if(applied.status!=="All Statuses"   &&r.status!==applied.status) return false;
    if(applied.inspector!=="All Inspectors"&&r.by!==applied.inspector)return false;
    if(applied.dateFrom&&r.date<applied.dateFrom)return false;
    if(applied.dateTo  &&r.date>applied.dateTo)  return false;
    if(applied.search){const q=applied.search.toLowerCase();
      if(!r.id.toLowerCase().includes(q)&&!r.product.toLowerCase().includes(q)&&!r.wo.toLowerCase().includes(q))return false;}
    return true;
  }),[applied,tab]);

  const totalPages=Math.max(1,Math.ceil(filtered.length/perPage));
  const paged=filtered.slice((page-1)*perPage,page*perPage);
  const metrics=useMemo(()=>({
    total:DATA.length,
    pending:DATA.filter(r=>["Draft","Waiting Approval"].includes(r.status)).length,
    approved:DATA.filter(r=>r.status==="Approved").length,
    rejected:DATA.filter(r=>["Rejected","Rework"].includes(r.status)).length,
  }),[]);

  const setF=(k,v)=>setDraft(p=>({...p,[k]:v}));
  const apply=()=>{setApplied({...draft});setPage(1);};
  const reset=()=>{const d={dateFrom:"",dateTo:"",product:"All Products",status:"All Statuses",inspector:"All Inspectors",search:""};setDraft(d);setApplied(d);setPage(1);};
  const activeCount=Object.entries(applied).filter(([,v])=>v&&!["All Products","All Statuses","All Inspectors",""].includes(v)).length;

  const CARDS=[
    {label:"Total Inspections",   value:metrics.total,    icon:"clipboard",accent:"#2563eb",lb:"#eff6ff",bc:"#bfdbfe",badge:"All Records",  bbg:"#dbeafe",btx:"#1e40af",orb:"#2563eb"},
    {label:"Pending Inspections", value:metrics.pending,  icon:"clock",    accent:"#f97316",lb:"#fff7ed",bc:"#fed7aa",badge:"In Progress",  bbg:"#ffedd5",btx:"#c2410c",orb:"#f97316"},
    {label:"Approved",            value:metrics.approved, icon:"checkC",   accent:"#16a34a",lb:"#f0fdf4",bc:"#86efac",badge:"Passed QC",   bbg:"#dcfce7",btx:"#15803d",orb:"#16a34a"},
    {label:"Rejected / Rework",   value:metrics.rejected, icon:"alert",    accent:"#dc2626",lb:"#fef2f2",bc:"#fca5a5",badge:"Needs Action", bbg:"#fee2e2",btx:"#991b1b",orb:"#dc2626"},
  ];
  const TABS=[
    {k:"all",      l:"All Inspections",n:DATA.length},
    {k:"pending",  l:"Pending",        n:metrics.pending},
    {k:"completed",l:"Completed",      n:metrics.approved+metrics.rejected},
  ];

  const Av=({name})=>{
    const ini=name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();
    const cs=["#2563eb","#0891b2","#7c3aed","#0d9488","#b45309"];
    const c=cs[name.charCodeAt(0)%cs.length];
    return(
      <div style={{width:29,height:29,borderRadius:9,background:`${c}14`,
        border:`1.5px solid ${c}28`,display:"flex",alignItems:"center",
        justifyContent:"center",fontSize:10.5,fontWeight:700,color:c,flexShrink:0}}>
        {ini}
      </div>
    );
  };

  const RejCell=({r,t})=>{
    const p=parseFloat(rPct(r,t));
    if(r===0)return<span style={{color:"#d0daea",fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>—</span>;
    const c=p>10?"#dc2626":p>5?"#f97316":"#64748b";
    return(
      <span style={{padding:"3px 9px",borderRadius:7,background:`${c}12`,
        color:c,fontWeight:700,fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}>
        {p.toFixed(1)}%
      </span>
    );
  };

  const btnBase={display:"flex",alignItems:"center",gap:7,padding:"7px 16px",
    borderRadius:10,fontSize:13,fontWeight:600,cursor:"pointer",transition:"all .15s"};

  return(
    <div className="im-wrap" style={{background:"#eef2f7",minHeight:"100vh",
      padding:"28px 26px",boxSizing:"border-box",fontFamily:"'Outfit',sans-serif"}}>

      {/* ── HEADER ── */}
      <div className="pg-hdr" style={{display:"flex",justifyContent:"space-between",
        alignItems:"flex-start",marginBottom:26,gap:16,animation:"fadeUp .4s ease"}}>
        <div style={{display:"flex",alignItems:"center",gap:13}}>
          <div style={{width:44,height:44,borderRadius:14,
            background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 6px 22px rgba(37,99,235,.38)"}}>
            <I n="tag" s={20} c="#fff" w={2}/>
          </div>
          <div>
            <h1 style={{fontSize:22,fontWeight:800,color:"#0d1b2a",
              letterSpacing:"-.03em",lineHeight:1,margin:0}}>Inspection Management</h1>
            <p style={{fontSize:13,color:"#7a90a8",margin:"4px 0 0",fontWeight:400}}>
              Quality Control &nbsp;·&nbsp; Manufacturing ERP &nbsp;&nbsp;
              <span style={{color:"#22c55e",fontWeight:600,
                display:"inline-flex",alignItems:"center",gap:4}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:"#22c55e",
                  display:"inline-block",animation:"pulse2 2s ease infinite"}}/>
                Live
              </span>
            </p>
          </div>
        </div>

        <button style={{display:"flex",alignItems:"center",gap:8,padding:"10px 22px",
          background:"linear-gradient(135deg,#2563eb,#1d4ed8)",color:"#fff",
          border:"none",borderRadius:13,fontSize:14,fontWeight:700,cursor:"pointer",
          boxShadow:"0 6px 22px rgba(37,99,235,.36)",letterSpacing:".01em",transition:"all .2s"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 12px 32px rgba(37,99,235,.46)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 6px 22px rgba(37,99,235,.36)";}}>
          <I n="plus" s={16} c="#fff" w={2.5}/> New Inspection
        </button>
      </div>

      {/* ── CARDS ── */}
      <div className="c-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",
        gap:18,marginBottom:22}}>
        {CARDS.map((c,i)=><MCard key={c.label} {...c} total={metrics.total} delay={i*75}/>)}
      </div>

      {/* ── FILTERS ── */}
      <div style={{background:"#fff",borderRadius:20,border:"1.5px solid #e4eaf2",
        boxShadow:"0 4px 20px rgba(13,27,42,.06)",marginBottom:20,overflow:"hidden",
        animation:"fadeUp .5s .32s ease both"}}>

        <button className="ftgl" onClick={()=>setFOpen(p=>!p)}
          style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",
            padding:"16px 22px",background:"transparent",border:"none",cursor:"pointer",
            borderBottom:fOpen?"1.5px solid #f0f4f8":"none"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:11,background:"#eff6ff",
              display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid #bfdbfe"}}>
              <I n="filter" s={15} c="#2563eb"/>
            </div>
            <span style={{fontSize:15,fontWeight:700,color:"#0d1b2a"}}>Advanced Filters</span>
            {activeCount>0&&(
              <span style={{padding:"3px 10px",borderRadius:20,background:"#dbeafe",
                color:"#1d4ed8",fontSize:11,fontWeight:700,
                boxShadow:"0 2px 8px rgba(37,99,235,.15)"}}>
                {activeCount} active
              </span>
            )}
          </div>
          <div style={{color:"#7a90a8",transition:"transform .2s",
            transform:fOpen?"rotate(180deg)":"none"}}>
            <I n="cD" s={16} c="#7a90a8"/>
          </div>
        </button>

        {fOpen&&(
          <div className="f-body" style={{padding:"20px 22px"}}>
            <div className="f-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",
              gap:"14px 18px",marginBottom:18}}>
              <div>
                <Lbl c="From Date"/>
                <input type="date" className="im-inp" value={draft.dateFrom}
                  onChange={e=>setF("dateFrom",e.target.value)} style={fld}/>
              </div>
              <div>
                <Lbl c="To Date"/>
                <input type="date" className="im-inp" value={draft.dateTo}
                  onChange={e=>setF("dateTo",e.target.value)} style={fld}/>
              </div>
              <div>
                <Lbl c="Product"/>
                <select className="im-sel" value={draft.product}
                  onChange={e=>setF("product",e.target.value)} style={sel}>
                  {PRODUCTS.map(p=><option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <Lbl c="Status"/>
                <select className="im-sel" value={draft.status}
                  onChange={e=>setF("status",e.target.value)} style={sel}>
                  {STATUSES.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <Lbl c="Inspector"/>
                <select className="im-sel" value={draft.inspector}
                  onChange={e=>setF("inspector",e.target.value)} style={sel}>
                  {INSPECTORS.map(i=><option key={i}>{i}</option>)}
                </select>
              </div>
              <div style={{gridColumn:"span 2"}}>
                <Lbl c="Search"/>
                <div style={{position:"relative"}}>
                  <span style={{position:"absolute",left:12,top:"50%",
                    transform:"translateY(-50%)",pointerEvents:"none"}}>
                    <I n="search" s={15} c="#a0aec0"/>
                  </span>
                  <input type="text" className="im-inp"
                    placeholder="Inspection No, Product, Work Order…"
                    value={draft.search} onChange={e=>setF("search",e.target.value)}
                    style={{...fld,paddingLeft:36}}/>
                </div>
              </div>
            </div>

            <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
              <button onClick={reset} style={{...btnBase,background:"#f7f9fc",
                color:"#3d5166",border:"1.5px solid #e4eaf2"}}
                onMouseEnter={e=>e.currentTarget.style.background="#e8eef6"}
                onMouseLeave={e=>e.currentTarget.style.background="#f7f9fc"}>
                <I n="refresh" s={13}/> Reset
              </button>
              <button onClick={apply} style={{...btnBase,
                background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
                color:"#fff",border:"none",
                boxShadow:"0 4px 16px rgba(37,99,235,.30)",
                fontWeight:700,letterSpacing:".02em"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(37,99,235,.40)";}}
                onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 16px rgba(37,99,235,.30)";}}>
                <I n="filter" s={13}/> Apply Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── TABLE CARD ── */}
      <div style={{background:"#fff",borderRadius:20,border:"1.5px solid #e4eaf2",
        boxShadow:"0 4px 20px rgba(13,27,42,.07)",overflow:"hidden",
        animation:"fadeUp .5s .44s ease both"}}>

        {/* topbar */}
        <div className="tb-top" style={{padding:"16px 22px",borderBottom:"1.5px solid #f0f4f8",
          display:"flex",justifyContent:"space-between",alignItems:"center",
          gap:14,flexWrap:"wrap"}}>

          {/* Tabs */}
          <div style={{display:"flex",gap:2,background:"#eef2f7",borderRadius:13,padding:4}}>
            {TABS.map(t=>(
              <button key={t.k} className="t-pill"
                onClick={()=>{setTab(t.k);setPage(1);}}
                style={{padding:"7px 16px",borderRadius:10,border:"none",cursor:"pointer",
                  fontSize:13,fontWeight:tab===t.k?700:500,
                  background:tab===t.k?"#fff":"transparent",
                  color:tab===t.k?"#2563eb":"#7a90a8",
                  boxShadow:tab===t.k?"0 2px 10px rgba(13,27,42,.09)":"none",
                  display:"flex",alignItems:"center",gap:6}}>
                {t.l}
                <span style={{padding:"1px 7px",borderRadius:10,fontSize:10.5,fontWeight:700,
                  background:tab===t.k?"#dbeafe":"transparent",
                  color:tab===t.k?"#2563eb":"#a0aec0"}}>{t.n}</span>
              </button>
            ))}
          </div>

          {/* Utils */}
          <div className="ut-row" style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:7,fontSize:13,color:"#7a90a8"}}>
              <span style={{fontWeight:500}}>Show</span>
              <select value={perPage} onChange={e=>{setPerPage(Number(e.target.value));setPage(1);}}
                className="im-sel" style={{...sel,width:74,height:34}}>
                {[5,10,25,50].map(n=><option key={n}>{n}</option>)}
              </select>
            </div>
            {[
              {icon:"download",label:"Export",bg:"#f0fdf4",hov:"#dcfce7",c:"#16a34a",bd:"#86efac"},
              {icon:"printer", label:"Print", bg:"#eff6ff",hov:"#dbeafe",c:"#2563eb",bd:"#93c5fd"},
            ].map(b=>(
              <button key={b.icon} style={{...btnBase,background:b.bg,color:b.c,
                border:`1.5px solid ${b.bd}`}}
                onMouseEnter={e=>e.currentTarget.style.background=b.hov}
                onMouseLeave={e=>e.currentTarget.style.background=b.bg}>
                <I n={b.icon} s={14} c={b.c}/> {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",minWidth:1040,borderCollapse:"collapse",fontSize:13.5}}>
            <thead>
              <tr style={{background:"#f7f9fc",borderBottom:"1.5px solid #e4eaf2"}}>
                {[["Inspection No","left"],["Date","left"],["Work Order","left"],["Product","left"],
                  ["Total Qty","right"],["Approved","right"],["Rejected","right"],["Rej %","right"],
                  ["Status","left"],["Created By","left"],["Actions","left"]
                ].map(([h,a])=>(
                  <th key={h} style={{padding:"12px 15px",textAlign:a,fontSize:11,
                    fontWeight:700,color:"#7a90a8",letterSpacing:".07em",
                    textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.length===0?(
                <tr><td colSpan={11} style={{padding:"64px 0",textAlign:"center"}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
                    <div style={{width:60,height:60,borderRadius:18,background:"#f0f4f8",
                      display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <I n="search" s={26} c="#c5d0dc"/>
                    </div>
                    <p style={{color:"#a0aec0",fontSize:14,fontWeight:500,margin:0}}>
                      No records match your filters</p>
                  </div>
                </td></tr>
              ):paged.map((row,idx)=>(
                <tr key={row.id} className="i-row"
                  style={{borderBottom:"1px solid #f0f4f8",animationDelay:`${idx*35}ms`,
                    animation:"fadeIn .3s ease both"}}>
                  <td style={{padding:"13px 15px",whiteSpace:"nowrap"}}>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12.5,
                      fontWeight:600,color:"#2563eb",
                      padding:"3px 9px",borderRadius:7,background:"#eff6ff",
                      border:"1px solid #bfdbfe",cursor:"pointer",transition:"background .15s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="#dbeafe"}
                      onMouseLeave={e=>e.currentTarget.style.background="#eff6ff"}>
                      {row.id}
                    </span>
                  </td>
                  <td style={{padding:"13px 15px",color:"#3d5166",fontSize:13,whiteSpace:"nowrap"}}>
                    {row.date}</td>
                  <td style={{padding:"13px 15px",whiteSpace:"nowrap"}}>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12.5,
                      color:"#475569",fontWeight:500}}>{row.wo}</span>
                  </td>
                  <td style={{padding:"13px 15px",maxWidth:160,overflow:"hidden",
                    textOverflow:"ellipsis",whiteSpace:"nowrap",
                    color:"#0d1b2a",fontWeight:500}}>{row.product}</td>
                  <td style={{padding:"13px 15px",textAlign:"right",fontWeight:700,
                    color:"#0d1b2a",fontFamily:"'JetBrains Mono',monospace",fontSize:13}}>
                    {row.tQ.toLocaleString()}</td>
                  <td style={{padding:"13px 15px",textAlign:"right",
                    fontFamily:"'JetBrains Mono',monospace",fontSize:13}}>
                    {row.aQ>0
                      ?<span style={{color:"#16a34a",fontWeight:700}}>{row.aQ.toLocaleString()}</span>
                      :<span style={{color:"#d0daea"}}>—</span>}
                  </td>
                  <td style={{padding:"13px 15px",textAlign:"right",
                    fontFamily:"'JetBrains Mono',monospace",fontSize:13}}>
                    {row.rQ>0
                      ?<span style={{color:"#dc2626",fontWeight:700}}>{row.rQ.toLocaleString()}</span>
                      :<span style={{color:"#d0daea"}}>—</span>}
                  </td>
                  <td style={{padding:"13px 15px",textAlign:"right"}}>
                    <RejCell r={row.rQ} t={row.tQ}/>
                  </td>
                  <td style={{padding:"13px 15px",whiteSpace:"nowrap"}}>
                    <Badge status={row.status}/>
                  </td>
                  <td style={{padding:"13px 15px",whiteSpace:"nowrap"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <Av name={row.by}/>
                      <span style={{fontSize:13,color:"#3d5166",fontWeight:500}}>{row.by}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",gap:4,alignItems:"center"}}>
                      <AB tip="View"     icon="eye"     ac="#2563eb" bg="#f8fafc" hbg="#eff6ff"/>
                      {row.status==="Draft"&&
                        <AB tip="Edit"   icon="edit"    ac="#f59e0b" bg="#f8fafc" hbg="#fffbeb"/>}
                      {["Draft","Waiting Approval"].includes(row.status)&&
                        <AB tip="Continue" icon="play"  ac="#9333ea" bg="#f8fafc" hbg="#faf5ff"/>}
                      {row.status==="Waiting Approval"&&
                        <AB tip="Approve" icon="thumbUp" ac="#16a34a" bg="#f8fafc" hbg="#f0fdf4"/>}
                      <div style={{position:"relative"}}>
                        <AB tip="More" icon="moreV" ac="#64748b" bg="#f8fafc" hbg="#f1f5f9"
                          onClick={()=>setOpenMenu(openMenu===row.id?null:row.id)}/>
                        {openMenu===row.id&&(
                          <div className="a-menu" style={{
                            position:"absolute",right:0,top:"calc(100% + 7px)",zIndex:300,
                            background:"#fff",borderRadius:14,
                            boxShadow:"0 20px 56px rgba(13,27,42,.16),0 4px 12px rgba(13,27,42,.08)",
                            border:"1.5px solid #e4eaf2",minWidth:210,overflow:"hidden",padding:6}}>
                            {[
                              {icon:"printer", label:"Print Report",           color:"#3d5166"},
                              {icon:"thumbUp", label:"Mark as Approved",        color:"#16a34a"},
                              {icon:"undo",    label:"Send Back for Correction", color:"#dc2626"},
                            ].map(a=>(
                              <button key={a.label} className="a-mi"
                                onClick={()=>setOpenMenu(null)}
                                style={{display:"flex",alignItems:"center",gap:10,width:"100%",
                                  padding:"9px 12px",background:"transparent",border:"none",
                                  color:a.color,fontSize:13,fontWeight:500,cursor:"pointer",
                                  borderRadius:9}}>
                                <span style={{width:30,height:30,borderRadius:9,
                                  background:`${a.color}10`,display:"flex",
                                  alignItems:"center",justifyContent:"center"}}>
                                  <I n={a.icon} s={13} c={a.color}/>
                                </span>
                                {a.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pag-row" style={{padding:"15px 22px",borderTop:"1.5px solid #f0f4f8",
          display:"flex",justifyContent:"space-between",alignItems:"center",
          gap:12,flexWrap:"wrap"}}>
          <span style={{fontSize:13,color:"#7a90a8"}}>
            Showing&nbsp;
            <strong style={{color:"#0d1b2a",fontWeight:700}}>
              {Math.min((page-1)*perPage+1,filtered.length)}</strong>
            &nbsp;–&nbsp;
            <strong style={{color:"#0d1b2a",fontWeight:700}}>
              {Math.min(page*perPage,filtered.length)}</strong>
            &nbsp;of&nbsp;
            <strong style={{color:"#0d1b2a",fontWeight:700}}>{filtered.length}</strong>
            &nbsp;records
          </span>
          <div style={{display:"flex",gap:4,alignItems:"center"}}>
            {[
              {onClick:()=>setPage(p=>p-1), disabled:page===1, icon:"cL"},
            ].map((b,i)=>(
              <button key={i} disabled={b.disabled} onClick={b.onClick}
                style={{width:34,height:34,borderRadius:9,
                  border:"1.5px solid #e4eaf2",
                  background:b.disabled?"#f7f9fc":"#fff",
                  color:b.disabled?"#d0daea":"#3d5166",
                  cursor:b.disabled?"not-allowed":"pointer",
                  display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}
                onMouseEnter={e=>{if(!b.disabled)e.currentTarget.style.background="#f0f4f8";}}
                onMouseLeave={e=>{if(!b.disabled)e.currentTarget.style.background="#fff";}}>
                <I n={b.icon} s={14}/>
              </button>
            ))}

            {Array.from({length:totalPages},(_,i)=>i+1).map(p=>(
              <button key={p} onClick={()=>setPage(p)}
                style={{width:34,height:34,borderRadius:9,cursor:"pointer",
                  border:page===p?"none":"1.5px solid #e4eaf2",
                  background:page===p?"linear-gradient(135deg,#2563eb,#1d4ed8)":"#fff",
                  color:page===p?"#fff":"#3d5166",
                  fontSize:13,fontWeight:page===p?700:500,
                  boxShadow:page===p?"0 4px 14px rgba(37,99,235,.38)":"none",
                  transition:"all .2s"}}>
                {p}
              </button>
            ))}

            <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}
              style={{width:34,height:34,borderRadius:9,
                border:"1.5px solid #e4eaf2",
                background:page===totalPages?"#f7f9fc":"#fff",
                color:page===totalPages?"#d0daea":"#3d5166",
                cursor:page===totalPages?"not-allowed":"pointer",
                display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s"}}
              onMouseEnter={e=>{if(page<totalPages)e.currentTarget.style.background="#f0f4f8";}}
              onMouseLeave={e=>{if(page<totalPages)e.currentTarget.style.background="#fff";}}>
              <I n="cR" s={14}/>
            </button>
          </div>
        </div>
      </div>

      {openMenu&&(
        <div onClick={()=>setOpenMenu(null)}
          style={{position:"fixed",inset:0,zIndex:299}}/>
      )}
    </div>
  );
}