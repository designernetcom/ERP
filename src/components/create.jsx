import { useState, useCallback } from "react";

/* ─────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────── */
const WORK_ORDERS = [
  { id: "WO-2024-001", product: "Gear Assembly A2",      qty: 500 },
  { id: "WO-2024-002", product: "Hydraulic Valve V7",    qty: 200 },
  { id: "WO-2024-003", product: "Circuit Board CB-9",    qty: 350 },
  { id: "WO-2024-004", product: "Drive Shaft DS-3",      qty: 120 },
  { id: "WO-2024-005", product: "Bearing Unit BU-11",    qty: 800 },
  { id: "WO-2024-006", product: "Pressure Sensor PS-4",  qty: 150 },
];

const PARAM_OPTIONS = [
  "Dimensional Accuracy",
  "Surface Finish",
  "Hardness",
  "Tensile Strength",
  "Visual Inspection",
  "Weight Check",
  "Pressure Test",
  "Leak Test",
  "Electrical Continuity",
  "Coating Thickness",
];

const TODAY = new Date().toISOString().split("T")[0];
const INSP_NO = `QC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`;

const newRow = () => ({
  id: Date.now() + Math.random(),
  parameter: "",
  standard: "",
  actual: "",
  status: "pending",
  remarks: "",
});

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const Icon = {
  Clipboard:  () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>,
  Calendar:   () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Search:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Lock:       () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Plus:       () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Trash:      () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  ChevDown:   () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  Check:      () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X:          () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  AlertTri:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Shield:     () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>,
  Save:       () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  Send:       () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Approve:    () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Hash:       () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>,
  Package:    () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Tag:        () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
  Layers:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
  Activity:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Info:       () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
};

/* ─────────────────────────────────────────────
   SECTION CARD WRAPPER
───────────────────────────────────────────── */
function SectionCard({ icon, title, subtitle, accent = "#6366F1", children, animDelay = "0s" }) {
  return (
    <div className="section-card" style={{ animationDelay: animDelay }}>
      <div className="section-card-header" style={{ borderLeftColor: accent }}>
        <div className="section-header-icon" style={{ background: `${accent}15`, color: accent }}>
          {icon}
        </div>
        <div>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
      </div>
      <div className="section-card-body">{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FORM FIELD WRAPPER
───────────────────────────────────────────── */
function Field({ label, required, hint, children }) {
  return (
    <div className="field-wrap">
      <label className="field-label">
        {label}
        {required && <span className="field-required">*</span>}
      </label>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   TOGGLE SWITCH
───────────────────────────────────────────── */
function Toggle({ value, onChange, label }) {
  return (
    <div className="toggle-wrap">
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`toggle-btn ${value ? "toggle-on" : "toggle-off"}`}
      >
        <span className="toggle-knob" />
      </button>
      <span className="toggle-label">{value ? "Yes" : "No"}</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STATUS BADGE
───────────────────────────────────────────── */
function StatusBadge({ status }) {
  const cfg = {
    approved: { bg: "#ECFDF5", color: "#059669", border: "#A7F3D0", label: "Approved",  dot: "#10B981" },
    rejected: { bg: "#FFF1F2", color: "#E11D48", border: "#FDA4AF", label: "Rejected",  dot: "#F43F5E" },
    rework:   { bg: "#F5F3FF", color: "#7C3AED", border: "#C4B5FD", label: "Rework",    dot: "#8B5CF6" },
    pending:  { bg: "#F8FAFC", color: "#64748B", border: "#E2E8F0", label: "Pending",   dot: "#94A3B8" },
  };
  const c = cfg[status] || cfg.pending;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: c.bg, color: c.color, border: `1px solid ${c.border}`, padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.dot, flexShrink: 0, display: "inline-block" }} />
      {c.label}
    </span>
  );
}

/* ═════════════════════════════════════════════
   MAIN COMPONENT
═════════════════════════════════════════════ */
export default function CreateInspection() {
  /* ── State ── */
  const [workOrder, setWorkOrder]         = useState("");
  const [woSearch, setWoSearch]           = useState("");
  const [woOpen, setWoOpen]               = useState(false);
  const [date, setDate]                   = useState(TODAY);
  const [qtyProduced, setQtyProduced]     = useState("");
  const [inspType, setInspType]           = useState("");
  const [rows, setRows]                   = useState([newRow(), newRow()]);
  const [totalChecked, setTotalChecked]   = useState("");
  const [approvedQty, setApprovedQty]     = useState("");
  const [rejectedQty, setRejectedQty]     = useState("");
  const [rework, setRework]               = useState(false);
  const [submitted, setSubmitted]         = useState(false);
  const [savedDraft, setSavedDraft]       = useState(false);

  const selectedWO = WORK_ORDERS.find(w => w.id === workOrder);

  const filteredWO = WORK_ORDERS.filter(w =>
    w.id.toLowerCase().includes(woSearch.toLowerCase()) ||
    w.product.toLowerCase().includes(woSearch.toLowerCase())
  );

  /* ── Final status calculation ── */
  const getFinalStatus = () => {
    const tot = parseInt(totalChecked) || 0;
    const rej = parseInt(rejectedQty) || 0;
    const app = parseInt(approvedQty) || 0;
    if (tot === 0) return "pending";
    if (rework) return "rework";
    if (rej > 0 && app === 0) return "rejected";
    if (rej > 0) return "rework";
    if (app === tot) return "approved";
    return "pending";
  };

  /* ── Checklist row handlers ── */
  const addRow = () => setRows(r => [...r, newRow()]);
  const removeRow = id => setRows(r => r.filter(x => x.id !== id));
  const updateRow = useCallback((id, field, value) => {
    setRows(r => r.map(x => x.id === id ? { ...x, [field]: value } : x));
  }, []);

  const passCount = rows.filter(r => r.status === "pass").length;
  const failCount = rows.filter(r => r.status === "fail").length;

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const handleDraft  = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 3000); };

  const finalStatus = getFinalStatus();

  return (
    <>
      {/* ── GOOGLE FONTS + CSS ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; }

        /* ── Page shell ── */
        .ci-page {
          font-family: 'Outfit', 'Segoe UI', sans-serif;
          background: #EEF2F7;
          width: 100%;
          min-height: 100vh;
          padding: clamp(16px, 3vw, 32px);
        }

        /* ── Animations ── */
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.93) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes slideRight {
          from { transform: scaleX(0); } to { transform: scaleX(1); }
        }
        @keyframes successPop {
          0%   { transform: scale(0.85); opacity: 0; }
          60%  { transform: scale(1.06); }
          100% { transform: scale(1);   opacity: 1; }
        }

        .section-card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid #E8EDF5;
          box-shadow: 0 2px 8px rgba(15,23,42,.05), 0 0 0 0 transparent;
          overflow: hidden;
          width: 100%;
          animation: popIn .5s both cubic-bezier(.22,1,.36,1);
          margin-bottom: 24px;
        }

        .section-card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 20px 28px 18px;
          border-bottom: 1px solid #F1F5F9;
          border-left: 4px solid #6366F1;
          background: linear-gradient(135deg, #FAFBFF 0%, #F8FAFC 100%);
        }

        .section-header-icon {
          width: 42px; height: 42px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .section-title {
          font-size: 15px; font-weight: 800; color: #0F172A;
          letter-spacing: -0.3px; line-height: 1.2;
        }
        .section-subtitle {
          font-size: 12px; color: #94A3B8; margin-top: 2px;
        }

        .section-card-body { padding: 28px; }

        /* ── Form grid ── */
        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px 24px;
        }
        @media (max-width: 640px) { .form-grid-2 { grid-template-columns: 1fr; } }

        .form-grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px 24px;
        }
        @media (max-width: 860px)  { .form-grid-3 { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 540px)  { .form-grid-3 { grid-template-columns: 1fr; } }

        .form-grid-4 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 20px 24px;
        }
        @media (max-width: 1000px) { .form-grid-4 { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 540px)  { .form-grid-4 { grid-template-columns: 1fr; } }

        /* ── Fields ── */
        .field-wrap { display: flex; flex-direction: column; gap: 6px; }
        .field-label {
          font-size: 12.5px; font-weight: 700; color: #374151;
          letter-spacing: 0.01em; display: flex; align-items: center; gap: 4px;
        }
        .field-required { color: #F43F5E; font-size: 13px; }
        .field-hint { font-size: 11px; color: #94A3B8; }

        /* ── Inputs ── */
        .inp, .sel {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid #E2E8F0;
          border-radius: 10px;
          font-size: 13.5px;
          font-family: 'Outfit', sans-serif;
          color: #1E293B;
          background: #FAFBFF;
          outline: none;
          transition: border-color .2s, box-shadow .2s, background .2s;
          appearance: none;
        }
        .inp:focus, .sel:focus {
          border-color: #6366F1;
          box-shadow: 0 0 0 3px rgba(99,102,241,.12);
          background: #fff;
        }
        .inp:hover:not(:focus):not(:disabled), .sel:hover:not(:focus):not(:disabled) {
          border-color: #CBD5E1;
        }
        .inp:disabled, .sel:disabled {
          background: #F1F5F9;
          color: #64748B;
          cursor: not-allowed;
          border-color: #E2E8F0;
        }
        .inp-readonly {
          background: #F8FAFC;
          border-style: dashed;
          color: #64748B;
          cursor: default;
        }
        .inp-has-icon { padding-left: 38px; }

        .inp-wrap { position: relative; }
        .inp-icon {
          position: absolute; left: 12px; top: 50%;
          transform: translateY(-50%); color: #94A3B8;
          pointer-events: none; display: flex; align-items: center;
        }
        .inp-badge {
          position: absolute; right: 10px; top: 50%;
          transform: translateY(-50%);
          display: flex; align-items: center; gap: 4px;
          font-size: 10px; font-weight: 700; color: #6366F1;
          background: #EEF2FF; padding: 2px 7px; border-radius: 6px;
        }

        /* ── Select wrapper ── */
        .sel-wrap { position: relative; }
        .sel-wrap .chev {
          position: absolute; right: 12px; top: 50%;
          transform: translateY(-50%); color: #94A3B8; pointer-events: none;
          display: flex; align-items: center;
        }

        /* ── Searchable dropdown ── */
        .dropdown-outer { position: relative; }
        .dropdown-panel {
          position: absolute; top: calc(100% + 6px); left: 0; right: 0;
          background: #fff; border: 1.5px solid #E2E8F0;
          border-radius: 12px; box-shadow: 0 12px 32px rgba(15,23,42,.12);
          z-index: 100; overflow: hidden;
          animation: fadeIn .15s ease;
          max-height: 240px;
        }
        .dropdown-search-wrap {
          padding: 10px 12px;
          border-bottom: 1px solid #F1F5F9;
          position: relative;
        }
        .dropdown-search {
          width: 100%; padding: 8px 12px 8px 34px;
          border: 1.5px solid #E2E8F0; border-radius: 8px;
          font-size: 13px; font-family: 'Outfit', sans-serif;
          color: #1E293B; background: #F8FAFC; outline: none;
        }
        .dropdown-search:focus { border-color: #6366F1; background: #fff; }
        .dropdown-search-icon {
          position: absolute; left: 22px; top: 50%;
          transform: translateY(-50%); color: #94A3B8;
          pointer-events: none; display: flex;
        }
        .dropdown-list { overflow-y: auto; max-height: 180px; }
        .dropdown-item {
          padding: 10px 16px; display: flex; align-items: center;
          justify-content: space-between; cursor: pointer;
          transition: background .12s; font-size: 13px;
        }
        .dropdown-item:hover { background: #F8FAFF; }
        .dropdown-item.selected { background: #EEF2FF; }
        .dropdown-item-id { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 600; color: #6366F1; }
        .dropdown-item-name { font-size: 12.5px; color: #64748B; }
        .dropdown-empty { padding: 18px; text-align: center; color: #94A3B8; font-size: 13px; }

        /* ── Checklist table ── */
        .table-outer { overflow-x: auto; border-radius: 12px; }
        .chk-table { width: 100%; border-collapse: collapse; min-width: 780px; }
        .chk-table th {
          padding: 11px 14px; text-align: left;
          font-size: 11px; font-weight: 700; color: #94A3B8;
          text-transform: uppercase; letter-spacing: .07em;
          background: #F8FAFC; border-bottom: 1px solid #F1F5F9;
          white-space: nowrap; font-family: 'Outfit', sans-serif;
        }
        .chk-table td {
          padding: 10px 10px; border-bottom: 1px solid #F8FAFC;
          vertical-align: middle;
        }
        .chk-table tbody tr { transition: background .12s; }
        .chk-table tbody tr:hover td { background: #FAFBFF; }
        .chk-table tbody tr:last-child td { border-bottom: none; }

        .chk-inp {
          width: 100%; padding: 8px 11px;
          border: 1.5px solid #E2E8F0; border-radius: 8px;
          font-size: 13px; font-family: 'Outfit', sans-serif;
          color: #1E293B; background: #FAFBFF; outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .chk-inp:focus { border-color: #6366F1; box-shadow: 0 0 0 3px rgba(99,102,241,.1); background: #fff; }

        .chk-sel { position: relative; }
        .chk-sel select {
          width: 100%; padding: 8px 28px 8px 11px;
          border: 1.5px solid #E2E8F0; border-radius: 8px;
          font-size: 12.5px; font-family: 'Outfit', sans-serif;
          color: #1E293B; background: #FAFBFF; outline: none;
          appearance: none; cursor: pointer;
          transition: border-color .2s;
        }
        .chk-sel select:focus { border-color: #6366F1; }
        .chk-sel-icon { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); color: #94A3B8; pointer-events: none; }

        /* ── Status toggle ── */
        .status-tog {
          display: inline-flex; border-radius: 9px; overflow: hidden;
          border: 1.5px solid #E2E8F0; background: #F8FAFC;
        }
        .status-tog-btn {
          padding: 6px 12px; font-size: 11.5px; font-weight: 700;
          cursor: pointer; border: none; background: transparent;
          font-family: 'Outfit', sans-serif; transition: all .18s;
          white-space: nowrap;
        }
        .status-pass { background: #ECFDF5; color: #059669; }
        .status-fail { background: #FFF1F2; color: #E11D48; }
        .status-pend { color: #94A3B8; }

        /* ── Row remove btn ── */
        .row-remove {
          width: 30px; height: 30px; border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          background: #FFF1F2; color: #E11D48; border: 1px solid #FDA4AF;
          cursor: pointer; transition: all .18s; flex-shrink: 0;
        }
        .row-remove:hover { background: #F43F5E; color: #fff; border-color: #F43F5E; transform: scale(1.08); }

        /* ── Add row btn ── */
        .add-row-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 9px 18px; border-radius: 10px;
          border: 1.5px dashed #C4B5FD; background: #F5F3FF;
          color: #7C3AED; font-size: 13px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          font-family: 'Outfit', sans-serif;
        }
        .add-row-btn:hover { background: #EDE9FE; border-color: #8B5CF6; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(139,92,246,.2); }

        /* ── Toggle switch ── */
        .toggle-wrap { display: flex; align-items: center; gap: 10px; }
        .toggle-btn {
          width: 48px; height: 26px; border-radius: 13px; border: none;
          cursor: pointer; position: relative; transition: background .25s;
          flex-shrink: 0;
        }
        .toggle-on  { background: #6366F1; }
        .toggle-off { background: #E2E8F0; }
        .toggle-knob {
          position: absolute; top: 3px; width: 20px; height: 20px;
          border-radius: 50%; background: #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,.15);
          transition: left .25s cubic-bezier(.22,1,.36,1);
        }
        .toggle-on  .toggle-knob { left: 25px; }
        .toggle-off .toggle-knob { left: 3px; }
        .toggle-label { font-size: 13.5px; font-weight: 600; color: #475569; }

        /* ── Summary stats ── */
        .summary-stat {
          background: linear-gradient(135deg, #FAFBFF 0%, #F1F5F9 100%);
          border: 1px solid #E8EDF5;
          border-radius: 14px; padding: 18px 20px;
          position: relative; overflow: hidden;
          transition: transform .2s, box-shadow .2s;
        }
        .summary-stat:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(15,23,42,.08); }
        .summary-stat-val {
          font-size: 32px; font-weight: 900;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: -1.5px; line-height: 1;
        }
        .summary-stat-label { font-size: 12.5px; font-weight: 600; color: #64748B; margin-top: 5px; }

        /* ── Final status card ── */
        .final-status-card {
          border-radius: 14px; padding: 20px 24px;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 12px;
          border: 1px solid;
        }

        /* ── Action bar ── */
        .action-bar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 14px; flex-wrap: wrap;
          padding: 20px 28px;
          background: #fff;
          border-radius: 20px;
          border: 1px solid #E8EDF5;
          box-shadow: 0 2px 8px rgba(15,23,42,.05);
          margin-bottom: 24px;
          animation: popIn .5s .5s both cubic-bezier(.22,1,.36,1);
        }
        .action-btns {
          display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        }
        @media (max-width: 540px) {
          .action-bar { flex-direction: column; align-items: stretch; }
          .action-btns { flex-direction: column; }
          .action-btns button { width: 100%; justify-content: center; }
        }

        /* ── Buttons ── */
        .btn {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 10px 22px; border-radius: 11px; font-size: 13.5px;
          font-weight: 700; cursor: pointer; font-family: 'Outfit', sans-serif;
          transition: all .22s; white-space: nowrap; border: none;
        }
        .btn-ghost {
          background: #fff; border: 1.5px solid #E2E8F0; color: #64748B;
        }
        .btn-ghost:hover { border-color: #CBD5E1; background: #F8FAFC; transform: translateY(-1px); }
        .btn-secondary {
          background: #F8FAFC; border: 1.5px solid #E2E8F0; color: #374151;
        }
        .btn-secondary:hover { background: #F1F5F9; border-color: #CBD5E1; transform: translateY(-1px); }
        .btn-primary {
          background: linear-gradient(135deg, #6366F1, #8B5CF6);
          color: #fff; box-shadow: 0 4px 16px rgba(99,102,241,.35);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(99,102,241,.45); }
        .btn-success {
          background: linear-gradient(135deg, #10B981, #059669);
          color: #fff; box-shadow: 0 4px 16px rgba(16,185,129,.3);
        }
        .btn-success:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(16,185,129,.4); }

        /* ── Step indicator ── */
        .step-bar {
          display: flex; align-items: center; gap: 0;
          background: #fff; border-radius: 14px;
          border: 1px solid #E8EDF5; padding: 14px 24px;
          margin-bottom: 24px; overflow-x: auto;
          box-shadow: 0 2px 8px rgba(15,23,42,.04);
          animation: fadeSlideUp .45s both cubic-bezier(.22,1,.36,1);
        }
        .step { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .step-dot {
          width: 32px; height: 32px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 800; flex-shrink: 0;
          transition: all .2s;
        }
        .step-dot-active  { background: linear-gradient(135deg,#6366F1,#8B5CF6); color: #fff; box-shadow: 0 4px 12px rgba(99,102,241,.35); }
        .step-dot-done    { background: #ECFDF5; color: #059669; border: 2px solid #6EE7B7; }
        .step-dot-pending { background: #F8FAFC; color: #94A3B8; border: 2px solid #E2E8F0; }
        .step-label { font-size: 12.5px; font-weight: 600; color: #475569; }
        .step-label-active { color: #6366F1; }
        .step-line { flex: 1 1 0; height: 2px; background: #E2E8F0; margin: 0 10px; min-width: 20px; }
        .step-line-done { background: linear-gradient(90deg,#6EE7B7,#A7F3D0); }

        /* ── Toast ── */
        .toast {
          position: fixed; bottom: 28px; right: 28px; z-index: 9999;
          background: #1E293B; color: #fff; padding: 14px 20px;
          border-radius: 14px; font-size: 13.5px; font-weight: 600;
          display: flex; align-items: center; gap: 10px;
          box-shadow: 0 12px 32px rgba(15,23,42,.25);
          animation: successPop .4s cubic-bezier(.22,1,.36,1);
          font-family: 'Outfit', sans-serif;
        }

        /* ── Header ── */
        .page-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          flex-wrap: wrap; gap: 14px; margin-bottom: 24px;
          animation: fadeSlideUp .45s .02s both cubic-bezier(.22,1,.36,1);
        }

        /* ── Row number chip ── */
        .row-num {
          width: 24px; height: 24px; border-radius: 7px;
          background: #EEF2FF; color: #6366F1;
          font-size: 11px; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; font-family: 'JetBrains Mono', monospace;
        }

        /* ── scrollbar ── */
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #F1F5F9; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }

        /* ── checklist stats bar ── */
        .chk-stats {
          display: flex; gap: 12px; flex-wrap: wrap;
          padding: 14px 28px; background: #F8FAFC;
          border-top: 1px solid #F1F5F9;
        }
        .chk-stat-pill {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 13px; border-radius: 20px;
          font-size: 12px; font-weight: 700; border: 1px solid;
        }

        /* ── Auto-filled field glow ── */
        .inp-autofill {
          background: #FFFBF0 !important;
          border-color: #FDE68A !important;
          color: #92400E !important;
        }
      `}</style>

      <form className="ci-page" onSubmit={handleSubmit} autoComplete="off">

        {/* ── Toast notifications ── */}
        {savedDraft && (
          <div className="toast">
            <span style={{ color: "#34D399", display: "flex" }}><Icon.Check /></span>
            Draft saved successfully!
          </div>
        )}
        {submitted && (
          <div className="toast" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
            <span style={{ display: "flex" }}><Icon.Approve /></span>
            Inspection submitted for review!
          </div>
        )}

        {/* ══ PAGE HEADER ════════════════════════════════════════════════ */}
        <div className="page-header">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
              {["ERP Suite","Quality Control","Create Inspection"].map((b,i,arr) => (
                <span key={b} style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <span style={{ fontSize:12, color:i===arr.length-1?"#6366F1":"#94A3B8", fontWeight:i===arr.length-1?700:500 }}>{b}</span>
                  {i<arr.length-1 && <span style={{color:"#D1D5DB"}}>›</span>}
                </span>
              ))}
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
              <div style={{ width:50, height:50, borderRadius:15, background:"linear-gradient(135deg,#6366F1,#8B5CF6)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 20px rgba(99,102,241,.4)", flexShrink:0 }}>
                <Icon.Clipboard />
                <span style={{ position:"absolute", display:"none" }}>QC</span>
              </div>
              <div>
                <h1 style={{ fontSize:"clamp(18px,2.5vw,24px)", fontWeight:900, color:"#0F172A", letterSpacing:"-0.6px", lineHeight:1.1, fontFamily:"'Outfit',sans-serif" }}>
                  Create Inspection
                </h1>
                <p style={{ fontSize:12.5, color:"#94A3B8", marginTop:4 }}>
                  New QC entry · {new Date().toLocaleDateString("en-IN",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
                </p>
              </div>
              <span style={{ fontSize:11, fontWeight:800, color:"#7C3AED", background:"#F5F3FF", border:"1px solid #C4B5FD", borderRadius:20, padding:"4px 12px", letterSpacing:".05em" }}>
                DRAFT
              </span>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
            <div style={{ background:"#fff", border:"1px solid #E2E8F0", borderRadius:10, padding:"8px 14px", display:"flex", alignItems:"center", gap:6, fontSize:12, fontWeight:600, color:"#64748B" }}>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", color:"#6366F1", fontWeight:700 }}>{INSP_NO}</span>
            </div>
          </div>
        </div>

        {/* ══ STEP INDICATOR ═════════════════════════════════════════════ */}
        <div className="step-bar">
          {[
            { n:1, label:"Basic Details",   done:!!workOrder },
            { n:2, label:"Checklist",        done: rows.some(r=>r.parameter) },
            { n:3, label:"Summary",          done:!!totalChecked },
            { n:4, label:"Review & Submit",  done: submitted },
          ].map((s,i,arr)=>(
            <div key={s.n} style={{display:"flex",alignItems:"center",flex:i<arr.length-1?"1 1 auto":"0 0 auto",minWidth:0}}>
              <div className="step">
                <div className={`step-dot ${s.done?"step-dot-done":s.n===1?"step-dot-active":"step-dot-pending"}`}>
                  {s.done ? <Icon.Check /> : s.n}
                </div>
                <span className={`step-label ${s.n===1?"step-label-active":""}`}>{s.label}</span>
              </div>
              {i < arr.length-1 && <div className={`step-line ${s.done?"step-line-done":""}`}/>}
            </div>
          ))}
        </div>

        {/* ══ SECTION 1: BASIC DETAILS ═══════════════════════════════════ */}
        <SectionCard
          icon={<Icon.Hash />}
          title="Inspection Details"
          subtitle="Fill in the core inspection information"
          accent="#6366F1"
          animDelay=".08s"
        >
          <div className="form-grid-2">

            {/* Inspection No */}
            <Field label="Inspection No." hint="Auto-generated by system">
              <div className="inp-wrap">
                <span className="inp-icon"><Icon.Hash /></span>
                <input className="inp inp-has-icon inp-readonly" value={INSP_NO} readOnly />
                <span className="inp-badge"><Icon.Lock /> AUTO</span>
              </div>
            </Field>

            {/* Date */}
            <Field label="Inspection Date" required>
              <div className="inp-wrap">
                <span className="inp-icon"><Icon.Calendar /></span>
                <input type="date" className="inp inp-has-icon" value={date} onChange={e => setDate(e.target.value)} />
              </div>
            </Field>

            {/* Work Order – searchable dropdown */}
            <Field label="Work Order / Batch No." required hint="Search by ID or product name">
              <div className="dropdown-outer">
                <div className="inp-wrap" onClick={() => setWoOpen(o => !o)} style={{ cursor:"pointer" }}>
                  <span className="inp-icon"><Icon.Search /></span>
                  <input
                    className="inp inp-has-icon"
                    readOnly
                    placeholder="Select work order…"
                    value={workOrder}
                    style={{ cursor:"pointer" }}
                  />
                  <span className="inp-badge" style={{ right:10 }}><Icon.ChevDown /></span>
                </div>
                {woOpen && (
                  <div className="dropdown-panel">
                    <div className="dropdown-search-wrap">
                      <span className="dropdown-search-icon"><Icon.Search /></span>
                      <input
                        className="dropdown-search"
                        placeholder="Search work order or product…"
                        value={woSearch}
                        onChange={e => setWoSearch(e.target.value)}
                        autoFocus
                      />
                    </div>
                    <div className="dropdown-list">
                      {filteredWO.length === 0
                        ? <div className="dropdown-empty">No results found</div>
                        : filteredWO.map(w => (
                          <div
                            key={w.id}
                            className={`dropdown-item ${workOrder === w.id ? "selected" : ""}`}
                            onClick={() => { setWorkOrder(w.id); setWoOpen(false); setWoSearch(""); }}
                          >
                            <div>
                              <div className="dropdown-item-id">{w.id}</div>
                              <div className="dropdown-item-name">{w.product}</div>
                            </div>
                            <span style={{ fontSize:11.5, color:"#94A3B8" }}>Qty: {w.qty}</span>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                )}
              </div>
            </Field>

            {/* Product Name */}
            <Field label="Product Name" hint="Auto-fetched from work order">
              <div className="inp-wrap">
                <span className="inp-icon"><Icon.Package /></span>
                <input
                  className={`inp inp-has-icon ${selectedWO ? "inp-autofill" : "inp-readonly"}`}
                  value={selectedWO?.product || ""}
                  placeholder="Select work order to auto-fill"
                  readOnly
                />
                {selectedWO && <span className="inp-badge" style={{ background:"#FEF3C7", color:"#92400E" }}><Icon.Info /> FETCHED</span>}
              </div>
            </Field>

            {/* Quantity Produced */}
            <Field label="Quantity Produced" required hint={selectedWO ? `Work order qty: ${selectedWO.qty}` : ""}>
              <div className="inp-wrap">
                <span className="inp-icon"><Icon.Layers /></span>
                <input
                  type="number"
                  min="0"
                  className="inp inp-has-icon"
                  placeholder="Enter quantity"
                  value={qtyProduced}
                  onChange={e => setQtyProduced(e.target.value)}
                />
              </div>
            </Field>

            {/* Inspection Type */}
            <Field label="Inspection Type" required>
              <div className="sel-wrap">
                <select className="sel" value={inspType} onChange={e => setInspType(e.target.value)} style={{ paddingRight:36 }}>
                  <option value="">Select type…</option>
                  <option value="incoming">Incoming Inspection</option>
                  <option value="inprocess">In-Process Inspection</option>
                  <option value="final">Final Inspection</option>
                </select>
                <span className="chev"><Icon.ChevDown /></span>
              </div>
            </Field>
          </div>

          {/* Info strip */}
          {selectedWO && (
            <div style={{ marginTop:20, background:"linear-gradient(135deg,#EEF2FF,#E0E7FF)", border:"1px solid #C7D2FE", borderRadius:12, padding:"12px 18px", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
              <span style={{ color:"#6366F1", display:"flex" }}><Icon.Info /></span>
              <span style={{ fontSize:12.5, color:"#3730A3", fontWeight:500 }}>
                Work order <strong>{selectedWO.id}</strong> — <strong>{selectedWO.product}</strong> — Production Qty: <strong>{selectedWO.qty}</strong> units
              </span>
            </div>
          )}
        </SectionCard>

        {/* ══ SECTION 2: CHECKLIST ═══════════════════════════════════════ */}
        <SectionCard
          icon={<Icon.Activity />}
          title="Inspection Parameters"
          subtitle="Add QC checklist parameters and record actual values"
          accent="#8B5CF6"
          animDelay=".16s"
        >
          <div className="table-outer">
            <table className="chk-table">
              <thead>
                <tr>
                  <th style={{ width:36 }}>#</th>
                  <th style={{ minWidth:180 }}>Parameter Name</th>
                  <th style={{ minWidth:130 }}>Standard Value</th>
                  <th style={{ minWidth:130 }}>Actual Value</th>
                  <th style={{ minWidth:130 }}>Status</th>
                  <th style={{ minWidth:160 }}>Remarks</th>
                  <th style={{ width:44 }}></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr key={row.id}>
                    <td><span className="row-num">{idx + 1}</span></td>

                    {/* Parameter */}
                    <td>
                      <div className="chk-sel">
                        <select
                          className="chk-inp"
                          style={{ appearance:"none", paddingRight:26, cursor:"pointer" }}
                          value={row.parameter}
                          onChange={e => updateRow(row.id, "parameter", e.target.value)}
                        >
                          <option value="">Select parameter…</option>
                          {PARAM_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <span className="chk-sel-icon"><Icon.ChevDown /></span>
                      </div>
                    </td>

                    {/* Standard */}
                    <td>
                      <input
                        className="chk-inp"
                        placeholder="e.g. 50mm ± 0.1"
                        value={row.standard}
                        onChange={e => updateRow(row.id, "standard", e.target.value)}
                      />
                    </td>

                    {/* Actual */}
                    <td>
                      <input
                        className="chk-inp"
                        placeholder="Enter actual"
                        value={row.actual}
                        onChange={e => updateRow(row.id, "actual", e.target.value)}
                        style={{
                          borderColor: row.status==="pass" ? "#6EE7B7" : row.status==="fail" ? "#FDA4AF" : "#E2E8F0",
                          background: row.status==="pass" ? "#ECFDF5" : row.status==="fail" ? "#FFF1F2" : "#FAFBFF",
                        }}
                      />
                    </td>

                    {/* Status */}
                    <td>
                      <div className="status-tog">
                        <button type="button" className={`status-tog-btn ${row.status==="pass" ? "status-pass" : "status-pend"}`}
                          onClick={() => updateRow(row.id, "status", row.status==="pass" ? "pending" : "pass")}>
                          ✓ Pass
                        </button>
                        <button type="button" className={`status-tog-btn ${row.status==="fail" ? "status-fail" : "status-pend"}`}
                          onClick={() => updateRow(row.id, "status", row.status==="fail" ? "pending" : "fail")}>
                          ✕ Fail
                        </button>
                      </div>
                    </td>

                    {/* Remarks */}
                    <td>
                      <input
                        className="chk-inp"
                        placeholder="Optional note…"
                        value={row.remarks}
                        onChange={e => updateRow(row.id, "remarks", e.target.value)}
                      />
                    </td>

                    {/* Remove */}
                    <td>
                      <button type="button" className="row-remove" onClick={() => removeRow(row.id)} title="Remove row">
                        <Icon.Trash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Checklist stats bar */}
          <div className="chk-stats">
            <span className="chk-stat-pill" style={{ background:"#F8FAFC", color:"#64748B", borderColor:"#E2E8F0" }}>
              Total: <strong>{rows.length}</strong>
            </span>
            <span className="chk-stat-pill" style={{ background:"#ECFDF5", color:"#059669", borderColor:"#6EE7B7" }}>
              <span style={{width:6,height:6,borderRadius:"50%",background:"#10B981",display:"inline-block"}}/>
              Pass: <strong>{passCount}</strong>
            </span>
            <span className="chk-stat-pill" style={{ background:"#FFF1F2", color:"#E11D48", borderColor:"#FDA4AF" }}>
              <span style={{width:6,height:6,borderRadius:"50%",background:"#F43F5E",display:"inline-block"}}/>
              Fail: <strong>{failCount}</strong>
            </span>
            <span className="chk-stat-pill" style={{ background:"#FFFBEB", color:"#D97706", borderColor:"#FCD34D" }}>
              Pending: <strong>{rows.length - passCount - failCount}</strong>
            </span>
          </div>

          {/* Add row button */}
          <div style={{ padding:"16px 28px 0" }}>
            <button type="button" className="add-row-btn" onClick={addRow}>
              <Icon.Plus /> Add Parameter
            </button>
          </div>
        </SectionCard>

        {/* ══ SECTION 3: SUMMARY ═════════════════════════════════════════ */}
        <SectionCard
          icon={<Icon.Shield />}
          title="Inspection Summary"
          subtitle="Record final quantities and overall inspection outcome"
          accent="#10B981"
          animDelay=".24s"
        >
          {/* Quantity Grid */}
          <div className="form-grid-3" style={{ marginBottom: 24 }}>
            <Field label="Total Checked Quantity" required>
              <div className="inp-wrap">
                <span className="inp-icon"><Icon.Layers /></span>
                <input type="number" min="0" className="inp inp-has-icon" placeholder="0"
                  value={totalChecked} onChange={e => setTotalChecked(e.target.value)} />
              </div>
            </Field>
            <Field label="Approved Quantity" required>
              <div className="inp-wrap">
                <span className="inp-icon" style={{ color:"#10B981" }}><Icon.Check /></span>
                <input type="number" min="0" className="inp inp-has-icon" placeholder="0"
                  value={approvedQty} onChange={e => setApprovedQty(e.target.value)}
                  style={{ borderColor: approvedQty ? "#6EE7B7" : undefined }} />
              </div>
            </Field>
            <Field label="Rejected Quantity" required>
              <div className="inp-wrap">
                <span className="inp-icon" style={{ color:"#F43F5E" }}><Icon.X /></span>
                <input type="number" min="0" className="inp inp-has-icon" placeholder="0"
                  value={rejectedQty} onChange={e => setRejectedQty(e.target.value)}
                  style={{ borderColor: rejectedQty && parseInt(rejectedQty)>0 ? "#FDA4AF" : undefined }} />
              </div>
            </Field>
          </div>

          {/* Summary stats display */}
          <div className="form-grid-4" style={{ marginBottom: 24 }}>
            {[
              { label:"Total Checked", val: totalChecked || "—", color:"#6366F1", bg:"#EEF2FF" },
              { label:"Approved",      val: approvedQty  || "—", color:"#10B981", bg:"#ECFDF5" },
              { label:"Rejected",      val: rejectedQty  || "—", color:"#F43F5E", bg:"#FFF1F2" },
              { label:"Pass Rate",
                val: (totalChecked && approvedQty)
                  ? `${Math.round((parseInt(approvedQty)/parseInt(totalChecked))*100)}%`
                  : "—",
                color:"#F59E0B", bg:"#FFFBEB" },
            ].map(s => (
              <div key={s.label} className="summary-stat">
                <div className="summary-stat-val" style={{ color: s.color }}>{s.val}</div>
                <div className="summary-stat-label">{s.label}</div>
                <div style={{ position:"absolute", top:0, right:0, width:60, height:60, borderRadius:"0 14px 0 60px", background:s.bg, opacity:.7 }}/>
              </div>
            ))}
          </div>

          {/* Rework + Final Status */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            <div style={{ background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:14, padding:"18px 20px" }}>
              <div style={{ fontSize:13, fontWeight:700, color:"#374151", marginBottom:12 }}>Rework Required?</div>
              <Toggle value={rework} onChange={setRework} />
              {rework && (
                <div style={{ marginTop:12, fontSize:12, color:"#7C3AED", background:"#F5F3FF", border:"1px solid #C4B5FD", borderRadius:8, padding:"8px 12px" }}>
                  ⚠ Units will be flagged for rework queue
                </div>
              )}
            </div>

            {/* Final status */}
            <div className={`final-status-card`} style={{
              background: finalStatus==="approved" ? "#ECFDF5" : finalStatus==="rejected" ? "#FFF1F2" : finalStatus==="rework" ? "#F5F3FF" : "#F8FAFC",
              borderColor: finalStatus==="approved" ? "#6EE7B7" : finalStatus==="rejected" ? "#FDA4AF" : finalStatus==="rework" ? "#C4B5FD" : "#E2E8F0",
            }}>
              <div>
                <div style={{ fontSize:11.5, fontWeight:700, color:"#94A3B8", letterSpacing:".06em", marginBottom:8 }}>FINAL STATUS</div>
                <StatusBadge status={finalStatus} />
                <div style={{ fontSize:11.5, color:"#94A3B8", marginTop:8 }}>
                  {finalStatus==="pending" ? "Enter quantities to calculate" :
                   finalStatus==="approved" ? "All units passed inspection" :
                   finalStatus==="rejected" ? "Batch failed — requires review" :
                   "Batch requires rework before approval"}
                </div>
              </div>
              <div style={{ fontSize:36, opacity:.15 }}>
                {finalStatus==="approved" ? "✓" : finalStatus==="rejected" ? "✕" : finalStatus==="rework" ? "⟳" : "?"}
              </div>
            </div>
          </div>
        </SectionCard>

        {/* ══ ACTION BAR ═════════════════════════════════════════════════ */}
        <div className="action-bar">
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <Icon.AlertTri />
            <span style={{ fontSize:12.5, color:"#94A3B8" }}>
              Fields marked <span style={{ color:"#F43F5E", fontWeight:700 }}>*</span> are required before submission
            </span>
          </div>
          <div className="action-btns">
            <button type="button" className="btn btn-secondary" onClick={handleDraft}>
              <Icon.Save /> Save Draft
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon.Send /> Submit Inspection
            </button>
            <button type="button" className="btn btn-success">
              <Icon.Approve /> Approve
            </button>
          </div>
        </div>

      </form>
    </>
  );
}