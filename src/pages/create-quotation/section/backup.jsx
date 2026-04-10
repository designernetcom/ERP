import { useState, useCallback } from "react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --page:      #F4F6FB;
  --white:     #FFFFFF;
  --border:    rgba(99,102,241,0.10);
  --border-md: rgba(99,102,241,0.20);
  --txt:       #0F172A;
  --txt2:      #475569;
  --txt3:      #94A3B8;
  --a:         #6366F1;
  --a2:        #818CF8;
  --a-lt:      #EEF2FF;
  --a-bg:      rgba(99,102,241,0.06);
  --green:     #10B981;
  --green-lt:  #ECFDF5;
  --amber:     #F59E0B;
  --amber-lt:  #FFFBEB;
  --rose:      #F43F5E;
  --rose-lt:   #FFF1F2;
  --sky:       #0EA5E9;
  --sky-lt:    #F0F9FF;
  --violet:    #8B5CF6;
  --violet-lt: #F5F3FF;
  --sh-sm:     0 1px 3px rgba(15,23,42,.05), 0 1px 2px rgba(15,23,42,.04);
  --sh:        0 4px 16px rgba(15,23,42,.06), 0 1px 4px rgba(15,23,42,.04);
  --sh-md:     0 10px 32px rgba(15,23,42,.09), 0 2px 8px rgba(15,23,42,.04);
  --sh-accent: 0 8px 28px rgba(99,102,241,.28);
  --r:         14px;
  --r-sm:      10px;
  --r-xs:      8px;
  --font:      'Outfit', sans-serif;
  --mono:      'JetBrains Mono', monospace;
}

.qr { background: var(--page); min-height: 100vh; font-family: var(--font); color: var(--txt); position: relative; }

.qr::before {
  content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
  background:
    radial-gradient(ellipse 800px 600px at -5% -10%, rgba(99,102,241,.07) 0%, transparent 65%),
    radial-gradient(ellipse 500px 400px at 105% 105%, rgba(139,92,246,.06) 0%, transparent 65%),
    radial-gradient(ellipse 400px 300px at 65% 10%, rgba(14,165,233,.04) 0%, transparent 60%);
}

.qr-wrap { position:relative; z-index:1; padding:28px 28px 72px; max-width:1560px; margin:0 auto; }
@media(max-width:768px){ .qr-wrap { padding:16px 14px 56px; } }

/* ── Top bar ── */
.qr-top { display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:16px; margin-bottom:28px; }
.qr-eyebrow { font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:var(--a); margin-bottom:7px; display:flex; align-items:center; gap:7px; }
.qr-pulse { width:7px; height:7px; border-radius:50%; background:var(--a); animation:qrPulse 2s infinite; }
@keyframes qrPulse { 0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.45)} 60%{box-shadow:0 0 0 7px rgba(99,102,241,0)} }
.qr-h1 { font-size:clamp(22px,2.8vw,30px); font-weight:800; letter-spacing:-.7px; line-height:1.1; }
.qr-h1 em { font-style:normal; color:var(--a); }
.qr-crumbs { display:flex; align-items:center; gap:7px; font-size:12.5px; color:var(--txt3); margin-top:7px; flex-wrap:wrap; }
.qr-crumbs a { color:var(--a); text-decoration:none; font-weight:600; }
.qr-crumbs a:hover { text-decoration:underline; }
.qr-top-right { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.qr-chip { display:inline-flex; align-items:center; gap:5px; background:var(--white); border:1px solid var(--border-md); border-radius:20px; padding:5px 12px; font-size:12px; font-weight:600; color:var(--txt2); box-shadow:var(--sh-sm); }
.qr-badge { display:inline-flex; align-items:center; gap:5px; padding:5px 13px; border-radius:20px; font-size:11px; font-weight:800; letter-spacing:.5px; text-transform:uppercase; }
.b-draft      { background:#F1F5F9; color:#475569; }
.b-approval   { background:var(--amber-lt); color:#92400E; }
.b-sent       { background:var(--a-lt); color:var(--a); }
.b-negotiation{ background:var(--violet-lt); color:var(--violet); }
.b-finalized  { background:var(--green-lt); color:#065F46; }

/* ── Stepper ── */
.qr-step-card { background:var(--white); border:1px solid var(--border); border-radius:var(--r); box-shadow:var(--sh); padding:20px 24px; margin-bottom:26px; overflow:hidden; }
.qr-step-scroll { overflow-x:auto; scrollbar-width:none; }
.qr-step-scroll::-webkit-scrollbar { display:none; }
.qr-stepper { display:flex; align-items:center; min-width:max-content; gap:0; }
.qr-step { display:flex; align-items:center; }
.qr-step-body { display:flex; align-items:center; gap:10px; padding:8px 14px; border-radius:36px; cursor:default; transition:background .2s; }
.qr-step-num { width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; flex-shrink:0; transition:.25s; }
.qr-step-lbl { font-size:12px; font-weight:700; white-space:nowrap; }
.qr-step-sl  { font-size:10px; font-weight:600; letter-spacing:.4px; text-transform:uppercase; line-height:1; margin-bottom:2px; }
.qr-step-conn { width:36px; height:2px; flex-shrink:0; border-radius:2px; background:var(--border); position:relative; overflow:hidden; }
.qr-step-conn::after { content:''; position:absolute; left:0; top:0; height:100%; border-radius:2px; transition:width .4s; }

.qr-step.done .qr-step-num   { background:var(--green); color:#fff; box-shadow:0 3px 12px rgba(16,185,129,.32); }
.qr-step.done .qr-step-sl    { color:var(--green); }
.qr-step.done .qr-step-lbl   { color:var(--green); }
.qr-step.done .qr-step-conn::after { width:100%; background:var(--green); }

.qr-step.active .qr-step-body { background:var(--a-lt); }
.qr-step.active .qr-step-num  { background:var(--a); color:#fff; box-shadow:0 0 0 5px rgba(99,102,241,.16), 0 4px 14px rgba(99,102,241,.38); }
.qr-step.active .qr-step-sl   { color:var(--a); }
.qr-step.active .qr-step-lbl  { color:var(--a); }
.qr-step.active .qr-step-conn::after { width:40%; background:var(--a2); }

.qr-step.pending .qr-step-num  { background:#F1F5F9; color:var(--txt3); }
.qr-step.pending .qr-step-sl   { color:var(--txt3); }
.qr-step.pending .qr-step-lbl  { color:var(--txt2); }

/* ── Layout ── */
.qr-layout { display:grid; grid-template-columns:1fr 360px; gap:22px; align-items:start; }
@media(max-width:1080px){ .qr-layout { grid-template-columns:1fr; } }

/* ── Cards ── */
.qr-card {
  background:var(--white); border:1px solid var(--border);
  border-radius:var(--r); box-shadow:var(--sh); margin-bottom:20px;
  overflow:hidden; transition:box-shadow .25s, border-color .25s;
  animation:qrUp .45s cubic-bezier(.4,0,.2,1) both;
}
.qr-card:hover { box-shadow:var(--sh-md); border-color:rgba(99,102,241,.16); }
@keyframes qrUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
.qr-card:nth-child(1){animation-delay:.04s}
.qr-card:nth-child(2){animation-delay:.08s}
.qr-card:nth-child(3){animation-delay:.13s}
.qr-card:nth-child(4){animation-delay:.17s}

.qr-card-top { display:flex; align-items:center; gap:13px; padding:20px 22px 0; }
.qr-cico { width:40px; height:40px; border-radius:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.qr-cico.ci  { background:var(--a-lt); color:var(--a); }
.qr-cico.cg  { background:var(--green-lt); color:var(--green); }
.qr-cico.ca  { background:var(--amber-lt); color:var(--amber); }
.qr-cico.cs  { background:var(--sky-lt); color:var(--sky); }
.qr-cico.cv  { background:var(--violet-lt); color:var(--violet); }
.qr-cico.cr  { background:var(--rose-lt); color:var(--rose); }
.qr-ctitle { font-size:14px; font-weight:800; color:var(--txt); letter-spacing:-.2px; }
.qr-csub   { font-size:11.5px; color:var(--txt3); margin-top:1px; }
.qr-cbody  { padding:20px 22px 22px; }

/* ── Form ── */
.qr-g2 { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.qr-g3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; }
@media(max-width:600px){
  .qr-g2,.qr-g3 { grid-template-columns:1fr; }
  .s2,.s3 { grid-column:span 1!important; }
}
.s2 { grid-column:span 2; }
.s3 { grid-column:span 3; }

.qr-field { display:flex; flex-direction:column; gap:5px; }
.qr-lbl {
  font-size:11px; font-weight:800; letter-spacing:.5px; text-transform:uppercase;
  color:var(--txt2); display:flex; align-items:center; gap:4px;
}
.qr-req { color:var(--rose); font-size:13px; }

.qr-inp, .qr-sel, .qr-ta {
  width:100%; font-family:var(--font); font-size:14px; font-weight:500;
  color:var(--txt); background:#F8F9FE; border:1.5px solid transparent;
  border-radius:var(--r-xs); padding:10px 13px; outline:none;
  transition:border-color .18s, box-shadow .18s, background .18s;
}
.qr-inp:hover,.qr-sel:hover,.qr-ta:hover { background:#EFF1F9; }
.qr-inp:focus,.qr-sel:focus,.qr-ta:focus {
  border-color:var(--a); background:var(--white);
  box-shadow:0 0 0 4px rgba(99,102,241,.1);
}
.qr-inp[readonly] { font-family:var(--mono); font-size:12.5px; font-weight:600; color:var(--txt2); cursor:default; }
.qr-inp[readonly]:hover { background:#F8F9FE; }
.qr-ta { resize:vertical; min-height:88px; line-height:1.6; }
.qr-sel {
  appearance:none; cursor:pointer;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2.5' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat:no-repeat; background-position:right 11px center; padding-right:33px;
}

.qr-iw { position:relative; }
.qr-iw .qr-inp,.qr-iw .qr-sel { padding-left:38px; }
.qr-ico-l { position:absolute; left:11px; top:50%; transform:translateY(-50%); color:var(--txt3); display:flex; pointer-events:none; }

.qr-num-pill {
  display:inline-flex; align-items:center; gap:8px;
  background:linear-gradient(135deg,var(--a-lt),#E8ECFF);
  border:1.5px solid rgba(99,102,241,.22); border-radius:var(--r-xs);
  padding:9px 14px; font-family:var(--mono); font-size:13px;
  font-weight:700; color:var(--a); letter-spacing:.3px;
}

/* ── Section divider ── */
.qr-sep { display:flex; align-items:center; gap:10px; margin:18px 0 16px; }
.qr-sep-line { flex:1; height:1px; background:var(--border); }
.qr-sep-txt { font-size:10.5px; font-weight:800; text-transform:uppercase; letter-spacing:.8px; color:var(--txt3); white-space:nowrap; }

/* ── Table ── */
.qr-tbl-shell { border:1px solid var(--border); border-radius:var(--r-sm); overflow:hidden; }
.qr-tbl-scroll { overflow-x:auto; scrollbar-width:thin; scrollbar-color:var(--border) transparent; }
.qr-tbl-scroll::-webkit-scrollbar { height:5px; }
.qr-tbl-scroll::-webkit-scrollbar-thumb { background:var(--border-md); border-radius:3px; }
table.qtbl { width:100%; border-collapse:collapse; min-width:870px; }
.qtbl thead { background:linear-gradient(to right,#F7F8FF,#EEF0FD); }
.qtbl th {
  padding:11px 12px; font-size:10.5px; font-weight:800; text-transform:uppercase;
  letter-spacing:.6px; color:var(--txt2); text-align:left;
  border-bottom:1px solid var(--border); white-space:nowrap;
}
.qtbl th.ar { text-align:right; }
.qtbl td { padding:8px 10px; border-bottom:1px solid var(--border); vertical-align:middle; }
.qtbl tbody tr:last-child td { border-bottom:none; }
.qtbl tbody tr { transition:background .12s; }
.qtbl tbody tr:hover { background:rgba(99,102,241,.025); }
.qtbl .qr-inp { background:transparent; border-color:transparent; padding:7px 9px; font-size:13px; border-radius:6px; }
.qtbl .qr-inp:focus { background:var(--white); border-color:var(--a); }
.qtbl .qr-sel { background:transparent; border-color:transparent; padding:7px 28px 7px 9px; font-size:13px; border-radius:6px; }
.qtbl .qr-sel:focus { background:var(--white); border-color:var(--a); }
.qtbl-total { font-family:var(--mono); font-size:13px; font-weight:700; text-align:right; white-space:nowrap; }
.qtbl-del { width:32px; height:32px; border-radius:8px; border:none; cursor:pointer; background:transparent; color:var(--txt3); display:flex; align-items:center; justify-content:center; transition:.15s; margin:0 auto; }
.qtbl-del:hover { background:var(--rose-lt); color:var(--rose); }

.qr-add-row {
  display:inline-flex; align-items:center; gap:7px; margin-top:14px;
  background:transparent; border:1.5px dashed rgba(99,102,241,.3);
  color:var(--a); border-radius:var(--r-xs); padding:8px 16px;
  font-family:var(--font); font-size:13px; font-weight:700; cursor:pointer;
  transition:.2s; letter-spacing:.1px;
}
.qr-add-row:hover { background:var(--a-lt); border-color:var(--a); transform:translateY(-1px); box-shadow:0 4px 12px rgba(99,102,241,.15); }

/* ── Summary right ── */
.qr-sum-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border); }
.qr-sum-row:last-child { border-bottom:none; }
.qr-sl { font-size:13px; color:var(--txt2); font-weight:500; display:flex; align-items:center; gap:7px; }
.qr-sl-d { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
.qr-sv { font-family:var(--mono); font-size:13px; font-weight:700; color:var(--txt); }

.qr-grand {
  background:linear-gradient(135deg,#6366F1 0%,#8B5CF6 100%);
  border-radius:var(--r-sm); padding:18px 20px; margin-top:6px;
  display:flex; justify-content:space-between; align-items:center;
  box-shadow:0 8px 28px rgba(99,102,241,.32);
}
.qr-grand-lbl { font-size:11px; font-weight:800; color:rgba(255,255,255,.75); text-transform:uppercase; letter-spacing:.8px; }
.qr-grand-note { font-size:11px; color:rgba(255,255,255,.5); margin-top:2px; }
.qr-grand-val { font-family:var(--mono); font-size:22px; font-weight:800; color:#fff; letter-spacing:-1px; }

/* ── Toggle ── */
.qr-trow { display:flex; align-items:center; justify-content:space-between; background:#F8F9FE; border-radius:var(--r-xs); padding:12px 14px; margin-bottom:14px; gap:12px; }
.qr-trow-info .qr-t-ttl { font-size:13px; font-weight:700; color:var(--txt); }
.qr-trow-info .qr-t-sub { font-size:11.5px; color:var(--txt3); margin-top:1px; }
.qr-toggle { width:44px; height:24px; border-radius:12px; background:var(--border-md); cursor:pointer; position:relative; transition:.22s; border:none; outline:none; flex-shrink:0; }
.qr-toggle.on { background:var(--a); box-shadow:0 2px 10px rgba(99,102,241,.35); }
.qr-t-knob { width:20px; height:20px; border-radius:50%; background:#fff; position:absolute; top:2px; left:2px; transition:.25s cubic-bezier(.34,1.56,.64,1); box-shadow:0 1px 4px rgba(0,0,0,.2); }
.qr-toggle.on .qr-t-knob { left:22px; }

.qr-reveal { overflow:hidden; transition:max-height .3s cubic-bezier(.4,0,.2,1), opacity .3s; }
.qr-reveal.open   { max-height:360px; opacity:1; }
.qr-reveal.closed { max-height:0; opacity:0; }

/* ── Buttons ── */
.qr-btn {
  width:100%; display:flex; align-items:center; justify-content:center; gap:8px;
  padding:11px 18px; border-radius:var(--r-xs); font-family:var(--font);
  font-size:13.5px; font-weight:700; cursor:pointer; border:none;
  transition:.2s; letter-spacing:.1px;
}
.qr-btn:active { transform:scale(.98); }
.qr-btn-p { background:linear-gradient(135deg,var(--a) 0%,var(--violet) 100%); color:#fff; box-shadow:0 4px 16px rgba(99,102,241,.4); }
.qr-btn-p:hover { box-shadow:0 6px 22px rgba(99,102,241,.52); transform:translateY(-1px); }
.qr-btn-s { background:var(--white); color:var(--txt); border:1.5px solid var(--border-md); box-shadow:var(--sh-sm); }
.qr-btn-s:hover { border-color:var(--a); color:var(--a); background:#FAFBFF; }
.qr-btn-g { background:transparent; color:var(--txt3); }
.qr-btn-g:hover { background:#F1F5F9; color:var(--txt); }
.qr-btns { display:flex; flex-direction:column; gap:9px; }

.qr-hr { border:none; border-top:1px solid var(--border); margin:14px 0; }
`;

// Data
const STEPS = [
  {l:"Prepare", s:"done",    n:"01"},
  {l:"Approval",s:"active",  n:"02"},
  {l:"Send",    s:"pending", n:"03"},
  {l:"Finalize",s:"pending", n:"04"},
  {l:"PO",      s:"pending", n:"05"},
  {l:"Confirm", s:"pending", n:"06"},
];

const emptyRow = () => ({
  id: crypto.randomUUID?.() ?? Math.random().toString(36),
  desc:"", hsn:"", qty:1, unit:"Nos", price:0, disc:0, tax:18, total:0,
});
const calcRow = r => {
  const base = r.qty * r.price;
  const td   = base - base * (r.disc / 100);
  return +(td + td * (r.tax / 100)).toFixed(2);
};
const inr = n => "₹\u202F" + Number(n||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});

// Tiny SVG icon
const I = ({d, s=15}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d}/>
  </svg>
);
const CheckMark = () => (
  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

// Card
function Card({ico, icoCls="ci", title, sub, children, delay=0, bodyClass=""}) {
  return (
    <div className="qr-card" style={{animationDelay:`${delay}s`}}>
      <div className="qr-card-top">
        <div className={`qr-cico ${icoCls}`}><I d={ico} s={17}/></div>
        <div>
          <div className="qr-ctitle">{title}</div>
          {sub && <div className="qr-csub">{sub}</div>}
        </div>
      </div>
      <div className={`qr-cbody ${bodyClass}`}>{children}</div>
    </div>
  );
}

// Field
function F({l, req, ch, cl=""}) {
  return (
    <div className={`qr-field ${cl}`}>
      <label className="qr-lbl">{l}{req && <span className="qr-req">*</span>}</label>
      {ch}
    </div>
  );
}

// Sep
const Sep = ({t}) => (
  <div className="qr-sep">
    <div className="qr-sep-line"/>
    <div className="qr-sep-txt">{t}</div>
    <div className="qr-sep-line"/>
  </div>
);

// Iw = input-with-icon
function Iw({icon, children}) {
  return (
    <div className="qr-iw">
      <span className="qr-ico-l">{icon}</span>
      {children}
    </div>
  );
}

export default function CreateQuotation() {
  const [f, sf] = useState({
    quotNo:"QT-2024-00142", quoteDate:"2024-11-15", validUntil:"2024-12-15",
    opportunity:"", preparedBy:"", customer:"", contact:"", email:"", phone:"",
    billing:"", paymentTerms:"Net 30", delivery:"", warranty:"", terms:"",
    notes:"", addDisc:0, roundOff:0, status:"Submit for Approval",
    approvalMgr:"", approvalNote:"",
  });
  const u = k => e => sf(p=>({...p,[k]:e.target.value}));

  const [rows, setRows] = useState([emptyRow(), emptyRow()]);
  const [approval, setApproval] = useState(true);

  const addRow    = () => setRows(p=>[...p, emptyRow()]);
  const delRow    = id => setRows(p=>p.filter(r=>r.id!==id));
  const updRow    = useCallback((id,k,v) => setRows(p=>p.map(r=>{
    if(r.id!==id) return r;
    const n={...r,[k]:v}; n.total=calcRow(n); return n;
  })),[]);

  const subtotal  = rows.reduce((s,r)=>s+r.qty*r.price,0);
  const discAmt   = rows.reduce((s,r)=>s+r.qty*r.price*(r.disc/100),0) + +f.addDisc;
  const taxable   = subtotal - discAmt;
  const gst       = rows.reduce((s,r)=>{
    const b=r.qty*r.price*(1-r.disc/100); return s+b*(r.tax/100);
  },0);
  const grand = +(taxable+gst+(+f.roundOff)).toFixed(2);

  const scls = {"Draft":"b-draft","Submit for Approval":"b-approval","Sent":"b-sent","Negotiation":"b-negotiation","Finalized":"b-finalized"};

  return(
    <>
      <style>{STYLES}</style>
      <div className="qr">
        <div className="qr-wrap">

          {/* Top */}
          <div className="qr-top">
            <div>
              <div className="qr-eyebrow"><span className="qr-pulse"/>ERP · Sales Module</div>
              <h1 className="qr-h1">Create <em>Quotation</em></h1>
              {/* <nav className="qr-crumbs">
                <a href="#">Dashboard</a><span>›</span>
                <a href="#">Quotations</a><span>›</span>
                <span>New Quotation</span>
              </nav> */}
            </div>
            <div className="qr-top-right">
              <div className="qr-chip">
                <I d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" s={12}/>
                {new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}
              </div>
              <div className={`qr-badge ${scls[f.status]||"b-draft"}`}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"currentColor",display:"inline-block"}}/>
                {f.status}
              </div>
            </div>
          </div>

          {/* Stepper */}
          <div className="qr-step-card">
            <div className="qr-step-scroll">
              <div className="qr-stepper">
                {STEPS.map((s,i)=>(
                  <div key={s.l} className={`qr-step ${s.s}`}>
                    <div className="qr-step-body">
                      <div className="qr-step-num">
                        {s.s==="done" ? <CheckMark/> : s.n}
                      </div>
                      <div>
                        <div className="qr-step-sl">Step {i+1}</div>
                        <div className="qr-step-lbl">{s.l}</div>
                      </div>
                    </div>
                    {i<STEPS.length-1 && <div className="qr-step-conn"/>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="qr-layout">
            {/* ══ LEFT ══ */}
            <div>

              {/* Quotation Details */}
              <Card ico="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" icoCls="ci"
                title="Quotation Details" sub="Reference number, dates & assignment" delay={.04}>
                <div className="qr-g3">
                  <F l="Quotation No." ch={
                    <div className="qr-num-pill">
                      <I d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" s={13}/>
                      {f.quotNo}
                    </div>
                  }/>
                  <F l="Quote Date" req ch={
                    <Iw icon={<I d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" s={14}/>}>
                      <input className="qr-inp" type="date" value={f.quoteDate} onChange={u("quoteDate")}/>
                    </Iw>
                  }/>
                  <F l="Valid Until" req ch={
                    <Iw icon={<I d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" s={14}/>}>
                      <input className="qr-inp" type="date" value={f.validUntil} onChange={u("validUntil")}/>
                    </Iw>
                  }/>
                </div>
                <Sep t="Assignment"/>
                <div className="qr-g2">
                  <F l="Linked Opportunity" ch={
                    <select className="qr-sel" value={f.opportunity} onChange={u("opportunity")}>
                      <option value="">— None —</option>
                      <option>ERP System Upgrade – Q4</option>
                      <option>Annual Maintenance Contract</option>
                      <option>Module Addition – HR</option>
                      <option>Cloud Migration Project</option>
                    </select>
                  }/>
                  <F l="Prepared By" req ch={
                    <select className="qr-sel" value={f.preparedBy} onChange={u("preparedBy")}>
                      <option value="">— Select —</option>
                      <option>Rahul Sharma</option>
                      <option>Priya Mehta</option>
                      <option>Anil Kumar</option>
                      <option>Sneha Joshi</option>
                    </select>
                  }/>
                </div>
              </Card>

              {/* Customer */}
              <Card ico="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" icoCls="cs"
                title="Customer / Bill To" sub="Billing party and contact information" delay={.08}>
                <div className="qr-g2">
                  <F l="Customer Name" req ch={
                    <Iw icon={<I d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" s={14}/>}>
                      <select className="qr-sel" style={{paddingLeft:38}} value={f.customer} onChange={u("customer")}>
                        <option value="">— Select Customer —</option>
                        <option>Tata Consultancy Services</option>
                        <option>Infosys Ltd.</option>
                        <option>Wipro Technologies</option>
                        <option>HCL Technologies</option>
                        <option>Tech Mahindra</option>
                      </select>
                    </Iw>
                  }/>
                  <F l="Contact Person" ch={
                    <Iw icon={<I d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" s={14}/>}>
                      <input className="qr-inp" placeholder="e.g. Suresh Nair" value={f.contact} onChange={u("contact")}/>
                    </Iw>
                  }/>
                  <F l="Email Address" ch={
                    <Iw icon={<I d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" s={14}/>}>
                      <input className="qr-inp" type="email" placeholder="contact@company.com" value={f.email} onChange={u("email")}/>
                    </Iw>
                  }/>
                  <F l="Phone Number" ch={
                    <Iw icon={<I d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 9.5 19.79 19.79 0 0 1 1.56 4.18 2 2 0 0 1 3.54 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" s={14}/>}>
                      <input className="qr-inp" type="tel" placeholder="+91 98765 43210" value={f.phone} onChange={u("phone")}/>
                    </Iw>
                  }/>
                  <F l="Billing Address" cl="s2" ch={
                    <textarea className="qr-ta" rows={3} placeholder="Building, Street, City, State – PIN Code" value={f.billing} onChange={u("billing")}/>
                  }/>
                </div>
              </Card>

              {/* Line Items */}
              <Card ico="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 0 2-2h2a2 2 0 0 0 2 2m-6 9l2 2 4-4" icoCls="cg"
                title="Line Items" sub={`${rows.length} item${rows.length!==1?"s":""} · auto-calculated totals`} delay={.12}>
                <div className="qr-tbl-shell">
                  <div className="qr-tbl-scroll">
                    <table className="qtbl">
                      <thead>
                        <tr>
                          <th style={{minWidth:190}}>Description</th>
                          <th style={{width:88}}>HSN/SAC</th>
                          <th style={{width:65}}>Qty</th>
                          <th style={{width:80}}>Unit</th>
                          <th style={{width:110}}>Unit Price</th>
                          <th style={{width:70}}>Disc %</th>
                          <th style={{width:72}}>Tax %</th>
                          <th className="ar" style={{width:118}}>Total</th>
                          <th style={{width:40}}/>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r,idx)=>(
                          <tr key={r.id}>
                            <td><input className="qr-inp" placeholder={`Item ${idx+1} description`} value={r.desc} onChange={e=>updRow(r.id,"desc",e.target.value)}/></td>
                            <td><input className="qr-inp" placeholder="998314" value={r.hsn} onChange={e=>updRow(r.id,"hsn",e.target.value)}/></td>
                            <td><input className="qr-inp" type="number" min=".01" step=".01" value={r.qty} onChange={e=>updRow(r.id,"qty",+e.target.value)}/></td>
                            <td>
                              <select className="qr-sel" value={r.unit} onChange={e=>updRow(r.id,"unit",e.target.value)}>
                                {["Nos","Kg","L","Mtrs","Sqft","Box","Set","Hr"].map(x=><option key={x}>{x}</option>)}
                              </select>
                            </td>
                            <td><input className="qr-inp" type="number" min="0" step=".01" placeholder="0.00" value={r.price} onChange={e=>updRow(r.id,"price",+e.target.value)}/></td>
                            <td><input className="qr-inp" type="number" min="0" max="100" step=".5" value={r.disc} onChange={e=>updRow(r.id,"disc",+e.target.value)}/></td>
                            <td>
                              <select className="qr-sel" value={r.tax} onChange={e=>updRow(r.id,"tax",+e.target.value)}>
                                {[0,5,12,18,28].map(t=><option key={t} value={t}>{t}%</option>)}
                              </select>
                            </td>
                            <td><div className="qtbl-total">{inr(r.total)}</div></td>
                            <td>
                              <button className="qtbl-del" onClick={()=>delRow(r.id)} title="Remove row">
                                <I d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" s={14}/>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <button className="qr-add-row" onClick={addRow}>
                  <I d="M12 5v14M5 12h14" s={14}/> Add Line Item
                </button>
              </Card>

              {/* Terms */}
              <Card ico="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2" icoCls="ca"
                title="Terms & Conditions" sub="Payment, delivery, warranty and legal notes" delay={.16}>
                <div className="qr-g2">
                  <F l="Payment Terms" req ch={
                    <select className="qr-sel" value={f.paymentTerms} onChange={u("paymentTerms")}>
                      {["Advance","Net 15","Net 30","Net 60","50% Advance + 50% Delivery","Letter of Credit"].map(p=><option key={p}>{p}</option>)}
                    </select>
                  }/>
                  <F l="Delivery Timeline" ch={
                    <Iw icon={<I d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3m4 0h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M16 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" s={14}/>}>
                      <input className="qr-inp" placeholder="e.g. 4–6 weeks after PO" value={f.delivery} onChange={u("delivery")}/>
                    </Iw>
                  }/>
                  <F l="Warranty / Support" ch={
                    <Iw icon={<I d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" s={14}/>}>
                      <input className="qr-inp" placeholder="e.g. 1 Year On-site" value={f.warranty} onChange={u("warranty")}/>
                    </Iw>
                  }/>
                  <div/>
                  <F l="Terms & Conditions" cl="s2" ch={
                    <textarea className="qr-ta" rows={4} placeholder="Enter standard commercial terms and conditions applicable to this quotation…" value={f.terms} onChange={u("terms")}/>
                  }/>
                  <F l="Internal Notes (not visible to customer)" cl="s2" ch={
                    <textarea className="qr-ta" rows={3} placeholder="Margin notes, follow-up reminders, or internal remarks…" value={f.notes} onChange={u("notes")}/>
                  }/>
                </div>
              </Card>
            </div>

            {/* ══ RIGHT ══ */}
            <div>

              {/* Summary */}
              <Card ico="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 0-2-2H9M9 19h6m0 0v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" icoCls="ci"
                title="Amount Summary" sub="Live totals · all taxes included" delay={.06}>
                <div>
                  <div className="qr-sum-row">
                    <span className="qr-sl"><span className="qr-sl-d" style={{background:"#CBD5E1"}}/>Subtotal</span>
                    <span className="qr-sv">{inr(subtotal)}</span>
                  </div>
                  <div className="qr-sum-row">
                    <span className="qr-sl"><span className="qr-sl-d" style={{background:"var(--rose)"}}/>Discount</span>
                    <span className="qr-sv" style={{color:"var(--rose)"}}>− {inr(discAmt)}</span>
                  </div>
                  <div className="qr-sum-row">
                    <span className="qr-sl"><span className="qr-sl-d" style={{background:"var(--sky)"}}/>Taxable Amount</span>
                    <span className="qr-sv">{inr(taxable)}</span>
                  </div>
                  <div className="qr-sum-row">
                    <span className="qr-sl"><span className="qr-sl-d" style={{background:"var(--amber)"}}/>GST</span>
                    <span className="qr-sv" style={{color:"var(--amber)"}}>{inr(gst)}</span>
                  </div>
                </div>
                <hr className="qr-hr"/>
                <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:16}}>
                  <F l="Additional Discount (₹)" ch={
                    <Iw icon={<I d="M7 7h.01M7 3h5l4.59 4.59a2 2 0 0 1 0 2.82L6.82 20.41A2 2 0 0 1 4 20.41a2 2 0 0 1 0-2.82L7 14" s={13}/>}>
                      <input className="qr-inp" type="number" min="0" value={f.addDisc} onChange={u("addDisc")}/>
                    </Iw>
                  }/>
                  <F l="Round Off (₹)" ch={
                    <input className="qr-inp" type="number" step=".01" value={f.roundOff} onChange={u("roundOff")}/>
                  }/>
                </div>
                <div className="qr-grand">
                  <div>
                    <div className="qr-grand-lbl">Grand Total</div>
                    <div className="qr-grand-note">All taxes included</div>
                  </div>
                  <div className="qr-grand-val">{inr(grand)}</div>
                </div>
              </Card>

              {/* Approval */}
              <Card ico="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" icoCls="cg"
                title="Approval Workflow" sub="Manager sign-off before dispatch" delay={.1}>
                <div className="qr-trow">
                  <div className="qr-trow-info">
                    <div className="qr-t-ttl">Requires Approval</div>
                    <div className="qr-t-sub">Route to manager before sending</div>
                  </div>
                  <button className={`qr-toggle ${approval?"on":""}`} onClick={()=>setApproval(p=>!p)} aria-label="Toggle">
                    <div className="qr-t-knob"/>
                  </button>
                </div>
                <div className={`qr-reveal ${approval?"open":"closed"}`}>
                  <div style={{display:"flex",flexDirection:"column",gap:14}}>
                    <F l="Approval Manager" req ch={
                      <select className="qr-sel" value={f.approvalMgr} onChange={u("approvalMgr")}>
                        <option value="">— Select Manager —</option>
                        <option>Vikram Iyer (VP Sales)</option>
                        <option>Deepa Rao (CFO)</option>
                        <option>Manish Gupta (Director)</option>
                        <option>Kavya Reddy (GM Ops)</option>
                      </select>
                    }/>
                    <F l="Reason / Notes" ch={
                      <textarea className="qr-ta" rows={3} placeholder="Why does this need approval? e.g. discount >15%, deal > ₹50L…" value={f.approvalNote} onChange={u("approvalNote")}/>
                    }/>
                  </div>
                </div>
              </Card>

              {/* Status & Actions */}
              <Card ico="M13 10V3L4 14h7v7l9-11h-7z" icoCls="cv"
                title="Status & Actions" sub="Manage quotation lifecycle" delay={.14}>
                <F l="Quotation Status" req ch={
                  <select className="qr-sel" value={f.status} onChange={u("status")}>
                    {["Draft","Submit for Approval","Sent","Negotiation","Finalized"].map(s=><option key={s}>{s}</option>)}
                  </select>
                }/>
                <div style={{marginTop:10,marginBottom:18}}>
                  <span className={`qr-badge ${scls[f.status]||"b-draft"}`}>
                    <span style={{width:6,height:6,borderRadius:"50%",background:"currentColor",display:"inline-block"}}/>
                    {f.status}
                  </span>
                </div>
                <hr className="qr-hr"/>
                <div className="qr-btns">
                  <button className="qr-btn qr-btn-p">
                    <I d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" s={15}/>
                    Send to Customer
                  </button>
                  <button className="qr-btn qr-btn-s">
                    <I d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8" s={15}/>
                    Save as Draft
                  </button>
                  <button className="qr-btn qr-btn-g">
                    <I d="M19 12H5M12 19l-7-7 7-7" s={15}/>
                    Back to Quotations
                  </button>
                </div>
              </Card>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}