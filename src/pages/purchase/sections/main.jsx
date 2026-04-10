import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════ */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #eef0f7;
      --surf:     #ffffff;
      --surf2:    #f6f7fc;
      --bd:       rgba(90,95,145,0.1);
      --bd2:      rgba(90,95,145,0.18);
      --t1:       #0d0f1c;
      --t2:       #474b6b;
      --t3:       #9298b8;
      --a:        #5a5ff5;
      --a-s:      rgba(90,95,245,0.09);
      --a-s2:     rgba(90,95,245,0.16);
      --fd:       'Sora', sans-serif;
      --fb:       'DM Sans', sans-serif;
      --r1: 10px; --r2: 16px; --r3: 22px; --r4: 28px;
    }

    body { font-family: var(--fb); background: var(--bg); color: var(--t1); -webkit-font-smoothing: antialiased; }

    @keyframes up   { from { opacity:0; transform:translateY(22px) } to { opacity:1; transform:translateY(0) } }
    @keyframes zin  { from { opacity:0; transform:scale(0.93) } to { opacity:1; transform:scale(1) } }
    @keyframes cnt  { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:translateY(0) } }
    @keyframes fill { from { width:0 } }
    @keyframes grow { from { height:0 !important } }
    @keyframes puls { 0% { transform:scale(1); opacity:.5 } 100% { transform:scale(1.55); opacity:0 } }
    @keyframes tab  { from { opacity:0; transform:translateX(10px) } to { opacity:1; transform:translateX(0) } }
    @keyframes spin { to { transform:rotate(360deg) } }

    ::-webkit-scrollbar { width:4px; height:4px }
    ::-webkit-scrollbar-track { background:transparent }
    ::-webkit-scrollbar-thumb { background:var(--bd2); border-radius:8px }

    .kpi-row { display:grid; grid-template-columns:repeat(4,1fr); gap:16px }
    .an-row  { display:grid; grid-template-columns:2fr 1fr; gap:16px }
    .fl-row  { display:grid; grid-template-columns:repeat(6,1fr) }
    .h-row   { display:flex; align-items:flex-start; justify-content:space-between; gap:16px }

    @media(max-width:1100px){
      .kpi-row { grid-template-columns:repeat(2,1fr) }
      .an-row  { grid-template-columns:1fr }
    }
    @media(max-width:760px){
      .fl-row { grid-template-columns:repeat(3,1fr); gap:8px }
      .h-row  { flex-direction:column }
      .h-act  { width:100% }
    }
    @media(max-width:500px){
      .kpi-row { grid-template-columns:1fr }
      .fl-row  { grid-template-columns:repeat(2,1fr) }
    }

    .dt-wrap { overflow-x:auto }
    .dt { width:100%; border-collapse:collapse; min-width:650px }
    .tab-bar { overflow-x:auto; scrollbar-width:none }
    .tab-bar::-webkit-scrollbar { display:none }

    button, input, select { font-family:var(--fb); cursor:pointer }
    input { cursor:text }
  `}</style>
);

/* ═══════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════ */
const STAGES = [
  { label:"PR Raised",        icon:"📋", count:24, val:"₹58L",  color:"#5a5ff5", done:true  },
  { label:"Pending Approval", icon:"⏳", count:8,  val:"₹21L",  color:"#f59e0b", done:true  },
  { label:"PR Approved",      icon:"✅", count:19, val:"₹49L",  color:"#10b981", done:true  },
  { label:"PO Created",       icon:"📄", count:15, val:"₹38L",  color:"#3b82f6", done:true  },
  { label:"Sent to Vendor",   icon:"🚚", count:12, val:"₹31L",  color:"#8b5cf6", done:false },
  { label:"GRN Received",     icon:"📦", count:7,  val:"₹18L",  color:"#14b8a6", done:false },
];

const KPIS = [
  { label:"Open PRs",           val:24,       sub:"8 awaiting approval",   icon:"📋", c:"#5a5ff5", s:"rgba(90,95,245,.1)",   g:"rgba(90,95,245,.22)",  dt:"+3",     up:true  },
  { label:"Active POs",         val:15,       sub:"₹18.4L total value",    icon:"📄", c:"#3b82f6", s:"rgba(59,130,246,.1)",   g:"rgba(59,130,246,.22)", dt:"+2",     up:true  },
  { label:"GRN Pending",        val:9,        sub:"3 delayed receipts",    icon:"📦", c:"#f59e0b", s:"rgba(245,158,11,.1)",   g:"rgba(245,158,11,.22)", dt:"-1",     up:false },
  { label:"Purchase Value MTD", val:"₹42.6L", sub:"vs ₹38.1L last month", icon:"💰", c:"#10b981", s:"rgba(16,185,129,.1)",   g:"rgba(16,185,129,.22)", dt:"+11.8%", up:true  },
];

const PR_ROWS = [
  { id:"PR-2401", date:"15 Jan 2024", product:"Dell Laptops (Core i7 16GB)",      qty:10, rb:"01 Feb", st:"Approved",        by:"Ravi Sharma"  },
  { id:"PR-2402", date:"16 Jan 2024", product:"Ergonomic Office Chairs Premium",  qty:25, rb:"10 Feb", st:"Pending Approval", by:"Priya Nair"   },
  { id:"PR-2403", date:"17 Jan 2024", product:"HP LaserJet Pro M404dn",           qty:4,  rb:"28 Jan", st:"PO Created",       by:"Arjun Mehta"  },
  { id:"PR-2404", date:"18 Jan 2024", product:"UPS Power Backup 1.5 KVA",         qty:8,  rb:"05 Feb", st:"Draft",            by:"Sunita Rao"   },
  { id:"PR-2405", date:"19 Jan 2024", product:"48-Port Network Switches",         qty:3,  rb:"15 Feb", st:"Rejected",         by:"Kiran Patil"  },
  { id:"PR-2406", date:"20 Jan 2024", product:"Office Stationery Bundle Q1",      qty:50, rb:"25 Jan", st:"Approved",         by:"Meena Iyer"   },
];
const PO_ROWS = [
  { id:"PO-1101", vendor:"TechMart Solutions",  vsub:"IT Hardware",      date:"16 Jan", exp:"01 Feb", val:"₹4,85,000", st:"Confirmed", terms:"Net 30"      },
  { id:"PO-1102", vendor:"FurniWorld Pvt Ltd",  vsub:"Furniture",        date:"17 Jan", exp:"10 Feb", val:"₹1,87,500", st:"Sent",      terms:"Advance 50%" },
  { id:"PO-1103", vendor:"PrintZone India",     vsub:"Office Equipment", date:"18 Jan", exp:"28 Jan", val:"₹96,000",   st:"Confirmed", terms:"Net 15"      },
  { id:"PO-1104", vendor:"PowerBack Systems",   vsub:"Electrical",       date:"19 Jan", exp:"05 Feb", val:"₹2,24,000", st:"Draft",     terms:"Net 45"      },
  { id:"PO-1105", vendor:"NetGear Enterprise",  vsub:"Networking",       date:"20 Jan", exp:"15 Feb", val:"₹3,42,000", st:"Sent",      terms:"Net 30"      },
];
const GRN_ROWS = [
  { id:"GRN-501", po:"PO-1101", vendor:"TechMart Solutions", date:"28 Jan", recv:8,  total:10, st:"Partial"  },
  { id:"GRN-502", po:"PO-1102", vendor:"FurniWorld Pvt Ltd", date:"08 Feb", recv:25, total:25, st:"Received" },
  { id:"GRN-503", po:"PO-1103", vendor:"PrintZone India",    date:"—",      recv:0,  total:4,  st:"Pending"  },
  { id:"GRN-504", po:"PO-1105", vendor:"NetGear Enterprise", date:"—",      recv:0,  total:3,  st:"Pending"  },
];
const PAY_ROWS = [
  { id:"PAY-801", vendor:"TechMart Solutions", ref:"PO-1101 / INV-221", amt:"₹2,42,500", due:"16 Feb", paid:"14 Feb", st:"Paid",           method:"Bank Transfer" },
  { id:"PAY-802", vendor:"FurniWorld Pvt Ltd", ref:"PO-1102 / INV-087", amt:"₹93,750",   due:"17 Feb", paid:"—",      st:"Due",            method:"Cheque"        },
  { id:"PAY-803", vendor:"PrintZone India",    ref:"PO-1103 / INV-312", amt:"₹96,000",   due:"01 Feb", paid:"—",      st:"Overdue",        method:"UPI"           },
  { id:"PAY-804", vendor:"PowerBack Systems",  ref:"PO-1104 / INV-058", amt:"₹1,12,000", due:"05 Mar", paid:"—",      st:"Partially Paid", method:"Bank Transfer" },
  { id:"PAY-805", vendor:"NetGear Enterprise", ref:"PO-1105 / INV-177", amt:"₹3,42,000", due:"01 Mar", paid:"—",      st:"Due",            method:"Bank Transfer" },
];
const MONTHS = [
  {m:"Aug",pr:18,po:14,grn:11},{m:"Sep",pr:22,po:17,grn:14},
  {m:"Oct",pr:19,po:15,grn:13},{m:"Nov",pr:28,po:21,grn:18},
  {m:"Dec",pr:24,po:19,grn:16},{m:"Jan",pr:31,po:24,grn:20},
];
const SPEND = [
  {name:"TechMart",pct:32,c:"#5a5ff5"},{name:"NetGear",pct:22,c:"#3b82f6"},
  {name:"FurniWorld",pct:18,c:"#10b981"},{name:"PrintZone",pct:12,c:"#f59e0b"},
  {name:"Others",pct:16,c:"#cbd5e1"},
];

const SC = {
  "Draft":           {bg:"#f1f5f9",tx:"#475569",dot:"#94a3b8"},
  "Pending Approval":{bg:"#fef3c7",tx:"#92400e",dot:"#f59e0b"},
  "Approved":        {bg:"#d1fae5",tx:"#065f46",dot:"#10b981"},
  "Rejected":        {bg:"#ffe4e6",tx:"#9f1239",dot:"#f43f5e"},
  "PO Created":      {bg:"#dbeafe",tx:"#1e40af",dot:"#3b82f6"},
  "Confirmed":       {bg:"#ccfbf1",tx:"#0f766e",dot:"#14b8a6"},
  "Sent":            {bg:"#ede9fe",tx:"#4c1d95",dot:"#8b5cf6"},
  "Closed":          {bg:"#f1f5f9",tx:"#475569",dot:"#94a3b8"},
  "Pending":         {bg:"#fef3c7",tx:"#92400e",dot:"#f59e0b"},
  "Partial":         {bg:"#ffedd5",tx:"#7c2d12",dot:"#f97316"},
  "Received":        {bg:"#d1fae5",tx:"#065f46",dot:"#10b981"},
  "Paid":            {bg:"#d1fae5",tx:"#065f46",dot:"#10b981"},
  "Due":             {bg:"#dbeafe",tx:"#1e40af",dot:"#3b82f6"},
  "Overdue":         {bg:"#ffe4e6",tx:"#9f1239",dot:"#f43f5e"},
  "Partially Paid":  {bg:"#ffedd5",tx:"#7c2d12",dot:"#f97316"},
};

/* ═══════════════════════════════════════════════
   TINY HELPERS
═══════════════════════════════════════════════ */
function Badge({s}) {
  const c = SC[s]||{bg:"#f1f5f9",tx:"#475569",dot:"#94a3b8"};
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"4px 11px",
      borderRadius:20,background:c.bg,color:c.tx,fontSize:11.5,fontWeight:700,letterSpacing:.2,whiteSpace:"nowrap"}}>
      <span style={{width:5,height:5,borderRadius:"50%",background:c.dot,flexShrink:0}}/>
      {s}
    </span>
  );
}

function useCount(to, delay=0) {
  const [v,setV]=useState(0);
  const isN = typeof to==="number";
  useEffect(()=>{
    if(!isN)return;
    let t; const timer = setTimeout(()=>{
      let s=null;
      const tick=ts=>{
        if(!s)s=ts;
        const p=Math.min((ts-s)/900,1), e=1-Math.pow(1-p,3);
        setV(Math.round(e*to));
        if(p<1)t=requestAnimationFrame(tick);
      };
      t=requestAnimationFrame(tick);
    },delay);
    return ()=>{ clearTimeout(timer); cancelAnimationFrame(t); };
  },[to,isN,delay]);
  return isN?v:to;
}

function Btn({label,color="#5a5ff5"}) {
  const [h,setH]=useState(false);
  return <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{padding:"4px 11px",borderRadius:7,border:`1.5px solid ${h?color:"var(--bd2)"}`,
      background:h?color:"transparent",color:h?"#fff":"var(--t2)",fontSize:11.5,fontWeight:600,
      transition:"all .18s",marginRight:4}}>
    {label}
  </button>;
}

/* ═══════════════════════════════════════════════
   KPI CARD
═══════════════════════════════════════════════ */
function KpiCard({d,i}) {
  const [h,setH]=useState(false);
  const v=useCount(typeof d.val==="number"?d.val:0, i*100);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{position:"relative",borderRadius:"var(--r3)",padding:"24px 22px",overflow:"hidden",
        background:"var(--surf)", border:`1.5px solid ${h?d.c+"55":"var(--bd)"}`,
        boxShadow: h?`0 20px 50px ${d.g},0 4px 12px rgba(0,0,0,.06)`:"0 2px 12px rgba(0,0,0,.05)",
        transform:h?"translateY(-5px) scale(1.015)":"translateY(0) scale(1)",
        transition:"all .32s cubic-bezier(.34,1.56,.64,1)",
        animation:"up .5s ease both",animationDelay:`${i*90}ms`,cursor:"default"}}>

      {/* bg blob */}
      <div style={{position:"absolute",top:-24,right:-24,width:110,height:110,borderRadius:"50%",
        background:d.s,opacity:h?1:.55,transform:h?"scale(1.4)":"scale(1)",transition:"all .32s"}}/>
      {/* subtle grid */}
      <div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(circle, ${d.c}18 1px, transparent 1px)`,
        backgroundSize:"18px 18px",opacity:h?.4:.15,transition:"opacity .3s"}}/>

      <div style={{position:"relative"}}>
        {/* top row */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div style={{width:46,height:46,borderRadius:13,background:d.s,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,
            transform:h?"scale(1.12) rotate(-5deg)":"scale(1) rotate(0deg)",
            transition:"transform .3s cubic-bezier(.34,1.56,.64,1)",
            boxShadow:h?`0 6px 20px ${d.g}`:"none"}}>
            {d.icon}
          </div>
          <span style={{display:"inline-flex",alignItems:"center",gap:3,padding:"3px 9px",borderRadius:20,
            background:d.up?"rgba(16,185,129,.12)":"rgba(244,63,94,.12)",
            color:d.up?"#059669":"#e11d48",fontSize:11,fontWeight:800}}>
            {d.up?"▲":"▼"} {d.dt}
          </span>
        </div>

        {/* value */}
        <p style={{fontFamily:"var(--fd)",fontSize:34,fontWeight:800,color:"var(--t1)",
          lineHeight:1.05,letterSpacing:-.8,animation:"cnt .5s ease both",animationDelay:`${i*90+180}ms`}}>
          {typeof d.val==="number"?v:d.val}
        </p>
        <p style={{marginTop:5,fontSize:13.5,fontWeight:600,color:"var(--t2)"}}>{d.label}</p>
        <p style={{marginTop:3,fontSize:12,color:"var(--t3)"}}>{d.sub}</p>

        {/* progress accent */}
        <div style={{marginTop:16,height:3,borderRadius:2,background:"var(--bd)",overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:2,background:d.c,
            width:h?"100%":"60%",transition:"width .6s ease",opacity:.8}}/>
        </div>
      </div>

      {/* bottom accent */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:3.5,
        borderRadius:"0 0 var(--r3) var(--r3)",
        background:`linear-gradient(90deg, ${d.c}, ${d.c}66)`,
        transform:h?"scaleX(1)":"scaleX(0)",transformOrigin:"left",transition:"transform .35s ease"}}/>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   FLOW TRACKER
═══════════════════════════════════════════════ */
function Flow() {
  const [hov,setHov]=useState(null);
  const done=STAGES.filter(s=>s.done).length;
  const pct=Math.round((done/STAGES.length)*100);

  return (
    <div style={{background:"var(--surf)",borderRadius:"var(--r4)",border:"1.5px solid var(--bd)",
      overflow:"hidden",boxShadow:"0 2px 16px rgba(0,0,0,.05)",animation:"up .42s ease both",animationDelay:"40ms"}}>

      {/* header */}
      <div style={{padding:"22px 28px 18px",background:"linear-gradient(120deg,#fafbff,#f4f5fc)",
        borderBottom:"1.5px solid var(--bd)",display:"flex",alignItems:"center",
        justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <div>
          <p style={{fontSize:10.5,fontWeight:800,color:"var(--a)",letterSpacing:1.4,textTransform:"uppercase",marginBottom:4}}>
            PROCUREMENT PIPELINE
          </p>
          <h2 style={{fontFamily:"var(--fd)",fontSize:19,fontWeight:700,color:"var(--t1)",letterSpacing:-.3}}>
            Purchase Flow Tracker
          </h2>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <span style={{padding:"5px 14px",borderRadius:20,background:"var(--a-s2)",color:"var(--a)",fontSize:12,fontWeight:700}}>
            {done}/{STAGES.length} Active
          </span>
          <span style={{padding:"5px 14px",borderRadius:20,background:"rgba(16,185,129,.12)",color:"#059669",fontSize:12,fontWeight:700}}>
            {pct}% Complete
          </span>
        </div>
      </div>

      {/* progress strip */}
      <div style={{padding:"0 28px"}}>
        <div style={{height:4,background:"var(--bd)",borderRadius:2,overflow:"hidden",margin:"14px 0 2px"}}>
          <div style={{height:"100%",width:`${pct}%`,borderRadius:2,
            background:"linear-gradient(90deg,#5a5ff5,#3b82f6,#10b981)",
            animation:"fill 1.5s cubic-bezier(.16,1,.3,1) both",animationDelay:"300ms"}}/>
        </div>
      </div>

      {/* steps */}
      <div style={{padding:"14px 16px 24px"}}>
        <div className="fl-row">
          {STAGES.map((s,i)=>{
            const h=hov===i;
            return (
              <div key={i} onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}
                style={{display:"flex",flexDirection:"column",alignItems:"center",gap:7,
                  padding:"10px 6px",borderRadius:"var(--r2)",cursor:"default",
                  background:h?s.color+"12":"transparent",transition:"background .2s",
                  animation:`up .5s ease both`,animationDelay:`${80+i*80}ms`}}>

                <div style={{position:"relative"}}>
                  {h&&s.done&&(
                    <div style={{position:"absolute",inset:-7,borderRadius:"50%",
                      border:`2px solid ${s.color}`,animation:"puls .65s ease-out forwards",opacity:.5}}/>
                  )}
                  <div style={{width:54,height:54,borderRadius:"50%",
                    background:s.done?s.color:"var(--surf2)",
                    border:`2.5px solid ${s.done?s.color:"var(--bd2)"}`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:22,filter:s.done?"none":"grayscale(1) opacity(.4)",
                    boxShadow:s.done?`0 6px 22px ${s.color}44`:"none",
                    transform:h?"scale(1.14)":"scale(1)",
                    transition:"transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .28s"}}>
                    {s.icon}
                  </div>
                  {s.done&&(
                    <div style={{position:"absolute",bottom:-2,right:-2,width:17,height:17,borderRadius:"50%",
                      background:"#10b981",border:"2.5px solid white",display:"flex",
                      alignItems:"center",justifyContent:"center",fontSize:8,color:"white",fontWeight:900}}>
                      ✓
                    </div>
                  )}
                </div>

                <p style={{fontFamily:"var(--fd)",fontSize:11,fontWeight:700,
                  color:s.done?"var(--t1)":"var(--t3)",textAlign:"center",lineHeight:1.3,letterSpacing:-.1}}>
                  {s.label}
                </p>
                <p style={{fontFamily:"var(--fd)",fontSize:18,fontWeight:800,
                  color:s.done?s.color:"var(--t3)",lineHeight:1}}>
                  {s.count}
                </p>
                <p style={{fontSize:11,color:"var(--t3)",fontWeight:500}}>{s.val}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BAR CHART CARD
═══════════════════════════════════════════════ */
function BarChart() {
  const [hov,setHov]=useState(null);
  const mx=Math.max(...MONTHS.flatMap(d=>[d.pr,d.po,d.grn]));
  const COLS=["#5a5ff5","#3b82f6","#10b981"];
  const KS=["pr","po","grn"];
  const [h,setH]=useState(false);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{background:"var(--surf)",borderRadius:"var(--r3)",padding:"24px",
        border:`1.5px solid ${h?"var(--bd2)":"var(--bd)"}`,
        boxShadow:h?"0 16px 44px rgba(0,0,0,.08)":"0 2px 12px rgba(0,0,0,.05)",
        transform:h?"translateY(-3px)":"translateY(0)",transition:"all .28s ease",
        animation:"up .5s ease both",animationDelay:"300ms"}}>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}>
        <div>
          <p style={{fontSize:10.5,fontWeight:800,color:"var(--a)",letterSpacing:1.3,textTransform:"uppercase",marginBottom:4}}>
            6-MONTH OVERVIEW
          </p>
          <h3 style={{fontFamily:"var(--fd)",fontSize:17,fontWeight:700,color:"var(--t1)",letterSpacing:-.2}}>
            PR · PO · GRN Activity
          </h3>
        </div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {["PR","PO","GRN"].map((l,i)=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:10,height:10,borderRadius:3,background:COLS[i]}}/>
              <span style={{fontSize:11.5,fontWeight:700,color:"var(--t3)"}}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{display:"flex",alignItems:"flex-end",gap:12,height:180,position:"relative",paddingBottom:28}}>
        {/* horizontal guides */}
        {[0,.33,.67,1].map(v=>(
          <div key={v} style={{position:"absolute",left:0,right:0,bottom:`calc(${v*100}% - 14px)`,
            height:1,background:"var(--bd)",zIndex:0}}>
            <span style={{position:"absolute",right:"calc(100% + 6px)",top:-6,fontSize:9,
              color:"var(--t3)",fontWeight:600,whiteSpace:"nowrap"}}>
              {Math.round(v*mx)}
            </span>
          </div>
        ))}
        {MONTHS.map((d,mi)=>(
          <div key={d.m} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:0,zIndex:1}}>
            <div style={{display:"flex",gap:3,alignItems:"flex-end",height:150}}>
              {KS.map((k,ki)=>{
                const ht=Math.max(6,(d[k]/mx)*144);
                const ih=hov===`${mi}-${ki}`;
                return (
                  <div key={k}
                    onMouseEnter={()=>setHov(`${mi}-${ki}`)}
                    onMouseLeave={()=>setHov(null)}
                    title={`${["PR","PO","GRN"][ki]}: ${d[k]}`}
                    style={{width:11,height:`${ht}px`,borderRadius:"4px 4px 0 0",
                      background:ih?COLS[ki]:COLS[ki]+"99",cursor:"pointer",
                      transform:ih?"scaleY(1.08)":"scaleY(1)",transformOrigin:"bottom",
                      transition:"all .2s ease",
                      boxShadow:ih?`0 4px 14px ${COLS[ki]}55`:"none",
                      animation:"grow .8s cubic-bezier(.16,1,.3,1) both",
                      animationDelay:`${mi*55+ki*18}ms`}}/>
                );
              })}
            </div>
            <span style={{fontSize:11,fontWeight:700,color:"var(--t3)",marginTop:6}}>{d.m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   DONUT CHART
═══════════════════════════════════════════════ */
function Donut() {
  const [hov,setHov]=useState(null);
  const [h,setH]=useState(false);
  const r=58,cx=70,cy=70,sw=16,circ=2*Math.PI*r;
  let off=0;
  const segs=SPEND.map(d=>{
    const dash=(d.pct/100)*circ;
    const seg={...d,dash,offset:off};
    off+=dash; return seg;
  });
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{background:"var(--surf)",borderRadius:"var(--r3)",padding:"24px",
        border:`1.5px solid ${h?"var(--bd2)":"var(--bd)"}`,
        boxShadow:h?"0 16px 44px rgba(0,0,0,.08)":"0 2px 12px rgba(0,0,0,.05)",
        transform:h?"translateY(-3px)":"translateY(0)",transition:"all .28s ease",
        animation:"up .5s ease both",animationDelay:"360ms"}}>
      <p style={{fontSize:10.5,fontWeight:800,color:"var(--a)",letterSpacing:1.3,textTransform:"uppercase",marginBottom:4}}>
        VENDOR SPEND
      </p>
      <h3 style={{fontFamily:"var(--fd)",fontSize:17,fontWeight:700,color:"var(--t1)",marginBottom:18,letterSpacing:-.2}}>
        MTD Breakdown
      </h3>
      <div style={{display:"flex",alignItems:"center",gap:16}}>
        <div style={{flexShrink:0}}>
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--bd)" strokeWidth={sw}/>
            {segs.map((s,i)=>(
              <circle key={i} cx={cx} cy={cy} r={r} fill="none"
                stroke={hov===i?s.c:s.c+"cc"}
                strokeWidth={hov===i?sw+4:sw}
                strokeDasharray={`${s.dash} ${circ-s.dash}`}
                strokeDashoffset={-s.offset+circ/4}
                transform="rotate(-90 70 70)"
                style={{transition:"all .22s ease",cursor:"pointer"}}
                onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}/>
            ))}
            {hov!==null?(
              <>
                <text x="70" y="64" textAnchor="middle" fontSize="15" fontWeight="800"
                  fill="var(--t1)" fontFamily="Sora">{SPEND[hov].pct}%</text>
                <text x="70" y="80" textAnchor="middle" fontSize="10" fill="var(--t3)"
                  fontFamily="DM Sans">{SPEND[hov].name}</text>
              </>
            ):(
              <>
                <text x="70" y="64" textAnchor="middle" fontSize="11" fontWeight="700"
                  fill="var(--t1)" fontFamily="Sora">Spend</text>
                <text x="70" y="80" textAnchor="middle" fontSize="10" fill="var(--t3)"
                  fontFamily="DM Sans">MTD</text>
              </>
            )}
          </svg>
        </div>
        <div style={{flex:1}}>
          {SPEND.map((d,i)=>(
            <div key={d.name} onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}
              style={{display:"flex",alignItems:"center",gap:8,padding:"5px 8px",borderRadius:9,
                background:hov===i?d.c+"11":"transparent",transition:"background .15s",cursor:"pointer",marginBottom:3}}>
              <div style={{width:9,height:9,borderRadius:2.5,background:d.c,flexShrink:0}}/>
              <span style={{fontSize:13,fontWeight:500,color:"var(--t2)",flex:1}}>{d.name}</span>
              <span style={{fontSize:12.5,fontWeight:800,color:hov===i?d.c:"var(--t3)"}}>{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TOOLBAR
═══════════════════════════════════════════════ */
function Bar({search,set,ph,cta,sts,fs,setFs}) {
  return (
    <div style={{display:"flex",gap:10,marginBottom:18,flexWrap:"wrap"}}>
      <div style={{position:"relative",flex:1,minWidth:160}}>
        <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",opacity:.35,fontSize:14}}>🔍</span>
        <input value={search} onChange={e=>set(e.target.value)} placeholder={ph}
          style={{width:"100%",padding:"10px 14px 10px 36px",borderRadius:10,
            border:"1.5px solid var(--bd)",fontSize:13,color:"var(--t1)",background:"var(--surf2)",
            outline:"none",transition:"border-color .2s"}}
          onFocus={e=>e.target.style.borderColor="var(--a)"}
          onBlur={e=>e.target.style.borderColor="var(--bd)"}/>
      </div>
      {sts&&(
        <select value={fs} onChange={e=>setFs(e.target.value)}
          style={{padding:"10px 14px",borderRadius:10,border:"1.5px solid var(--bd)",
            fontSize:13,color:"var(--t2)",background:"var(--surf2)",outline:"none"}}>
          <option value="">All Status</option>
          {sts.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      )}
      <button style={{padding:"10px 20px",borderRadius:10,border:"none",
        background:"linear-gradient(135deg,#5a5ff5,#4338ca)",color:"#fff",
        fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:6,
        boxShadow:"0 4px 18px rgba(90,95,245,.32)",whiteSpace:"nowrap",
        transition:"transform .18s,box-shadow .18s"}}
        onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 26px rgba(90,95,245,.42)"}}
        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 4px 18px rgba(90,95,245,.32)"}}>
        <span style={{fontSize:16}}>+</span>{cta}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TABLE PRIMITIVES
═══════════════════════════════════════════════ */
const TH={padding:"11px 16px",textAlign:"left",color:"var(--t3)",fontWeight:700,fontSize:11,
  background:"var(--surf2)",letterSpacing:.8,textTransform:"uppercase",whiteSpace:"nowrap"};
const TD={padding:"14px 16px",color:"var(--t1)",fontSize:13.5,verticalAlign:"middle",
  borderBottom:"1px solid var(--bd)"};
function Row({children}) {
  const [h,setH]=useState(false);
  return <tr onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{background:h?"#f7f8ff":"transparent",transition:"background .15s"}}>{children}</tr>;
}
function Empty({n}) {
  return <tr><td colSpan={n} style={{...TD,textAlign:"center",padding:"52px 16px",color:"var(--t3)"}}>
    <p style={{fontSize:28,marginBottom:8}}>🔍</p>
    <p style={{fontWeight:700,fontSize:14,marginBottom:4}}>No results found</p>
    <p style={{fontSize:12}}>Try adjusting your search or filters</p>
  </td></tr>;
}
function DT({heads,children}) {
  return (
    <div className="dt-wrap" style={{borderRadius:"var(--r2)",border:"1.5px solid var(--bd)",overflow:"hidden"}}>
      <table className="dt">
        <thead><tr>{heads.map(h=><th key={h} style={TH}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TAB PANELS
═══════════════════════════════════════════════ */
function PRPanel() {
  const [s,setS]=useState(""); const [fs,setFs]=useState("");
  const rows=PR_ROWS.filter(r=>(r.id+r.product).toLowerCase().includes(s.toLowerCase())&&(!fs||r.st===fs));
  return <div style={{animation:"tab .3s ease both"}}>
    <Bar search={s} set={setS} ph="Search purchase requests…" cta="New Request"
      sts={["Draft","Pending Approval","Approved","Rejected","PO Created"]} fs={fs} setFs={setFs}/>
    <DT heads={["PR No.","Date","Product","Qty","Required By","Status","Requested By","Actions"]}>
      {rows.length===0?<Empty n={8}/>:rows.map(r=>(
        <Row key={r.id}>
          <td style={{...TD,color:"var(--a)",fontWeight:800,fontFamily:"var(--fd)",fontSize:12.5}}>{r.id}</td>
          <td style={{...TD,color:"var(--t3)",fontSize:12.5}}>{r.date}</td>
          <td style={{...TD,fontWeight:500}}>{r.product}</td>
          <td style={{...TD,textAlign:"center",fontFamily:"var(--fd)",fontWeight:800,fontSize:16}}>{r.qty}</td>
          <td style={{...TD,fontSize:12.5,color:"var(--t2)"}}>{r.rb}</td>
          <td style={TD}><Badge s={r.st}/></td>
          <td style={{...TD,fontSize:13}}>{r.by}</td>
          <td style={TD}><Btn label="View" color="#3b82f6"/><Btn label="Edit" color="#10b981"/><Btn label="Del" color="#f43f5e"/></td>
        </Row>
      ))}
    </DT>
  </div>;
}

function POPanel() {
  const [s,setS]=useState(""); const [fs,setFs]=useState("");
  const rows=PO_ROWS.filter(r=>(r.id+r.vendor).toLowerCase().includes(s.toLowerCase())&&(!fs||r.st===fs));
  return <div style={{animation:"tab .3s ease both"}}>
    <Bar search={s} set={setS} ph="Search purchase orders…" cta="Create PO"
      sts={["Draft","Sent","Confirmed","Closed"]} fs={fs} setFs={setFs}/>
    <DT heads={["PO No.","Vendor","Date","Expected","Value","Status","Terms","Actions"]}>
      {rows.length===0?<Empty n={8}/>:rows.map(r=>(
        <Row key={r.id}>
          <td style={{...TD,color:"var(--a)",fontWeight:800,fontFamily:"var(--fd)",fontSize:12.5}}>{r.id}</td>
          <td style={TD}>
            <p style={{margin:0,fontWeight:700,fontSize:13.5}}>{r.vendor}</p>
            <p style={{margin:"2px 0 0",fontSize:11,color:"var(--t3)"}}>{r.vsub}</p>
          </td>
          <td style={{...TD,fontSize:12,color:"var(--t3)"}}>{r.date}</td>
          <td style={{...TD,fontSize:12.5,color:"var(--t2)"}}>{r.exp}</td>
          <td style={{...TD,fontFamily:"var(--fd)",fontWeight:800,color:"#059669",fontSize:14}}>{r.val}</td>
          <td style={TD}><Badge s={r.st}/></td>
          <td style={TD}><span style={{background:"var(--surf2)",padding:"3px 9px",borderRadius:6,fontSize:11.5,fontWeight:600,color:"var(--t2)"}}>{r.terms}</span></td>
          <td style={TD}><Btn label="View" color="#3b82f6"/><Btn label="Send" color="#10b981"/><Btn label="Edit" color="#8b5cf6"/></td>
        </Row>
      ))}
    </DT>
  </div>;
}

function GRNPanel() {
  const [s,setS]=useState(""); const [fs,setFs]=useState("");
  const rows=GRN_ROWS.filter(r=>(r.id+r.vendor).toLowerCase().includes(s.toLowerCase())&&(!fs||r.st===fs));
  return <div style={{animation:"tab .3s ease both"}}>
    <Bar search={s} set={setS} ph="Search GRN records…" cta="Add GRN"
      sts={["Pending","Partial","Received","Closed"]} fs={fs} setFs={setFs}/>
    <DT heads={["GRN No.","PO Ref","Vendor","Receipt Date","Received","Pending","Progress","Status","Actions"]}>
      {rows.length===0?<Empty n={9}/>:rows.map(r=>{
        const p=r.total>0?Math.round((r.recv/r.total)*100):0;
        const bc=p===100?"#10b981":p>0?"#f59e0b":"#e2e8f0";
        return <Row key={r.id}>
          <td style={{...TD,color:"var(--a)",fontWeight:800,fontFamily:"var(--fd)",fontSize:12.5}}>{r.id}</td>
          <td style={{...TD,color:"#3b82f6",fontWeight:700,fontSize:13}}>{r.po}</td>
          <td style={{...TD,fontWeight:500}}>{r.vendor}</td>
          <td style={{...TD,fontSize:12.5,color:"var(--t2)"}}>{r.date}</td>
          <td style={{...TD,fontFamily:"var(--fd)",fontWeight:800,color:"#059669"}}>{r.recv}</td>
          <td style={{...TD,fontFamily:"var(--fd)",fontWeight:800,color:r.total-r.recv>0?"#f59e0b":"var(--t3)"}}>{r.total-r.recv}</td>
          <td style={{...TD,minWidth:120}}>
            <div style={{background:"var(--bd)",borderRadius:3,height:6,overflow:"hidden",marginBottom:3}}>
              <div style={{width:`${p}%`,height:"100%",background:bc,borderRadius:3,
                animation:"fill 1s ease both",animationDelay:"150ms"}}/>
            </div>
            <span style={{fontSize:10.5,color:"var(--t3)",fontWeight:700}}>{p}%</span>
          </td>
          <td style={TD}><Badge s={r.st}/></td>
          <td style={TD}><Btn label="View" color="#3b82f6"/><Btn label="Update" color="#10b981"/></td>
        </Row>;
      })}
    </DT>
  </div>;
}

function PayPanel() {
  const [s,setS]=useState(""); const [fs,setFs]=useState("");
  const rows=PAY_ROWS.filter(r=>(r.id+r.vendor).toLowerCase().includes(s.toLowerCase())&&(!fs||r.st===fs));
  const hasOD=rows.some(r=>r.st==="Overdue");
  return <div style={{animation:"tab .3s ease both"}}>
    {hasOD&&(
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"11px 16px",borderRadius:10,marginBottom:14,
        background:"rgba(244,63,94,.07)",border:"1.5px solid rgba(244,63,94,.2)",color:"#be123c"}}>
        <span style={{fontSize:16}}>⚠️</span>
        <span style={{fontSize:13,fontWeight:700}}>Overdue payments detected — immediate action required</span>
      </div>
    )}
    <Bar search={s} set={setS} ph="Search vendor payments…" cta="Record Payment"
      sts={["Due","Partially Paid","Paid","Overdue"]} fs={fs} setFs={setFs}/>
    <DT heads={["Pay ID","Vendor","PO / Invoice","Amount","Due Date","Paid Date","Status","Method","Actions"]}>
      {rows.length===0?<Empty n={9}/>:rows.map(r=>(
        <Row key={r.id}>
          <td style={{...TD,color:"var(--a)",fontWeight:800,fontFamily:"var(--fd)",fontSize:12.5}}>{r.id}</td>
          <td style={{...TD,fontWeight:700}}>{r.vendor}</td>
          <td style={{...TD,fontSize:12,color:"var(--t3)"}}>{r.ref}</td>
          <td style={{...TD,fontFamily:"var(--fd)",fontWeight:800,color:"#059669",fontSize:14}}>{r.amt}</td>
          <td style={{...TD,fontWeight:700,color:r.st==="Overdue"?"#e11d48":"var(--t1)"}}>{r.st==="Overdue"&&<span style={{marginRight:4}}>⚠</span>}{r.due}</td>
          <td style={{...TD,fontSize:12.5,color:"var(--t3)"}}>{r.paid}</td>
          <td style={TD}><Badge s={r.st}/></td>
          <td style={TD}><span style={{background:"var(--surf2)",padding:"3px 9px",borderRadius:6,fontSize:11.5,fontWeight:600,color:"var(--t2)",border:"1px solid var(--bd)"}}>{r.method}</span></td>
          <td style={TD}><Btn label="View" color="#3b82f6"/><Btn label="Mark Paid" color="#10b981"/></td>
        </Row>
      ))}
    </DT>
  </div>;
}

/* ═══════════════════════════════════════════════
   TABS SHELL
═══════════════════════════════════════════════ */
const TABS=[
  {id:"pr", label:"Purchase Requests",icon:"📋",n:24},
  {id:"po", label:"Purchase Orders",  icon:"📄",n:15},
  {id:"grn",label:"GRN Tracking",     icon:"📦",n:9 },
  {id:"pay",label:"Vendor Payments",  icon:"💳",n:5 },
];
const PANELS={pr:<PRPanel/>,po:<POPanel/>,grn:<GRNPanel/>,pay:<PayPanel/>};

function Tabs() {
  const [a,setA]=useState("pr");
  return (
    <div style={{background:"var(--surf)",borderRadius:"var(--r4)",border:"1.5px solid var(--bd)",
      boxShadow:"0 2px 16px rgba(0,0,0,.06)",overflow:"hidden",
      animation:"up .55s ease both",animationDelay:"420ms"}}>
      <div className="tab-bar" style={{borderBottom:"1.5px solid var(--bd)",
        background:"linear-gradient(180deg,#fafbff,#f4f5fb)"}}>
        <div style={{display:"flex",padding:"0 6px",gap:0,minWidth:"max-content"}}>
          {TABS.map(t=>{
            const on=a===t.id;
            return (
              <button key={t.id} onClick={()=>setA(t.id)}
                style={{display:"flex",alignItems:"center",gap:8,padding:"16px 22px",
                  border:"none",background:"transparent",fontSize:13.5,fontWeight:700,
                  color:on?"var(--a)":"var(--t3)",cursor:"pointer",
                  borderBottom:on?"2.5px solid var(--a)":"2.5px solid transparent",
                  transition:"color .2s,border-color .2s",whiteSpace:"nowrap",
                  fontFamily:"var(--fb)"}}>
                <span style={{fontSize:15}}>{t.icon}</span>
                {t.label}
                <span style={{padding:"2px 8px",borderRadius:10,fontSize:11,fontWeight:800,
                  background:on?"var(--a-s2)":"rgba(0,0,0,.06)",
                  color:on?"var(--a)":"var(--t3)",transition:"all .2s"}}>{t.n}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div style={{padding:"24px 28px"}}>{PANELS[a]}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   HEADER
═══════════════════════════════════════════════ */
function Header() {
  return (
    <div className="h-row" style={{marginBottom:28,animation:"up .32s ease both"}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap",marginBottom:10}}>
          <span style={{fontSize:10.5,fontWeight:800,color:"var(--a)",letterSpacing:1.5,textTransform:"uppercase"}}>
            Phase 5
          </span>
          <span style={{color:"var(--bd2)",margin:"0 3px",fontSize:12}}>·</span>
          {["PR","Approval","PO","GRN","Payment"].map((s,i,a)=>(
            <span key={s} style={{display:"flex",alignItems:"center",gap:5}}>
              <span style={{fontSize:12,fontWeight:700,color:"var(--a)",padding:"2px 9px",
                borderRadius:6,background:"var(--a-s)"}}>
                {s}
              </span>
              {i<a.length-1&&<span style={{color:"var(--t3)",fontSize:12,fontWeight:300}}>→</span>}
            </span>
          ))}
        </div>
        <h1 style={{fontFamily:"var(--fd)",fontSize:32,fontWeight:800,color:"var(--t1)",
          letterSpacing:-1,lineHeight:1.05,marginBottom:7}}>
          Purchase Management
        </h1>
        <p style={{fontSize:14,color:"var(--t3)",lineHeight:1.6,maxWidth:500}}>
          Monitor your procurement pipeline — from PR creation through approval, PO, GRN tracking and vendor payments.
        </p>
      </div>

      <div className="h-act" style={{display:"flex",gap:10,alignItems:"center",flexShrink:0,flexWrap:"wrap"}}>
        <div style={{padding:"9px 14px",borderRadius:10,background:"var(--surf)",border:"1.5px solid var(--bd)",
          fontSize:12.5,fontWeight:600,color:"var(--t2)",display:"flex",alignItems:"center",gap:6}}>
          📅 Jan 2024
        </div>
        <button style={{padding:"10px 18px",borderRadius:10,border:"1.5px solid var(--bd)",
          background:"var(--surf)",color:"var(--t2)",fontSize:13,fontWeight:700,
          display:"flex",alignItems:"center",gap:6,transition:"all .2s"}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--a)";e.currentTarget.style.color="var(--a)"}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--bd)";e.currentTarget.style.color="var(--t2)"}}>
          ↑ Export
        </button>
        <button style={{padding:"10px 22px",borderRadius:10,border:"none",
          background:"linear-gradient(135deg,#5a5ff5,#4338ca)",color:"#fff",
          fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:7,
          boxShadow:"0 4px 22px rgba(90,95,245,.36)",transition:"all .22s"}}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 30px rgba(90,95,245,.46)"}}
          onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 4px 22px rgba(90,95,245,.36)"}}>
          <span style={{fontSize:17}}>+</span> New Request
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <G/>
      <div style={{background:"var(--bg)",minHeight:"100vh",padding:"28px 24px",fontFamily:"var(--fb)"}}>
        <div style={{maxWidth:1380,margin:"0 auto"}}>
          <Header/>
          <Flow/>
          <div style={{height:20}}/>
          <div className="kpi-row" style={{marginBottom:18}}>
            {KPIS.map((d,i)=><KpiCard key={d.label} d={d} i={i}/>)}
          </div>
          <div className="an-row" style={{marginBottom:22}}>
            <BarChart/>
            <Donut/>
          </div>
          <Tabs/>
          <div style={{height:40}}/>
        </div>
      </div>
    </>
  );
}