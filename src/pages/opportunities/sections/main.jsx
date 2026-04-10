import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const OPPORTUNITIES = [
  { id: 1, name: "ERP Implementation", company: "Tata Consultancy Services", lead: "LD-0046", assigned: "Rahul Sharma", initials: "RS", color: "#6366f1", value: 850000, stage: "Negotiation", priority: "High", win: 78, closeDate: "2025-05-15", source: "Referral", phone: "+91 98765 43210", email: "rahul@tcs.com", city: "Mumbai, MH", desc: "Full ERP rollout for 500-user enterprise. Client is evaluating 3 vendors. Strong CTO relationship.", leadStatus: "Hot", qualDate: "Feb 12, 2025" },
  { id: 2, name: "Cloud Migration Project", company: "Infosys Limited", lead: "LD-0051", assigned: "Priya Mehta", initials: "PM", color: "#0d9488", value: 1200000, stage: "Proposal", priority: "High", win: 62, closeDate: "2025-06-30", source: "LinkedIn", phone: "+91 87654 32109", email: "priya@infosys.com", city: "Bengaluru, KA", desc: "AWS + Azure multi-cloud migration. Proposal submitted, awaiting board approval from CFO.", leadStatus: "Warm", qualDate: "Mar 1, 2025" },
  { id: 3, name: "CRM Software License", company: "Wipro Technologies", lead: "LD-0038", assigned: "Amit Patil", initials: "AP", color: "#e11d48", value: 425000, stage: "Qualification", priority: "Medium", win: 35, closeDate: "2025-07-20", source: "Website", phone: "+91 76543 21098", email: "amit@wipro.com", city: "Pune, MH", desc: "Initial demo done. Team evaluating feature fit. Needs detailed ROI documentation.", leadStatus: "Cold", qualDate: "Mar 15, 2025" },
  { id: 4, name: "Security Audit Services", company: "HCL Technologies", lead: "LD-0063", assigned: "Neha Singh", initials: "NS", color: "#d97706", value: 280000, stage: "Closed Won", priority: "Low", win: 100, closeDate: "2025-04-05", source: "Cold Call", phone: "+91 65432 10987", email: "neha@hcl.com", city: "Noida, UP", desc: "Annual security audit and compliance check. Contract signed, work in progress.", leadStatus: "Won", qualDate: "Jan 28, 2025" },
  { id: 5, name: "Mobile App Development", company: "Tech Mahindra", lead: "LD-0072", assigned: "Vikram Das", initials: "VD", color: "#475569", value: 675000, stage: "Negotiation", priority: "High", win: 55, closeDate: "2025-08-01", source: "Referral", phone: "+91 54321 09876", email: "vikram@techmahindra.com", city: "Hyderabad, TS", desc: "iOS + Android app for retail chain. Negotiating pricing and delivery timeline.", leadStatus: "Hot", qualDate: "Feb 20, 2025" },
  { id: 6, name: "Data Analytics Platform", company: "Mphasis Ltd", lead: "LD-0085", assigned: "Sneha Rao", initials: "SR", color: "#7c3aed", value: 910000, stage: "Proposal", priority: "Medium", win: 40, closeDate: "2025-09-15", source: "Website", phone: "+91 43210 98765", email: "sneha@mphasis.com", city: "Chennai, TN", desc: "BI dashboard and real-time analytics for logistics operations nationwide.", leadStatus: "Warm", qualDate: "Mar 22, 2025" },
  { id: 7, name: "DevOps Transformation", company: "Zensar Technologies", lead: "LD-0091", assigned: "Karan Joshi", initials: "KJ", color: "#059669", value: 540000, stage: "Qualification", priority: "Medium", win: 28, closeDate: "2025-10-10", source: "Exhibition", phone: "+91 32109 87654", email: "karan@zensar.com", city: "Pune, MH", desc: "CI/CD pipeline setup and DevOps culture transformation. 3 month engagement.", leadStatus: "Cold", qualDate: "Apr 2, 2025" },
  { id: 8, name: "AI Chatbot Integration", company: "Persistent Systems", lead: "LD-0099", assigned: "Divya Kumar", initials: "DK", color: "#be185d", value: 330000, stage: "Closed Lost", priority: "Low", win: 0, closeDate: "2025-03-28", source: "LinkedIn", phone: "+91 21098 76543", email: "divya@persistent.com", city: "Nagpur, MH", desc: "Lost to competitor pricing. Good relationship maintained for future opportunities.", leadStatus: "Lost", qualDate: "Jan 10, 2025" },
];

const FUNNEL = [
  { label: "Qualification", count: 28, value: "₹14.2L", pct: 42, color: "#6366f1", bg: "#eef2ff" },
  { label: "Proposal", count: 17, value: "₹12.8L", pct: 26, color: "#8b5cf6", bg: "#f5f3ff" },
  { label: "Negotiation", count: 12, value: "₹11.4L", pct: 18, color: "#f59e0b", bg: "#fffbeb" },
  { label: "Closed Won", count: 9, value: "₹10.2L", pct: 14, color: "#10b981", bg: "#ecfdf5" },
];

const STAGE_COLORS = {
  Qualification: { bg: "#eef2ff", text: "#4338ca", dot: "#6366f1" },
  Proposal: { bg: "#f5f3ff", text: "#6d28d9", dot: "#8b5cf6" },
  Negotiation: { bg: "#fffbeb", text: "#92400e", dot: "#f59e0b" },
  "Closed Won": { bg: "#ecfdf5", text: "#065f46", dot: "#10b981" },
  "Closed Lost": { bg: "#fff1f2", text: "#9f1239", dot: "#f43f5e" },
};

const PRIORITY_COLORS = {
  High: { bg: "#fff1f2", text: "#be123c" },
  Medium: { bg: "#fffbeb", text: "#92400e" },
  Low: { bg: "#f0fdf4", text: "#166534" },
};

const fmt = (n) => "₹" + (n >= 100000 ? (n / 100000).toFixed(1) + "L" : (n / 1000).toFixed(0) + "K");
const fmtFull = (n) => "₹" + n.toLocaleString("en-IN");
const winColor = (w) => w >= 70 ? "#10b981" : w >= 40 ? "#f59e0b" : "#f43f5e";

// ─── STYLES ──────────────────────────────────────────────────────────────────
const S = {
  root: {
    fontFamily: "'Poppins', sans-serif",
    background: "#f4f6fb",
    minHeight: "100vh",
    color: "#1e293b",
  },
  // sidebar / topbar wrapper
  layout: { display: "flex", minHeight: "100vh" },
  sidebar: {
    width: 64,
    background: "#fff",
    borderRight: "1px solid #eef0f6",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: 20,
    gap: 8,
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    zIndex: 50,
  },
  sideIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: 18,
    transition: "all .2s",
  },
  main: { marginLeft: 64, flex: 1, display: "flex", flexDirection: "column", minWidth: 0 },
  topbar: {
    background: "#fff",
    borderBottom: "1px solid #eef0f6",
    padding: "0 28px",
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 40,
  },
  content: { padding: "28px 28px 48px", flex: 1 },

  // KPI
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: 16,
    marginBottom: 24,
  },
  kpiCard: {
    background: "#fff",
    borderRadius: 18,
    padding: "20px 18px",
    border: "1px solid #eef0f6",
    display: "flex",
    alignItems: "center",
    gap: 14,
    cursor: "default",
    transition: "transform .2s, box-shadow .2s",
  },
  kpiIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
    flexShrink: 0,
  },

  // section row
  sectionRow: { display: "grid", gridTemplateColumns: "280px 1fr", gap: 20, marginBottom: 24 },
  card: {
    background: "#fff",
    borderRadius: 20,
    border: "1px solid #eef0f6",
    overflow: "hidden",
  },
  cardHeader: {
    padding: "18px 22px 14px",
    borderBottom: "1px solid #f8f9fc",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: { fontSize: 14, fontWeight: 600, color: "#1e293b", display: "flex", alignItems: "center", gap: 8 },

  // table
  tableWrap: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 900 },
  th: {
    padding: "11px 16px",
    textAlign: "left",
    fontSize: 11,
    fontWeight: 600,
    color: "#94a3b8",
    letterSpacing: ".6px",
    textTransform: "uppercase",
    background: "#fafbff",
    borderBottom: "1px solid #f1f5f9",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "14px 16px",
    fontSize: 13,
    color: "#334155",
    borderBottom: "1px solid #f8f9fc",
    verticalAlign: "middle",
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 600,
    whiteSpace: "nowrap",
  },

  // modal
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15,23,42,.35)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 20,
  },
  modal: {
    background: "#fff",
    borderRadius: 24,
    width: "100%",
    maxWidth: 700,
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 32px 80px rgba(0,0,0,.18)",
  },
  formModal: {
    background: "#fff",
    borderRadius: 24,
    width: "100%",
    maxWidth: 740,
    maxHeight: "92vh",
    overflowY: "auto",
    boxShadow: "0 32px 80px rgba(0,0,0,.18)",
  },

  // input
  input: {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #e8ecf4",
    borderRadius: 10,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 13,
    color: "#1e293b",
    background: "#fafbff",
    outline: "none",
    boxSizing: "border-box",
    transition: "border .2s, background .2s",
  },
  select: {
    padding: "10px 14px",
    border: "1.5px solid #e8ecf4",
    borderRadius: 10,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 13,
    color: "#334155",
    background: "#fafbff",
    outline: "none",
    cursor: "pointer",
  },

  // buttons
  btnPrimary: {
    padding: "10px 22px",
    background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
    transition: "opacity .2s, transform .15s",
    boxShadow: "0 4px 14px rgba(99,102,241,.35)",
  },
  btnGhost: {
    padding: "9px 16px",
    background: "#f1f5f9",
    color: "#475569",
    border: "none",
    borderRadius: 10,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 5,
    transition: "background .2s",
  },
  btnOutline: {
    padding: "9px 16px",
    background: "transparent",
    color: "#6366f1",
    border: "1.5px solid #6366f1",
    borderRadius: 10,
    fontFamily: "'Poppins', sans-serif",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background .2s",
  },
};

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────
function Avatar({ initials, color, size = 32 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color + "22", border: `2px solid ${color}44`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.34, fontWeight: 700, color, flexShrink: 0,
      letterSpacing: ".5px",
    }}>{initials}</div>
  );
}

function StageBadge({ stage }) {
  const c = STAGE_COLORS[stage] || { bg: "#f1f5f9", text: "#475569", dot: "#94a3b8" };
  return (
    <span style={{ ...S.badge, background: c.bg, color: c.text }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, display: "inline-block" }} />
      {stage}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const c = PRIORITY_COLORS[priority] || { bg: "#f1f5f9", text: "#475569" };
  const icons = { High: "↑", Medium: "→", Low: "↓" };
  return (
    <span style={{ ...S.badge, background: c.bg, color: c.text }}>
      {icons[priority]} {priority}
    </span>
  );
}

function WinBar({ win }) {
  const color = winColor(win);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 6, background: "#f1f5f9", borderRadius: 4, overflow: "hidden", minWidth: 60 }}>
        <div style={{ width: win + "%", height: "100%", background: color, borderRadius: 4, transition: "width 1s" }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color, minWidth: 32 }}>{win}%</span>
    </div>
  );
}

function Toast({ msg, visible }) {
  return (
    <div style={{
      position: "fixed", bottom: 28, right: 28, zIndex: 2000,
      background: "#1e293b", color: "#fff",
      padding: "13px 22px", borderRadius: 14, fontSize: 13, fontWeight: 500,
      display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 12px 32px rgba(0,0,0,.25)",
      transform: visible ? "translateY(0)" : "translateY(90px)",
      opacity: visible ? 1 : 0,
      transition: "all .35s cubic-bezier(.4,0,.2,1)",
      pointerEvents: "none",
    }}>
      <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✓</span>
      {msg}
    </div>
  );
}

function InfoItem({ label, value, accent }) {
  return (
    <div style={{ background: "#fafbff", borderRadius: 12, padding: "11px 16px", border: "1px solid #f1f5f9" }}>
      <div style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", letterSpacing: ".5px", textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: accent || "#1e293b" }}>{value}</div>
    </div>
  );
}

function FunnelCard() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 200); }, []);
  return (
    <div style={{ ...S.card, height: "100%" }}>
      <div style={S.cardHeader}>
        <span style={S.cardTitle}>
          <span style={{ fontSize: 16 }}>⬡</span> Sales Funnel
        </span>
        <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>This Quarter</span>
      </div>
      <div style={{ padding: "18px 22px" }}>
        {FUNNEL.map((f, i) => (
          <div key={i} style={{ marginBottom: i < FUNNEL.length - 1 ? 20 : 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: f.color }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#334155" }}>{f.label}</span>
              </div>
              <span style={{ ...S.badge, background: f.bg, color: f.color, fontSize: 10, padding: "2px 8px" }}>{f.pct}%</span>
            </div>
            <div style={{ background: "#f1f5f9", borderRadius: 8, height: 7, overflow: "hidden", marginBottom: 6 }}>
              <div style={{
                height: "100%", borderRadius: 8, background: f.color,
                width: animated ? (f.pct * 2.2) + "%" : "0%",
                transition: `width 1.1s cubic-bezier(.4,0,.2,1) ${i * .12}s`,
              }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8" }}>
              <span>{f.count} deals</span><span style={{ fontWeight: 600, color: f.color }}>{f.value}</span>
            </div>
          </div>
        ))}

        <div style={{
          marginTop: 22, borderRadius: 16,
          background: "linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)",
          padding: "16px 18px", color: "#fff",
        }}>
          <div style={{ fontSize: 10, opacity: .8, fontWeight: 500, marginBottom: 4, letterSpacing: ".4px" }}>TOTAL PIPELINE</div>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.5px" }}>₹48,60,000</div>
          <div style={{ fontSize: 11, opacity: .75, marginTop: 4 }}>66 active opportunities · FY 2025</div>
        </div>
      </div>
    </div>
  );
}

// ─── DETAIL MODAL ─────────────────────────────────────────────────────────────
function DetailModal({ opp, onClose, onEdit }) {
  if (!opp) return null;
  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        {/* gradient header */}
        <div style={{
          background: `linear-gradient(135deg,${opp.color}18,${opp.color}08)`,
          borderBottom: `3px solid ${opp.color}22`,
          padding: "26px 28px 20px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                <StageBadge stage={opp.stage} />
                <PriorityBadge priority={opp.priority} />
                <span style={{ ...S.badge, background: "#f5f3ff", color: "#6d28d9" }}>{opp.lead}</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", lineHeight: 1.3 }}>{opp.name}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{opp.company}</div>
            </div>
            <button onClick={onClose} style={{
              width: 36, height: 36, borderRadius: "50%", background: "#fff",
              border: "1px solid #e2e8f0", cursor: "pointer", fontSize: 16, color: "#64748b",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 12,
            }}>✕</button>
          </div>
        </div>

        <div style={{ padding: "22px 28px" }}>
          {/* value row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 22 }}>
            <div style={{ background: "#fafbff", borderRadius: 14, padding: "14px 16px", border: "1px solid #f1f5f9", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, letterSpacing: ".5px", marginBottom: 6 }}>DEAL VALUE</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#6366f1" }}>{fmtFull(opp.value)}</div>
            </div>
            <div style={{ background: "#fafbff", borderRadius: 14, padding: "14px 16px", border: "1px solid #f1f5f9", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, letterSpacing: ".5px", marginBottom: 6 }}>WIN PROB.</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: winColor(opp.win) }}>{opp.win}%</div>
            </div>
            <div style={{ background: "#fafbff", borderRadius: 14, padding: "14px 16px", border: "1px solid #f1f5f9", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600, letterSpacing: ".5px", marginBottom: 6 }}>CLOSE DATE</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1e293b", marginTop: 4 }}>{new Date(opp.closeDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: ".6px", textTransform: "uppercase", marginBottom: 12 }}>Customer Information</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
            <InfoItem label="Contact" value={opp.assigned} />
            <InfoItem label="Phone" value={opp.phone} />
            <InfoItem label="Email" value={opp.email} accent="#6366f1" />
            <InfoItem label="Location" value={opp.city} />
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: ".6px", textTransform: "uppercase", marginBottom: 12 }}>Lead Traceability</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            <InfoItem label="Lead ID" value={opp.lead} accent="#7c3aed" />
            <InfoItem label="Lead Status" value={opp.leadStatus} />
            <InfoItem label="Qualified On" value={opp.qualDate} />
            <InfoItem label="Source" value={opp.source} />
            <InfoItem label="Assigned" value={opp.assigned} />
            <InfoItem label="Company" value={opp.company} />
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: ".6px", textTransform: "uppercase", marginBottom: 10 }}>Description & Notes</div>
          <div style={{ background: "#fafbff", borderRadius: 12, padding: "14px 16px", border: "1px solid #f1f5f9", fontSize: 13, color: "#475569", lineHeight: 1.75 }}>
            {opp.desc}
          </div>
        </div>

        <div style={{ padding: "16px 28px", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button style={S.btnGhost} onClick={onClose}>Close</button>
          <button style={S.btnPrimary} onClick={() => onEdit(opp)}>✏️ Edit Opportunity</button>
        </div>
      </div>
    </div>
  );
}

// ─── FORM MODAL ────────────────────────────────────────────────────────────────
function FormModal({ opp, onClose, onSave }) {
  const isEdit = !!opp;
  const FormField = ({ label, children, full }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, gridColumn: full ? "1/-1" : undefined }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: "#64748b", letterSpacing: ".3px" }}>{label}</label>
      {children}
    </div>
  );
  const inp = { ...S.input };
  const sel = { ...S.select, width: "100%" };

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.formModal}>
        <div style={{ padding: "22px 28px 18px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: "#fff", zIndex: 10, borderRadius: "24px 24px 0 0" }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a" }}>{isEdit ? "Edit Opportunity" : "New Opportunity"}</div>
            <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{isEdit ? `Editing: ${opp.name}` : "Add a new deal to the pipeline"}</div>
          </div>
          <button onClick={onClose} style={{ width: 34, height: 34, borderRadius: "50%", background: "#f1f5f9", border: "none", cursor: "pointer", fontSize: 15, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>

        <div style={{ padding: "22px 28px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", letterSpacing: ".6px", textTransform: "uppercase", marginBottom: 14, paddingBottom: 8, borderBottom: "2px solid #eef2ff" }}>Company Information</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
            <FormField label="Customer / Company" full><input style={inp} defaultValue={opp?.company || ""} placeholder="Search or enter company..." /></FormField>
            <FormField label="Opportunity Title" full><input style={inp} defaultValue={opp?.name || ""} placeholder="e.g. ERP Implementation" /></FormField>
            <FormField label="Contact Person"><input style={inp} defaultValue={opp?.assigned || ""} placeholder="Full name" /></FormField>
            <FormField label="Phone"><input style={inp} defaultValue={opp?.phone || ""} placeholder="+91 XXXXX XXXXX" /></FormField>
            <FormField label="Email"><input style={inp} defaultValue={opp?.email || ""} placeholder="contact@company.com" /></FormField>
            <FormField label="City / State"><input style={inp} defaultValue={opp?.city || ""} placeholder="e.g. Mumbai, Maharashtra" /></FormField>
            <FormField label="Lead Source">
              <select style={sel} defaultValue={opp?.source || ""}>
                <option>Website</option><option>Referral</option><option>Cold Call</option><option>LinkedIn</option><option>Exhibition</option>
              </select>
            </FormField>
            <FormField label="Lead ID"><input style={inp} defaultValue={opp?.lead || ""} placeholder="LD-XXXX" /></FormField>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", letterSpacing: ".6px", textTransform: "uppercase", marginBottom: 14, paddingBottom: 8, borderBottom: "2px solid #eef2ff" }}>Opportunity Details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
            <FormField label="Stage">
              <select style={sel} defaultValue={opp?.stage || "Qualification"}>
                <option>Qualification</option><option>Proposal</option><option>Negotiation</option><option>Closed Won</option><option>Closed Lost</option>
              </select>
            </FormField>
            <FormField label="Priority">
              <select style={sel} defaultValue={opp?.priority || "Medium"}>
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
            </FormField>
            <FormField label="Assigned To"><input style={inp} defaultValue={opp?.assigned || ""} placeholder="Team member" /></FormField>
            <FormField label="Amount (₹)"><input style={inp} type="number" defaultValue={opp?.value || ""} placeholder="e.g. 500000" /></FormField>
            <FormField label="Win Probability (%)"><input style={inp} type="number" defaultValue={opp?.win || ""} min={0} max={100} placeholder="0–100" /></FormField>
            <FormField label="Expected Close Date"><input style={{ ...inp, colorScheme: "light" }} type="date" defaultValue={opp?.closeDate || ""} /></FormField>
            <FormField label="Product Interest" full><input style={inp} placeholder="e.g. CRM Software, ERP Module" /></FormField>
            <FormField label="Description" full><textarea style={{ ...inp, minHeight: 80, resize: "vertical", lineHeight: 1.7 }} defaultValue={opp?.desc || ""} placeholder="Brief description..." /></FormField>
            <FormField label="Notes" full><textarea style={{ ...inp, minHeight: 70, resize: "vertical", lineHeight: 1.7 }} placeholder="Internal notes..." /></FormField>
          </div>
        </div>

        <div style={{ padding: "16px 28px", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "flex-end", gap: 10, position: "sticky", bottom: 0, background: "#fff", borderRadius: "0 0 24px 24px" }}>
          <button style={S.btnGhost} onClick={onClose}>Cancel</button>
          <button style={S.btnPrimary} onClick={onSave}>💾 Save Opportunity</button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function CRMOpportunities() {
  const [search, setSearch] = useState("");
  const [stageF, setStageF] = useState("");
  const [priorityF, setPriorityF] = useState("");
  const [activeModal, setActiveModal] = useState(null); // 'detail' | 'form'
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [toast, setToast] = useState({ visible: false, msg: "" });
  const [hoveredRow, setHoveredRow] = useState(null);
  const [sideHover, setSideHover] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const showToast = (msg) => {
    setToast({ visible: true, msg });
    setTimeout(() => setToast({ visible: false, msg: "" }), 3200);
  };

  const filtered = OPPORTUNITIES.filter((o) => {
    const q = search.toLowerCase();
    return (
      (!q || (o.name + o.company + o.assigned + o.lead).toLowerCase().includes(q)) &&
      (!stageF || o.stage === stageF) &&
      (!priorityF || o.priority === priorityF)
    );
  });

  const kpis = [
    { label: "Total Deals", value: 148, sub: "All time", icon: "🎯", bg: "#eef2ff", iconBg: "#e0e7ff", color: "#6366f1" },
    { label: "Open", value: 63, sub: "In progress", icon: "📂", bg: "#eff6ff", iconBg: "#dbeafe", color: "#3b82f6" },
    { label: "Won", value: 54, sub: "Closed won", icon: "✅", bg: "#f0fdf4", iconBg: "#dcfce7", color: "#10b981" },
    { label: "Lost", value: 31, sub: "Closed lost", icon: "🚫", bg: "#fff1f2", iconBg: "#fee2e2", color: "#f43f5e" },
    { label: "Pipeline", value: "₹48.6L", sub: "Total value", icon: "💰", bg: "#fffbeb", iconBg: "#fef3c7", color: "#f59e0b" },
  ];

  const sideIcons = [
    { icon: "⚡", label: "Dashboard" },
    { icon: "🎯", label: "Opportunities", active: true },
    { icon: "👥", label: "Contacts" },
    { icon: "📊", label: "Reports" },
    { icon: "⚙️", label: "Settings" },
  ];

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #f8f9fc; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 6px; }
        ::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
        @media(max-width:900px){
          .kpi-grid { grid-template-columns: repeat(3,1fr) !important; }
          .section-row { grid-template-columns: 1fr !important; }
          .table-section { display: none !important; }
          .mobile-cards { display: block !important; }
          .sidebar { display: none !important; }
          .main { margin-left: 0 !important; }
        }
        @media(max-width:600px){
          .kpi-grid { grid-template-columns: repeat(2,1fr) !important; }
          .content { padding: 16px !important; }
          .modal-inner { grid-template-columns: 1fr !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
        @media(max-width:420px){
          .kpi-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={S.root}>
        <div style={S.layout}>

          {/* SIDEBAR */}
          <div style={S.sidebar} className="sidebar">
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, marginBottom: 14, boxShadow: "0 4px 12px rgba(99,102,241,.4)",
            }}>⚡</div>

            {sideIcons.map((s, i) => (
              <div key={i}
                onMouseEnter={() => setSideHover(i)} onMouseLeave={() => setSideHover(null)}
                title={s.label}
                style={{
                  ...S.sideIcon,
                  background: s.active ? "#eef2ff" : sideHover === i ? "#f8f9fc" : "transparent",
                  color: s.active ? "#6366f1" : sideHover === i ? "#334155" : "#94a3b8",
                  position: "relative",
                }}>
                {s.icon}
                {s.active && <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: 3, height: 22, background: "#6366f1", borderRadius: "0 3px 3px 0" }} />}
              </div>
            ))}
          </div>

          {/* MAIN */}
          <div style={S.main} className="main">

            {/* TOPBAR */}
            <div style={S.topbar}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", letterSpacing: "-.3px" }}>Opportunities</div>
                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>CRM Pipeline · FY 2025</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button style={S.btnGhost} onClick={() => showToast("Pipeline refreshed")}>
                  <span>↻</span> Refresh
                </button>
                <button style={S.btnPrimary} onClick={() => { setSelectedOpp(null); setActiveModal("form"); }}>
                  + New Opportunity
                </button>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff", cursor: "pointer" }}>A</div>
              </div>
            </div>

            {/* CONTENT */}
            <div style={S.content} className="content">

              {/* KPI CARDS */}
              <div style={{ ...S.kpiGrid }} className="kpi-grid">
                {kpis.map((k, i) => (
                  <div key={i} style={{ ...S.kpiCard }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${k.color}18`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                    <div style={{ ...S.kpiIcon, background: k.iconBg }}>
                      {k.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: ".4px", textTransform: "uppercase", marginBottom: 3 }}>{k.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", letterSpacing: "-.5px" }}>{k.value}</div>
                      <div style={{ fontSize: 11, color: k.color, fontWeight: 500, marginTop: 2 }}>{k.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FUNNEL + TABLE */}
              <div style={{ ...S.sectionRow }} className="section-row">
                <FunnelCard />

                {/* TABLE CARD */}
                <div style={{ ...S.card, display: "flex", flexDirection: "column" }} className="table-section">
                  {/* filters */}
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #f8f9fc", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                    <div style={{ position: "relative", flex: "0 0 220px" }}>
                      <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "#94a3b8" }}>🔍</span>
                      <input value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search opportunities..."
                        style={{ ...S.input, paddingLeft: 36, width: "100%" }}
                        onFocus={(e) => { e.target.style.border = "1.5px solid #6366f1"; e.target.style.background = "#fff"; }}
                        onBlur={(e) => { e.target.style.border = "1.5px solid #e8ecf4"; e.target.style.background = "#fafbff"; }} />
                    </div>
                    <select style={S.select} value={stageF} onChange={(e) => setStageF(e.target.value)}>
                      <option value="">All Stages</option>
                      <option>Qualification</option><option>Proposal</option><option>Negotiation</option><option>Closed Won</option><option>Closed Lost</option>
                    </select>
                    <select style={S.select} value={priorityF} onChange={(e) => setPriorityF(e.target.value)}>
                      <option value="">All Priority</option>
                      <option>High</option><option>Medium</option><option>Low</option>
                    </select>
                    <span style={{ marginLeft: "auto", fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>{filtered.length} of {OPPORTUNITIES.length} records</span>
                  </div>

                  <div style={S.tableWrap}>
                    <table style={S.table}>
                      <thead>
                        <tr>
                          {["Opportunity", "Lead", "Assigned To", "Value", "Stage", "Priority", "Win %", "Close Date", "Actions"].map(h => (
                            <th key={h} style={S.th}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.length === 0 ? (
                          <tr><td colSpan={9} style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8" }}>
                            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                            <div style={{ fontWeight: 600, fontSize: 15 }}>No opportunities found</div>
                            <div style={{ fontSize: 12, marginTop: 4 }}>Try adjusting your search or filters</div>
                          </td></tr>
                        ) : filtered.map((o) => (
                          <tr key={o.id}
                            onMouseEnter={() => setHoveredRow(o.id)}
                            onMouseLeave={() => setHoveredRow(null)}
                            style={{ background: hoveredRow === o.id ? "#fafbff" : "#fff", transition: "background .12s" }}>
                            <td style={S.td}>
                              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 13 }}>{o.name}</div>
                              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{o.company}</div>
                            </td>
                            <td style={S.td}>
                              <span style={{ ...S.badge, background: "#f5f3ff", color: "#6d28d9", fontSize: 11 }}>{o.lead}</span>
                            </td>
                            <td style={S.td}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Avatar initials={o.initials} color={o.color} size={28} />
                                <span style={{ fontSize: 12 }}>{o.assigned}</span>
                              </div>
                            </td>
                            <td style={{ ...S.td, fontWeight: 700, color: "#0f172a" }}>{fmt(o.value)}</td>
                            <td style={S.td}><StageBadge stage={o.stage} /></td>
                            <td style={S.td}><PriorityBadge priority={o.priority} /></td>
                            <td style={{ ...S.td, minWidth: 110 }}><WinBar win={o.win} /></td>
                            <td style={{ ...S.td, color: "#64748b", whiteSpace: "nowrap", fontSize: 12 }}>
                              {new Date(o.closeDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                            </td>
                            <td style={S.td}>
                              <div style={{ display: "flex", gap: 6 }}>
                                <button style={{ ...S.btnGhost, padding: "6px 12px", fontSize: 11 }}
                                  onClick={() => { setSelectedOpp(o); setActiveModal("detail"); }}>👁 View</button>
                                <button style={{ ...S.btnGhost, padding: "6px 10px", fontSize: 11 }}
                                  onClick={() => { setSelectedOpp(o); setActiveModal("form"); }}>✏️</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* MOBILE CARDS */}
                <div style={{ display: "none" }} className="mobile-cards">
                  <div style={{ ...S.card, marginBottom: 16 }}>
                    <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9", display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <input value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="🔍 Search..."
                        style={{ ...S.input, flex: 1, minWidth: 160 }} />
                      <select style={{ ...S.select, flex: 1 }} value={stageF} onChange={(e) => setStageF(e.target.value)}>
                        <option value="">All Stages</option>
                        <option>Qualification</option><option>Proposal</option><option>Negotiation</option><option>Closed Won</option><option>Closed Lost</option>
                      </select>
                    </div>
                  </div>
                  {filtered.map((o) => (
                    <div key={o.id} style={{ ...S.card, padding: "18px", marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{o.name}</div>
                          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{o.company}</div>
                        </div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: "#6366f1" }}>{fmt(o.value)}</div>
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                        <StageBadge stage={o.stage} />
                        <PriorityBadge priority={o.priority} />
                        <span style={{ ...S.badge, background: "#f5f3ff", color: "#6d28d9", fontSize: 10 }}>{o.lead}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <Avatar initials={o.initials} color={o.color} size={26} />
                          <span style={{ fontSize: 12, color: "#475569" }}>{o.assigned}</span>
                        </div>
                        <span style={{ fontSize: 11, color: "#64748b" }}>{new Date(o.closeDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </div>
                      <WinBar win={o.win} />
                      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                        <button style={{ ...S.btnOutline, flex: 1, justifyContent: "center" }}
                          onClick={() => { setSelectedOpp(o); setActiveModal("detail"); }}>👁 View</button>
                        <button style={{ ...S.btnPrimary, flex: 1, justifyContent: "center" }}
                          onClick={() => { setSelectedOpp(o); setActiveModal("form"); }}>✏️ Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MODALS */}
        {activeModal === "detail" && (
          <DetailModal
            opp={selectedOpp}
            onClose={() => setActiveModal(null)}
            onEdit={(o) => { setActiveModal("form"); }}
          />
        )}
        {activeModal === "form" && (
          <FormModal
            opp={selectedOpp}
            onClose={() => setActiveModal(null)}
            onSave={() => {
              setActiveModal(null);
              showToast(selectedOpp ? "Opportunity updated successfully!" : "New opportunity created!");
            }}
          />
        )}

        <Toast msg={toast.msg} visible={toast.visible} />
      </div>
    </>
  );
}