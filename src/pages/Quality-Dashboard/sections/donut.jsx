import React, { useState } from "react";

import {  Doughnut } from "react-chartjs-2";

const TOTAL = 291;
const NUM  = "'Sora','JetBrains Mono',monospace";

const FONT = "'Outfit','Plus Jakarta Sans',sans-serif";
const DONUT_DATA = {
  labels:["Approved","Rejected","Rework","Pending"],
  datasets:[{ data:[89,23,37,142], backgroundColor:["#10B981","#F43F5E","#8B5CF6","#F97316"], borderColor:"#fff", borderWidth:4, hoverOffset:8 }],
};
const chartTooltip = { backgroundColor:"#0F172A", titleFont:{family:FONT,size:12}, bodyFont:{family:NUM,size:13}, padding:14, cornerRadius:10, boxWidth:10, boxHeight:10 };


const DONUT_OPTS = {
  responsive:true, maintainAspectRatio:false, cutout:"72%",
  plugins:{ legend:{ position:"bottom", labels:{ font:{family:FONT,size:12,weight:"600"}, color:"#475569", boxWidth:10, boxHeight:10, usePointStyle:true, pointStyle:"rectRounded", padding:16 }}, tooltip:{ ...chartTooltip } },
};



const Donut = () => {
      const [tab, setTab] = useState("week");
       const [hovered, setHovered] = useState(null);
  const today = new Date().toLocaleDateString("en-IN",{ weekday:"long", year:"numeric", month:"long", day:"numeric" });
  return (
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
       
                   
                   </div>
  );
};

export default Donut;