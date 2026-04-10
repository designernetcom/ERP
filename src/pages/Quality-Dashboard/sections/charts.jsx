import React, { useState } from "react";
import { Bar, Line } from "react-chartjs-2";

const NUM  = "'Sora','JetBrains Mono',monospace";
const DAYS  = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const FONT = "'Outfit','Plus Jakarta Sans',sans-serif";
const BAR_DATA = {
  labels: DAYS,
  datasets: [
    { label:"Approved", data:[72,85,91,78,89,60,45], backgroundColor:"rgba(16,185,129,.80)", hoverBackgroundColor:"#10B981", borderRadius:7, borderSkipped:false },
    { label:"Rejected",  data:[18,21,15,28,23,12, 9], backgroundColor:"rgba(244,63,94,.80)",  hoverBackgroundColor:"#F43F5E",  borderRadius:7, borderSkipped:false },
    { label:"Rework",    data:[30,25,40,33,37,22,18], backgroundColor:"rgba(139,92,246,.80)", hoverBackgroundColor:"#8B5CF6", borderRadius:7, borderSkipped:false },
  ],
};
const chartTooltip = { backgroundColor:"#0F172A", titleFont:{family:FONT,size:12}, bodyFont:{family:NUM,size:13}, padding:14, cornerRadius:10, boxWidth:10, boxHeight:10 };
const chartLegend  = { position:"top", labels:{ font:{family:FONT,size:12,weight:"600"}, color:"#64748B", boxWidth:10, boxHeight:10, usePointStyle:true, pointStyle:"rectRounded", padding:20 }};

const LINE_DATA = {
  labels:["W1","W2","W3","W4","W5","W6","W7","W8"],
  datasets:[
    { label:"Pass Rate %",  data:[68,72,69,75,78,74,80,83], borderColor:"#10B981", backgroundColor:"rgba(16,185,129,.10)", borderWidth:2.5, fill:true, tension:.42, pointRadius:5, pointBackgroundColor:"#fff", pointBorderColor:"#10B981", pointBorderWidth:2.5 },
    { label:"Rejection %",  data:[22,18,21,15,14,17,12,10], borderColor:"#F43F5E", backgroundColor:"rgba(244,63,94,.07)",  borderWidth:2.5, fill:true, tension:.42, pointRadius:5, pointBackgroundColor:"#fff", pointBorderColor:"#F43F5E", pointBorderWidth:2.5 },
  ],
};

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

const Charts = () => {
     const [tab, setTab] = useState("week");
  return (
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
  );
};

export default Charts;