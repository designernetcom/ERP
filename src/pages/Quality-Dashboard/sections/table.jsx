import React, { useState } from "react";
import { Link } from "react-router-dom";


const NUM  = "'Sora','JetBrains Mono',monospace";
const DAYS  = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const FONT = "'Outfit','Plus Jakarta Sans',sans-serif";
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




const Table = () => {
     const [tab, setTab] = useState("week");
  return (
        <div className="card" style={{ overflow:"hidden" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"20px 24px 16px", flexWrap:"wrap", gap:10, borderBottom:"1px solid #F1F5F9" }}>
                <div>
                  <div style={{ fontSize:15, fontWeight:800, color:"#0F172A", letterSpacing:"-0.3px" }}>Inspection Log</div>
                  <div style={{ fontSize:12, color:"#94A3B8", marginTop:3 }}>Latest shop floor activity</div>
                </div>
             


               <Link to="/InspectionManagement">
           <button className="btn-ghost" style={{ fontSize:12 }}>View All →</button>
             </Link>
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
  );
};

export default Table;