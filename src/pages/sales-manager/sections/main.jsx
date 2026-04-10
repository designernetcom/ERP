import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════════════════════════ */
const kpiData = [
  { label: "Total Leads", value: 1284, prev: 1147, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`, accent: "#6C63FF", light: "#EEF0FF", spark: [820,910,870,980,1050,1100,1147,1200,1230,1284], unit: "" },
  { label: "Active Leads", value: 847, prev: 761, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`, accent: "#0EA5E9", light: "#E0F6FF", spark: [520,580,610,680,720,740,761,790,820,847], unit: "" },
  { label: "Inactive (3d+)", value: 219, prev: 254, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`, accent: "#F43F5E", light: "#FFF0F3", spark: [310,295,280,270,265,258,254,240,228,219], unit: "", down: true },
  { label: "Pending Approvals", value: 38, prev: 52, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>`, accent: "#F59E0B", light: "#FFFBEB", spark: [78,71,65,60,58,55,52,46,42,38], unit: "", down: true },
  { label: "Revenue MTD", value: 48.6, prev: 41.2, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`, accent: "#10B981", light: "#ECFDF5", spark: [28,31,33,35,37.5,39,41.2,43,46,48.6], unit: "L" },
  { label: "Conversion Rate", value: 24.3, prev: 19.8, icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>`, accent: "#8B5CF6", light: "#F5F3FF", spark: [14,15.5,17,18,19,19.8,21,22.1,23.5,24.3], unit: "%" },
];

const tabs = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "leads", label: "Lead Pipeline", icon: "◉", badge: 1284 },
  { id: "inactive", label: "Inactive", icon: "⚠", badge: 219 },
  { id: "approvals", label: "Approvals", icon: "✓", badge: 38 },
  { id: "performance", label: "Performance", icon: "↗" },
  { id: "pi", label: "PI Approvals", icon: "◐" },
  { id: "team", label: "Sales Team", icon: "⊞" },
];

const leadsData = [
  { id: "LD-0041", customer: "Ananya Mehta", company: "TechNova Pvt Ltd", phone: "+91 98201 34567", email: "ananya@technova.in", source: "Referral", assignedTo: "Ravi Kumar", date: "12 Apr 2025", lastAction: "2h ago", status: "Active", value: "₹4,20,000", score: 87 },
  { id: "LD-0042", customer: "Rohit Sharma", company: "BuildRight Corp", phone: "+91 87654 32100", email: "rohit@buildright.com", source: "Website", assignedTo: "Priya Singh", date: "10 Apr 2025", lastAction: "1d ago", status: "Contacted", value: "₹1,85,000", score: 62 },
  { id: "LD-0043", customer: "Sneha Iyer", company: "GreenLeaf Foods", phone: "+91 99881 12345", email: "sneha@greenleaf.in", source: "LinkedIn", assignedTo: "Arjun Nair", date: "08 Apr 2025", lastAction: "3d ago", status: "Inactive", value: "₹2,30,000", score: 34 },
  { id: "LD-0044", customer: "Dev Patel", company: "Horizon Logistics", phone: "+91 88001 22334", email: "dev@horizon.co", source: "Cold Call", assignedTo: "Meera Joshi", date: "06 Apr 2025", lastAction: "5h ago", status: "Qualified", value: "₹9,10,000", score: 91 },
  { id: "LD-0045", customer: "Kavya Reddy", company: "SkyBlue Infra", phone: "+91 77001 55678", email: "kavya@skyblue.in", source: "Event", assignedTo: "Ravi Kumar", date: "05 Apr 2025", lastAction: "30m ago", status: "Active", value: "₹6,75,000", score: 78 },
  { id: "LD-0046", customer: "Nikhil Gupta", company: "DataEdge Analytics", phone: "+91 96330 10987", email: "nikhil@dataedge.io", source: "Referral", assignedTo: "Priya Singh", date: "04 Apr 2025", lastAction: "2d ago", status: "Pending", value: "₹3,40,000", score: 55 },
  { id: "LD-0047", customer: "Ritika Sen", company: "PrimeWave Media", phone: "+91 91100 77654", email: "ritika@primewave.in", source: "Website", assignedTo: "Karan Mehta", date: "03 Apr 2025", lastAction: "4h ago", status: "Active", value: "₹1,10,000", score: 69 },
];

const inactiveLeads = [
  { lead: "LD-0023", customer: "Rahul Verma", executive: "Arjun Nair", avatar: "AN", assigned: "28 Mar 2025", lastAction: "29 Mar 2025", idle: 11, status: "Stale", value: "₹2,80,000" },
  { lead: "LD-0031", customer: "Nisha Kapoor", executive: "Meera Joshi", avatar: "MJ", assigned: "01 Apr 2025", lastAction: "02 Apr 2025", idle: 7, status: "At Risk", value: "₹5,40,000" },
  { lead: "LD-0037", customer: "Suresh Pillai", executive: "Ravi Kumar", avatar: "RK", assigned: "04 Apr 2025", lastAction: "05 Apr 2025", idle: 4, status: "Warning", value: "₹1,20,000" },
  { lead: "LD-0039", customer: "Pooja Malhotra", executive: "Priya Singh", avatar: "PS", assigned: "06 Apr 2025", lastAction: "06 Apr 2025", idle: 3, status: "Warning", value: "₹3,60,000" },
];

const pendingApprovals = [
  { id: "APR-101", customer: "TechNova Pvt Ltd", type: "Discount Approval", by: "Ravi Kumar", date: "11 Apr 2025", priority: "High", status: "Pending", amount: "₹42,000" },
  { id: "APR-102", customer: "Horizon Logistics", type: "Credit Extension", by: "Meera Joshi", date: "10 Apr 2025", priority: "Urgent", status: "Under Review", amount: "₹91,000" },
  { id: "APR-103", customer: "GreenLeaf Foods", type: "Price Override", by: "Arjun Nair", date: "09 Apr 2025", priority: "Medium", status: "Pending", amount: "₹23,000" },
  { id: "APR-104", customer: "SkyBlue Infra", type: "Contract Terms", by: "Priya Singh", date: "08 Apr 2025", priority: "Low", status: "Pending", amount: "₹67,500" },
  { id: "APR-105", customer: "DataEdge Analytics", type: "Discount Approval", by: "Ravi Kumar", date: "07 Apr 2025", priority: "High", status: "Escalated", amount: "₹34,000" },
];

const performanceBars = [
  { name: "Ravi Kumar", initials: "RK", count: 187, target: 200, won: 14, color: "#6C63FF", bg: "#EEF0FF" },
  { name: "Priya Singh", initials: "PS", count: 164, target: 200, won: 11, color: "#0EA5E9", bg: "#E0F6FF" },
  { name: "Arjun Nair", initials: "AN", count: 143, target: 200, won: 9, color: "#10B981", bg: "#ECFDF5" },
  { name: "Meera Joshi", initials: "MJ", count: 121, target: 200, won: 7, color: "#F59E0B", bg: "#FFFBEB" },
  { name: "Karan Mehta", initials: "KM", count: 98, target: 200, won: 4, color: "#F43F5E", bg: "#FFF0F3" },
  { name: "Divya Rao", initials: "DR", count: 74, target: 200, won: 2, color: "#8B5CF6", bg: "#F5F3FF" },
];

const monthlyData = [
  { month: "Oct", leads: 820, active: 520, revenue: 28.4 },
  { month: "Nov", leads: 910, active: 580, revenue: 31.2 },
  { month: "Dec", leads: 870, active: 560, revenue: 29.8 },
  { month: "Jan", leads: 980, active: 640, revenue: 35.1 },
  { month: "Feb", leads: 1050, active: 700, revenue: 38.5 },
  { month: "Mar", leads: 1147, active: 761, revenue: 41.2 },
  { month: "Apr", leads: 1284, active: 847, revenue: 48.6 },
];

const piApprovals = [
  { pi: "PI-2025-0041", client: "TechNova Pvt Ltd", executive: "Ravi Kumar", submitted: "09 Apr 2025", amount: "₹4,20,000", status: "Under Review" },
  { pi: "PI-2025-0039", client: "BuildRight Corp", executive: "Priya Singh", submitted: "07 Apr 2025", amount: "₹1,85,500", status: "Approved" },
  { pi: "PI-2025-0038", client: "Horizon Logistics", executive: "Meera Joshi", submitted: "06 Apr 2025", amount: "₹9,10,000", status: "Pending" },
  { pi: "PI-2025-0035", client: "GreenLeaf Foods", executive: "Arjun Nair", submitted: "04 Apr 2025", amount: "₹2,30,000", status: "Rejected" },
  { pi: "PI-2025-0033", client: "SkyBlue Infra", executive: "Karan Mehta", submitted: "03 Apr 2025", amount: "₹6,75,000", status: "Approved" },
];

const salesTeam = [
  { initials: "RK", name: "Ravi Kumar", role: "Senior Executive", email: "ravi.kumar@company.in", phone: "+91 98201 11234", active: true, stats: { active: 187, won: 14, quotes: 32, pipeline: 184 }, pipelineAmt: "₹18,40,000", color: "#6C63FF", bg: "#EEF0FF", joined: "Jan 2022", deals: [40,52,38,61,55,72,65] },
  { initials: "PS", name: "Priya Singh", role: "Senior Executive", email: "priya.singh@company.in", phone: "+91 87654 22345", active: true, stats: { active: 164, won: 11, quotes: 27, pipeline: 142 }, pipelineAmt: "₹14,20,000", color: "#0EA5E9", bg: "#E0F6FF", joined: "Mar 2022", deals: [35,42,38,50,46,58,55] },
  { initials: "AN", name: "Arjun Nair", role: "Executive", email: "arjun.nair@company.in", phone: "+91 99881 33456", active: true, stats: { active: 143, won: 9, quotes: 21, pipeline: 118 }, pipelineAmt: "₹11,80,000", color: "#10B981", bg: "#ECFDF5", joined: "Jun 2022", deals: [28,35,30,42,38,48,44] },
  { initials: "MJ", name: "Meera Joshi", role: "Executive", email: "meera.joshi@company.in", phone: "+91 88001 44567", active: true, stats: { active: 121, won: 7, quotes: 18, pipeline: 95 }, pipelineAmt: "₹9,50,000", color: "#F59E0B", bg: "#FFFBEB", joined: "Aug 2022", deals: [22,28,25,35,30,40,38] },
  { initials: "KM", name: "Karan Mehta", role: "Junior Executive", email: "karan.mehta@company.in", phone: "+91 77001 55678", active: false, stats: { active: 98, won: 4, quotes: 12, pipeline: 62 }, pipelineAmt: "₹6,20,000", color: "#F43F5E", bg: "#FFF0F3", joined: "Nov 2022", deals: [15,20,18,28,22,32,30] },
  { initials: "DR", name: "Divya Rao", role: "Junior Executive", email: "divya.rao@company.in", phone: "+91 96330 66789", active: true, stats: { active: 74, won: 2, quotes: 9, pipeline: 41 }, pipelineAmt: "₹4,10,000", color: "#8B5CF6", bg: "#F5F3FF", joined: "Jan 2023", deals: [10,14,12,20,16,26,22] },
];

/* ─── Sparkline ─── */
function Sparkline({ data, color, width = 100, height = 38 }) {
  const min = Math.min(...data), max = Math.max(...data), rng = max - min || 1;
  const pts = data.map((v, i) => [( i / (data.length - 1)) * width, height - ((v - min) / rng) * (height - 6) - 3]);
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const areaD = `${pathD} L${width},${height} L0,${height} Z`;
  const gid = color.replace("#", "sg");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gid})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3.5" fill={color} />
    </svg>
  );
}

/* ─── Mini Bar Chart ─── */
function MiniBar({ data, color }) {
  const max = Math.max(...data);
  return (
    <svg width="100%" height="34" viewBox={`0 0 ${data.length * 11} 34`} preserveAspectRatio="none">
      {data.map((v, i) => {
        const h = Math.max(3, (v / max) * 30);
        return <rect key={i} x={i * 11 + 1} y={34 - h} width="8" height={h} rx="3" fill={i === data.length - 1 ? color : `${color}55`} />;
      })}
    </svg>
  );
}

/* ─── Bar Chart ─── */
function BarChart({ data, animated }) {
  const [metric, setMetric] = useState("leads");
  const metrics = { leads: { key: "leads", label: "Total Leads", color: "#6C63FF" }, active: { key: "active", label: "Active Leads", color: "#0EA5E9" }, revenue: { key: "revenue", label: "Revenue (₹L)", color: "#10B981" } };
  const values = data.map(d => d[metric]);
  const maxV = Math.max(...values);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {Object.entries(metrics).map(([k, m]) => (
          <button key={k} onClick={() => setMetric(k)} style={{
            padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, border: "none", cursor: "pointer", transition: "all 0.22s",
            background: metric === k ? m.color : "#F8FAFC", color: metric === k ? "#fff" : "#64748B",
            boxShadow: metric === k ? `0 4px 12px ${m.color}44` : "none",
            fontFamily: "Poppins, sans-serif",
          }}>{m.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 170 }}>
        {data.map((d, i) => {
          const v = values[i];
          const pct = (v / maxV) * 100;
          const c = metrics[metric].color;
          const isLast = i === data.length - 1;
          return (
            <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: c, opacity: animated ? 1 : 0, transition: `opacity 0.4s ${i * 0.07}s` }}>
                {metric === "revenue" ? `${v}L` : v.toLocaleString()}
              </span>
              <div style={{ width: "100%", borderRadius: "10px 10px 0 0", position: "relative", overflow: "hidden",
                height: animated ? `${Math.max(pct, 3)}%` : "0%",
                background: isLast ? c : `${c}88`,
                transition: `height 0.75s cubic-bezier(.4,0,.2,1) ${i * 0.08}s`,
                boxShadow: isLast ? `0 -4px 16px ${c}55` : "none",
              }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(255,255,255,0.25) 0%,transparent 50%)", borderRadius: "10px 10px 0 0" }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: isLast ? c : "#94A3B8" }}>{d.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Donut Chart ─── */
function Donut({ segments, animated }) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  const r = 54, cx = 66, cy = 66, circ = 2 * Math.PI * r;
  let cum = 0;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
      <svg width="132" height="132" viewBox="0 0 132 132" style={{ flexShrink: 0 }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F5F9" strokeWidth="15" />
        {segments.map((seg, i) => {
          const pct = seg.value / total;
          const offset = cum; cum += pct;
          return (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={seg.color} strokeWidth="15"
              strokeDasharray={animated ? `${pct * circ} ${circ}` : `0 ${circ}`}
              transform={`rotate(${offset * 360 - 90} ${cx} ${cy})`}
              style={{ transition: `stroke-dasharray 0.9s cubic-bezier(.4,0,.2,1) ${i * 0.18}s` }}
              strokeLinecap="round" />
          );
        })}
        <text x={cx} y={cy - 7} textAnchor="middle" style={{ fontSize: 19, fontWeight: 800, fill: "#0F172A", fontFamily: "Poppins" }}>{total}</text>
        <text x={cx} y={cy + 10} textAnchor="middle" style={{ fontSize: 9, fill: "#94A3B8", fontFamily: "Poppins", fontWeight: 600, letterSpacing: 1 }}>TOTAL</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {segments.map((seg, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: seg.color, flexShrink: 0 }} />
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "#64748B", fontWeight: 500 }}>{seg.label}</p>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#0F172A" }}>{seg.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Status Badge ─── */
const statusMap = {
  Active:["#DCFCE7","#15803D"], Contacted:["#DBEAFE","#1D4ED8"], Inactive:["#FEE2E2","#B91C1C"],
  Qualified:["#EDE9FE","#6D28D9"], Pending:["#FEF9C3","#A16207"], Stale:["#FEE2E2","#B91C1C"],
  "At Risk":["#FFEDD5","#C2410C"], Warning:["#FEF9C3","#A16207"], High:["#FEE2E2","#B91C1C"],
  Urgent:["#6C63FF","#fff"], Medium:["#FEF9C3","#A16207"], Low:["#DCFCE7","#15803D"],
  Escalated:["#FEE2E2","#B91C1C"], "Under Review":["#DBEAFE","#1D4ED8"],
  Approved:["#DCFCE7","#15803D"], Rejected:["#FEE2E2","#B91C1C"],
  Referral:["#EDE9FE","#6D28D9"], Website:["#DBEAFE","#1D4ED8"],
  LinkedIn:["#E0F2FE","#0369A1"], "Cold Call":["#FFEDD5","#C2410C"], Event:["#DCFCE7","#15803D"],
};
function Badge({ label }) {
  const [bg, clr] = statusMap[label] || ["#F1F5F9","#475569"];
  return <span style={{ background: bg, color: clr, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", display: "inline-block", letterSpacing: "0.01em" }}>{label}</span>;
}

/* ─── Score Bar ─── */
function ScoreBar({ score }) {
  const c = score >= 75 ? "#10B981" : score >= 50 ? "#F59E0B" : "#F43F5E";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, background: "#F1F5F9", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: c, borderRadius: 10 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 800, color: c, minWidth: 26 }}>{score}</span>
    </div>
  );
}

/* ─── Shared styles ─── */
const F = "Poppins, system-ui, sans-serif";
const inp = { padding: "10px 14px", borderRadius: 12, border: "1.5px solid #E8EDF2", background: "#FAFBFC", fontSize: 13, fontFamily: F, outline: "none", color: "#334155" };
const sel = { ...inp, cursor: "pointer", minWidth: 140 };
const Btn = { padding: "10px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 7, border: "none", transition: "all 0.22s", fontFamily: F };
const Ch = { padding: "6px 14px", borderRadius: 9, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "none", transition: "all 0.18s", fontFamily: F };
const Td = { padding: "15px 14px", fontSize: 13, color: "#475569", verticalAlign: "middle" };

const avatarColors = [["#6C63FF","#EEF0FF"],["#0EA5E9","#E0F6FF"],["#10B981","#ECFDF5"],["#F59E0B","#FFFBEB"],["#F43F5E","#FFF0F3"],["#8B5CF6","#F5F3FF"]];

/* ════════════════════════════════════════════════════════════
   KPI CARD
════════════════════════════════════════════════════════════ */
function KpiCard({ item, idx }) {
  const pct = (((item.value - item.prev) / item.prev) * 100).toFixed(1);
  const up = item.down ? Number(pct) < 0 : Number(pct) > 0;
  return (
    <div className={`kpi-card kd${idx}`} style={{
      background: "#fff", borderRadius: 22, border: "1.5px solid #F0F4F8",
      padding: "22px 20px 18px", boxShadow: "0 4px 24px rgba(15,23,42,0.05)",
      position: "relative", overflow: "hidden", cursor: "default",
    }}>
      <div style={{ position: "absolute", top: -22, right: -22, width: 88, height: 88, borderRadius: "50%", background: item.light, opacity: 0.9, filter: "blur(22px)", pointerEvents: "none" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, position: "relative" }}>
        <div style={{ width: 46, height: 46, borderRadius: 15, background: item.light, display: "flex", alignItems: "center", justifyContent: "center", color: item.accent }}>
          <span style={{ width: 20, height: 20 }} dangerouslySetInnerHTML={{ __html: item.icon }} />
        </div>
        <span style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: up ? "#DCFCE7" : "#FEE2E2", color: up ? "#15803D" : "#B91C1C" }}>
          {up ? "▲" : "▼"} {Math.abs(pct)}%
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 10.5, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 3 }}>{item.label}</p>
      <p style={{ margin: "0 0 12px", fontSize: 28, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.03em", lineHeight: 1 }}>
        {item.unit === "L" ? "₹" : ""}{typeof item.value === "number" && item.value >= 1000 ? item.value.toLocaleString() : item.value}{item.unit === "%" ? "%" : item.unit === "L" ? "L" : ""}
      </p>
      <Sparkline data={item.spark} color={item.accent} />
      <p style={{ margin: "6px 0 0", fontSize: 11, color: "#94A3B8" }}>vs prev: <strong style={{ color: "#64748B" }}>{item.prev}{item.unit === "%" ? "%" : ""}</strong></p>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   OVERVIEW TAB
════════════════════════════════════════════════════════════ */
function OverviewTab() {
  const [anim, setAnim] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnim(true), 200); return () => clearTimeout(t); }, []);

  const donutSegs = [
    { label: "Active", value: 847, color: "#6C63FF" },
    { label: "Contacted", value: 218, color: "#0EA5E9" },
    { label: "Inactive", value: 219, color: "#F43F5E" },
  ];
  const funnel = [
    { label: "Total Leads", value: 1284, pct: 100, color: "#6C63FF" },
    { label: "Contacted", value: 980, pct: 76.3, color: "#0EA5E9" },
    { label: "Qualified", value: 620, pct: 48.3, color: "#10B981" },
    { label: "Proposal Sent", value: 320, pct: 24.9, color: "#F59E0B" },
    { label: "Negotiation", value: 110, pct: 8.6, color: "#8B5CF6" },
    { label: "Won", value: 47, pct: 3.7, color: "#F43F5E" },
  ];
  const activities = [
    { exec: "Ravi Kumar", action: "Closed deal with TechNova Pvt Ltd", time: "2m ago", icon: "🏆", initials: "RK", color: "#6C63FF", bg: "#EEF0FF" },
    { exec: "Priya Singh", action: "Follow-up call with BuildRight Corp", time: "18m ago", icon: "📞", initials: "PS", color: "#0EA5E9", bg: "#E0F6FF" },
    { exec: "Arjun Nair", action: "New lead added: SkyGreen Corp", time: "42m ago", icon: "✨", initials: "AN", color: "#10B981", bg: "#ECFDF5" },
    { exec: "Meera Joshi", action: "Proposal sent to Horizon Logistics", time: "1h ago", icon: "📄", initials: "MJ", color: "#F59E0B", bg: "#FFFBEB" },
    { exec: "Karan Mehta", action: "Demo scheduled with DataEdge", time: "2h ago", icon: "📅", initials: "KM", color: "#8B5CF6", bg: "#F5F3FF" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="ov-row" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20 }}>
        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <div><p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Performance Trend</p><p style={{ margin: "2px 0 0", fontSize: 12, color: "#94A3B8" }}>Last 7 months overview</p></div>
            <span style={{ fontSize: 11, color: "#10B981", fontWeight: 700, background: "#ECFDF5", padding: "5px 12px", borderRadius: 20 }}>▲ 17.9% MoM</span>
          </div>
          <BarChart data={monthlyData} animated={anim} />
        </div>
        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Lead Distribution</p>
          <p style={{ margin: "0 0 20px", fontSize: 12, color: "#94A3B8" }}>Current status breakdown</p>
          <Donut segments={donutSegs} animated={anim} />
          <div style={{ marginTop: 18, background: "#F8FAFC", borderRadius: 14, padding: "12px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#64748B", fontWeight: 500 }}>Conversion Rate</span>
              <span style={{ fontSize: 15, fontWeight: 800, color: "#10B981" }}>24.3%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ov-row" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Sales Funnel</p>
          <p style={{ margin: "0 0 22px", fontSize: 12, color: "#94A3B8" }}>Pipeline stage progression</p>
          {funnel.map((s, i) => (
            <div key={s.label} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#334155" }}>{s.label}</span>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600 }}>{s.pct}%</span>
                  <span style={{ fontSize: 14, fontWeight: 800, color: s.color }}>{s.value}</span>
                </div>
              </div>
              <div style={{ height: 9, background: "#F1F5F9", borderRadius: 20, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 20, width: anim ? `${s.pct}%` : "0%", background: `linear-gradient(90deg,${s.color}88,${s.color})`, transition: `width 0.8s cubic-bezier(.4,0,.2,1) ${i * 0.1}s` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Live Activity</p>
          <p style={{ margin: "0 0 16px", fontSize: 12, color: "#94A3B8" }}>Recent team actions</p>
          {activities.map((a, i) => (
            <div key={i} className="act-row" style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: i < activities.length - 1 ? "1px solid #F8FAFC" : "none", transition: "background 0.18s", borderRadius: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: a.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: a.color, flexShrink: 0 }}>{a.initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{a.exec}</p>
                <p style={{ margin: "2px 0 0", fontSize: 11.5, color: "#64748B" }}>{a.action}</p>
              </div>
              <span style={{ fontSize: 10, color: "#94A3B8", whiteSpace: "nowrap", marginTop: 2 }}>{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   LEAD PIPELINE TAB
════════════════════════════════════════════════════════════ */
function LeadPipelineTab() {
  const [search, setSearch] = useState("");
  const filtered = leadsData.filter(l => l.customer.toLowerCase().includes(search.toLowerCase()) || l.id.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div className="filter-row" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8", fontSize: 15 }}>⌕</span>
          <input type="text" placeholder="Search leads..." value={search} onChange={e => setSearch(e.target.value)} style={{ ...inp, width: "100%", paddingLeft: 34, boxSizing: "border-box" }} />
        </div>
        <select style={sel}><option>All Status</option><option>Active</option><option>Inactive</option><option>Contacted</option><option>Qualified</option><option>Pending</option></select>
        <select style={sel}><option>All Executives</option>{performanceBars.map(e => <option key={e.name}>{e.name}</option>)}</select>
        <select style={sel}><option>All Sources</option><option>Referral</option><option>Website</option><option>LinkedIn</option><option>Cold Call</option><option>Event</option></select>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#6C63FF", background: "#EEF0FF", padding: "10px 16px", borderRadius: 12, whiteSpace: "nowrap" }}>{filtered.length} leads</span>
      </div>
      <div className="tbl-wrap desktop-only" style={{ overflowX: "auto", borderRadius: 16, border: "1.5px solid #F0F4F8" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 940 }}>
          <thead>
            <tr style={{ background: "#FAFBFC" }}>
              {["Lead ID","Customer","Contact","Source","Assigned To","Date","Score","Last Action","Status","Actions"].map(h => (
                <th key={h} style={{ padding: "13px 14px", textAlign: "left", fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap", borderBottom: "1.5px solid #F0F4F8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((l, i) => {
              const [ac, bg] = avatarColors[i % 6];
              return (
                <tr key={l.id} className="trow" style={{ borderBottom: "1px solid #F8FAFC" }}>
                  <td style={Td}><span style={{ fontFamily: "monospace", fontSize: 11.5, color: "#6C63FF", fontWeight: 700, background: "#EEF0FF", padding: "3px 8px", borderRadius: 7 }}>{l.id}</span></td>
                  <td style={Td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 11, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: ac, flexShrink: 0 }}>
                        {l.customer.split(" ").map(n => n[0]).join("").slice(0,2)}
                      </div>
                      <div><p style={{ margin: 0, fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{l.customer}</p><p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>{l.company}</p></div>
                    </div>
                  </td>
                  <td style={Td}><p style={{ margin: 0, fontSize: 12, color: "#475569" }}>{l.phone}</p><p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>{l.email}</p></td>
                  <td style={Td}><Badge label={l.source} /></td>
                  <td style={{ ...Td, fontWeight: 600, fontSize: 13, color: "#334155" }}>{l.assignedTo}</td>
                  <td style={{ ...Td, fontSize: 12, color: "#64748B", whiteSpace: "nowrap" }}>{l.date}</td>
                  <td style={{ ...Td, minWidth: 100 }}><ScoreBar score={l.score} /></td>
                  <td style={{ ...Td, fontSize: 12, color: "#94A3B8", whiteSpace: "nowrap" }}>{l.lastAction}</td>
                  <td style={Td}><Badge label={l.status} /></td>
                  <td style={Td}>
                    <div style={{ display: "flex", gap: 5 }}>
                      {[["✏","#EEF0FF","#6C63FF","Edit"],["👁","#E0F6FF","#0EA5E9","View"],["↗","#ECFDF5","#10B981","Assign"]].map(([ic,bg2,c,lbl]) => (
                        <button key={lbl} title={lbl} style={{ width: 30, height: 30, borderRadius: 8, border: "none", background: bg2, color: c, cursor: "pointer", fontSize: 13, transition: "all 0.18s", display: "flex", alignItems: "center", justifyContent: "center" }}>{ic}</button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mobile-cards">
        {filtered.map((l, i) => {
          const [ac, bg] = avatarColors[i % 6];
          return (
            <div key={l.id} className="mob-card" style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "18px", marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 13, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: ac, flexShrink: 0 }}>{l.customer.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                  <div><span style={{ fontFamily: "monospace", fontSize: 10, color: "#6C63FF", fontWeight: 700 }}>{l.id}</span><p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#0F172A" }}>{l.customer}</p><p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>{l.company}</p></div>
                </div>
                <Badge label={l.status} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                {[["Assigned",l.assignedTo,ac],["Value",l.value,"#0F172A"],["Source",null,null,"badge"],["Last",l.lastAction,"#64748B"]].map(([lbl,val,c,type],j) => (
                  <div key={j} style={{ background: "#F8FAFC", borderRadius: 10, padding: "8px 12px" }}>
                    <p style={{ margin: 0, fontSize: 9, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</p>
                    {type === "badge" ? <Badge label={l.source} /> : <p style={{ margin: "2px 0 0", fontSize: 12, fontWeight: 600, color: c }}>{val}</p>}
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 12 }}><p style={{ margin: "0 0 4px", fontSize: 10, color: "#94A3B8", fontWeight: 700 }}>LEAD SCORE</p><ScoreBar score={l.score} /></div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ ...Ch, flex: 1, background: "#EEF0FF", color: "#6C63FF" }}>✏ Edit</button>
                <button style={{ ...Ch, flex: 1, background: "#E0F6FF", color: "#0EA5E9" }}>👁 View</button>
                <button style={{ ...Ch, flex: 1, background: "#ECFDF5", color: "#10B981" }}>↗ Assign</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   INACTIVE LEADS TAB
════════════════════════════════════════════════════════════ */
function InactiveTab() {
  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 20, padding: "14px 18px", background: "#FFF8F0", borderRadius: 14, border: "1.5px solid #FED7AA", alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontSize: 22 }}>⚠️</span>
        <p style={{ margin: 0, fontSize: 13, color: "#92400E", fontWeight: 500, flex: 1 }}><strong>{inactiveLeads.length} leads</strong> with no activity for 3+ days. Immediate action recommended.</p>
        <button style={{ ...Btn, background: "#F59E0B", color: "#fff", padding: "8px 16px", boxShadow: "0 4px 12px rgba(245,158,11,0.3)" }}>⟳ Refresh</button>
      </div>
      <div className="tbl-wrap desktop-only" style={{ overflowX: "auto", borderRadius: 16, border: "1.5px solid #F0F4F8" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 780 }}>
          <thead>
            <tr style={{ background: "#FAFBFC" }}>
              {["Lead","Customer","Executive","Assigned","Last Action","Days Idle","Value","Status","Actions"].map(h => (
                <th key={h} style={{ padding: "13px 14px", textAlign: "left", fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap", borderBottom: "1.5px solid #F0F4F8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {inactiveLeads.map(l => (
              <tr key={l.lead} className="trow" style={{ borderBottom: "1px solid #F8FAFC" }}>
                <td style={Td}><span style={{ fontFamily: "monospace", fontSize: 11.5, color: "#6C63FF", fontWeight: 700, background: "#EEF0FF", padding: "3px 8px", borderRadius: 7 }}>{l.lead}</span></td>
                <td style={{ ...Td, fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{l.customer}</td>
                <td style={Td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 9, background: "#EEF0FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#6C63FF" }}>{l.avatar}</div>
                    <span style={{ fontSize: 13, color: "#334155", fontWeight: 600 }}>{l.executive}</span>
                  </div>
                </td>
                <td style={{ ...Td, fontSize: 12, color: "#64748B" }}>{l.assigned}</td>
                <td style={{ ...Td, fontSize: 12, color: "#64748B" }}>{l.lastAction}</td>
                <td style={Td}>
                  <span style={{ background: l.idle >= 7 ? "#FEE2E2" : l.idle >= 5 ? "#FFEDD5" : "#FEF9C3", color: l.idle >= 7 ? "#B91C1C" : l.idle >= 5 ? "#C2410C" : "#A16207", padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 800, display: "inline-flex", alignItems: "center", gap: 5 }}>🕐 {l.idle}d</span>
                </td>
                <td style={{ ...Td, fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{l.value}</td>
                <td style={Td}><Badge label={l.status} /></td>
                <td style={Td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ ...Ch, background: "#EDE9FE", color: "#6D28D9" }}>↗ Reassign</button>
                    <button style={{ ...Ch, background: "#FEE2E2", color: "#B91C1C" }}>← Take Back</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mobile-cards">
        {inactiveLeads.map(l => (
          <div key={l.lead} style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "18px", marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div><span style={{ fontFamily: "monospace", fontSize: 10, color: "#6C63FF", fontWeight: 700 }}>{l.lead}</span><p style={{ margin: "2px 0 0", fontWeight: 700, fontSize: 15, color: "#0F172A" }}>{l.customer}</p><p style={{ margin: 0, fontSize: 12, color: "#64748B" }}>Executive: {l.executive}</p></div>
              <span style={{ background: l.idle >= 7 ? "#FEE2E2" : "#FFEDD5", color: l.idle >= 7 ? "#B91C1C" : "#C2410C", padding: "5px 12px", borderRadius: 20, fontSize: 16, fontWeight: 800, alignSelf: "flex-start" }}>{l.idle}d</span>
            </div>
            <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#0F172A" }}>{l.value}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...Ch, flex: 1, background: "#EDE9FE", color: "#6D28D9" }}>↗ Reassign</button>
              <button style={{ ...Ch, flex: 1, background: "#FEE2E2", color: "#B91C1C" }}>← Take Back</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   APPROVALS TAB
════════════════════════════════════════════════════════════ */
function ApprovalsTab() {
  return (
    <div>
      <div className="filter-row" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8", fontSize: 15 }}>⌕</span>
          <input type="text" placeholder="Search approvals..." style={{ ...inp, width: "100%", paddingLeft: 34, boxSizing: "border-box" }} />
        </div>
        <select style={sel}><option>All Priority</option><option>Urgent</option><option>High</option><option>Medium</option><option>Low</option></select>
        <select style={sel}><option>All Status</option><option>Pending</option><option>Under Review</option><option>Escalated</option></select>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#F43F5E", background: "#FFF0F3", padding: "10px 16px", borderRadius: 12, whiteSpace: "nowrap" }}>{pendingApprovals.length} pending</span>
      </div>
      <div className="tbl-wrap desktop-only" style={{ overflowX: "auto", borderRadius: 16, border: "1.5px solid #F0F4F8" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 880 }}>
          <thead>
            <tr style={{ background: "#FAFBFC" }}>
              {["ID","Customer","Request Type","Requested By","Date","Amount","Priority","Status","Actions"].map(h => (
                <th key={h} style={{ padding: "13px 14px", textAlign: "left", fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap", borderBottom: "1.5px solid #F0F4F8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pendingApprovals.map(a => (
              <tr key={a.id} className="trow" style={{ borderBottom: "1px solid #F8FAFC" }}>
                <td style={Td}><span style={{ fontFamily: "monospace", fontSize: 11.5, color: "#6C63FF", fontWeight: 700, background: "#EEF0FF", padding: "3px 8px", borderRadius: 7 }}>{a.id}</span></td>
                <td style={{ ...Td, fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{a.customer}</td>
                <td style={{ ...Td, fontSize: 13, color: "#475569" }}>{a.type}</td>
                <td style={{ ...Td, fontSize: 13, fontWeight: 600, color: "#334155" }}>{a.by}</td>
                <td style={{ ...Td, fontSize: 12, color: "#64748B", whiteSpace: "nowrap" }}>{a.date}</td>
                <td style={{ ...Td, fontSize: 14, fontWeight: 800, color: "#0F172A" }}>{a.amount}</td>
                <td style={Td}><Badge label={a.priority} /></td>
                <td style={Td}><Badge label={a.status} /></td>
                <td style={Td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ ...Ch, background: "#F8FAFC", color: "#64748B" }}>👁 View</button>
                    <button style={{ ...Ch, background: "#DCFCE7", color: "#15803D" }}>✓ Approve</button>
                    <button style={{ ...Ch, background: "#FEE2E2", color: "#B91C1C" }}>✕ Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mobile-cards">
        {pendingApprovals.map(a => (
          <div key={a.id} style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "18px", marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div><span style={{ fontFamily: "monospace", fontSize: 10, color: "#6C63FF", fontWeight: 700 }}>{a.id}</span><p style={{ margin: "2px 0 0", fontWeight: 700, fontSize: 14, color: "#0F172A" }}>{a.customer}</p><p style={{ margin: 0, fontSize: 12, color: "#64748B" }}>{a.type}</p></div>
              <Badge label={a.priority} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#64748B" }}>By {a.by} · {a.date}</span>
              <span style={{ fontSize: 15, fontWeight: 800, color: "#0F172A" }}>{a.amount}</span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...Ch, flex: 1, background: "#DCFCE7", color: "#15803D" }}>✓ Approve</button>
              <button style={{ ...Ch, flex: 1, background: "#FEE2E2", color: "#B91C1C" }}>✕ Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   PERFORMANCE TAB
════════════════════════════════════════════════════════════ */
function PerformanceTab() {
  const [anim, setAnim] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnim(true), 120); return () => clearTimeout(t); }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="ov-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Active Leads per Executive</p>
          <p style={{ margin: "0 0 22px", fontSize: 12, color: "#94A3B8" }}>Target: 200 active leads · Dashed = target</p>
          {performanceBars.map((e, i) => (
            <div key={e.name} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: e.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: e.color }}>{e.initials}</div>
                  <div><p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#334155" }}>{e.name}</p><p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>Won: <strong style={{ color: "#10B981" }}>{e.won}</strong></p></div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ margin: 0, fontSize: 17, fontWeight: 800, color: e.color }}>{e.count}</p>
                  <p style={{ margin: 0, fontSize: 10, color: "#94A3B8" }}>{Math.round((e.count / e.target) * 100)}% of target</p>
                </div>
              </div>
              <div style={{ height: 11, background: "#F1F5F9", borderRadius: 20, overflow: "hidden", position: "relative" }}>
                <div style={{ height: "100%", borderRadius: 20, width: anim ? `${(e.count / e.target) * 100}%` : "0%", background: `linear-gradient(90deg,${e.color}77,${e.color})`, transition: `width 0.9s cubic-bezier(.4,0,.2,1) ${i * 0.11}s` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F0F4F8", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
          <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Won vs Active Ratio</p>
          <p style={{ margin: "0 0 22px", fontSize: 12, color: "#94A3B8" }}>Conversion efficiency this month</p>
          {performanceBars.map((e, i) => {
            const ratio = ((e.won / e.count) * 100).toFixed(1);
            return (
              <div key={e.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#334155", minWidth: 80 }}>{e.initials} {e.name.split(" ")[0]}</span>
                <div style={{ flex: 1, height: 30, background: "#F8FAFC", borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ height: "100%", borderRadius: 10, width: anim ? `${ratio * 10}%` : "0%", background: `linear-gradient(90deg,${e.color}66,${e.color})`, transition: `width 0.85s cubic-bezier(.4,0,.2,1) ${i * 0.1}s`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {parseFloat(ratio) > 2 && <span style={{ fontSize: 10, fontWeight: 800, color: "#fff" }}>{ratio}%</span>}
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 800, color: e.color, minWidth: 40, textAlign: "right" }}>{ratio}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <p style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0F172A" }}>Executive Leaderboard</p>
        <div className="lb-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {performanceBars.map((e, i) => (
            <div key={e.name} className="lb-card" style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "20px", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", transition: "all 0.28s cubic-bezier(.4,0,.2,1)", position: "relative", overflow: "hidden" }}>
              {i < 3 && <div style={{ position: "absolute", top: 14, right: 16, fontSize: 20 }}>{["🥇","🥈","🥉"][i]}</div>}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: e.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: e.color }}>{e.initials}</div>
                <div><p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#0F172A" }}>{e.name}</p><p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>Rank #{i + 1}</p></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ background: e.bg, borderRadius: 12, padding: "10px 12px" }}><p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: e.color }}>{e.count}</p><p style={{ margin: 0, fontSize: 9, fontWeight: 700, color: e.color, opacity: 0.75, textTransform: "uppercase" }}>Active</p></div>
                <div style={{ background: "#ECFDF5", borderRadius: 12, padding: "10px 12px" }}><p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#10B981" }}>{e.won}</p><p style={{ margin: 0, fontSize: 9, fontWeight: 700, color: "#10B981", opacity: 0.75, textTransform: "uppercase" }}>Won/Mo</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   PI APPROVALS TAB
════════════════════════════════════════════════════════════ */
function PITab() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }} className="pi-stats">
        {[["Submitted","5","#6C63FF","#EEF0FF"],["Approved","2","#10B981","#ECFDF5"],["Pending/Review","2","#F59E0B","#FFFBEB"]].map(([l,v,c,bg]) => (
          <div key={l} style={{ background: "#fff", borderRadius: 16, border: "1.5px solid #F0F4F8", padding: "18px 20px", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <p style={{ margin: 0, fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>{l}</p>
            <p style={{ margin: "6px 0 0", fontSize: 28, fontWeight: 800, color: c }}>{v}</p>
          </div>
        ))}
      </div>
      <div className="filter-row" style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 160 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94A3B8", fontSize: 15 }}>⌕</span>
          <input type="text" placeholder="Search PI or client..." style={{ ...inp, width: "100%", paddingLeft: 34, boxSizing: "border-box" }} />
        </div>
        <select style={sel}><option>All Status</option><option>Approved</option><option>Pending</option><option>Under Review</option><option>Rejected</option></select>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#10B981", background: "#ECFDF5", padding: "10px 16px", borderRadius: 12 }}>Total: ₹24,21,500</span>
      </div>
      <div className="tbl-wrap desktop-only" style={{ overflowX: "auto", borderRadius: 16, border: "1.5px solid #F0F4F8" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
          <thead>
            <tr style={{ background: "#FAFBFC" }}>
              {["PI Number","Client","Executive","Submitted","Amount","Status","Actions"].map(h => (
                <th key={h} style={{ padding: "13px 14px", textAlign: "left", fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap", borderBottom: "1.5px solid #F0F4F8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {piApprovals.map(p => (
              <tr key={p.pi} className="trow" style={{ borderBottom: "1px solid #F8FAFC" }}>
                <td style={Td}><span style={{ fontFamily: "monospace", fontSize: 11.5, color: "#6C63FF", fontWeight: 700, background: "#EEF0FF", padding: "3px 8px", borderRadius: 7 }}>{p.pi}</span></td>
                <td style={{ ...Td, fontWeight: 700, fontSize: 13, color: "#0F172A" }}>{p.client}</td>
                <td style={{ ...Td, fontSize: 13, color: "#475569" }}>{p.executive}</td>
                <td style={{ ...Td, fontSize: 12, color: "#64748B", whiteSpace: "nowrap" }}>{p.submitted}</td>
                <td style={{ ...Td, fontSize: 14, fontWeight: 800, color: "#0F172A" }}>{p.amount}</td>
                <td style={Td}><Badge label={p.status} /></td>
                <td style={Td}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ ...Ch, background: "#F8FAFC", color: "#64748B" }}>👁 View</button>
                    {(p.status === "Pending" || p.status === "Under Review") && <><button style={{ ...Ch, background: "#DCFCE7", color: "#15803D" }}>✓ Approve</button><button style={{ ...Ch, background: "#FEE2E2", color: "#B91C1C" }}>✕ Reject</button></>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mobile-cards">
        {piApprovals.map(p => (
          <div key={p.pi} style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "18px", marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div><span style={{ fontFamily: "monospace", fontSize: 10, color: "#6C63FF", fontWeight: 700 }}>{p.pi}</span><p style={{ margin: "2px 0 0", fontWeight: 700, fontSize: 14, color: "#0F172A" }}>{p.client}</p></div>
              <Badge label={p.status} />
            </div>
            <p style={{ margin: "0 0 10px", fontSize: 16, fontWeight: 800, color: "#0F172A" }}>{p.amount}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...Ch, flex: 1, background: "#F8FAFC", color: "#64748B" }}>👁 View</button>
              {(p.status === "Pending" || p.status === "Under Review") && <button style={{ ...Ch, flex: 1, background: "#DCFCE7", color: "#15803D" }}>✓ Approve</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   SALES TEAM TAB
════════════════════════════════════════════════════════════ */
function SalesTeamTab() {
  const stats = [
    { label: "Total Execs", value: "12", color: "#6C63FF", bg: "#EEF0FF", icon: "👥" },
    { label: "Active", value: "10", color: "#10B981", bg: "#ECFDF5", icon: "✅" },
    { label: "Total Leads", value: "1,284", color: "#0EA5E9", bg: "#E0F6FF", icon: "◉" },
    { label: "Won This Month", value: "47", color: "#F59E0B", bg: "#FFFBEB", icon: "🏆" },
  ];
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div><p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#0F172A" }}>Sales Team</p><p style={{ margin: 0, fontSize: 12, color: "#94A3B8" }}>Full executive profiles and performance</p></div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...Btn, background: "#fff", border: "1.5px solid #E8EDF2", color: "#475569" }}>⟳ Refresh</button>
          <button style={{ ...Btn, background: "#6C63FF", color: "#fff", boxShadow: "0 4px 16px rgba(108,99,255,0.28)" }}>＋ Add Executive</button>
        </div>
      </div>
      <div className="team-stat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #F0F4F8", padding: "18px 20px", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", gap: 14, transition: "all 0.28s cubic-bezier(.4,0,.2,1)" }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{s.icon}</div>
            <div><p style={{ margin: 0, fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>{s.label}</p><p style={{ margin: "4px 0 0", fontSize: 24, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</p></div>
          </div>
        ))}
      </div>
      <div className="exec-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
        {salesTeam.map(e => <ExecCard key={e.name} e={e} />)}
      </div>
    </div>
  );
}

function ExecCard({ e }) {
  return (
    <div className="exec-card" style={{ background: "#fff", borderRadius: 22, border: "1.5px solid #F0F4F8", overflow: "hidden", boxShadow: "0 6px 28px rgba(0,0,0,0.05)", transition: "all 0.32s cubic-bezier(.4,0,.2,1)", position: "relative" }}>
      <div style={{ height: 5, background: `linear-gradient(90deg,${e.color}55,${e.color})` }} />
      <div style={{ padding: "20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: `linear-gradient(135deg,${e.bg},${e.color}22)`, border: `2.5px solid ${e.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: e.color, flexShrink: 0 }}>{e.initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#0F172A" }}>{e.name}</p>
              <span style={{ padding: "2px 9px", borderRadius: 20, fontSize: 10, fontWeight: 700, background: e.active ? "#DCFCE7" : "#FEE2E2", color: e.active ? "#15803D" : "#B91C1C" }}>{e.active ? "● Active" : "● Inactive"}</span>
            </div>
            <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94A3B8" }}>{e.role}</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3, marginBottom: 14 }}>
          <p style={{ margin: 0, fontSize: 12, color: "#64748B", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>✉ {e.email}</p>
          <p style={{ margin: 0, fontSize: 12, color: "#64748B" }}>📞 {e.phone}</p>
          <p style={{ margin: 0, fontSize: 11, color: "#94A3B8" }}>📅 Joined {e.joined}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
          {[["Active",e.stats.active,e.color,e.bg],["Won/Mo",e.stats.won,"#10B981","#ECFDF5"],["Quotes",e.stats.quotes,"#0EA5E9","#E0F6FF"]].map(([lbl,val,c,bg]) => (
            <div key={lbl} style={{ background: bg, borderRadius: 12, padding: "10px 6px", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: 19, fontWeight: 800, color: c }}>{val}</p>
              <p style={{ margin: 0, fontSize: 9, fontWeight: 700, color: c, opacity: 0.75, textTransform: "uppercase", letterSpacing: "0.04em" }}>{lbl}</p>
            </div>
          ))}
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase" }}>Deal Trend (7mo)</span>
          </div>
          <MiniBar data={e.deals} color={e.color} />
        </div>
        <div style={{ background: `linear-gradient(135deg,${e.bg},#F8FAFC)`, borderRadius: 14, padding: "12px 16px", border: `1px solid ${e.color}22`, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div><p style={{ margin: 0, fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Pipeline</p><p style={{ margin: "3px 0 0", fontSize: 18, fontWeight: 800, color: "#0F172A" }}>{e.pipelineAmt}</p></div>
          <div style={{ textAlign: "right" }}><p style={{ margin: 0, fontSize: 10, color: "#94A3B8", fontWeight: 700 }}>Open Deals</p><p style={{ margin: "3px 0 0", fontSize: 16, fontWeight: 800, color: e.color }}>{e.stats.pipeline}</p></div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ ...Ch, flex: 1, background: e.bg, color: e.color, fontWeight: 700 }}>View Profile</button>
          <button style={{ ...Ch, flex: 1, background: "#F8FAFC", color: "#64748B" }}>Assign Lead</button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════════════════════ */
export default function SalesManagerDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Trigger KPI card entrance
  useEffect(() => {
    if (!mounted) return;
    kpiData.forEach((_, i) => {
      setTimeout(() => {
        const el = document.querySelector(`.kd${i}`);
        if (el) el.classList.add("in");
      }, 80 + i * 75);
    });
  }, [mounted]);

  const content = {
    overview: <OverviewTab />,
    leads: <LeadPipelineTab />,
    inactive: <InactiveTab />,
    approvals: <ApprovalsTab />,
    performance: <PerformanceTab />,
    pi: <PITab />,
    team: <SalesTeamTab />,
  };

  return (
    <div style={{ background: "#F3F6FB", minHeight: "100vh", padding: "28px 10px 40px", fontFamily: "'Poppins', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }

        /* KPI entrance */
        .kpi-card { opacity: 0; transform: translateY(24px) scale(0.97); transition: none; }
        .kpi-card.in { opacity: 1; transform: translateY(0) scale(1); }
        .kd0.in { transition: opacity 0.55s ease 0.05s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.05s; }
        .kd1.in { transition: opacity 0.55s ease 0.13s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.13s; }
        .kd2.in { transition: opacity 0.55s ease 0.21s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.21s; }
        .kd3.in { transition: opacity 0.55s ease 0.29s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.29s; }
        .kd4.in { transition: opacity 0.55s ease 0.37s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.37s; }
        .kd5.in { transition: opacity 0.55s ease 0.45s, transform 0.55s cubic-bezier(.34,1.56,.64,1) 0.45s; }

        /* KPI hover */
        .kpi-card:hover { transform: translateY(-7px) scale(1.02) !important; box-shadow: 0 18px 52px rgba(108,99,255,0.14) !important; border-color: #DDD6FE !important; }

        /* Table row hover */
        .trow { transition: background 0.16s; }
        .trow:hover { background: #F8FAFC !important; }
        .trow:hover td:first-child { border-left: 3px solid #6C63FF; padding-left: 11px; }

        /* Card hovers */
        .exec-card:hover { transform: translateY(-7px) !important; box-shadow: 0 22px 60px rgba(108,99,255,0.15) !important; border-color: #DDD6FE !important; }
        .lb-card:hover { transform: translateY(-4px) !important; box-shadow: 0 14px 40px rgba(0,0,0,0.1) !important; }
        .stat-card:hover { transform: translateY(-3px) !important; box-shadow: 0 12px 30px rgba(108,99,255,0.12) !important; }
        .mob-card { transition: all 0.24s; }
        .mob-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(108,99,255,0.12) !important; }
        .act-row:hover { background: #F8FAFC; padding-left: 8px; padding-right: 8px; }

        /* Tab transitions */
        .tab-panel { animation: panelIn 0.3s cubic-bezier(.4,0,.2,1); }
        @keyframes panelIn { from { opacity:0; transform: translateY(12px); } to { opacity:1; transform: translateY(0); } }

        /* Tab button hover */
        .tab-btn:hover { background: #EEF0FF !important; color: #6C63FF !important; }

        /* Inputs */
        input:focus, select:focus { border-color: #A5B4FC !important; box-shadow: 0 0 0 3px rgba(165,180,252,0.22) !important; outline: none; }
        button:active { transform: scale(0.96) !important; }

        /* Responsive */
        .mobile-cards { display: none; }
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-cards { display: block !important; }
          .kpi-grid { grid-template-columns: 1fr 1fr !important; }
          .ov-row { grid-template-columns: 1fr !important; }
          .exec-grid { grid-template-columns: 1fr !important; }
          .team-stat-grid { grid-template-columns: 1fr 1fr !important; }
          .lb-grid { grid-template-columns: 1fr 1fr !important; }
          .pi-stats { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .kpi-grid { grid-template-columns: 1fr !important; }
          .team-stat-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 769px) and (max-width: 1140px) {
          .kpi-grid { grid-template-columns: repeat(3,1fr) !important; }
          .exec-grid { grid-template-columns: 1fr 1fr !important; }
          .ov-row { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ─── Page Header ─── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap", gap: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
            <span style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600 }}>Sales</span>
            <span style={{ color: "#CBD5E1", fontSize: 14 }}>›</span>
            <span style={{ fontSize: 11, color: "#6C63FF", fontWeight: 700 }}>Sales Manager Dashboard</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 27, fontWeight: 800, color: "#0F172A", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
            Sales Manager
            <span style={{ marginLeft: 10, fontSize: 12, fontWeight: 700, color: "#10B981", background: "#ECFDF5", padding: "4px 11px", borderRadius: 20, verticalAlign: "middle", letterSpacing: "0.02em" }}>● Live</span>
          </h1>
          <p style={{ margin: "5px 0 0", fontSize: 12.5, color: "#94A3B8" }}>Last updated: Today, 09 Apr 2025 · 14:32 IST</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ ...Btn, background: "#fff", border: "1.5px solid #E8EDF2", color: "#475569", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>⟳ Refresh</button>
          <button style={{ ...Btn, background: "#6C63FF", color: "#fff", boxShadow: "0 4px 16px rgba(108,99,255,0.28)" }}>↓ Export Report</button>
        </div>
      </div>

      {/* ─── KPI Cards ─── */}
      <div className="kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 14, marginBottom: 24 }}>
        {kpiData.map((item, i) => <KpiCard key={item.label} item={item} idx={i} />)}
      </div>

      {/* ─── Tab Section ─── */}
      <div style={{ background: "#fff", borderRadius: 24, border: "1.5px solid #F0F4F8", boxShadow: "0 4px 28px rgba(0,0,0,0.05)", overflow: "hidden" }}>
        {/* Tab nav */}
        <div style={{ borderBottom: "1.5px solid #F0F4F8", background: "#FAFBFC", padding: "16px 24px 0", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: 3, minWidth: "max-content" }}>
            {tabs.map(tab => {
              const active = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={active ? "" : "tab-btn"}
                  style={{
                    padding: "10px 20px 15px", borderRadius: "14px 14px 0 0",
                    fontSize: 13, fontWeight: active ? 700 : 600, border: "none", cursor: "pointer",
                    whiteSpace: "nowrap", transition: "all 0.22s ease", fontFamily: F,
                    background: active ? "#fff" : "transparent",
                    color: active ? "#6C63FF" : "#64748B",
                    borderTop: active ? "2.5px solid #6C63FF" : "2.5px solid transparent",
                    borderLeft: active ? "1.5px solid #F0F4F8" : "1.5px solid transparent",
                    borderRight: active ? "1.5px solid #F0F4F8" : "1.5px solid transparent",
                    borderBottom: active ? "1.5px solid #fff" : "none",
                    marginBottom: active ? "-1.5px" : 0,
                    display: "flex", alignItems: "center", gap: 7,
                  }}>
                  <span style={{ fontSize: 15 }}>{tab.icon}</span>
                  {tab.label}
                  {tab.badge && (
                    <span style={{ background: active ? "#6C63FF" : "#F1F5F9", color: active ? "#fff" : "#64748B", borderRadius: 20, fontSize: 10, fontWeight: 800, padding: "2px 8px", minWidth: 22, textAlign: "center" }}>
                      {tab.badge > 999 ? `${(tab.badge/1000).toFixed(1)}k` : tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {/* Content */}
        <div key={activeTab} className="tab-panel" style={{ padding: "26px 26px 30px" }}>
          {content[activeTab]}
        </div>
      </div>
    </div>
  );
}