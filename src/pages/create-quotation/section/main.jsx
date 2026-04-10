import { useState, useCallback } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

  :root {
    --bg:        #F0F2F7;
    --surface:   #FFFFFF;
    --border:    #E2E6EF;
    --text:      #1A1F36;
    --muted:     #6B7280;
    --accent:    #3B5BDB;
    --accent-lt: #EEF2FF;
    --success:   #12B76A;
    --warn:      #F79009;
    --danger:    #F04438;
    --radius:    12px;
    --shadow:    0 1px 4px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.06);
    --font:      'DM Sans', sans-serif;
    --mono:      'DM Mono', monospace;
  }

  .cq-root * { box-sizing: border-box; margin: 0; padding: 0; }
  .cq-root { font-family: var(--font); background: var(--bg); padding: 24px; min-height: 100vh; color: var(--text); }

  /* ── Layout ── */
  .cq-grid { display: grid; grid-template-columns: 1fr 340px; gap: 20px; align-items: start; }
  @media(max-width:1024px){ .cq-grid { display: block; } }

  /* ── Top Bar ── */
  .cq-topbar { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:24px; }
  .cq-breadcrumb { display:flex; align-items:center; gap:6px; font-size:13px; color:var(--muted); }
  .cq-breadcrumb a { color:var(--accent); text-decoration:none; font-weight:500; }
  .cq-breadcrumb a:hover { text-decoration:underline; }
  .cq-title { font-size:22px; font-weight:700; color:var(--text); margin-top:4px; letter-spacing:-.4px; }

  /* ── Stepper ── */
  .cq-stepper-wrap { overflow-x:auto; padding-bottom:4px; }
  .cq-stepper { display:flex; align-items:center; gap:0; min-width:max-content; }
  .cq-step { display:flex; align-items:center; gap:8px; position:relative; }
  .cq-step-inner { display:flex; align-items:center; gap:8px; padding:6px 16px 6px 10px; border-radius:30px; transition:background .2s; }
  .cq-step-dot { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; transition:.2s; }
  .cq-step-label { font-size:12px; font-weight:600; white-space:nowrap; }
  .cq-step-conn { width:24px; height:2px; flex-shrink:0; }

  .cq-step.done .cq-step-dot  { background:var(--success); color:#fff; }
  .cq-step.done .cq-step-label { color:var(--success); }
  .cq-step.done .cq-step-conn  { background:var(--success); }

  .cq-step.active .cq-step-inner { background:var(--accent-lt); }
  .cq-step.active .cq-step-dot   { background:var(--accent); color:#fff; box-shadow:0 0 0 4px rgba(59,91,219,.18); }
  .cq-step.active .cq-step-label { color:var(--accent); }
  .cq-step.active .cq-step-conn  { background:var(--border); }

  .cq-step.pending .cq-step-dot  { background:var(--border); color:var(--muted); }
  .cq-step.pending .cq-step-label{ color:var(--muted); }
  .cq-step.pending .cq-step-conn  { background:var(--border); }

  /* ── Card ── */
  .cq-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); box-shadow:var(--shadow); padding:24px; margin-bottom:20px; }
  .cq-card-title { font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:.7px; color:var(--muted); margin-bottom:20px; display:flex; align-items:center; gap:8px; }
  .cq-card-title svg { opacity:.6; }

  /* ── Form ── */
  .cq-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
  .cq-grid3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }
  @media(max-width:640px){ .cq-grid2,.cq-grid3 { grid-template-columns:1fr; } }
  .cq-field { display:flex; flex-direction:column; gap:6px; }
  .cq-field.span2 { grid-column:span 2; }
  @media(max-width:640px){ .cq-field.span2 { grid-column:span 1; } }
  .cq-label { font-size:12px; font-weight:600; color:var(--muted); letter-spacing:.3px; }
  .cq-input, .cq-select, .cq-textarea {
    width:100%; padding:9px 12px; border:1.5px solid var(--border); border-radius:8px;
    font-family:var(--font); font-size:14px; color:var(--text); background:var(--surface);
    transition:border-color .15s, box-shadow .15s; outline:none;
  }
  .cq-input:focus, .cq-select:focus, .cq-textarea:focus {
    border-color:var(--accent); box-shadow:0 0 0 3px rgba(59,91,219,.12);
  }
  .cq-input[readonly] { background:#F8F9FC; color:var(--muted); cursor:default; }
  .cq-textarea { resize:vertical; min-height:80px; }
  .cq-select { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 10px center; padding-right:30px; }

  /* ── Table ── */
  .cq-table-wrap { overflow-x:auto; border-radius:8px; border:1px solid var(--border); }
  table.cq-table { width:100%; border-collapse:collapse; min-width:780px; }
  .cq-table thead tr { background:#F8F9FC; }
  .cq-table th { padding:10px 12px; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px; color:var(--muted); text-align:left; border-bottom:1px solid var(--border); white-space:nowrap; }
  .cq-table td { padding:8px 10px; border-bottom:1px solid var(--border); vertical-align:middle; }
  .cq-table tbody tr:last-child td { border-bottom:none; }
  .cq-table tbody tr:hover { background:#FAFBFF; }
  .cq-table .cq-input { padding:7px 10px; font-size:13px; }
  .cq-table .cq-select { padding:7px 28px 7px 10px; font-size:13px; }
  .cq-row-total { font-family:var(--mono); font-size:13px; font-weight:600; color:var(--text); white-space:nowrap; }
  .btn-remove { background:none; border:none; cursor:pointer; color:var(--danger); padding:4px; border-radius:6px; display:flex; align-items:center; transition:background .15s; }
  .btn-remove:hover { background:#FEF3F2; }
  .btn-add-item { display:flex; align-items:center; gap:6px; background:var(--accent-lt); color:var(--accent); border:1.5px dashed var(--accent); border-radius:8px; padding:8px 16px; font-size:13px; font-weight:600; cursor:pointer; margin-top:12px; transition:.15s; }
  .btn-add-item:hover { background:#E0E7FF; }

  /* ── Summary ── */
  .summary-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border); font-size:14px; }
  .summary-row:last-child { border-bottom:none; }
  .summary-row.grand { padding:12px 0 0; margin-top:4px; font-size:16px; font-weight:700; color:var(--accent); }
  .summary-label { color:var(--muted); font-weight:500; }
  .summary-value { font-family:var(--mono); font-weight:600; }
  .cq-divider { border:none; border-top:1px solid var(--border); margin:12px 0; }

  /* ── Status Badge ── */
  .badge { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; letter-spacing:.3px; text-transform:uppercase; }
  .badge-draft     { background:#FEF3F2; color:#B42318; }
  .badge-approval  { background:#FFF6ED; color:#B54708; }
  .badge-sent      { background:#EEF2FF; color:#3B5BDB; }
  .badge-finalized { background:#ECFDF3; color:#027A48; }

  /* ── Approval toggle ── */
  .toggle-wrap { display:flex; align-items:center; gap:10px; cursor:pointer; user-select:none; }
  .toggle-track { width:40px; height:22px; border-radius:11px; background:var(--border); position:relative; transition:.2s; flex-shrink:0; }
  .toggle-track.on { background:var(--accent); }
  .toggle-thumb { width:18px; height:18px; border-radius:50%; background:#fff; position:absolute; top:2px; left:2px; transition:.2s; box-shadow:0 1px 3px rgba(0,0,0,.18); }
  .toggle-track.on .toggle-thumb { left:20px; }
  .toggle-label { font-size:13px; font-weight:600; color:var(--text); }

  /* ── Buttons ── */
  .btn { display:inline-flex; align-items:center; gap:6px; padding:9px 18px; border-radius:8px; font-family:var(--font); font-size:13px; font-weight:600; cursor:pointer; border:none; transition:.15s; white-space:nowrap; }
  .btn-primary { background:var(--accent); color:#fff; }
  .btn-primary:hover { background:#2F4AC0; }
  .btn-outline { background:var(--surface); color:var(--text); border:1.5px solid var(--border); }
  .btn-outline:hover { background:#F4F6FB; }
  .btn-ghost { background:transparent; color:var(--muted); border:1.5px solid var(--border); }
  .btn-ghost:hover { color:var(--text); background:var(--border); }
  .cq-actions { display:flex; flex-direction:column; gap:10px; }
  .cq-actions .btn { width:100%; justify-content:center; }
`;

// ─── Static Data ──────────────────────────────────────────────────────────────
const STEPS = [
  { id: "prepare",  label: "Prepare",  state: "done" },
  { id: "approval", label: "Approval", state: "active" },
  { id: "send",     label: "Send",     state: "pending" },
  { id: "finalize", label: "Finalize", state: "pending" },
  { id: "po",       label: "PO",       state: "pending" },
  { id: "confirm",  label: "Confirm",  state: "pending" },
];

const UNITS    = ["Nos", "Kg", "L", "Mtrs", "Sqft", "Box", "Set"];
const TAX_OPTS = ["0%", "5%", "12%", "18%", "28%"];
const PAYMENT  = ["Advance", "Net 15", "Net 30", "Net 60", "50% Advance"];
const STATUSES = ["Draft", "Submit for Approval", "Sent", "Negotiation", "Finalized"];
const STATUS_BADGE = { Draft:"draft", "Submit for Approval":"approval", Sent:"sent", Finalized:"finalized", Negotiation:"approval" };

const emptyItem = () => ({
  id: Date.now() + Math.random(),
  desc: "", hsn: "", qty: 1, unit: "Nos", price: 0, disc: 0, tax: 18, total: 0,
});

const calcItem = (it) => {
  const base = it.qty * it.price;
  const disc = base * (it.disc / 100);
  const taxable = base - disc;
  return +(taxable + taxable * (it.tax / 100)).toFixed(2);
};

// ─── Icons (inline SVG helpers) ───────────────────────────────────────────────
const Icon = ({ d, size = 16, stroke = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const CheckIcon  = () => <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const TrashIcon  = () => <Icon d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>;
const PlusIcon   = () => <Icon d="M12 5v14M5 12h14"/>;
const SendIcon   = () => <Icon d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>;
const SaveIcon   = () => <Icon d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8"/>;
const BackIcon   = () => <Icon d="M19 12H5M12 19l-7-7 7-7"/>;

// ─── Sub-components ───────────────────────────────────────────────────────────
function Stepper() {
  return (
    <div className="cq-stepper-wrap">
      <div className="cq-stepper">
        {STEPS.map((s, i) => (
          <div key={s.id} className={`cq-step ${s.state}`}>
            <div className="cq-step-inner">
              <div className="cq-step-dot">
                {s.state === "done" ? <CheckIcon /> : i + 1}
              </div>
              <span className="cq-step-label">{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div className="cq-step-conn" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function CardTitle({ icon, children }) {
  return (
    <div className="cq-card-title">
      {icon}
      {children}
    </div>
  );
}

function Field({ label, children, span2 }) {
  return (
    <div className={`cq-field${span2 ? " span2" : ""}`}>
      <label className="cq-label">{label}</label>
      {children}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CreateQuotation() {
  // Form state
  const [form, setForm] = useState({
    quotNo:       "QT-2024-00142",
    quoteDate:    "2024-11-15",
    validUntil:   "2024-12-15",
    opportunity:  "",
    preparedBy:   "",
    customer:     "",
    contact:      "",
    email:        "",
    phone:        "",
    billing:      "",
    paymentTerms: "Net 30",
    delivery:     "",
    warranty:     "",
    terms:        "",
    internalNotes:"",
    addDiscount:  0,
    roundOff:     0,
    status:       "Submit for Approval",
    approvalMgr:  "",
    approvalNote: "",
  });

  const [items, setItems]       = useState([emptyItem()]);
  const [requireApproval, setRA] = useState(true);

  const upd = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  // Item helpers
  const addItem    = () => setItems((p) => [...p, emptyItem()]);
  const removeItem = (id) => setItems((p) => p.filter((x) => x.id !== id));
  const updItem    = useCallback((id, field, val) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const updated = { ...it, [field]: val };
        updated.total = calcItem(updated);
        return updated;
      })
    );
  }, []);

  // Summary calcs
  const subtotal   = items.reduce((s, it) => s + it.qty * it.price, 0);
  const totalDisc  = items.reduce((s, it) => s + it.qty * it.price * (it.disc / 100), 0) + Number(form.addDiscount);
  const taxable    = subtotal - totalDisc;
  const gst        = items.reduce((s, it) => {
    const b = it.qty * it.price * (1 - it.disc / 100);
    return s + b * (it.tax / 100);
  }, 0);
  const grand = +(taxable + gst + Number(form.roundOff)).toFixed(2);

  const fmt = (n) => `₹ ${Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

  return (
    <>
      <style>{css}</style>
      <div className="cq-root">
        {/* ── Top Bar ── */}
        <div className="cq-topbar">
          <div>
            {/* <nav className="cq-breadcrumb">
              <a href="#">Quotations</a>
              <span>›</span>
              <span>New Quotation</span>
            </nav> */}
            <h1 className="cq-title">Create Quotation</h1>
          </div>
          <Stepper />
        </div>

        {/* ── Main Grid ── */}
        <div className="cq-grid">
          {/* LEFT COLUMN */}
          <div>
            {/* Quotation Details */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />}>
                Quotation Details
              </CardTitle>
              <div className="cq-grid2">
                <Field label="Quotation Number">
                  <input className="cq-input" readOnly value={form.quotNo} style={{ fontFamily: "var(--mono)", fontWeight: 600 }} />
                </Field>
                <Field label="Quote Date">
                  <input className="cq-input" type="date" value={form.quoteDate} onChange={upd("quoteDate")} />
                </Field>
                <Field label="Valid Until">
                  <input className="cq-input" type="date" value={form.validUntil} onChange={upd("validUntil")} />
                </Field>
                <Field label="Linked Opportunity">
                  <select className="cq-select" value={form.opportunity} onChange={upd("opportunity")}>
                    <option value="">— Select Opportunity —</option>
                    <option>ERP System Upgrade</option>
                    <option>Annual Maintenance</option>
                    <option>Module Addition</option>
                  </select>
                </Field>
                <Field label="Prepared By" span2>
                  <select className="cq-select" value={form.preparedBy} onChange={upd("preparedBy")}>
                    <option value="">— Select User —</option>
                    <option>Rahul Sharma</option>
                    <option>Priya Mehta</option>
                    <option>Anil Kumar</option>
                  </select>
                </Field>
              </div>
            </div>

            {/* Customer / Bill To */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />}>
                Customer / Bill To
              </CardTitle>
              <div className="cq-grid2">
                <Field label="Customer Name">
                  <select className="cq-select" value={form.customer} onChange={upd("customer")}>
                    <option value="">— Select Customer —</option>
                    <option>Tata Consultancy Services</option>
                    <option>Infosys Ltd.</option>
                    <option>Wipro Technologies</option>
                    <option>HCL Technologies</option>
                  </select>
                </Field>
                <Field label="Contact Person">
                  <input className="cq-input" placeholder="e.g. Suresh Nair" value={form.contact} onChange={upd("contact")} />
                </Field>
                <Field label="Email">
                  <input className="cq-input" type="email" placeholder="contact@company.com" value={form.email} onChange={upd("email")} />
                </Field>
                <Field label="Phone">
                  <input className="cq-input" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={upd("phone")} />
                </Field>
                <Field label="Billing Address" span2>
                  <textarea className="cq-textarea" rows={3} placeholder="Street, City, State, PIN" value={form.billing} onChange={upd("billing")} />
                </Field>
              </div>
            </div>

            {/* Line Items */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />}>
                Line Items
              </CardTitle>
              <div className="cq-table-wrap">
                <table className="cq-table">
                  <thead>
                    <tr>
                      <th style={{ minWidth: 180 }}>Description</th>
                      <th style={{ width: 90 }}>HSN/SAC</th>
                      <th style={{ width: 70 }}>Qty</th>
                      <th style={{ width: 90 }}>Unit</th>
                      <th style={{ width: 110 }}>Unit Price</th>
                      <th style={{ width: 80 }}>Disc %</th>
                      <th style={{ width: 80 }}>Tax %</th>
                      <th style={{ width: 110 }}>Total</th>
                      <th style={{ width: 40 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it) => (
                      <tr key={it.id}>
                        <td><input className="cq-input" placeholder="Item / Service description" value={it.desc} onChange={(e) => updItem(it.id, "desc", e.target.value)} /></td>
                        <td><input className="cq-input" placeholder="998314" value={it.hsn} onChange={(e) => updItem(it.id, "hsn", e.target.value)} /></td>
                        <td><input className="cq-input" type="number" min="1" value={it.qty} onChange={(e) => updItem(it.id, "qty", +e.target.value)} /></td>
                        <td>
                          <select className="cq-select" value={it.unit} onChange={(e) => updItem(it.id, "unit", e.target.value)}>
                            {UNITS.map((u) => <option key={u}>{u}</option>)}
                          </select>
                        </td>
                        <td><input className="cq-input" type="number" min="0" step="0.01" value={it.price} onChange={(e) => updItem(it.id, "price", +e.target.value)} /></td>
                        <td><input className="cq-input" type="number" min="0" max="100" value={it.disc} onChange={(e) => updItem(it.id, "disc", +e.target.value)} /></td>
                        <td>
                          <select className="cq-select" value={it.tax} onChange={(e) => updItem(it.id, "tax", +e.target.value)}>
                            {[0,5,12,18,28].map((t) => <option key={t} value={t}>{t}%</option>)}
                          </select>
                        </td>
                        <td><span className="cq-row-total">{fmt(it.total)}</span></td>
                        <td>
                          <button className="btn-remove" onClick={() => removeItem(it.id)} title="Remove">
                            <TrashIcon />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-add-item" onClick={addItem}>
                <PlusIcon /> Add Item
              </button>
            </div>

            {/* Terms & Conditions */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 0 2-2h2a2 2 0 0 0 2 2" />}>
                Terms &amp; Conditions
              </CardTitle>
              <div className="cq-grid2">
                <Field label="Payment Terms">
                  <select className="cq-select" value={form.paymentTerms} onChange={upd("paymentTerms")}>
                    {PAYMENT.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </Field>
                <Field label="Delivery Timeline">
                  <input className="cq-input" placeholder="e.g. 4–6 weeks" value={form.delivery} onChange={upd("delivery")} />
                </Field>
                <Field label="Warranty">
                  <input className="cq-input" placeholder="e.g. 1 Year On-site" value={form.warranty} onChange={upd("warranty")} />
                </Field>
                <Field label="Terms &amp; Conditions" span2>
                  <textarea className="cq-textarea" rows={4} placeholder="Enter standard terms &amp; conditions…" value={form.terms} onChange={upd("terms")} />
                </Field>
                <Field label="Internal Notes" span2>
                  <textarea className="cq-textarea" rows={3} placeholder="Internal remarks (not visible to customer)…" value={form.internalNotes} onChange={upd("internalNotes")} />
                </Field>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {/* Amount Summary */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zM12 6v6l4 2" />}>
                Amount Summary
              </CardTitle>
              <div className="summary-row"><span className="summary-label">Subtotal</span><span className="summary-value">{fmt(subtotal)}</span></div>
              <div className="summary-row"><span className="summary-label">Discount</span><span className="summary-value" style={{ color: "var(--danger)" }}>− {fmt(totalDisc)}</span></div>
              <div className="summary-row"><span className="summary-label">Taxable Amount</span><span className="summary-value">{fmt(taxable)}</span></div>
              <div className="summary-row"><span className="summary-label">GST</span><span className="summary-value">{fmt(gst)}</span></div>
              <hr className="cq-divider" />
              <div style={{ marginBottom: 16 }}>
                <Field label="Additional Discount (₹)">
                  <input className="cq-input" type="number" min="0" value={form.addDiscount} onChange={upd("addDiscount")} />
                </Field>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Field label="Round Off (₹)">
                  <input className="cq-input" type="number" step="0.01" value={form.roundOff} onChange={upd("roundOff")} />
                </Field>
              </div>
              <div style={{ background: "var(--accent-lt)", borderRadius: 10, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, color: "var(--accent)", fontSize: 15 }}>Grand Total</span>
                <span style={{ fontFamily: "var(--mono)", fontWeight: 800, color: "var(--accent)", fontSize: 18 }}>{fmt(grand)}</span>
              </div>
            </div>

            {/* Approval */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />}>
                Approval
              </CardTitle>
              <div
                className="toggle-wrap"
                style={{ marginBottom: 16 }}
                onClick={() => setRA((p) => !p)}
              >
                <div className={`toggle-track ${requireApproval ? "on" : ""}`}>
                  <div className="toggle-thumb" />
                </div>
                <span className="toggle-label">Requires Approval</span>
              </div>
              {requireApproval && (
                <>
                  <Field label="Approval Manager" >
                    <select className="cq-select" value={form.approvalMgr} onChange={upd("approvalMgr")} style={{ marginBottom: 12 }}>
                      <option value="">— Select Manager —</option>
                      <option>Vikram Iyer (VP Sales)</option>
                      <option>Deepa Rao (CFO)</option>
                      <option>Manish Gupta (Director)</option>
                    </select>
                  </Field>
                  <div style={{ marginTop: 12 }}>
                    <Field label="Reason / Notes">
                      <textarea className="cq-textarea" rows={3} placeholder="Reason for approval request…" value={form.approvalNote} onChange={upd("approvalNote")} />
                    </Field>
                  </div>
                </>
              )}
            </div>

            {/* Status & Actions */}
            <div className="cq-card">
              <CardTitle icon={<Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />}>
                Status &amp; Actions
              </CardTitle>
              <div style={{ marginBottom: 16 }}>
                <Field label="Quotation Status">
                  <select className="cq-select" value={form.status} onChange={upd("status")}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <div style={{ marginTop: 8 }}>
                  <span className={`badge badge-${STATUS_BADGE[form.status] || "draft"}`}>
                    ● {form.status}
                  </span>
                </div>
              </div>
              <hr className="cq-divider" />
              <div className="cq-actions">
                <button className="btn btn-primary"><SendIcon /> Send to Customer</button>
                <button className="btn btn-outline"><SaveIcon /> Save as Draft</button>
                <button className="btn btn-ghost"><BackIcon /> Back to Quotations</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}