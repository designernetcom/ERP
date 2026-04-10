import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════════════════════════

const HEADER_COUNTS = { l1Pending: 3, finals: 2, readyToSend: 2 };

const KPI_DATA = [
  { key: "total",    label: "Total",       value: 12, icon: "📋", color: "#475569", accent: "#e2e8f0", bg: "#f8fafc" },
  { key: "draft",    label: "Draft",        value: 2,  icon: "✏️", color: "#94a3b8", accent: "#e2e8f0", bg: "#f8fafc" },
  { key: "mgr",      label: "Mgr Review",   value: 3,  icon: "👤", color: "#d97706", accent: "#fde68a", bg: "#fffbeb" },
  { key: "admin",    label: "Admin Review", value: 2,  icon: "🛡️", color: "#7c3aed", accent: "#ddd6fe", bg: "#f5f3ff" },
  { key: "approved", label: "Approved",     value: 2,  icon: "✅", color: "#059669", accent: "#a7f3d0", bg: "#ecfdf5" },
  { key: "sent",     label: "Sent",         value: 2,  icon: "📨", color: "#0284c7", accent: "#bae6fd", bg: "#f0f9ff" },
  { key: "rejected", label: "Rejected",     value: 1,  icon: "🚫", color: "#e11d48", accent: "#fecdd3", bg: "#fff1f2" },
];

const WORKFLOW_STEPS = [
  { num: 1, label: "Create PI",        sub: "Sales Team initiates", icon: "📝", state: "done" },
  { num: 2, label: "Submit",           sub: "Sent for review",       icon: "📤", state: "done" },
  { num: 3, label: "Manager Review",   sub: "L1 Approval",           icon: "👤", state: "active" },
  { num: 4, label: "Admin Final",      sub: "L2 Sign-off",           icon: "🛡️", state: "pending" },
  { num: 5, label: "Sent to Customer", sub: "Delivered",             icon: "🚀", state: "pending" },
];

const MANAGER_PENDING = [
  { id: "PI-2025-0041", company: "Nexus Dynamics Pvt Ltd",  lead: "LD-1082", amount: 184500, validUntil: "2025-07-15", status: "Pending Manager Approval", created: "2025-06-01", submittedBy: "Ravi Sharma" },
  { id: "PI-2025-0039", company: "Orbita Tech Solutions",   lead: "LD-1078", amount: 320000, validUntil: "2025-07-10", status: "Pending Manager Approval", created: "2025-05-30", submittedBy: "Priya Menon" },
  { id: "PI-2025-0037", company: "BlueSky Infra Ltd",       lead: "LD-1065", amount: 97200,  validUntil: "2025-07-08", status: "Pending Manager Approval", created: "2025-05-28", submittedBy: "Amit Joshi" },
];

const FINAL_PENDING = [
  { id: "PI-2025-0035", company: "PeakForce Systems",       lead: "LD-1060", amount: 430000, validUntil: "2025-07-05", status: "Pending Admin Approval", created: "2025-05-25", approvedByMgr: "Samira Rao" },
  { id: "PI-2025-0032", company: "Vertex Components Ltd",   lead: "CX-2039", amount: 198000, validUntil: "2025-07-01", status: "Pending Admin Approval", created: "2025-05-22", approvedByMgr: "Deepak Nair" },
];

const READY_TO_SEND = [
  { id: "PI-2025-0033", company: "Zenith Elevators Co.",    lead: "CX-2041", amount: 542000, submitted: "2025-05-20", validUntil: "2025-07-20", paymentTerms: "Net 30", items: 7, progress: [true, true, true, true, false] },
  { id: "PI-2025-0031", company: "Horizon Constructs Pvt.", lead: "CX-2038", amount: 218750, submitted: "2025-05-18", validUntil: "2025-07-18", paymentTerms: "Net 45", items: 4, progress: [true, true, true, true, false] },
];

const ALL_PIS = [
  { id: "PI-2025-0041", company: "Nexus Dynamics Pvt Ltd",   lead: "LD-1082", amount: 184500, validUntil: "2025-07-15", status: "Pending Manager Approval", created: "2025-06-01" },
  { id: "PI-2025-0039", company: "Orbita Tech Solutions",     lead: "LD-1078", amount: 320000, validUntil: "2025-07-10", status: "Pending Manager Approval", created: "2025-05-30" },
  { id: "PI-2025-0037", company: "BlueSky Infra Ltd",         lead: "LD-1065", amount: 97200,  validUntil: "2025-07-08", status: "Pending Manager Approval", created: "2025-05-28" },
  { id: "PI-2025-0035", company: "PeakForce Systems",         lead: "LD-1060", amount: 430000, validUntil: "2025-07-05", status: "Pending Admin Approval",   created: "2025-05-25" },
  { id: "PI-2025-0033", company: "Zenith Elevators Co.",      lead: "CX-2041", amount: 542000, validUntil: "2025-07-20", status: "Approved",                  created: "2025-05-20" },
  { id: "PI-2025-0031", company: "Horizon Constructs Pvt.",   lead: "CX-2038", amount: 218750, validUntil: "2025-07-18", status: "Approved",                  created: "2025-05-18" },
  { id: "PI-2025-0028", company: "Arcadian Materials",        lead: "CX-2030", amount: 115000, validUntil: "2025-06-28", status: "Sent",                      created: "2025-05-10" },
  { id: "PI-2025-0025", company: "GreenField Agro Systems",   lead: "LD-1045", amount: 72500,  validUntil: "2025-06-20", status: "Rejected",                  created: "2025-05-05" },
  { id: "PI-2025-0022", company: "CoreMatrix Analytics",      lead: "LD-1038", amount: 260000, validUntil: "2025-06-15", status: "Draft",                     created: "2025-04-28" },
  { id: "PI-2025-0020", company: "Streamline Logistics Pvt.", lead: "LD-1032", amount: 89000,  validUntil: "2025-06-10", status: "Sent",                      created: "2025-04-22" },
  { id: "PI-2025-0018", company: "Vertex Components Ltd",     lead: "CX-2039", amount: 198000, validUntil: "2025-07-01", status: "Pending Admin Approval",   created: "2025-05-22" },
  { id: "PI-2025-0015", company: "Optech Ventures",           lead: "LD-1021", amount: 145000, validUntil: "2025-05-30", status: "Draft",                     created: "2025-04-10" },
];

const STATUS_CONFIG = {
  "Draft":                    { color: "#64748b", bg: "#f1f5f9", border: "#e2e8f0" },
  "Pending Manager Approval": { color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
  "Pending Admin Approval":   { color: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe" },
  "Approved":                 { color: "#059669", bg: "#ecfdf5", border: "#a7f3d0" },
  "Sent":                     { color: "#0284c7", bg: "#f0f9ff", border: "#bae6fd" },
  "Rejected":                 { color: "#e11d48", bg: "#fff1f2", border: "#fecdd3" },
};

const TABLE_ACTIONS = {
  "Draft":                    [{ label: "Edit",           color: "#6366f1" }, { label: "Submit",          color: "#059669" }],
  "Pending Manager Approval": [{ label: "View",           color: "#64748b" }, { label: "Approve",         color: "#059669" }, { label: "Reject", color: "#e11d48" }],
  "Pending Admin Approval":   [{ label: "View",           color: "#64748b" }, { label: "Final Approve",   color: "#7c3aed" }, { label: "Reject", color: "#e11d48" }],
  "Approved":                 [{ label: "View",           color: "#64748b" }, { label: "Send to Customer",color: "#059669" }],
  "Sent":                     [{ label: "View",           color: "#64748b" }, { label: "Convert to SO",   color: "#0284c7" }],
  "Rejected":                 [{ label: "View",           color: "#64748b" }, { label: "Edit",            color: "#6366f1" }],
};

// ═══════════════════════════════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════════════════════════════

const fmt  = (n) => "₹" + Number(n).toLocaleString("en-IN");
const fmtD = (d) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

// ═══════════════════════════════════════════════════════════════════════════════
// SHARED MICRO-COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

function StatusBadge({ status, small }) {
  const c = STATUS_CONFIG[status] || { color: "#64748b", bg: "#f1f5f9", border: "#e2e8f0" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: small ? "3px 9px" : "4px 12px", borderRadius: 99, fontSize: small ? 10.5 : 11.5, fontWeight: 700, color: c.color, background: c.bg, border: `1.5px solid ${c.border}`, whiteSpace: "nowrap" }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
      {status}
    </span>
  );
}

function EmptyState({ icon, title, sub }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 24px" }}>
      <div style={{ fontSize: 58, opacity: 0.13, marginBottom: 16, lineHeight: 1 }}>{icon}</div>
      <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#94a3b8", fontSize: 15 }}>{title}</p>
      <p style={{ margin: 0, color: "#cbd5e1", fontSize: 13 }}>{sub || "Check back later or refresh."}</p>
    </div>
  );
}

function SectionHeader({ icon, title, badgeLabel, badgeColor, badgeBg, sub, onRefresh }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5, flexWrap: "wrap" }}>
          <span style={{ fontSize: 20 }}>{icon}</span>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: "#0f172a", letterSpacing: -0.3 }}>{title}</h2>
          {badgeLabel && <span style={{ padding: "3px 12px", borderRadius: 99, fontSize: 11, fontWeight: 800, color: badgeColor, background: badgeBg, letterSpacing: 0.3 }}>{badgeLabel}</span>}
        </div>
        {sub && <p style={{ margin: 0, fontSize: 12.5, color: "#94a3b8", fontWeight: 500 }}>{sub}</p>}
      </div>
      {onRefresh && (
        <button onClick={onRefresh} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 15px", border: "1.5px solid #e2e8f0", borderRadius: 10, background: "white", fontSize: 12.5, fontWeight: 600, color: "#64748b", cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "#f8fafc"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "white"; }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          Refresh
        </button>
      )}
    </div>
  );
}

function ActionBtns({ actions, compact }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {actions.map(({ label, color }) => (
        <button key={label} style={{ padding: compact ? "4px 10px" : "7px 14px", borderRadius: 8, border: `1.5px solid ${color}28`, background: color + "10", color, fontSize: compact ? 11 : 12.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.18s", whiteSpace: "nowrap" }}
          onMouseEnter={e => { e.currentTarget.style.background = color + "20"; e.currentTarget.style.transform = "scale(1.03)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = color + "10"; e.currentTarget.style.transform = ""; }}
        >{label}</button>
      ))}
    </div>
  );
}

function MobilePiCard({ pi, actions, accentColor }) {
  return (
    <div style={{ border: "1.5px solid #f1f5f9", borderRadius: 14, padding: "16px 18px", marginBottom: 12, borderLeft: `4px solid ${accentColor || "#e2e8f0"}`, background: "white", boxShadow: "0 2px 12px #0000000a" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: "#0369a1" }}>{pi.id}</span>
        <StatusBadge status={pi.status} small />
      </div>
      <p style={{ margin: "0 0 2px", fontWeight: 700, color: "#0f172a", fontSize: 14 }}>{pi.company}</p>
      <p style={{ margin: "0 0 12px", fontSize: 11.5, color: "#94a3b8" }}>{pi.lead}</p>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>Amount</div>
          <div style={{ fontSize: 17, fontWeight: 900, color: "#0f172a" }}>{fmt(pi.amount)}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>Valid Until</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#475569" }}>{fmtD(pi.validUntil)}</div>
        </div>
      </div>
      <ActionBtns actions={actions} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE HEADER
// ═══════════════════════════════════════════════════════════════════════════════

function ProformaHeader({ onNewPI }) {
  const btns = [
    { icon: "+", label: "New PI",       count: null,                         textColor: "#0f172a", bg: "white",                                   border: "1.5px solid #e2e8f0",   badge: null,         onClick: onNewPI },
    { icon: "⏳", label: "L1 Pending",  count: HEADER_COUNTS.l1Pending,      textColor: "#92400e", bg: "#fffbeb",                                  border: "1.5px solid #fde68a",   badge: "#fbbf24" },
    { icon: "🛡️", label: "Finals",      count: HEADER_COUNTS.finals,         textColor: "white",   bg: "linear-gradient(135deg,#7c3aed,#6d28d9)", border: "none",                  badge: "rgba(255,255,255,0.22)" },
    { icon: "🚀", label: "Ready to Send", count: HEADER_COUNTS.readyToSend,  textColor: "white",   bg: "linear-gradient(135deg,#059669,#047857)", border: "none",                  badge: "rgba(255,255,255,0.22)" },
  ];

  return (
    <div className="pi-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 22 }}>
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 15, background: "linear-gradient(135deg,#0ea5e9 0%,#6366f1 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 18px #0ea5e930" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#0f172a", letterSpacing: -0.6, lineHeight: 1.1 }}>Proforma Invoice</h1>
          <p style={{ margin: "5px 0 0", fontSize: 12.5, color: "#94a3b8", fontWeight: 500 }}>
            Two-level approval required · Manager (L1) → Super Admin (L2) → Send to Customer
          </p>
        </div>
      </div>
      {/* Action buttons */}
      <div className="pi-header-btns" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        {btns.map((b, i) => (
          <button key={i} onClick={b.onClick} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 17px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 700, color: b.textColor, background: b.bg, border: b.border, transition: "all 0.22s", boxShadow: "0 2px 10px #00000010" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px #00000018"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 10px #00000010"; }}
          >
            <span style={{ fontSize: 14 }}>{b.icon}</span>
            <span>{b.label}</span>
            {b.count !== null && (
              <span style={{ background: b.badge || "#e2e8f0", color: b.textColor, borderRadius: 99, padding: "1px 8px", fontSize: 11.5, fontWeight: 900 }}>{b.count}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APPROVER ROLE BANNER
// ═══════════════════════════════════════════════════════════════════════════════

function ApproverRoleBanner() {
  return (
    <div style={{ background: "linear-gradient(135deg,#faf5ff,#f0f4ff 50%,#fef9ff)", border: "1.5px solid #ddd6fe", borderRadius: 18, padding: "20px 26px", marginBottom: 22, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap", boxShadow: "0 2px 24px #7c3aed0c" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#7c3aed,#6d28d9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, boxShadow: "0 4px 16px #7c3aed30" }}>👑</div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ fontWeight: 900, fontSize: 16, color: "#0f172a" }}>Super Admin</span>
            <span style={{ background: "#7c3aed", color: "white", fontSize: 10, fontWeight: 800, padding: "2px 9px", borderRadius: 99, letterSpacing: 0.6 }}>YOU</span>
          </div>
          <p style={{ margin: "3px 0 0", fontSize: 12.5, color: "#7c3aed", fontWeight: 600 }}>Level 1 + Level 2 Approver · Final sign-off authority · Mark as Sent</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[["L1 Approve","#d97706","#fffbeb"],["L2 Final","#7c3aed","#f5f3ff"],["Send","#059669","#ecfdf5"]].map(([t,c,bg]) => (
          <span key={t} style={{ padding: "7px 16px", borderRadius: 99, background: bg, border: `1.5px solid ${c}28`, fontSize: 12.5, fontWeight: 800, color: c }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APPROVAL FLOW STRIP
// ═══════════════════════════════════════════════════════════════════════════════

function ApprovalFlowStrip() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 250); return () => clearTimeout(t); }, []);

  const palette = (state) => ({
    done:    { gradient: "linear-gradient(135deg,#059669,#047857)", text: "#059669",  label: "#064e3b" },
    active:  { gradient: "linear-gradient(135deg,#7c3aed,#6d28d9)", text: "#7c3aed", label: "#4c1d95" },
    pending: { gradient: "#f1f5f9",                                  text: "#94a3b8", label: "#cbd5e1" },
  }[state]);

  return (
    <div style={{ background: "white", borderRadius: 20, padding: "24px 28px", marginBottom: 22, border: "1.5px solid #f1f5f9", boxShadow: "0 2px 24px #0000000a" }}>
      <div style={{ marginBottom: 22 }}>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#0f172a" }}>Approval Flow</h3>
        <p style={{ margin: "3px 0 0", fontSize: 12, color: "#94a3b8" }}>Full Proforma Invoice lifecycle</p>
      </div>

      {/* ── Desktop ── */}
      <div className="flow-desktop" style={{ position: "relative", alignItems: "flex-start" }}>
        <div style={{ position: "absolute", top: 22, left: "6%", right: "6%", height: 3, background: "#f1f5f9", borderRadius: 4, zIndex: 0 }}>
          <div style={{ height: "100%", borderRadius: 4, background: "linear-gradient(90deg,#059669,#7c3aed)", width: animate ? "44%" : "0%", transition: "width 1.5s cubic-bezier(0.4,0,0.2,1)" }} />
        </div>
        {WORKFLOW_STEPS.map((step, i) => {
          const p = palette(step.state);
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 1, padding: "0 4px" }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, marginBottom: 10, boxShadow: step.state !== "pending" ? `0 4px 18px ${step.state === "done" ? "#05966938" : "#7c3aed38"}` : "0 2px 8px #0000000e", border: step.state === "active" ? "2.5px solid #7c3aed" : "2.5px solid transparent", outline: step.state === "active" ? "3px solid #ddd6fe" : "none", transition: "all 0.4s", transform: animate && step.state === "active" ? "scale(1.1)" : "scale(1)" }}>
                {step.state === "done"
                  ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                  : <span style={{ color: step.state === "pending" ? "#94a3b8" : "white" }}>{step.icon}</span>}
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 9.5, fontWeight: 800, color: p.text, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 3 }}>Step {step.num}</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: p.label, marginBottom: 3, lineHeight: 1.3 }}>{step.label}</div>
                <div style={{ fontSize: 10.5, color: "#94a3b8", fontWeight: 500 }}>{step.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Mobile ── */}
      <div className="flow-mobile" style={{ display: "none", flexDirection: "column" }}>
        {WORKFLOW_STEPS.map((step, i) => {
          const p = palette(step.state);
          return (
            <div key={i} style={{ display: "flex", gap: 14 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0, border: step.state === "active" ? "2px solid #7c3aed" : "2px solid transparent" }}>
                  {step.state === "done" ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg> : <span style={{ color: step.state === "pending" ? "#94a3b8" : "white" }}>{step.icon}</span>}
                </div>
                {i < WORKFLOW_STEPS.length - 1 && <div style={{ width: 2, height: 26, background: step.state === "done" ? "#059669" : "#f1f5f9", margin: "3px 0", borderRadius: 2 }} />}
              </div>
              <div style={{ paddingTop: 8, paddingBottom: i < WORKFLOW_STEPS.length - 1 ? 0 : 0 }}>
                <div style={{ fontSize: 9.5, fontWeight: 800, color: p.text, letterSpacing: 0.8, textTransform: "uppercase" }}>Step {step.num}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: p.label }}>{step.label}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>{step.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// KPI STAT CARD
// ═══════════════════════════════════════════════════════════════════════════════

function PiStatCard({ card, delay }) {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      setShow(true);
      let n = 0;
      const tick = () => { if (n < card.value) { n++; setCount(n); requestAnimationFrame(tick); } };
      requestAnimationFrame(tick);
    }, delay || 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ background: "white", borderRadius: 16, padding: "18px 16px", border: "1.5px solid #f1f5f9", borderTop: `3px solid ${card.accent}`, boxShadow: "0 2px 14px #0000000a", transition: "all 0.28s ease", opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(20px)", cursor: "default" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 10px 32px ${card.color}1a`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 14px #0000000a"; }}
    >
      <div style={{ width: 38, height: 38, borderRadius: 11, background: card.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 14 }}>{card.icon}</div>
      <div style={{ fontSize: 30, fontWeight: 900, color: card.color, lineHeight: 1, marginBottom: 4 }}>{count}</div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: "#64748b" }}>{card.label}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LIVE INDICATOR
// ═══════════════════════════════════════════════════════════════════════════════

function LiveIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0 18px" }}>
      <span style={{ position: "relative", display: "inline-flex", width: 10, height: 10 }}>
        <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#10b981", opacity: 0.4, animation: "live-ping 1.6s infinite" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981", display: "block", position: "relative" }} />
      </span>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: "#10b981" }}>Live</span>
      <span style={{ fontSize: 12, color: "#cbd5e1" }}>· Updated just now</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APPROVAL SEGMENT SWITCHER  ← THE PREMIUM ONE
// ═══════════════════════════════════════════════════════════════════════════════

const SEGMENTS = [
  { key: "manager", label: "Pending Manager Approval", icon: "👤", count: MANAGER_PENDING.length, color: "#d97706", bg: "#fffbeb", activeBorder: "#fbbf24", badgeBg: "#fde68a", badgeColor: "#92400e", glow: "#fbbf2420" },
  { key: "final",   label: "Pending Final Approval",   icon: "🛡️", count: FINAL_PENDING.length,   color: "#7c3aed", bg: "#f5f3ff", activeBorder: "#7c3aed", badgeBg: "#ddd6fe", badgeColor: "#4c1d95", glow: "#7c3aed20" },
  { key: "send",    label: "Ready to Send",             icon: "🚀", count: READY_TO_SEND.length,   color: "#059669", bg: "#ecfdf5", activeBorder: "#059669", badgeBg: "#a7f3d0", badgeColor: "#064e3b", glow: "#05966920" },
];

function ApprovalSegmentSwitcher({ active, onChange }) {
  return (
    <div className="seg-switcher" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 24 }}>
      {SEGMENTS.map((seg) => {
        const on = active === seg.key;
        return (
          <button key={seg.key} onClick={() => onChange(seg.key)} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, padding: "20px 22px", borderRadius: 18, cursor: "pointer", fontFamily: "inherit", textAlign: "left", border: on ? `2px solid ${seg.activeBorder}` : "2px solid #f1f5f9", background: on ? "white" : "#fafafa", boxShadow: on ? `0 6px 30px ${seg.glow}, 0 2px 10px #00000010` : "0 1px 4px #00000008", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)", transform: on ? "translateY(-3px)" : "translateY(0)" }}
            onMouseEnter={e => { if (!on) { e.currentTarget.style.background = "white"; e.currentTarget.style.boxShadow = "0 4px 18px #00000013"; e.currentTarget.style.transform = "translateY(-1px)"; } }}
            onMouseLeave={e => { if (!on) { e.currentTarget.style.background = "#fafafa"; e.currentTarget.style.boxShadow = "0 1px 4px #00000008"; e.currentTarget.style.transform = "translateY(0)"; } }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: on ? seg.bg : "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, transition: "all 0.25s", boxShadow: on ? `0 4px 14px ${seg.glow}` : "none" }}>
                {seg.icon}
              </div>
              <span style={{ padding: "5px 13px", borderRadius: 99, fontSize: 15, fontWeight: 900, background: on ? seg.badgeBg : "#f1f5f9", color: on ? seg.badgeColor : "#94a3b8", transition: "all 0.25s", letterSpacing: -0.3 }}>
                {seg.count}
              </span>
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: on ? seg.color : "#64748b", lineHeight: 1.35, transition: "color 0.25s" }}>{seg.label}</div>
              <div style={{ fontSize: 11, color: on ? "#94a3b8" : "#cbd5e1", marginTop: 3, fontWeight: 500, transition: "color 0.25s" }}>{on ? "Currently active" : "Click to switch"}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION — PENDING MANAGER
// ═══════════════════════════════════════════════════════════════════════════════

function PendingManagerSection() {
  const data = MANAGER_PENDING;
  const actions = [{ label: "View", color: "#64748b" }, { label: "Approve", color: "#059669" }, { label: "Reject", color: "#e11d48" }];

  return (
    <div style={{ background: "white", borderRadius: 20, padding: "24px", border: "1.5px solid #f1f5f9", marginBottom: 22, boxShadow: "0 2px 24px #0000000a" }}>
      <SectionHeader icon="⏳" title="Awaiting Manager Approval" badgeLabel={`${data.length} Pending`} badgeColor="#92400e" badgeBg="#fde68a" sub="Submitted by Sales Executives · Approve to forward to Super Admin for final sign-off" onRefresh={() => {}} />
      {data.length === 0
        ? <EmptyState icon="📋" title="No PIs pending manager approval" sub="All submitted invoices have been reviewed." />
        : <>
            <div className="table-desktop">
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#fafafa" }}>
                  {["PI Number","Company","Lead","Amount","Valid Until","Created","Actions"].map(h => <th key={h} style={{ padding: "11px 14px", fontSize: 11, fontWeight: 800, color: "#94a3b8", textAlign: "left", borderBottom: "1.5px solid #f1f5f9", letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {data.map(pi => (
                    <tr key={pi.id} onMouseEnter={e => e.currentTarget.style.background = "#fafafa"} onMouseLeave={e => e.currentTarget.style.background = "transparent"} style={{ transition: "background 0.15s", borderBottom: "1px solid #f8fafc" }}>
                      <td style={{ padding: "14px 14px", fontSize: 13, fontWeight: 800, color: "#0369a1" }}>{pi.id}</td>
                      <td style={{ padding: "14px 14px" }}><div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{pi.company}</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>By {pi.submittedBy}</div></td>
                      <td style={{ padding: "14px 14px", fontSize: 12.5, color: "#475569", fontWeight: 600 }}>{pi.lead}</td>
                      <td style={{ padding: "14px 14px", fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{fmt(pi.amount)}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12.5, color: "#475569" }}>{fmtD(pi.validUntil)}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12, color: "#94a3b8" }}>{fmtD(pi.created)}</td>
                      <td style={{ padding: "14px 14px" }}><ActionBtns actions={actions} compact /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cards-mobile">{data.map(pi => <MobilePiCard key={pi.id} pi={pi} actions={actions} accentColor="#fbbf24" />)}</div>
          </>
      }
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION — PENDING FINAL
// ═══════════════════════════════════════════════════════════════════════════════

function PendingFinalSection() {
  const data = FINAL_PENDING;
  const actions = [{ label: "View", color: "#64748b" }, { label: "Final Approve", color: "#7c3aed" }, { label: "Reject", color: "#e11d48" }];

  return (
    <div style={{ background: "white", borderRadius: 20, padding: "24px", border: "1.5px solid #f1f5f9", marginBottom: 22, boxShadow: "0 2px 24px #0000000a" }}>
      <SectionHeader icon="🛡️" title="Pending Final Approval" badgeLabel={`${data.length} Pending`} badgeColor="#4c1d95" badgeBg="#ddd6fe" sub="Manager-approved PIs · Your final approval enables sending to the customer" onRefresh={() => {}} />
      {data.length === 0
        ? <EmptyState icon="🛡️" title="No PIs pending final approval" sub="Manager-approved invoices will appear here." />
        : <>
            <div className="table-desktop">
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead><tr style={{ background: "#fafafa" }}>
                  {["PI Number","Company","Lead","Amount","Valid Until","Mgr Approved By","Created","Actions"].map(h => <th key={h} style={{ padding: "11px 14px", fontSize: 11, fontWeight: 800, color: "#94a3b8", textAlign: "left", borderBottom: "1.5px solid #f1f5f9", letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {data.map(pi => (
                    <tr key={pi.id} onMouseEnter={e => e.currentTarget.style.background = "#fafafa"} onMouseLeave={e => e.currentTarget.style.background = "transparent"} style={{ transition: "background 0.15s", borderBottom: "1px solid #f8fafc" }}>
                      <td style={{ padding: "14px 14px", fontSize: 13, fontWeight: 800, color: "#0369a1" }}>{pi.id}</td>
                      <td style={{ padding: "14px 14px", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{pi.company}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12.5, color: "#475569", fontWeight: 600 }}>{pi.lead}</td>
                      <td style={{ padding: "14px 14px", fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{fmt(pi.amount)}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12.5, color: "#475569" }}>{fmtD(pi.validUntil)}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12, color: "#7c3aed", fontWeight: 700 }}>{pi.approvedByMgr}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12, color: "#94a3b8" }}>{fmtD(pi.created)}</td>
                      <td style={{ padding: "14px 14px" }}><ActionBtns actions={actions} compact /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cards-mobile">{data.map(pi => <MobilePiCard key={pi.id} pi={pi} actions={actions} accentColor="#7c3aed" />)}</div>
          </>
      }
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION — READY TO SEND (Approved PI Cards)
// ═══════════════════════════════════════════════════════════════════════════════

function ApprovedPiCard({ pi }) {
  const stages = [
    { label: "Create", done: pi.progress[0] },
    { label: "Submit", done: pi.progress[1] },
    { label: "Mgr",    done: pi.progress[2] },
    { label: "Admin",  done: pi.progress[3] },
    { label: "Send",   done: pi.progress[4], isSend: true },
  ];

  return (
    <div style={{ background: "white", borderRadius: 18, padding: "24px 26px", border: "1.5px solid #a7f3d0", borderLeft: "5px solid #059669", boxShadow: "0 4px 28px #05966916", marginBottom: 18, transition: "all 0.26s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 40px #05966928"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 28px #05966916"; }}
    >
      <div className="rts-inner" style={{ display: "flex", alignItems: "flex-start", gap: 24 }}>
        {/* ─ Left ─ */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 16, fontWeight: 900, color: "#059669" }}>{pi.id}</span>
            <span style={{ padding: "3px 13px", borderRadius: 99, background: "#d1fae5", color: "#064e3b", fontSize: 11, fontWeight: 800, border: "1.5px solid #a7f3d0" }}>✓ Fully Approved</span>
          </div>
          <p style={{ margin: "0 0 3px", fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{pi.company}</p>
          <p style={{ margin: "0 0 14px", fontSize: 12.5, color: "#94a3b8" }}>{pi.lead} · {pi.items} line items · {pi.paymentTerms}</p>

          <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
            {[["Submitted", pi.submitted], ["Valid Until", pi.validUntil], ["Terms", pi.paymentTerms]].map(([lbl, val]) => (
              <div key={lbl}>
                <div style={{ fontSize: 9.5, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 3 }}>{lbl}</div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>{typeof val === "string" && val.includes("-") && val.length === 10 ? fmtD(val) : val}</div>
              </div>
            ))}
          </div>

          {/* Mini progress tracker */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {stages.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", background: s.done ? (s.isSend ? "#0284c7" : "linear-gradient(135deg,#059669,#047857)") : "#f1f5f9", color: s.done ? "white" : "#94a3b8", boxShadow: s.done ? `0 2px 8px ${s.isSend ? "#0284c730" : "#05966930"}` : "none" }}>
                    {s.done ? (s.isSend ? "→" : "✓") : i + 1}
                  </div>
                  <span style={{ fontSize: 9, color: s.done ? (s.isSend ? "#0284c7" : "#059669") : "#cbd5e1", fontWeight: 700, marginTop: 4, textAlign: "center", lineHeight: 1.2 }}>{s.label}</span>
                </div>
                {i < stages.length - 1 && <div style={{ height: 2.5, flex: 1, background: s.done && stages[i + 1].done ? "#059669" : "#f1f5f9", borderRadius: 2, margin: "0 3px", marginBottom: 14 }} />}
              </div>
            ))}
          </div>
        </div>

        {/* ─ Right ─ */}
        <div className="rts-right" style={{ flexShrink: 0, textAlign: "right", minWidth: 160 }}>
          <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 4 }}>Total Amount</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#059669", marginBottom: 4, letterSpacing: -0.5 }}>{fmt(pi.amount)}</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 20 }}>{pi.items} line items</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button style={{ padding: "9px 20px", borderRadius: 10, border: "1.5px solid #e2e8f0", background: "white", color: "#6366f1", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#f0f4ff"}
              onMouseLeave={e => e.currentTarget.style.background = "white"}
            >Preview</button>
            <button style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#059669,#047857)", color: "white", fontSize: 13, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", boxShadow: "0 4px 14px #05966938", whiteSpace: "nowrap" }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >🚀 Send to Customer</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReadyToSendSection() {
  const data = READY_TO_SEND;
  return (
    <div style={{ background: "white", borderRadius: 20, padding: "24px", border: "1.5px solid #f1f5f9", marginBottom: 22, boxShadow: "0 2px 24px #0000000a" }}>
      <SectionHeader icon="🚀" title="Approved PIs — Ready to Send" badgeLabel={`${data.length} Ready`} badgeColor="#064e3b" badgeBg="#a7f3d0" sub="Fully approved · Mark as Sent once delivered to the customer" onRefresh={() => {}} />
      {data.length === 0
        ? <EmptyState icon="🚀" title="No PIs ready to send" sub="Fully approved invoices will appear here." />
        : data.map(pi => <ApprovedPiCard key={pi.id} pi={pi} />)
      }
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ALL PI SECTION
// ═══════════════════════════════════════════════════════════════════════════════

function AllPiSection() {
  const [search, setSearch]       = useState("");
  const [statusFilter, setFilter] = useState("All");
  const ALL_STATUSES = ["All","Draft","Pending Manager Approval","Pending Admin Approval","Approved","Sent","Rejected"];

  const filtered = ALL_PIS.filter(pi =>
    (statusFilter === "All" || pi.status === statusFilter) &&
    (pi.id.toLowerCase().includes(search.toLowerCase()) || pi.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ background: "white", borderRadius: 20, padding: "24px", border: "1.5px solid #f1f5f9", boxShadow: "0 2px 24px #0000000a" }}>
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14, flexWrap: "wrap", marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#0f172a" }}>All Proforma Invoices</h2>
            <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>{filtered.length} records</p>
          </div>
        </div>
        <div className="all-pi-toolbar" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <select value={statusFilter} onChange={e => setFilter(e.target.value)} style={{ padding: "9px 13px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 13, color: "#475569", background: "white", fontFamily: "inherit", cursor: "pointer", outline: "none", fontWeight: 600 }}>
            {ALL_STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <div style={{ position: "relative" }}>
            <svg style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search PI / company..." style={{ padding: "9px 13px 9px 34px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 13, fontFamily: "inherit", outline: "none", color: "#0f172a", width: 230 }} />
          </div>
          <button style={{ width: 38, height: 38, borderRadius: 10, border: "1.5px solid #e2e8f0", background: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
            onMouseLeave={e => e.currentTarget.style.background = "white"}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          </button>
        </div>
      </div>

      {filtered.length === 0
        ? <EmptyState icon="🔍" title="No records found" sub="Try adjusting your search or filter." />
        : <>
            {/* Desktop table */}
            <div className="table-desktop" style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
                <thead><tr style={{ background: "#fafafa" }}>
                  {["PI Number","Company","Amount","Valid Until","Status","Created","Actions"].map(h => <th key={h} style={{ padding: "11px 14px", fontSize: 11, fontWeight: 800, color: "#94a3b8", textAlign: "left", borderBottom: "1.5px solid #f1f5f9", letterSpacing: 0.6, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {filtered.map(pi => (
                    <tr key={pi.id} onMouseEnter={e => e.currentTarget.style.background = "#fafafa"} onMouseLeave={e => e.currentTarget.style.background = "transparent"} style={{ transition: "background 0.15s", borderBottom: "1px solid #f8fafc" }}>
                      <td style={{ padding: "14px 14px", fontSize: 13, fontWeight: 800, color: "#0369a1" }}>{pi.id}</td>
                      <td style={{ padding: "14px 14px" }}><div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{pi.company}</div><div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{pi.lead}</div></td>
                      <td style={{ padding: "14px 14px", fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{fmt(pi.amount)}</td>
                      <td style={{ padding: "14px 14px", fontSize: 12.5, color: "#475569" }}>{fmtD(pi.validUntil)}</td>
                      <td style={{ padding: "14px 14px" }}><StatusBadge status={pi.status} small /></td>
                      <td style={{ padding: "14px 14px", fontSize: 12, color: "#94a3b8" }}>{fmtD(pi.created)}</td>
                      <td style={{ padding: "14px 14px" }}><ActionBtns actions={TABLE_ACTIONS[pi.status] || [{ label: "View", color: "#64748b" }]} compact /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Mobile cards */}
            <div className="cards-mobile">
              {filtered.map(pi => <MobilePiCard key={pi.id} pi={pi} actions={TABLE_ACTIONS[pi.status] || [{ label: "View", color: "#64748b" }]} accentColor={(STATUS_CONFIG[pi.status] || {}).border} />)}
            </div>
          </>
      }
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// NEW PI MODAL
// ═══════════════════════════════════════════════════════════════════════════════

function NewPiModal({ onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "#0f172a60", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, backdropFilter: "blur(5px)" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 22, padding: "32px 34px", maxWidth: 460, width: "100%", boxShadow: "0 28px 90px #0000002a" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 26 }}>
          <div style={{ width: 44, height: 44, borderRadius: 13, background: "linear-gradient(135deg,#0ea5e9,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px #6366f130" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 19, fontWeight: 900, color: "#0f172a" }}>New Proforma Invoice</h2>
            <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>Fill details to create a draft PI</p>
          </div>
        </div>
        {[["Company Name","text","e.g. Nexus Dynamics Pvt Ltd"],["Lead / Customer ID","text","e.g. LD-1090"],["Amount (₹)","number","e.g. 250000"],["Valid Until","date",""]].map(([label,type,ph]) => (
          <div key={label} style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 7, letterSpacing: 0.3 }}>{label}</label>
            <input type={type} placeholder={ph} style={{ width: "100%", padding: "11px 15px", borderRadius: 11, border: "1.5px solid #e2e8f0", fontSize: 14, fontFamily: "inherit", outline: "none", color: "#0f172a", transition: "all 0.2s" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#6366f1"; e.currentTarget.style.boxShadow = "0 0 0 3px #6366f115"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.boxShadow = "none"; }}
            />
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "12px", borderRadius: 12, border: "1.5px solid #e2e8f0", background: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", color: "#64748b", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
            onMouseLeave={e => e.currentTarget.style.background = "white"}
          >Cancel</button>
          <button onClick={onClose} style={{ flex: 2, padding: "12px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#6366f1,#7c3aed)", color: "white", fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 18px #6366f130", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >Save as Draft</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function ProformaInvoicePage() {
  const [segment, setSegment] = useState("manager");
  const [modal, setModal]     = useState(false);

  const SECTION_MAP = {
    manager: <PendingManagerSection />,
    final:   <PendingFinalSection />,
    send:    <ReadyToSendSection />,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; }

        .pi-page {
          font-family: 'Poppins', sans-serif;
          background: #f8fafc;
          min-height: 100vh;
          padding: 28px 28px 72px;
        }

        .table-desktop  { display: block; }
        .cards-mobile   { display: none; }
        .flow-desktop   { display: flex; }
        .flow-mobile    { display: none !important; }

        @keyframes live-ping {
          0%   { transform: scale(1); opacity: 0.5; }
          70%  { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        /* ── 900px ── */
        @media (max-width: 900px) {
          .seg-switcher { gap: 10px !important; }
          .pi-kpi-grid  { grid-template-columns: repeat(4,1fr) !important; }
        }

        /* ── 700px ── */
        @media (max-width: 700px) {
          .pi-page      { padding: 16px 14px 52px; }
          .seg-switcher { grid-template-columns: 1fr !important; }
          .table-desktop { display: none !important; }
          .cards-mobile  { display: block !important; }
          .flow-desktop  { display: none !important; }
          .flow-mobile   { display: flex !important; }
          .pi-header     { flex-direction: column; }
          .pi-header-btns { display: grid !important; grid-template-columns: 1fr 1fr; width: 100%; }
          .all-pi-toolbar { flex-direction: column !important; width: 100%; }
          .all-pi-toolbar select,
          .all-pi-toolbar input  { width: 100% !important; }
          .rts-inner  { flex-direction: column !important; }
          .rts-right  { text-align: left !important; min-width: 0 !important; width: 100%; }
          .rts-right > div:last-child { flex-direction: row !important; }
          .pi-kpi-grid { grid-template-columns: repeat(2,1fr) !important; }
        }

        /* ── 440px ── */
        @media (max-width: 440px) {
          .pi-kpi-grid { grid-template-columns: repeat(2,1fr) !important; }
        }

        select:focus { border-color: #6366f1 !important; box-shadow: 0 0 0 3px #6366f115 !important; outline: none !important; }
        input:focus  { border-color: #6366f1 !important; box-shadow: 0 0 0 3px #6366f115 !important; }
      `}</style>

      <div className="pi-page">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>

          <ProformaHeader onNewPI={() => setModal(true)} />
          <ApproverRoleBanner />
          <ApprovalFlowStrip />
          

          {/* KPI Cards */}
          <div className="pi-kpi-grid" style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 12, marginBottom: 4 }}>
            {KPI_DATA.map((card, i) => <PiStatCard key={card.key} card={card} delay={i * 70} />)}
          </div>

          <LiveIndicator />

          {/* ★ Premium Segment Switcher */}
          <ApprovalSegmentSwitcher active={segment} onChange={setSegment} />

          {/* Dynamic section */}
          <div key={segment} style={{ animation: "none" }}>
            {SECTION_MAP[segment]}
          </div>

          <AllPiSection />
        </div>
      </div>

      {modal && <NewPiModal onClose={() => setModal(false)} />}
    </>
  );
}