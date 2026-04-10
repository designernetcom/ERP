import { useState, useEffect, useRef } from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, Title, Tooltip, Legend, LineElement, PointElement, Filler,
} from "chart.js";

import Table from "./table";

import Charts from "./charts";
import Donut from "./donut"
import Card from "./cards";
// import { useNavigate } from "react-router-dom";
// const navigate = useNavigate();


import { Link } from "react-router-dom";


ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement,
  Title, Tooltip, Legend, LineElement, PointElement, Filler);

/* ── Animated Counter ─────────────────────────────────────────────────── */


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
          position: absolute;
           inset: 0;
            border-radius: inherit; 
            pointer-events: none;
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
              <Link to="/CreateInspection">
  <button className="btn-primary">
    <I.Plus/> New Inspection
  </button>
</Link>
            </div>
          </div>

       

          {/* ══ METRIC CARDS ═════════════════════════════════════════════ */}
       

        <Card />


          {/* ══ CHARTS ═══════════════════════════════════════════════════ */}
        


          <Charts />

          {/* ══ BOTTOM: TABLE + SIDEBAR ══════════════════════════════════ */}
          <div className="bottom-grid table-anim">

            {/* Table */}
          

            <Table />

            {/* Right column */}
       
                  <Donut />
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
       
        </div>
      </div>
    </>
  );
}