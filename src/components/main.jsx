import { useState, useEffect, useRef } from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, Title, Tooltip, Legend, LineElement, PointElement, Filler,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement,
  Title, Tooltip, Legend, LineElement, PointElement, Filler);

/* ── Animated Counter ─────────────────────────────────────────────────── */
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

/* ── Icons ────────────────────────────────────────────────────────────── */
const I = {
  Clipboard: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:22,height:22}}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1.5"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
  Shield:    () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:22,height:22}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  XCircle:   () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:22,height:22}}><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  Wrench:    () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:22,height:22}}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
  ArrowUp:   () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11}}><polyline points="18 15 12 9 6 15"/></svg>,
  ArrowDown: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:11,height:11}}><polyline points="6 9 12 15 18 9"/></svg>,
  Plus:      () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14}}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Cal:       () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Download:  () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Alert:     () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  Check:     () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:12,height:12}}><polyline points="20 6 9 17 4 12"/></svg>,
};

/* ── Data ─────────────────────────────────────────────────────────────── */
const CARDS = [
  { id:"pending",  label:"Pending Inspections", val:142, sub:"Awaiting review",      badge:"QUEUED",  delta:"+12 today",  up:true,  good:false, accent:"#F97316", bg:"linear-gradient(135deg,#FFF7ED 0%,#FFEDD5 100%)", border:"#FED7AA", iconBg:"rgba(249,115,22,0.12)", iconColor:"#EA580C", glow:"rgba(249,115,22,0.18)", numColor:"#C2410C", Icon: I.Clipboard },
  { id:"approved", label:"Approved Today",       val:89,  sub:"Passed QC checks",    badge:"PASSED",  delta:"+7% week",   up:true,  good:true,  accent:"#10B981", bg:"linear-gradient(135deg,#ECFDF5 0%,#D1FAE5 100%)", border:"#6EE7B7", iconBg:"rgba(16,185,129,0.12)",  iconColor:"#059669", glow:"rgba(16,185,129,0.18)",  numColor:"#047857", Icon: I.Shield    },
  { id:"rejected", label:"Rejected Today",       val:23,  sub:"Failed QC standards", badge:"FAILED",  delta:"-3 today",   up:false, good:true,  accent:"#F43F5E", bg:"linear-gradient(135deg,#FFF1F2 0%,#FFE4E6 100%)", border:"#FDA4AF", iconBg:"rgba(244,63,94,0.12)",   iconColor:"#E11D48", glow:"rgba(244,63,94,0.18)",   numColor:"#BE123C", Icon: I.XCircle   },
  { id:"rework",   label:"Rework Pending",       val:37,  sub:"Flagged for rework",  badge:"REWORK",  delta:"+5 flagged",  up:true,  good:false, accent:"#8B5CF6", bg:"linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 100%)", border:"#C4B5FD", iconBg:"rgba(139,92,246,0.12)", iconColor:"#7C3AED", glow:"rgba(139,92,246,0.18)", numColor:"#6D28D9", Icon: I.Wrench    },
];

const TOTAL = 291;
const DAYS  = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const BAR_DATA = {
  labels: DAYS,
  datasets: [
    { label:"Approved", data:[72,85,91,78,89,60,45], backgroundColor:"rgba(16,185,129,.80)", hoverBackgroundColor:"#10B981", borderRadius:7, borderSkipped:false },
    { label:"Rejected",  data:[18,21,15,28,23,12, 9], backgroundColor:"rgba(244,63,94,.80)",  hoverBackgroundColor:"#F43F5E",  borderRadius:7, borderSkipped:false },
    { label:"Rework",    data:[30,25,40,33,37,22,18], backgroundColor:"rgba(139,92,246,.80)", hoverBackgroundColor:"#8B5CF6", borderRadius:7, borderSkipped:false },
  ],
};
const LINE_DATA = {
  labels:["W1","W2","W3","W4","W5","W6","W7","W8"],
  datasets:[
    { label:"Pass Rate %",  data:[68,72,69,75,78,74,80,83], borderColor:"#10B981", backgroundColor:"rgba(16,185,129,.10)", borderWidth:2.5, fill:true, tension:.42, pointRadius:5, pointBackgroundColor:"#fff", pointBorderColor:"#10B981", pointBorderWidth:2.5 },
    { label:"Rejection %",  data:[22,18,21,15,14,17,12,10], borderColor:"#F43F5E", backgroundColor:"rgba(244,63,94,.07)",  borderWidth:2.5, fill:true, tension:.42, pointRadius:5, pointBackgroundColor:"#fff", pointBorderColor:"#F43F5E", pointBorderWidth:2.5 },
  ],
};
const DONUT_DATA = {
  labels:["Approved","Rejected","Rework","Pending"],
  datasets:[{ data:[89,23,37,142], backgroundColor:["#10B981","#F43F5E","#8B5CF6","#F97316"], borderColor:"#fff", borderWidth:4, hoverOffset:8 }],
};

const TABLE = [
  { id:"LOT-4821", item:"Gear Assembly A2",     cat:"Mechanical",   insp:"S. Patel",  shift:"S1", time:"09:14", st:"approved" },
  { id:"LOT-4820", item:"Hydraulic Valve V7",   cat:"Fluid System", insp:"R. Kumar",  shift:"S1", time:"08:52", st:"rejected"  },
  { id:"LOT-4819", item:"Circuit Board CB-9",   cat:"Electronics",  insp:"A. Singh",  shift:"S1", time:"08:31", st:"rework"    },
  { id:"LOT-4818", item:"Drive Shaft DS-3",     cat:"Mechanical",   insp:"M. Sharma", shift:"S2", time:"08:10", st:"approved"  },
  { id:"LOT-4817", item:"Bearing Unit BU-11",   cat:"Mechanical",   insp:"N. Verma",  shift:"S2", time:"07:55", st:"pending"   },
  { id:"LOT-4816", item:"Pressure Sensor PS-4", cat:"Instruments",  insp:"D. Joshi",  shift:"S2", time:"07:30", st:"approved"  },
];
const ST_CFG = {
  approved:{ bg:"#ECFDF5", color:"#059669", dot:"#10B981", label:"Approved" },
  rejected: { bg:"#FFF1F2", color:"#E11D48", dot:"#F43F5E", label:"Rejected" },
  rework:   { bg:"#F5F3FF", color:"#7C3AED", dot:"#8B5CF6", label:"Rework"   },
  pending:  { bg:"#FFFBEB", color:"#D97706", dot:"#F97316", label:"Pending"  },
};
const ALERTS = [
  { type:"warn",    msg:"Hydraulic Valve LOT-4820 — 3 units failed pressure test", time:"8 min ago"  },
  { type:"info",    msg:"Circuit Board CB-9 routed to Rework Station R-2",          time:"22 min ago" },
  { type:"success", msg:"Gear Assembly A2 — 72 units cleared Shift 1",             time:"35 min ago" },
  { type:"warn",    msg:"Rework queue at 68% capacity — consider escalation",       time:"1 hr ago"   },
];
const A_CFG = {
  warn:   { bg:"#FFFBEB", border:"#FDE68A", icon:"#F59E0B" },
  info:   { bg:"#EFF6FF", border:"#BFDBFE", icon:"#3B82F6" },
  success:{ bg:"#ECFDF5", border:"#A7F3D0", icon:"#10B981" },
};

const FONT = "'Outfit','Plus Jakarta Sans',sans-serif";
const NUM  = "'Sora','JetBrains Mono',monospace";

const chartTooltip = { backgroundColor:"#0F172A", titleFont:{family:FONT,size:12}, bodyFont:{family:NUM,size:13}, padding:14, cornerRadius:10, boxWidth:10, boxHeight:10 };
const chartLegend  = { position:"top", labels:{ font:{family:FONT,size:12,weight:"600"}, color:"#64748B", boxWidth:10, boxHeight:10, usePointStyle:true, pointStyle:"rectRounded", padding:20 }};

const BAR_OPTS = {
  responsive:true, maintainAspectRatio:false,
  plugins:{ legend:chartLegend, tooltip:{ ...chartTooltip } },
  scales:{
    x:{ grid:{display:false}, border:{display:false}, ticks:{font:{family:FONT,size:12},color:"#94A3B8"} },
    y:{ grid:{color:"#F1F5F9",lineWidth:1}, border:{display:false}, ticks:{font:{family:NUM,size:11},color:"#94A3B8"} },
  },
  barPercentage:.6, categoryPercentage:.75,
};
const LINE_OPTS = {
  responsive:true, maintainAspectRatio:false,
  plugins:{ legend:chartLegend, tooltip:{ ...chartTooltip } },
  scales:{
    x:{ grid:{display:false}, border:{display:false}, ticks:{font:{family:FONT,size:12},color:"#94A3B8"} },
    y:{ grid:{color:"#F1F5F9"}, border:{display:false}, ticks:{font:{family:NUM,size:11},color:"#94A3B8",callback:v=>`${v}%`} },
  },
};
const DONUT_OPTS = {
  responsive:true, maintainAspectRatio:false, cutout:"72%",
  plugins:{ legend:{ position:"bottom", labels:{ font:{family:FONT,size:12,weight:"600"}, color:"#475569", boxWidth:10, boxHeight:10, usePointStyle:true, pointStyle:"rectRounded", padding:16 }}, tooltip:{ ...chartTooltip } },
};

/* ══════════════════════════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════════════════════════ */
export default function QCDashboard() {
  const [tab, setTab] = useState("week");
  const [hovered, setHovered] = useState(null);
  const today = new Date().toLocaleDateString("en-IN",{ weekday:"long", year:"numeric", month:"long", day:"numeric" });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Sora:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── Full-width reset ── */
        html, body, #root { width: 100%; min-height: 100vh; }

        .qcd {
          font-family: ${FONT};
          background: #EEF2F7;
          width: 100%;
          min-height: 100vh;
          padding: 0;
        }
        .qcd-inner {
          width: 100%;
          padding: clamp(16px, 3vw, 32px);
        }

        /* ── Keyframes ── */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes scaleReveal {
          from { opacity: 0; transform: scale(0.94) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes progFill {
          from { width: 0; }
        }
        @keyframes floatDot {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-4px); }
        }
        @keyframes pulseBadge {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,.5); }
          50%     { box-shadow: 0 0 0 6px rgba(16,185,129,.0); }
        }
        @keyframes spinRing {
          to { stroke-dashoffset: -200; }
        }
        @keyframes numberPop {
          0%   { transform: scale(0.7); opacity: 0; }
          70%  { transform: scale(1.06); }
          100% { transform: scale(1); opacity: 1; }
        }

        /* ── Staggered cards ── */
        .card-anim { animation: scaleReveal .55s both cubic-bezier(.22,1,.36,1); }
        .d0  { animation-delay: .08s; }
        .d1  { animation-delay: .16s; }
        .d2  { animation-delay: .24s; }
        .d3  { animation-delay: .32s; }
        .d4  { animation-delay: .40s; }
        .d5  { animation-delay: .48s; }

        .head-anim { animation: fadeSlideUp .5s .02s both cubic-bezier(.22,1,.36,1); }
        .kpi-anim  { animation: fadeSlideUp .5s .10s both cubic-bezier(.22,1,.36,1); }
        .chart-anim{ animation: scaleReveal .6s .36s both cubic-bezier(.22,1,.36,1); }
        .table-anim{ animation: scaleReveal .6s .44s both cubic-bezier(.22,1,.36,1); }
        .alert-anim{ animation: fadeSlideUp .5s .52s both cubic-bezier(.22,1,.36,1); }

        /* ── Metric Card hover ── */
        .metric-card {
          transition: transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .metric-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,.6) 0%, rgba(255,255,255,0) 60%);
          pointer-events: none;
          border-radius: inherit;
        }
        .metric-card:hover {
          transform: translateY(-6px) scale(1.01);
        }

        /* ── Cards Grid ── */
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          width: 100%;
          margin-bottom: 24px;
        }
        @media (max-width: 1100px) { .cards-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px)  { .cards-grid { grid-template-columns: 1fr; } }

        /* ── Charts grid ── */
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          width: 100%;
          margin-bottom: 24px;
        }
        @media (max-width: 860px) { .charts-grid { grid-template-columns: 1fr; } }

        /* ── Bottom grid ── */
        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 310px;
          gap: 20px;
          width: 100%;
          margin-bottom: 24px;
        }
        @media (max-width: 1000px) { .bottom-grid { grid-template-columns: 1fr; } }

        /* ── Right col ── */
        .right-col { display: flex; flex-direction: column; gap: 20px; }

        /* ── Card base ── */
        .card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 2px 8px rgba(15,23,42,.05), 0 0 0 0 transparent;
          width: 100%;
        }

        /* ── KPI bar ── */
        .kpi-bar {
          display: flex;
          flex-wrap: wrap;
          width: 100%;
        }
        .kpi-item {
          flex: 1 1 0;
          min-width: 100px;
          padding: 14px 20px;
          text-align: center;
          border-right: 1px solid #F1F5F9;
        }
        .kpi-item:last-child { border-right: none; }
        @media (max-width: 640px) {
          .kpi-item { flex: 1 1 calc(50% - 1px); border-bottom: 1px solid #F1F5F9; }
          .kpi-item:nth-child(2n) { border-right: none; }
        }

        /* ── Table ── */
        .tbl-wrap { overflow-x: auto; width: 100%; }
        .qc-tbl { width: 100%; border-collapse: collapse; }
        .qc-tbl th {
          padding: 11px 16px; text-align: left; font-size: 11px;
          font-weight: 700; color: #94A3B8; letter-spacing: .07em;
          text-transform: uppercase; background: #F8FAFC;
          border-bottom: 1px solid #F1F5F9; white-space: nowrap;
          font-family: ${FONT};
        }
        .qc-tbl td {
          padding: 13px 16px; font-size: 13px; color: #374151;
          border-bottom: 1px solid #F8FAFC; white-space: nowrap;
          font-family: ${FONT};
          transition: background .12s;
        }
        .qc-tbl tbody tr:hover td { background: #F8FAFF; }
        .qc-tbl tbody tr:last-child td { border-bottom: none; }

        /* ── Progress ── */
        .prog-track { height: 7px; border-radius: 99px; background: rgba(0,0,0,.06); overflow: hidden; }
        .prog-fill  { height: 100%; border-radius: 99px; animation: progFill .9s .8s both cubic-bezier(.22,1,.36,1); }

        /* ── Alerts grid ── */
        .alerts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 12px;
          width: 100%;
        }

        /* ── Btn styles ── */
        .btn-ghost {
          background: #fff; border: 1px solid #E2E8F0; color: #64748B;
          border-radius: 10px; padding: 8px 14px; font-size: 12px; font-weight: 600;
          cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
          font-family: ${FONT}; white-space: nowrap;
          transition: border-color .2s, background .2s, transform .15s;
        }
        .btn-ghost:hover { border-color: #CBD5E1; background: #F8FAFC; transform: translateY(-1px); }
        .btn-primary {
          background: linear-gradient(135deg, #6366F1, #8B5CF6);
          color: #fff; border: none; border-radius: 10px; padding: 9px 20px;
          font-size: 13px; font-weight: 700; cursor: pointer; font-family: ${FONT};
          box-shadow: 0 4px 16px rgba(99,102,241,.35);
          display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
          transition: transform .2s, box-shadow .2s;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,.45); }
        .tab-btn {
          padding: 6px 15px; border-radius: 8px; border: none; font-size: 12px;
          font-weight: 600; cursor: pointer; font-family: ${FONT}; transition: all .2s;
        }
        .tab-active { background: #6366F1; color: #fff; box-shadow: 0 3px 10px rgba(99,102,241,.35); }
        .tab-idle   { background: #F1F5F9; color: #64748B; }
        .tab-idle:hover { background: #E2E8F0; }

        /* ── Scrollbar ── */
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #F1F5F9; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }

        /* ── Pulse dot ── */
        .pulse-dot {
          width: 8px; height: 8px; border-radius: 50%; background: #10B981;
          display: inline-block; animation: pulseBadge 2s infinite;
        }

        /* ── Shimmer card shine ── */
        .shine {
          position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.45) 50%, transparent 60%);
          background-size: 200% 100%;
          animation: shimmer 3.5s ease infinite;
        }

        /* ── Number pop ── */
        .num-pop { animation: numberPop .6s .5s both cubic-bezier(.22,1,.36,1); display: inline-block; }
      `}</style>

      <div className="qcd">
        <div className="qcd-inner">

          {/* ══ HEADER ═══════════════════════════════════════════════════ */}
          <div className="head-anim" style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:14, marginBottom:24, width:"100%" }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
                {["ERP Suite","Manufacturing","Quality Control"].map((b,i,arr)=>(
                  <span key={b} style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ fontSize:12, color:i===arr.length-1?"#6366F1":"#94A3B8", fontWeight:i===arr.length-1?700:500 }}>{b}</span>
                    {i<arr.length-1&&<span style={{color:"#D1D5DB",fontSize:12}}>›</span>}
                  </span>
                ))}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:14, flexWrap:"wrap" }}>
                <div style={{ width:50, height:50, borderRadius:15, background:"linear-gradient(135deg,#6366F1,#8B5CF6)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 20px rgba(99,102,241,.4)", flexShrink:0 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <div>
                  <h1 style={{ fontSize:"clamp(18px,2.5vw,24px)", fontWeight:900, color:"#0F172A", letterSpacing:"-0.6px", lineHeight:1.1, fontFamily:FONT }}>
                    Quality Control
                  </h1>
                  <p style={{ fontSize:12.5, color:"#94A3B8", marginTop:4 }}>{today} · Plant: Pune Unit 3</p>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:7, background:"#ECFDF5", border:"1px solid #A7F3D0", borderRadius:20, padding:"5px 12px" }}>
                  <span className="pulse-dot"/>
                  <span style={{ fontSize:11, fontWeight:800, color:"#059669", letterSpacing:".07em" }}>LIVE</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:9, flexWrap:"wrap" }}>
              <button className="btn-ghost"><I.Cal/> This Week</button>
              <button className="btn-ghost"><I.Download/> Export</button>
              <button className="btn-primary"><I.Plus/> New Inspection</button>
            </div>
          </div>

          {/* ══ KPI SUMMARY BAR ══════════════════════════════════════════ */}
          <div className="card kpi-anim" style={{ marginBottom:24, overflow:"hidden", width:"100%" }}>
            <div className="kpi-bar">
              {[
                { l:"Total Today",  v:"291",    sub:"inspections", c:"#6366F1" },
                { l:"Pass Rate",    v:"61.2%",  sub:"of total",    c:"#10B981" },
                { l:"Defect Rate",  v:"7.9%",   sub:"of total",    c:"#F43F5E" },
                { l:"Avg Cycle",    v:"14 min", sub:"per unit",    c:"#F59E0B" },
                { l:"Active Lines", v:"8 / 10", sub:"production",  c:"#8B5CF6" },
              ].map((k,i)=>(
                <div key={i} className="kpi-item">
                  <div style={{ fontSize:"clamp(17px,2vw,22px)", fontWeight:900, color:k.c, fontFamily:NUM, letterSpacing:"-0.5px", lineHeight:1 }}>{k.v}</div>
                  <div style={{ fontSize:12, fontWeight:600, color:"#475569", marginTop:4 }}>{k.l}</div>
                  <div style={{ fontSize:11, color:"#94A3B8", marginTop:1 }}>{k.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ══ METRIC CARDS ═════════════════════════════════════════════ */}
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

          {/* ══ CHARTS ═══════════════════════════════════════════════════ */}
          <div className="charts-grid chart-anim">
            {/* Bar */}
            <div className="card" style={{ padding:"24px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10, marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>Weekly Results</div>
                  <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Approved · Rejected · Rework — last 7 days</div>
                </div>
                <div style={{ display:"flex", gap:6 }}>
                  {["week","month"].map(t=>(
                    <button key={t} className={`tab-btn ${tab===t?"tab-active":"tab-idle"}`} onClick={()=>setTab(t)}>
                      {t.charAt(0).toUpperCase()+t.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ height:260 }}><Bar data={BAR_DATA} options={BAR_OPTS}/></div>
            </div>

            {/* Line */}
            <div className="card" style={{ padding:"24px" }}>
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>8-Week Trend Analysis</div>
                <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Pass rate vs rejection rate trend</div>
              </div>
              <div style={{ height:260 }}><Line data={LINE_DATA} options={LINE_OPTS}/></div>
            </div>
          </div>

          {/* ══ BOTTOM: TABLE + SIDEBAR ══════════════════════════════════ */}
          <div className="bottom-grid table-anim">

            {/* Table */}
            <div className="card" style={{ overflow:"hidden" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"20px 24px 16px", flexWrap:"wrap", gap:10, borderBottom:"1px solid #F1F5F9" }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>Inspection Log</div>
                  <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Latest shop floor activity</div>
                </div>
                <button className="btn-ghost" style={{ fontSize:12 }}>View All →</button>
              </div>
              <div className="tbl-wrap">
                <table className="qc-tbl">
                  <thead>
                    <tr>{["Lot ID","Item","Category","Inspector","Shift","Time","Status"].map(h=><th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {TABLE.map(r=>{
                      const sc = ST_CFG[r.st];
                      return (
                        <tr key={r.id}>
                          <td><span style={{ fontFamily:NUM, fontSize:12.5, fontWeight:600, color:"#6366F1" }}>{r.id}</span></td>
                          <td style={{ fontWeight:600, color:"#1E293B", minWidth:150 }}>{r.item}</td>
                          <td><span style={{ background:"#F1F5F9", color:"#64748B", padding:"3px 9px", borderRadius:7, fontSize:11.5, fontWeight:600 }}>{r.cat}</span></td>
                          <td style={{ color:"#475569" }}>{r.insp}</td>
                          <td><span style={{ background:"#EEF2FF", color:"#6366F1", padding:"3px 9px", borderRadius:7, fontSize:11.5, fontWeight:700 }}>{r.shift}</span></td>
                          <td style={{ fontFamily:NUM, fontSize:12, color:"#94A3B8" }}>{r.time}</td>
                          <td>
                            <span style={{ display:"inline-flex", alignItems:"center", gap:6, background:sc.bg, color:sc.color, padding:"4px 12px", borderRadius:20, fontSize:11.5, fontWeight:700 }}>
                              <span style={{ width:6, height:6, borderRadius:"50%", background:sc.dot, flexShrink:0, display:"inline-block" }}/>
                              {sc.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right column */}
            <div className="right-col">

              {/* Donut */}
              <div className="card" style={{ padding:"22px" }}>
                <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>Today's Distribution</div>
                <div style={{ fontSize:12, color:"#94A3B8", marginTop:3, marginBottom:16 }}>Total {TOTAL} inspections</div>
                <div style={{ height:200, position:"relative" }}>
                  <Doughnut data={DONUT_DATA} options={DONUT_OPTS}/>
                  <div style={{ position:"absolute", top:"38%", left:"50%", transform:"translate(-50%,-50%)", textAlign:"center", pointerEvents:"none" }}>
                    <div style={{ fontSize:28, fontWeight:900, fontFamily:NUM, color:"#0F172A", letterSpacing:"-1px", lineHeight:1 }}>{TOTAL}</div>
                    <div style={{ fontSize:9.5, fontWeight:700, color:"#94A3B8", letterSpacing:".08em", marginTop:3 }}>TOTAL</div>
                  </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginTop:14 }}>
                  {[{ l:"Pass Rate", v:"61.2%", c:"#10B981", bg:"#ECFDF5" }, { l:"Fail Rate", v:"7.9%", c:"#F43F5E", bg:"#FFF1F2" }].map(x=>(
                    <div key={x.l} style={{ background:x.bg, borderRadius:12, padding:"12px", textAlign:"center" }}>
                      <div style={{ fontSize:20, fontWeight:900, color:x.c, fontFamily:NUM, letterSpacing:"-0.5px" }}>{x.v}</div>
                      <div style={{ fontSize:11, color:"#94A3B8", fontWeight:600, marginTop:2 }}>{x.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shift Performance */}
              <div className="card" style={{ padding:"22px" }}>
                <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px", marginBottom:18 }}>Shift Performance</div>
                {[
                  { name:"Shift 1", passed:89, total:120, color:"#10B981" },
                  { name:"Shift 2", passed:42, total:85,  color:"#6366F1" },
                  { name:"Shift 3", passed:31, total:86,  color:"#F59E0B" },
                ].map(sh=>{
                  const pct = Math.round((sh.passed/sh.total)*100);
                  return (
                    <div key={sh.name} style={{ marginBottom:16 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
                        <span style={{ fontSize:13, fontWeight:600, color:"#475569" }}>{sh.name}</span>
                        <span style={{ fontFamily:NUM, fontSize:13, color:sh.color, fontWeight:700 }}>{pct}%</span>
                      </div>
                      <div className="prog-track">
                        <div className="prog-fill" style={{ width:`${pct}%`, background:sh.color }}/>
                      </div>
                      <div style={{ fontSize:11, color:"#94A3B8", marginTop:4 }}>{sh.passed} passed of {sh.total}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ══ ALERTS ════════════════════════════════════════════════════ */}
          <div className="card alert-anim" style={{ padding:"24px", marginBottom:24, width:"100%" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10, marginBottom:18 }}>
              <div>
                <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>Live Alerts</div>
                <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Real-time shop floor notifications</div>
              </div>
              <span style={{ fontSize:11, fontWeight:800, color:"#D97706", background:"#FFFBEB", border:"1px solid #FDE68A", borderRadius:20, padding:"4px 12px", letterSpacing:".04em" }}>
                2 ACTIVE WARNINGS
              </span>
            </div>
            <div className="alerts-grid">
              {ALERTS.map((a,i)=>{
                const ac = A_CFG[a.type];
                return (
                  <div key={i} style={{ background:ac.bg, border:`1px solid ${ac.border}`, borderRadius:14, padding:"14px 16px", display:"flex", gap:12, alignItems:"flex-start" }}>
                    <div style={{ width:32, height:32, borderRadius:10, background:ac.border, display:"flex", alignItems:"center", justifyContent:"center", color:ac.icon, flexShrink:0 }}>
                      {a.type==="success" ? <I.Check/> : <I.Alert/>}
                    </div>
                    <div>
                      <p style={{ fontSize:13, color:"#1E293B", fontWeight:500, lineHeight:1.5 }}>{a.msg}</p>
                      <span style={{ fontSize:11, color:"#94A3B8", marginTop:5, display:"block" }}>{a.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ══ FOOTER ════════════════════════════════════════════════════ */}
          <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
            <span style={{ fontSize:11.5, color:"#CBD5E1" }}>QC Module v3.4.1 · Auto-refresh 60s · Last sync: just now</span>
            <span style={{ fontSize:11.5, color:"#CBD5E1" }}>© 2025 ManufactureERP · Pune Unit 3</span>
          </div>

        </div>
      </div>
    </>
  );
}