import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════
   QUOTATION DASHBOARD — ERP System
   Font: Poppins | Theme: Premium Light
   Layout: Fits beside existing sidebar & below header
   No max-width — fully stretches to available space
═══════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

/* ── SCOPED RESET ── */
.qd *, .qd *::before, .qd *::after { box-sizing: border-box; margin: 0; padding: 0; }
.qd input, .qd select, .qd button, .qd textarea { font-family: 'Poppins', sans-serif; }
.qd button { cursor: pointer; }

/* ── ROOT — fills all space beside sidebar, below header ── */
.qd {
  --bg:       #f1f5fb;
  --card:     #ffffff;
  --surf:     #f6f8fe;
  --bdr:      #e3eaf8;
  --bdr2:     #cdd9f5;
  --bdr3:     #b8c8ee;

  --t1:       #0a1628;
  --t2:       #1a2c4e;
  --t3:       #4a5f84;
  --t4:       #8a9bbe;
  --t5:       #b8c4dc;

  --blue:     #2563eb;
  --blue-d:   #1d4ed8;
  --blue-m:   #3b82f6;
  --blue-l:   #dbeafe;
  --blue-xl:  #eff6ff;

  --indigo:   #4f46e5;
  --indigo-l: #e0e7ff;

  --emerald:  #10b981;
  --emerald-d:#059669;
  --emerald-l:#d1fae5;

  --sky:      #0ea5e9;
  --sky-l:    #e0f2fe;

  --amber:    #f59e0b;
  --amber-d:  #d97706;
  --amber-l:  #fef3c7;

  --rose:     #f43f5e;
  --rose-d:   #e11d48;
  --rose-l:   #ffe4e6;

  --violet:   #8b5cf6;
  --violet-l: #ede9fe;

  --orange:   #f97316;
  --orange-l: #ffedd5;

  --s1:  0 1px 3px rgba(10,22,40,.05);
  --s2:  0 4px 16px rgba(10,22,40,.08), 0 1px 3px rgba(10,22,40,.04);
  --s3:  0 8px 28px rgba(10,22,40,.10), 0 2px 6px rgba(10,22,40,.05);
  --s4:  0 16px 48px rgba(10,22,40,.13), 0 4px 12px rgba(10,22,40,.06);
  --s5:  0 24px 64px rgba(10,22,40,.16), 0 6px 18px rgba(10,22,40,.08);
  --sb:  0 4px 20px rgba(37,99,235,.28);
  --se:  0 4px 20px rgba(16,185,129,.24);

  --r-xs: 6px;
  --r-sm: 10px;
  --r:    14px;
  --r-md: 18px;
  --r-lg: 22px;
  --r-xl: 28px;

  font-family: 'Poppins', sans-serif;
  // background: var(--bg);
  color: var(--t1);

  /* KEY: no max-width, 100% width — fills beside sidebar */
  width: 100%;
  min-height: 100vh;
  padding: 24px 24px 60px;
  overflow-x: hidden;
}

/* ── ANIMATIONS ── */
@keyframes qd-up    { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
@keyframes qd-fade  { from{opacity:0} to{opacity:1} }
@keyframes qd-cnt   { from{opacity:0;transform:scale(.82) translateY(10px)} to{opacity:1;transform:scale(1) translateY(0)} }
@keyframes qd-pulse { 0%,100%{opacity:1} 50%{opacity:.25} }
@keyframes qd-ring  { from{transform:scale(1);opacity:.7} to{transform:scale(2.5);opacity:0} }
@keyframes qd-shine { 0%{left:-120%} 100%{left:120%} }
@keyframes qd-orb   { 0%,100%{transform:translate(0,0) scale(1)} 40%{transform:translate(-7px,-10px) scale(1.07)} 70%{transform:translate(4px,-5px) scale(1.03)} }
@keyframes qd-ico   { 0%,100%{transform:translateY(0) rotate(0)} 38%{transform:translateY(-5px) rotate(-8deg)} 68%{transform:translateY(-2px) rotate(3deg)} }
@keyframes qd-row   { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
@keyframes qd-bdg   { 0%{transform:scale(.55)} 66%{transform:scale(1.12)} 100%{transform:scale(1)} }
@keyframes qd-modal { from{opacity:0;transform:scale(.9) translateY(22px)} to{opacity:1;transform:scale(1) translateY(0)} }
@keyframes qd-ov    { from{opacity:0} to{opacity:1} }
@keyframes qd-bar   { from{width:0} to{width:var(--bar-w)} }

/* ════════════════════════════════════
   PAGE HEADER
════════════════════════════════════ */
.qd-hdr {
  display: flex; align-items: flex-end; justify-content: space-between;
  gap: 16px; flex-wrap: wrap; margin-bottom: 26px;
  animation: qd-up .5s cubic-bezier(.22,.68,0,1.2) both;
}
.qd-eyebrow {
  display: inline-flex; align-items: center; gap: 7px;
  font-size: .63rem; font-weight: 700; letter-spacing: .15em;
  text-transform: uppercase; color: var(--blue); margin-bottom: 6px;
}
.qd-live { width: 7px; height: 7px; border-radius: 50%; background: var(--emerald); position: relative; flex-shrink: 0; }
.qd-live::after { content:''; position:absolute; inset:-3px; border-radius:50%; border:1.5px solid var(--emerald); animation: qd-ring 1.8s infinite; }
.qd-h1 { font-size: 1.75rem; font-weight: 900; letter-spacing: -.045em; line-height: 1.1; color: var(--t1); }
.qd-h1 span { background: linear-gradient(135deg, var(--blue) 0%, var(--indigo) 60%, var(--violet) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.qd-sub { font-size: .74rem; color: var(--t3); margin-top: 5px; }
.qd-hdr-right { display: flex; gap: 9px; flex-wrap: wrap; align-items: center; }

.qd-btn { display: inline-flex; align-items: center; gap: 7px; border-radius: var(--r-sm); padding: 9px 18px; font-size: .76rem; font-weight: 600; transition: all .22s; white-space: nowrap; }
.qd-btn-ghost { background: var(--card); border: 1.5px solid var(--bdr2); color: var(--t2); box-shadow: var(--s1); }
.qd-btn-ghost:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-xl); transform: translateY(-1px); box-shadow: var(--s2); }
.qd-btn-prime { background: linear-gradient(135deg, var(--blue), var(--blue-d)); border: none; color: #fff; box-shadow: var(--sb); position: relative; overflow: hidden; }
.qd-btn-prime::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.18) 0%,transparent 60%); }
.qd-btn-prime:hover { transform: translateY(-2px) scale(1.03); box-shadow: 0 8px 30px rgba(37,99,235,.42); }
.qd-btn-prime > * { position: relative; z-index: 1; }
.qd-btn-plus { width:20px; height:20px; border-radius:5px; background:rgba(255,255,255,.22); display:flex; align-items:center; justify-content:center; }

/* ════════════════════════════════════
   SECTION LABEL
════════════════════════════════════ */
.qd-sec-lbl {
  display: flex; align-items: center; gap: 9px;
  font-size: .82rem; font-weight: 700; color: var(--t1);
  margin-bottom: 14px; letter-spacing: -.01em;
}
.qd-sec-lbl::before { content:''; width:4px; height:17px; border-radius:4px; background:linear-gradient(180deg,var(--blue),var(--violet)); flex-shrink:0; }
.qd-sec-lbl span { font-size:.67rem; font-weight:400; color:var(--t4); margin-left:auto; }

/* ════════════════════════════════════
   VALUE SUMMARY STRIP (TOP)
════════════════════════════════════ */
.qd-val-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 22px;
  animation: qd-up .52s cubic-bezier(.22,.68,0,1.2) .04s both;
}
.qd-vs-card {
  background: var(--card);
  border-radius: var(--r-md);
  border: 1px solid var(--bdr);
  box-shadow: var(--s2);
  padding: 18px 20px;
  display: flex; align-items: center; gap: 14px;
  position: relative; overflow: hidden;
  transition: all .3s cubic-bezier(.22,.68,0,1.2);
}
.qd-vs-card:hover { transform: translateY(-4px); box-shadow: var(--s4); border-color: var(--bdr2); }
.qd-vs-card::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,.6) 0%,transparent 60%); pointer-events:none; }
.qd-vs-icon { width:46px; height:46px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; position:relative; z-index:1; }
.qd-vs-icon svg { width:22px; height:22px; }
.qd-vs-info { flex:1; min-width:0; position:relative; z-index:1; }
.qd-vs-val { font-size:1.45rem; font-weight:900; letter-spacing:-.04em; color:var(--t1); line-height:1; margin-bottom:3px; }
.qd-vs-lbl { font-size:.67rem; font-weight:600; color:var(--t3); }
.qd-vs-trend { font-size:.62rem; font-weight:700; margin-top:3px; }
.qd-vs-bar { position:absolute; bottom:0; left:0; right:0; height:3px; }

/* ════════════════════════════════════
   KPI GRID — 3 per row on desktop
════════════════════════════════════ */
.qd-kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 22px;
  width: 100%;
  min-width: 0;
}
/* On very wide screens allow more cards per row */
@media (min-width: 1400px) {
  .qd-kpi-grid { grid-template-columns: repeat(6, 1fr); }
}

.qd-kpi-card {
  background: var(--card);
  border-radius: var(--r-lg);
  border: 1px solid var(--bdr);
  box-shadow: var(--s2);
  position: relative; overflow: hidden;
  cursor: default;
  transition: transform .32s cubic-bezier(.22,.68,0,1.2), box-shadow .32s ease, border-color .22s;
  animation: qd-up .56s cubic-bezier(.22,.68,0,1.2) both;
  min-width: 0;
}
.qd-kpi-card:hover { transform: translateY(-7px) scale(1.018); box-shadow: var(--s4); border-color: var(--bdr2); }
.qd-kpi-card:hover .qd-kc-orb  { opacity:.26; transform:scale(1.55) translate(-5px,-7px); }
.qd-kpi-card:hover .qd-kc-icon { animation: qd-ico .5s ease; }
.qd-kpi-card:hover .qd-kc-shine{ animation: qd-shine .55s ease forwards; }

.qd-kc-topbar { height:4px; border-radius:var(--r-lg) var(--r-lg) 0 0; }
.qd-kc-shine  { position:absolute; top:0; bottom:0; width:38%; background:linear-gradient(90deg,transparent,rgba(255,255,255,.52),transparent); left:-120%; z-index:4; pointer-events:none; }
.qd-kc-orb    { position:absolute; width:120px; height:120px; border-radius:50%; right:-32px; bottom:-32px; background:radial-gradient(circle,var(--kcc,#2563eb) 0%,transparent 68%); opacity:.07; pointer-events:none; transition:opacity .35s,transform .4s cubic-bezier(.22,.68,0,1.2); animation:qd-orb 9s ease-in-out infinite; z-index:0; }

.qd-kc-body { padding:18px 20px 18px; position:relative; z-index:1; }
.qd-kc-top  { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:16px; gap:8px; }
.qd-kc-icon { width:50px; height:50px; border-radius:14px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; flex-shrink:0; box-shadow:0 2px 8px rgba(0,0,0,.06); }
.qd-kc-icon::after { content:''; position:absolute; top:0; left:0; right:0; height:50%; background:linear-gradient(180deg,rgba(255,255,255,.3) 0%,transparent 100%); border-radius:14px 14px 0 0; }
.qd-kc-icon svg { width:24px; height:24px; position:relative; z-index:1; }
.qd-kc-badge { font-size:.61rem; font-weight:700; padding:3px 8px; border-radius:20px; display:inline-flex; align-items:center; gap:3px; animation:qd-bdg .5s ease both; white-space:nowrap; }
.qd-kc-val   { font-size:2.3rem; font-weight:900; letter-spacing:-.07em; color:var(--t1); line-height:1; margin-bottom:3px; animation:qd-cnt .65s cubic-bezier(.22,.68,0,1.2) both; }
.qd-kc-lbl   { font-size:.7rem; font-weight:600; color:var(--t3); margin-bottom:16px; }
.qd-kc-prog  { height:4px; background:var(--bdr); border-radius:99px; overflow:hidden; margin-bottom:11px; }
.qd-kc-fill  { height:100%; border-radius:99px; transform:scaleX(0); transform-origin:left; transition:transform 1.6s cubic-bezier(.22,.68,0,1.2); }
.qd-kc-fill.on { transform:scaleX(1); }
.qd-kc-foot  { display:flex; align-items:center; justify-content:space-between; }
.qd-kc-ftag  { display:flex; align-items:center; gap:5px; font-size:.63rem; color:var(--t4); font-weight:500; }
.qd-kc-fdot  { width:6px; height:6px; border-radius:50%; display:inline-block; }
.qd-kc-fval  { font-size:.7rem; font-weight:800; letter-spacing:-.02em; }

/* badge color helpers */
.bu  { background:var(--blue-l);    color:var(--blue-d); }
.be  { background:var(--emerald-l); color:var(--emerald-d); }
.ba  { background:var(--amber-l);   color:var(--amber-d); }
.br  { background:var(--rose-l);    color:var(--rose-d); }
.bv  { background:var(--violet-l);  color:var(--violet); }
.bs  { background:var(--sky-l);     color:var(--sky); }
.bi  { background:var(--indigo-l);  color:var(--indigo); }
.bo  { background:var(--orange-l);  color:var(--orange); }

/* ════════════════════════════════════
   ANALYTICS ROW
════════════════════════════════════ */
.qd-analytics {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 16px;
  margin-bottom: 22px;
  width: 100%; min-width: 0;
}
.qd-panel {
  background: var(--card); border-radius: var(--r-lg);
  border: 1px solid var(--bdr); box-shadow: var(--s2);
  padding: 22px; min-width: 0; overflow: hidden;
  animation: qd-up .6s cubic-bezier(.22,.68,0,1.2) .06s both;
  transition: box-shadow .3s, border-color .3s;
}
.qd-panel:hover { box-shadow: var(--s3); border-color: var(--bdr2); }
.qd-panel-t { font-size:.88rem; font-weight:700; color:var(--t1); margin-bottom:3px; }
.qd-panel-s { font-size:.66rem; color:var(--t4); margin-bottom:18px; }

/* ── DONUT ── */
.qd-donut-wrap { display:flex; flex-direction:column; align-items:center; gap:14px; }
.qd-donut-pos  { position:relative; width:160px; height:160px; flex-shrink:0; }
.qd-arc { fill:none; cursor:pointer; transition:stroke-width .22s, stroke-dasharray 1.3s cubic-bezier(.22,.68,0,1.2); }
.qd-arc:hover { filter:drop-shadow(0 4px 11px rgba(0,0,0,.22)); }
.qd-donut-mid  { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.qd-donut-tot  { font-size:1.65rem; font-weight:900; letter-spacing:-.06em; color:var(--t1); line-height:1; }
.qd-donut-lbl  { font-size:.6rem; font-weight:500; color:var(--t4); }
.qd-legend     { display:grid; grid-template-columns:1fr 1fr; gap:7px; width:100%; }
.qd-leg-item   { display:flex; align-items:center; gap:7px; padding:7px 9px; background:var(--surf); border-radius:9px; border:1.5px solid transparent; cursor:pointer; transition:all .22s; }
.qd-leg-item:hover, .qd-leg-item.hl { background:var(--card); box-shadow:var(--s2); transform:translateX(3px); border-color:var(--lc); }
.qd-leg-bar    { width:4px; height:28px; border-radius:4px; flex-shrink:0; }
.qd-leg-l      { font-size:.63rem; font-weight:600; color:var(--t3); }
.qd-leg-v      { font-size:.88rem; font-weight:800; color:var(--t1); letter-spacing:-.03em; }
.qd-leg-p      { font-size:.59rem; font-weight:700; margin-top:1px; }

/* ── BAR CHART ── */
.qd-chart-right { display:flex; flex-direction:column; gap:0; }
.qd-chart-row   { display:flex; align-items:center; gap:6px; margin-bottom:14px; }
.qd-chart-header{ display:flex; justify-content:space-between; align-items:center; font-size:.61rem; color:var(--t4); font-weight:600; margin-bottom:14px; }

/* Monthly bar chart */
.qd-month-chart { display:flex; align-items:flex-end; gap:8px; height:160px; padding-top:8px; }
.qd-bar-col     { display:flex; flex-direction:column; align-items:center; gap:5px; flex:1; min-width:0; }
.qd-bar-wrap    { flex:1; display:flex; align-items:flex-end; width:100%; }
.qd-bar         { width:100%; border-radius:6px 6px 0 0; min-height:4px; transition:height 1.4s cubic-bezier(.22,.68,0,1.2), opacity .3s; cursor:pointer; position:relative; overflow:visible; }
.qd-bar:hover   { filter:brightness(.9); }
.qd-bar[data-v]:hover::after { content:attr(data-v); position:absolute; bottom:calc(100%+6px); left:50%; transform:translateX(-50%); background:var(--t1); color:#fff; font-size:.56rem; font-weight:600; padding:3px 7px; border-radius:5px; white-space:nowrap; z-index:50; font-family:'Poppins',sans-serif; }
.qd-bar-lbl     { font-size:.59rem; font-weight:600; color:var(--t4); text-align:center; }
.qd-bar-val     { font-size:.56rem; font-weight:700; color:var(--t2); }

/* Conversion rate widget */
.qd-conv-widget {
  background: linear-gradient(135deg, var(--blue) 0%, var(--indigo) 100%);
  border-radius: var(--r-md); padding:16px 18px; margin-top:16px;
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  flex-wrap: wrap;
}
.qd-conv-left {}
.qd-conv-title { font-size:.72rem; font-weight:700; color:rgba(255,255,255,.8); margin-bottom:4px; }
.qd-conv-rate  { font-size:2rem; font-weight:900; color:#fff; letter-spacing:-.05em; line-height:1; }
.qd-conv-sub   { font-size:.62rem; color:rgba(255,255,255,.65); margin-top:3px; }
.qd-conv-right { text-align:right; }
.qd-conv-stat  { font-size:.7rem; font-weight:600; color:rgba(255,255,255,.8); }
.qd-conv-val   { font-size:1.1rem; font-weight:800; color:#fff; letter-spacing:-.03em; }
.qd-conv-prog-track { height:6px; background:rgba(255,255,255,.25); border-radius:99px; overflow:hidden; margin-top:10px; width:100%; }
.qd-conv-prog-fill  { height:100%; background:#fff; border-radius:99px; transition:width 1.5s cubic-bezier(.22,.68,0,1.2); }

/* ════════════════════════════════════
   BOTTOM ANALYTICS — 3 COL
════════════════════════════════════ */
.qd-bottom-row {
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  gap: 16px;
  margin-bottom: 22px;
  width: 100%; min-width: 0;
}

/* Top Products */
.qd-products-list { display:flex; flex-direction:column; gap:9px; }
.qd-prod-item {
  display:flex; align-items:center; gap:10px; padding:10px 12px;
  background:var(--surf); border-radius:10px; border:1.5px solid var(--bdr);
  transition:all .25s cubic-bezier(.22,.68,0,1.2);
}
.qd-prod-item:hover { background:var(--card); box-shadow:var(--s2); transform:translateX(3px); border-color:var(--bdr2); }
.qd-prod-rank { width:22px; height:22px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:.6rem; font-weight:900; flex-shrink:0; }
.qd-prod-bar-col { flex:1; min-width:0; }
.qd-prod-name { font-size:.71rem; font-weight:700; color:var(--t1); margin-bottom:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.qd-prod-bar-track { height:4px; background:var(--bdr); border-radius:99px; overflow:hidden; }
.qd-prod-bar-fill  { height:100%; border-radius:99px; transition:width 1.3s cubic-bezier(.22,.68,0,1.2); }
.qd-prod-cnt { font-size:.68rem; font-weight:700; color:var(--t2); white-space:nowrap; }

/* Salesperson */
.qd-sales-list { display:flex; flex-direction:column; gap:9px; }
.qd-sales-item {
  display:flex; align-items:center; gap:10px; padding:10px 12px;
  background:var(--surf); border-radius:10px; border:1.5px solid var(--bdr);
  transition:all .25s cubic-bezier(.22,.68,0,1.2);
}
.qd-sales-item:hover { background:var(--card); box-shadow:var(--s2); transform:translateX(3px); border-color:var(--bdr2); }
.qd-sales-av  { width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:.62rem; font-weight:800; color:#fff; flex-shrink:0; }
.qd-sales-info { flex:1; min-width:0; }
.qd-sales-name { font-size:.71rem; font-weight:700; color:var(--t1); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.qd-sales-sub  { font-size:.6rem; color:var(--t4); margin-top:1px; }
.qd-sales-right{ text-align:right; flex-shrink:0; }
.qd-sales-val  { font-size:.72rem; font-weight:800; color:var(--t1); letter-spacing:-.02em; }
.qd-sales-q    { font-size:.59rem; color:var(--t4); margin-top:1px; }

/* Expiring alerts */
.qd-alerts-list { display:flex; flex-direction:column; gap:9px; }
.qd-alert-card {
  background:var(--surf); border-radius:10px;
  border:1.5px solid var(--bdr);
  padding:11px 13px;
  transition:all .25s cubic-bezier(.22,.68,0,1.2);
  position:relative; overflow:hidden;
}
.qd-alert-card::before { content:''; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--rose); border-radius:3px 0 0 3px; }
.qd-alert-card:hover { background:var(--card); box-shadow:var(--s3); transform:translateY(-3px); border-color:var(--rose-l); }
.qd-alert-top { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:5px; padding-left:8px; }
.qd-alert-id  { font-size:.72rem; font-weight:800; color:var(--t1); }
.qd-alert-days{ font-size:.6rem; font-weight:700; padding:2px 7px; border-radius:20px; }
.qd-alert-cust{ font-size:.65rem; color:var(--t3); padding-left:8px; margin-bottom:4px; }
.qd-alert-bot { display:flex; justify-content:space-between; align-items:center; padding-left:8px; }
.qd-alert-due { font-size:.6rem; color:var(--rose-d); font-weight:600; }
.qd-alert-sts { font-size:.58rem; font-weight:700; padding:2px 6px; border-radius:20px; }

/* ════════════════════════════════════
   FILTERS
════════════════════════════════════ */
.qd-filters {
  background: var(--card); border-radius: var(--r-lg);
  border: 1px solid var(--bdr); box-shadow: var(--s2);
  padding: 16px 20px; margin-bottom: 16px;
  animation: qd-up .62s cubic-bezier(.22,.68,0,1.2) .06s both;
}
.qd-filter-row { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.qd-filter-group { display:flex; flex-direction:column; gap:4px; flex:1; min-width:130px; }
.qd-filter-group label { font-size:.63rem; font-weight:700; color:var(--t3); }
.qd-fi {
  width:100%; border:1.5px solid var(--bdr2); border-radius:var(--r-sm);
  padding:8px 11px; font-size:.75rem; font-weight:500; color:var(--t1);
  background:var(--surf); outline:none; transition:all .2s;
}
.qd-fi:focus { border-color:var(--blue); background:var(--card); box-shadow:0 0 0 3px rgba(37,99,235,.1); }
.qd-fi::placeholder { color:var(--t5); }
.qd-filter-actions { display:flex; gap:8px; align-items:flex-end; flex-shrink:0; margin-top:16px; }

/* ════════════════════════════════════
   TABLE
════════════════════════════════════ */
.qd-table-card {
  background:var(--card); border-radius:var(--r-lg);
  border:1px solid var(--bdr); box-shadow:var(--s2);
  overflow:hidden; width:100%;
  animation:qd-up .68s cubic-bezier(.22,.68,0,1.2) .08s both;
  transition:box-shadow .3s;
}
.qd-table-card:hover { box-shadow:var(--s3); }
.qd-toolbar {
  display:flex; align-items:center; justify-content:space-between;
  padding:17px 22px 13px; border-bottom:1px solid var(--bdr);
  gap:12px; flex-wrap:wrap;
}
.qd-tbl-t { font-size:.9rem; font-weight:700; color:var(--t1); }
.qd-tbl-s { font-size:.66rem; color:var(--t4); margin-top:2px; }
.qd-tabs  { display:flex; gap:3px; background:var(--surf); border-radius:9px; padding:3px; border:1px solid var(--bdr); }
.qd-tab   { padding:5px 12px; border:none; border-radius:7px; font-size:.7rem; font-weight:600; color:var(--t3); background:transparent; transition:all .2s; }
.qd-tab.on{ background:var(--card); color:var(--t1); box-shadow:var(--s1); }
.qd-tab:hover:not(.on){ color:var(--t2); }

.qd-tscr { overflow-x:auto; }
table.qd-tbl { width:100%; border-collapse:collapse; }
.qd-tbl thead th { padding:10px 14px; font-size:.6rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--t4); text-align:left; background:var(--surf); border-bottom:1px solid var(--bdr); white-space:nowrap; }
.qd-tbl tbody tr { border-bottom:1px solid var(--bdr); transition:background .12s; animation:qd-row .38s ease both; }
.qd-tbl tbody tr:last-child { border-bottom:none; }
.qd-tbl tbody tr:hover { background:var(--surf); }
.qd-tbl td { padding:13px 14px; font-size:.76rem; color:var(--t2); vertical-align:middle; white-space:nowrap; }

/* Table cell helpers */
.t-qn   { font-size:.7rem; font-weight:800; color:var(--blue-d); background:var(--blue-xl); border:1px solid var(--blue-l); border-radius:6px; padding:3px 8px; display:inline-block; }
.t-cust { display:flex; align-items:center; gap:8px; }
.t-av   { width:30px; height:30px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:.58rem; font-weight:800; color:#fff; flex-shrink:0; }
.t-cn   { font-size:.75rem; font-weight:600; color:var(--t1); }
.t-cs   { font-size:.61rem; color:var(--t4); }
.t-opp  { font-size:.72rem; color:var(--t2); max-width:180px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:block; }
.t-dt   { font-size:.69rem; color:var(--t3); }
.t-late { color:var(--rose-d); font-weight:600; }
.t-amt  { font-size:.76rem; font-weight:800; color:var(--t1); letter-spacing:-.02em; }
.t-po   { font-size:.68rem; font-weight:600; color:var(--t3); background:var(--surf); border:1px solid var(--bdr); border-radius:5px; padding:2px 7px; display:inline-block; }
.t-po.na{ color:var(--t5); background:none; border:none; }

/* Status chips */
.sts { display:inline-flex; align-items:center; gap:4px; padding:3px 9px; border-radius:20px; font-size:.66rem; font-weight:700; animation:qd-bdg .4s ease both; }
.sts-draft  { background:var(--surf);        color:var(--t3);         border:1px solid var(--bdr2); }
.sts-sent   { background:var(--blue-l);      color:var(--blue-d); }
.sts-apprvd { background:var(--emerald-l);   color:var(--emerald-d); }
.sts-rejctd { background:var(--rose-l);      color:var(--rose-d); }
.sts-convrtd{ background:var(--violet-l);    color:var(--violet); }
.sts-exprd  { background:var(--amber-l);     color:var(--amber-d); }
.sts-dot    { width:5px; height:5px; border-radius:50%; background:currentColor; animation:qd-pulse 2s infinite; }
.sts-apprvd .sts-dot, .sts-convrtd .sts-dot { animation:none; }

/* Action buttons */
.t-acts { display:flex; gap:1px; }
.t-ic   { width:28px; height:28px; border-radius:7px; border:none; background:transparent; color:var(--t4); display:flex; align-items:center; justify-content:center; transition:all .18s; position:relative; }
.t-ic:hover          { background:var(--blue-l); color:var(--blue); transform:scale(1.13); }
.t-ic.r:hover        { background:var(--rose-l); color:var(--rose-d); }
.t-ic.e:hover        { background:var(--emerald-l); color:var(--emerald-d); }
.t-ic.a:hover        { background:var(--amber-l); color:var(--amber-d); }
.t-ic[data-tip]:hover::after { content:attr(data-tip); position:absolute; bottom:calc(100%+6px); left:50%; transform:translateX(-50%); background:var(--t1); color:#fff; font-size:.56rem; font-weight:600; padding:3px 7px; border-radius:5px; white-space:nowrap; z-index:50; pointer-events:none; font-family:'Poppins',sans-serif; }

/* MOBILE TABLE CARDS */
.qd-mob { display:none; padding:10px; }
.qd-mob-card { background:var(--card); border:1px solid var(--bdr); border-radius:var(--r-md); padding:14px; margin-bottom:10px; box-shadow:var(--s1); transition:all .22s; animation:qd-up .4s ease both; }
.qd-mob-card:hover { box-shadow:var(--s3); transform:translateY(-2px); }
.qd-mob-band { height:3px; border-radius:3px; margin-bottom:12px; }
.qd-mob-r1 { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:7px; }
.qd-mob-qn { font-size:.78rem; font-weight:800; color:var(--blue-d); }
.qd-mob-cust { font-size:.64rem; color:var(--t3); margin-top:2px; }
.qd-mob-r2 { display:flex; justify-content:space-between; font-size:.69rem; color:var(--t3); margin-bottom:7px; }
.qd-mob-amt { font-size:.82rem; font-weight:800; color:var(--t1); letter-spacing:-.02em; }
.qd-mob-acts { display:flex; gap:5px; border-top:1px solid var(--bdr); padding-top:9px; margin-top:4px; }
.qd-mob-act { flex:1; padding:6px; border-radius:7px; border:1.5px solid var(--bdr); background:var(--surf); font-size:.65rem; font-weight:600; color:var(--t2); transition:all .18s; text-align:center; }
.qd-mob-act:hover { background:var(--blue-xl); border-color:var(--blue); color:var(--blue); }

/* PAGINATION */
.qd-pgr  { display:flex; align-items:center; justify-content:space-between; padding:13px 22px; border-top:1px solid var(--bdr); flex-wrap:wrap; gap:10px; }
.qd-pi   { font-size:.68rem; color:var(--t3); }
.qd-pbs  { display:flex; gap:3px; }
.qd-pb   { min-width:27px; height:27px; border-radius:7px; border:1.5px solid var(--bdr); background:var(--surf); font-size:.71rem; font-weight:600; color:var(--t2); display:flex; align-items:center; justify-content:center; padding:0 5px; transition:all .18s; }
.qd-pb:hover{ background:var(--blue-xl); border-color:var(--blue); color:var(--blue); }
.qd-pb.on{ background:var(--blue); border-color:var(--blue); color:#fff; box-shadow:var(--sb); }

/* MODAL */
.qd-ov    { position:fixed; inset:0; background:rgba(10,22,40,.54); backdrop-filter:blur(8px); z-index:9999; display:flex; align-items:center; justify-content:center; padding:16px; animation:qd-ov .2s ease; }
.qd-modal { background:var(--card); border-radius:var(--r-xl); width:100%; max-width:560px; box-shadow:var(--s5); border:1px solid var(--bdr); overflow:hidden; animation:qd-modal .32s cubic-bezier(.22,.68,0,1.2); }
.qd-mhd   { background:linear-gradient(135deg,var(--blue),var(--indigo)); padding:22px 26px; display:flex; align-items:flex-start; justify-content:space-between; }
.qd-mt    { font-size:1rem; font-weight:800; color:#fff; }
.qd-ms    { font-size:.68rem; color:rgba(255,255,255,.7); margin-top:3px; }
.qd-mx    { width:28px; height:28px; border-radius:7px; border:1.5px solid rgba(255,255,255,.28); background:rgba(255,255,255,.16); color:#fff; font-size:.9rem; display:flex; align-items:center; justify-content:center; transition:all .18s; }
.qd-mx:hover { background:rgba(255,255,255,.3); }
.qd-mbody { padding:20px 26px; }
.qd-mg    { display:grid; grid-template-columns:1fr 1fr; gap:11px; }
.qd-ff label { display:block; font-size:.67rem; font-weight:700; color:var(--t2); margin-bottom:5px; }
.qd-ff input,.qd-ff select { width:100%; border:1.5px solid var(--bdr2); border-radius:var(--r-sm); padding:9px 12px; font-size:.76rem; font-weight:500; color:var(--t1); background:var(--surf); outline:none; transition:all .2s; }
.qd-ff input:focus,.qd-ff select:focus { border-color:var(--blue); background:var(--card); box-shadow:0 0 0 3px rgba(37,99,235,.1); }
.qd-ff.full { grid-column:1/-1; }
.qd-mft  { display:flex; gap:10px; padding:0 26px 22px; }
.qd-mcan { flex:1; padding:10px; border:1.5px solid var(--bdr); border-radius:var(--r-sm); background:var(--surf); font-size:.77rem; font-weight:600; color:var(--t2); transition:all .2s; }
.qd-mcan:hover { border-color:var(--bdr3); color:var(--t1); }
.qd-msav { flex:2; padding:10px; border:none; border-radius:var(--r-sm); background:linear-gradient(135deg,var(--blue),var(--indigo)); color:#fff; font-size:.77rem; font-weight:700; box-shadow:var(--sb); transition:all .22s; }
.qd-msav:hover { transform:translateY(-1px); box-shadow:0 8px 26px rgba(37,99,235,.44); }

/* ════════════════════════════════════
   RESPONSIVE BREAKPOINTS
════════════════════════════════════ */
@media (max-width:1200px) {
  .qd-bottom-row { grid-template-columns:1fr 1fr; }
  .qd-bottom-row .qd-panel:last-child { grid-column:1/-1; }
  /* alerts expand to 2-col when full width */
  .qd-alerts-list { display:grid; grid-template-columns:1fr 1fr; gap:9px; }
}
@media (max-width:980px) {
  .qd { padding:18px 18px 48px; }
  .qd-val-strip { grid-template-columns:1fr 1fr 1fr; }
  .qd-kpi-grid  { grid-template-columns:repeat(2,1fr); gap:11px; }
  .qd-analytics { grid-template-columns:1fr; }
  .qd-bottom-row{ grid-template-columns:1fr 1fr; }
  .qd-mg { grid-template-columns:1fr; }
}
@media (max-width:720px) {
  .qd { padding:14px 14px 40px; }
  .qd-h1 { font-size:1.45rem; }
  .qd-val-strip { grid-template-columns:1fr 1fr; }
  .qd-kpi-grid  { grid-template-columns:repeat(2,1fr); gap:9px; }
  .qd-kpi-card:nth-child(n+5) .qd-kc-val { font-size:1.9rem; }
  .qd-analytics { grid-template-columns:1fr; }
  .qd-bottom-row{ grid-template-columns:1fr; }
  .qd-alerts-list { display:flex; flex-direction:column; }
  .qd-filter-row { flex-direction:column; }
  .qd-filter-group { min-width:unset; width:100%; }
  .qd-filter-actions { width:100%; margin-top:0; }
  .qd-filter-actions .qd-btn { flex:1; justify-content:center; }
  .qd-tscr { display:none; }
  .qd-mob  { display:block; }
  .qd-toolbar { flex-direction:column; align-items:flex-start; }
  .qd-tabs { width:100%; overflow-x:auto; }
}
@media (max-width:480px) {
  .qd { padding:12px 11px 36px; }
  .qd-h1 { font-size:1.25rem; }
  .qd-val-strip { grid-template-columns:1fr; }
  .qd-kpi-grid  { grid-template-columns:1fr 1fr; gap:8px; }
  .qd-kc-val { font-size:1.9rem; }
  .qd-hdr-right { width:100%; }
  .qd-btn { width:100%; justify-content:center; }
  .qd-month-chart { height:120px; }
}
`;

/* ═══════ ICONS ═══════ */
const I = {
  quote:   (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  draft:   (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
  send:    (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  check:   (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  reject:  (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  convert: (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>,
  money:   (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  pipe:    (c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  approved:(c,s=22)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  exp:     (c,s=13)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  plus:    (c,s=13)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.8" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  eye:     (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  edit:    (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  sendic:  (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  pdf:     (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  cvt:     (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/></svg>,
  del:     (c,s=12)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>,
  warn:    (c,s=14)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  srch:    (c,s=14)=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
};

/* ═══════ DATA ═══════ */
const KPI = [
  { lbl:"Total Quotations",      val:42, badge:"All",      bc:"bu", grad:"linear-gradient(135deg,#2563eb,#4f46e5)", bg:"#dbeafe", clr:"#2563eb", pct:.70, foot:"This month", fv:"42 total",   dl:"0ms"   },
  { lbl:"Draft Quotations",      val:6,  badge:"Pending",  bc:"ba", grad:"linear-gradient(135deg,#f59e0b,#f97316)", bg:"#fef3c7", clr:"#f59e0b", pct:.14, foot:"Incomplete", fv:"6 drafts",  dl:"65ms"  },
  { lbl:"Sent to Customers",     val:18, badge:"Sent",     bc:"bs", grad:"linear-gradient(135deg,#0ea5e9,#2563eb)", bg:"#e0f2fe", clr:"#0ea5e9", pct:.43, foot:"Awaiting",   fv:"18 sent",   dl:"130ms" },
  { lbl:"Approved Quotations",   val:10, badge:"Approved", bc:"be", grad:"linear-gradient(135deg,#10b981,#0ea5e9)", bg:"#d1fae5", clr:"#10b981", pct:.24, foot:"Won",         fv:"10 won",    dl:"195ms" },
  { lbl:"Rejected Quotations",   val:4,  badge:"Lost",     bc:"br", grad:"linear-gradient(135deg,#f43f5e,#f97316)", bg:"#ffe4e6", clr:"#f43f5e", pct:.10, foot:"Cancelled",  fv:"4 lost",    dl:"260ms" },
  { lbl:"Converted to Orders",   val:8,  badge:"Converted",bc:"bv", grad:"linear-gradient(135deg,#8b5cf6,#4f46e5)", bg:"#ede9fe", clr:"#8b5cf6", pct:.19, foot:"Revenue",    fv:"8 orders",  dl:"325ms" },
];
const KPI_IC = [I.quote, I.draft, I.send, I.check, I.reject, I.convert];

const VAL_STRIP = [
  { lbl:"Total Quotation Value",  val:"₹28,40,000", trend:"+12%", tc:"#10b981", grad:"linear-gradient(90deg,#2563eb,#4f46e5)", ic:I.money,  bg:"#dbeafe", ic_c:"#2563eb" },
  { lbl:"Approved Value",         val:"₹12,60,000", trend:"+8%",  tc:"#10b981", grad:"linear-gradient(90deg,#10b981,#0ea5e9)", ic:I.approved,bg:"#d1fae5",ic_c:"#10b981" },
  { lbl:"Potential Pipeline",     val:"₹15,80,000", trend:"+15%", tc:"#f59e0b", grad:"linear-gradient(90deg,#8b5cf6,#2563eb)", ic:I.pipe,   bg:"#ede9fe", ic_c:"#8b5cf6" },
];

const DONUT = [
  { lbl:"Draft",     val:6,  clr:"#f59e0b" },
  { lbl:"Sent",      val:18, clr:"#0ea5e9" },
  { lbl:"Approved",  val:10, clr:"#10b981" },
  { lbl:"Rejected",  val:4,  clr:"#f43f5e" },
  { lbl:"Converted", val:8,  clr:"#8b5cf6" },
];

const MONTHS = [
  { m:"Jan", v:450000  },{ m:"Feb", v:620000  },{ m:"Mar", v:890000  },
  { m:"Apr", v:540000  },{ m:"May", v:780000  },{ m:"Jun", v:1020000 },
  { m:"Jul", v:670000  },{ m:"Aug", v:950000  },{ m:"Sep", v:1180000 },
  { m:"Oct", v:840000  },{ m:"Nov", v:1350000 },{ m:"Dec", v:1640000 },
];

const PRODUCTS = [
  { name:"Steel Frame",       qty:12, clr:"#2563eb" },
  { name:"Robot Parts",       qty:9,  clr:"#8b5cf6" },
  { name:"Aluminum Panels",   qty:7,  clr:"#10b981" },
  { name:"CNC Components",    qty:6,  clr:"#0ea5e9" },
  { name:"Hydraulic Units",   qty:5,  clr:"#f59e0b" },
];

const SALESPEOPLE = [
  { name:"Ravi Sharma", q:12, val:"₹9,20,000", clr:"#2563eb" },
  { name:"Priya Mehta", q:10, val:"₹7,80,000", clr:"#8b5cf6" },
  { name:"Amit Patel",  q:8,  val:"₹5,40,000", clr:"#10b981" },
  { name:"Sunita Roy",  q:7,  val:"₹4,60,000", clr:"#0ea5e9" },
  { name:"Karan Singh", q:5,  val:"₹3,40,000", clr:"#f59e0b" },
];

const EXPIRING = [
  { id:"QT-2026-012", cust:"Alpha Industries",  due:"15 Mar 2026", days:2,  sts:"Awaiting Response" },
  { id:"QT-2026-017", cust:"Global Metals Ltd", due:"17 Mar 2026", days:4,  sts:"Under Review" },
  { id:"QT-2026-009", cust:"Pioneer Systems",   due:"19 Mar 2026", days:6,  sts:"Awaiting Response" },
  { id:"QT-2026-021", cust:"Nexus Components",  due:"20 Mar 2026", days:7,  sts:"Sent" },
];

const QUOTES = [
  { id:"QT-2026-001", cust:"ABC Industries",   opp:"Steel Frame Manufacturing",  qdate:"10 Mar", vdate:"20 Mar", amt:"₹2,50,000", sts:"Sent",      po:"PO-4587", late:false, clr:"#0ea5e9" },
  { id:"QT-2026-002", cust:"XYZ Pvt Ltd",      opp:"Aluminum Panel Supply",      qdate:"12 Mar", vdate:"22 Mar", amt:"₹4,20,000", sts:"Approved",  po:"PO-4621", late:false, clr:"#10b981" },
  { id:"QT-2026-003", cust:"TechCorp Ltd",      opp:"Robot Arm Components",       qdate:"14 Mar", vdate:"24 Mar", amt:"₹1,80,000", sts:"Draft",     po:"—",       late:false, clr:"#f59e0b" },
  { id:"QT-2026-004", cust:"Precision Tools",   opp:"CNC Machine Parts Supply",   qdate:"08 Mar", vdate:"18 Mar", amt:"₹3,70,000", sts:"Rejected",  po:"—",       late:true,  clr:"#f43f5e" },
  { id:"QT-2026-005", cust:"Global Metals Ltd", opp:"Hydraulic Unit Assembly",    qdate:"05 Mar", vdate:"15 Mar", amt:"₹6,10,000", sts:"Converted", po:"PO-4598", late:true,  clr:"#8b5cf6" },
  { id:"QT-2026-006", cust:"Alpha Industries",  opp:"Conveyor Belt Components",   qdate:"11 Mar", vdate:"21 Mar", amt:"₹2,90,000", sts:"Sent",      po:"PO-4602", late:false, clr:"#0ea5e9" },
  { id:"QT-2026-007", cust:"Nexus Components",  opp:"Welding Equipment Parts",    qdate:"13 Mar", vdate:"23 Mar", amt:"₹1,45,000", sts:"Approved",  po:"PO-4633", late:false, clr:"#10b981" },
  { id:"QT-2026-008", cust:"Bharat Steel Corp", opp:"Steel Sheet Supply Order",   qdate:"15 Mar", vdate:"25 Mar", amt:"₹8,75,000", sts:"Draft",     po:"—",       late:false, clr:"#f59e0b" },
];

const STS_CLS = { Draft:"sts-draft", Sent:"sts-sent", Approved:"sts-apprvd", Rejected:"sts-rejctd", Converted:"sts-convrtd", Expired:"sts-exprd" };
const AV_C    = ["#2563eb","#10b981","#f59e0b","#f43f5e","#8b5cf6","#0ea5e9","#0a1628","#f97316"];
const avC     = n => AV_C[n.charCodeAt(0) % AV_C.length];
const fmtL    = v => v >= 100000 ? `₹${(v/100000).toFixed(1)}L` : `₹${(v/1000).toFixed(0)}K`;

const CIRC = 2 * Math.PI * 60; // r=60

export default function QuotationDashboard() {
  const [ready,   setReady]   = useState(false);
  const [dOn,     setDOn]     = useState(false);
  const [bOn,     setBOn]     = useState(false);
  const [tab,     setTab]     = useState("All");
  const [modal,   setModal]   = useState(false);
  const [pg,      setPg]      = useState(1);
  const [hD,      setHD]      = useState(null);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 130);
    const t2 = setTimeout(() => setDOn(true),   700);
    const t3 = setTimeout(() => setBOn(true),   850);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const rows = QUOTES.filter(q =>
    tab === "All" || q.sts === tab
  );

  // donut arcs
  const tot = DONUT.reduce((s,d)=>s+d.val,0);
  let ao = 0;
  const arcs = DONUT.map(d=>{
    const c=2*Math.PI*60, dash=(d.val/tot)*c, gap=c-dash, rot=(ao/tot)*360;
    ao+=d.val; return {...d,c,dash,gap,rot};
  });

  // bar chart max
  const maxV = Math.max(...MONTHS.map(m=>m.v));
  const maxProd = Math.max(...PRODUCTS.map(p=>p.qty));

  return (
    <>
      <style>{CSS}</style>
      <div className="qd">

        {/* ── PAGE HEADER ── */}
        <div className="qd-hdr">
          <div>
            <div className="qd-eyebrow">
              <span className="qd-live" />
              ERP · Quotation Management · Live
            </div>
            <h1 className="qd-h1">Quotation Dashboard</h1>
            <p className="qd-sub">Track pipeline, monitor approvals and improve conversion rates</p>
          </div>
          <div className="qd-hdr-right">
            <button className="qd-btn qd-btn-ghost">{I.exp("currentColor")} Export</button>
            <button className="qd-btn qd-btn-prime" onClick={() => setModal(true)}>
              <span className="qd-btn-plus">{I.plus("#fff")}</span>
              <span>New Quotation</span>
            </button>
          </div>
        </div>

        {/* ── VALUE SUMMARY STRIP ── */}
        <div className="qd-sec-lbl">Revenue Summary<span>FY 2025–26</span></div>
        <div className="qd-val-strip">
          {VAL_STRIP.map((v,i)=>(
            <div key={i} className="qd-vs-card" style={{animationDelay:`${i*65}ms`}}>
              <div className="qd-vs-bar" style={{background:v.grad}}/>
              <div className="qd-vs-icon" style={{background:v.bg}}>
                {v.ic(v.ic_c,22)}
              </div>
              <div className="qd-vs-info">
                <div className="qd-vs-val">{v.val}</div>
                <div className="qd-vs-lbl">{v.lbl}</div>
                <div className="qd-vs-trend" style={{color:v.tc}}>↑ {v.trend} vs last month</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── KPI CARDS 3+3 ── */}
        <div className="qd-sec-lbl">Quotation Overview<span>Updated just now</span></div>
        <div className="qd-kpi-grid">
          {KPI.map((k,i)=>(
            <div key={i} className="qd-kpi-card"
              style={{"--kcc":k.clr, animationDelay:k.dl}}>
              <div className="qd-kc-topbar" style={{background:k.grad}}/>
              <div className="qd-kc-shine"/>
              <div className="qd-kc-orb" style={{animationDelay:`${i*1.2}s`}}/>
              <div className="qd-kc-body">
                <div className="qd-kc-top">
                  <div className="qd-kc-icon" style={{background:k.bg}}>
                    {KPI_IC[i]?.(k.clr,24)}
                  </div>
                  <span className={`qd-kc-badge ${k.bc}`}
                    style={{animationDelay:`${.18+i*.07}s`}}>
                    {k.bc==="be"?"↑":k.bc==="br"?"↓":k.bc==="ba"?"~":"●"} {k.badge}
                  </span>
                </div>
                <div className="qd-kc-val" style={{animationDelay:k.dl}}>{k.val}</div>
                <div className="qd-kc-lbl">{k.lbl}</div>
                <div className="qd-kc-prog">
                  <div className={`qd-kc-fill${ready?" on":""}`}
                    style={{width:`${k.pct*100}%`,background:k.grad,transitionDelay:`${.42+i*.1}s`}}/>
                </div>
                <div className="qd-kc-foot">
                  <div className="qd-kc-ftag">
                    <span className="qd-kc-fdot" style={{background:k.clr}}/>
                    {k.foot}
                  </div>
                  <span className="qd-kc-fval" style={{color:k.clr}}>{k.fv}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── ANALYTICS ── */}
        <div className="qd-sec-lbl">Analytics<span>Live data</span></div>
        <div className="qd-analytics">

          {/* Donut */}
          <div className="qd-panel">
            <div className="qd-panel-t">Quotation Status</div>
            <div className="qd-panel-s">Distribution by current status</div>
            <div className="qd-donut-wrap">
              <div className="qd-donut-pos">
                <svg viewBox="0 0 160 160" width="155" height="155">
                  {arcs.map((a,i)=>(
                    <circle key={i} className="qd-arc"
                      cx="80" cy="80" r="60"
                      stroke={a.clr}
                      strokeWidth={hD===i?22:15}
                      strokeDasharray={dOn?`${a.dash} ${a.gap}`:`0 ${a.c}`}
                      strokeLinecap="butt"
                      style={{transform:`rotate(${a.rot-90}deg)`,transformOrigin:"80px 80px",transitionDelay:`${i*150}ms`}}
                      onMouseEnter={()=>setHD(i)}
                      onMouseLeave={()=>setHD(null)}
                    />
                  ))}
                  <circle cx="80" cy="80" r="46" fill="white"/>
                </svg>
                <div className="qd-donut-mid">
                  <div className="qd-donut-tot">{tot}</div>
                  <div className="qd-donut-lbl">quotations</div>
                </div>
              </div>
              <div className="qd-legend">
                {DONUT.map((d,i)=>(
                  <div key={i}
                    className={`qd-leg-item${hD===i?" hl":""}`}
                    style={{"--lc":d.clr}}
                    onMouseEnter={()=>setHD(i)}
                    onMouseLeave={()=>setHD(null)}>
                    <div className="qd-leg-bar" style={{background:d.clr}}/>
                    <div>
                      <div className="qd-leg-l">{d.lbl}</div>
                      <div className="qd-leg-v">{d.val}</div>
                      <div className="qd-leg-p" style={{color:d.clr}}>{Math.round(d.val/tot*100)}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Monthly Bar Chart + Conversion */}
          <div className="qd-panel">
            <div className="qd-panel-t">Monthly Quotation Value</div>
            <div className="qd-panel-s">Quotation value trend across 2025–26</div>
            <div className="qd-chart-header">
              <span>Monthly Value (₹)</span>
              <span style={{color:"var(--blue)",fontWeight:700}}>Peak: ₹16.4L (Dec)</span>
            </div>
            <div className="qd-month-chart">
              {MONTHS.map((m,i)=>{
                const pct = m.v / maxV;
                return (
                  <div key={i} className="qd-bar-col">
                    <div className="qd-bar-wrap">
                      <div className="qd-bar"
                        data-v={fmtL(m.v)}
                        style={{
                          height: bOn ? `${pct*100}%` : "4%",
                          background: i===11
                            ? "linear-gradient(180deg,#2563eb,#4f46e5)"
                            : i===10
                              ? "linear-gradient(180deg,#3b82f6,#2563eb)"
                              : `linear-gradient(180deg,#93c5fd,#60a5fa)`,
                          transitionDelay:`${i*55}ms`,
                          opacity: bOn ? 1 : 0,
                        }}/>
                    </div>
                    <div className="qd-bar-lbl">{m.m}</div>
                    <div className="qd-bar-val">{fmtL(m.v)}</div>
                  </div>
                );
              })}
            </div>

            {/* Conversion rate */}
            <div className="qd-conv-widget">
              <div className="qd-conv-left">
                <div className="qd-conv-title">Quotation Conversion Rate</div>
                <div className="qd-conv-rate">40%</div>
                <div className="qd-conv-sub">12 of 30 quotations sent were converted</div>
              </div>
              <div className="qd-conv-right">
                <div className="qd-conv-stat">Sent</div>
                <div className="qd-conv-val">30</div>
                <div className="qd-conv-stat" style={{marginTop:6}}>Converted</div>
                <div className="qd-conv-val">12</div>
              </div>
              <div style={{width:"100%"}}>
                <div className="qd-conv-prog-track">
                  <div className="qd-conv-prog-fill"
                    style={{width:bOn?"40%":"0%",transition:"width 1.6s cubic-bezier(.22,.68,0,1.2) .3s"}}/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM 3-COL ── */}
        <div className="qd-sec-lbl">Insights &amp; Alerts<span>Live</span></div>
        <div className="qd-bottom-row">

          {/* Top Products */}
          <div className="qd-panel">
            <div className="qd-panel-t">Top Requested Products</div>
            <div className="qd-panel-s">Most frequently quoted products</div>
            <div className="qd-products-list">
              {PRODUCTS.map((p,i)=>(
                <div key={i} className="qd-prod-item">
                  <div className="qd-prod-rank"
                    style={{background:`${p.clr}18`,color:p.clr}}>
                    #{i+1}
                  </div>
                  <div className="qd-prod-bar-col">
                    <div className="qd-prod-name">{p.name}</div>
                    <div className="qd-prod-bar-track">
                      <div className="qd-prod-bar-fill"
                        style={{width:bOn?`${(p.qty/maxProd)*100}%`:"0%",background:p.clr,transitionDelay:`${i*80}ms`}}/>
                    </div>
                  </div>
                  <div className="qd-prod-cnt" style={{color:p.clr}}>{p.qty} <span style={{fontSize:".56rem",color:"var(--t4)",fontWeight:500}}>quotes</span></div>
                </div>
              ))}
            </div>
          </div>

          {/* Salesperson Performance */}
          <div className="qd-panel">
            <div className="qd-panel-t">Salesperson Performance</div>
            <div className="qd-panel-s">Quotation performance this month</div>
            <div className="qd-sales-list">
              {SALESPEOPLE.map((s,i)=>(
                <div key={i} className="qd-sales-item">
                  <div className="qd-sales-av" style={{background:s.clr}}>
                    {s.name.split(" ").map(w=>w[0]).join("")}
                  </div>
                  <div className="qd-sales-info">
                    <div className="qd-sales-name">{s.name}</div>
                    <div className="qd-sales-sub">{s.q} quotations</div>
                  </div>
                  <div className="qd-sales-right">
                    <div className="qd-sales-val" style={{color:s.clr}}>{s.val}</div>
                    <div className="qd-sales-q">{s.q} quotes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expiring Alerts */}
          <div className="qd-panel">
            <div className="qd-panel-t" style={{display:"flex",alignItems:"center",gap:7}}>
              {I.warn("var(--rose-d)",14)}
              Expiring Soon
            </div>
            <div className="qd-panel-s">Quotations expiring in next 7 days</div>
            <div className="qd-alerts-list">
              {EXPIRING.map((e,i)=>{
                const urgency = e.days<=2?"#f43f5e":e.days<=5?"#f59e0b":"#0ea5e9";
                return (
                  <div key={i} className="qd-alert-card"
                    style={{animationDelay:`${i*70}ms`}}>
                    <div className="qd-alert-top">
                      <div className="qd-alert-id">{e.id}</div>
                      <span className="qd-alert-days"
                        style={{background:`${urgency}18`,color:urgency}}>
                        {e.days}d left
                      </span>
                    </div>
                    <div className="qd-alert-cust">{e.cust}</div>
                    <div className="qd-alert-bot">
                      <span className="qd-alert-due">📅 {e.due}</span>
                      <span className="qd-alert-sts"
                        style={{background:`${urgency}15`,color:urgency}}>
                        {e.sts}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── FILTERS ── */}
        <div className="qd-sec-lbl">Search &amp; Filter<span>Quotations</span></div>
        <div className="qd-filters">
          <div className="qd-filter-row">
            <div className="qd-filter-group" style={{flex:"2 1 200px"}}>
              <label>Search Quotation</label>
              <input className="qd-fi" type="text" placeholder="Quote number or keyword…"/>
            </div>
            <div className="qd-filter-group">
              <label>Customer</label>
              <select className="qd-fi">
                <option value="">All Customers</option>
                <option>ABC Industries</option>
                <option>XYZ Pvt Ltd</option>
                <option>TechCorp Ltd</option>
                <option>Alpha Industries</option>
                <option>Global Metals Ltd</option>
              </select>
            </div>
            <div className="qd-filter-group">
              <label>Status</label>
              <select className="qd-fi">
                <option value="">All Status</option>
                <option>Draft</option><option>Sent</option>
                <option>Approved</option><option>Rejected</option><option>Converted</option>
              </select>
            </div>
            <div className="qd-filter-group">
              <label>From Date</label>
              <input className="qd-fi" type="date"/>
            </div>
            <div className="qd-filter-group">
              <label>To Date</label>
              <input className="qd-fi" type="date"/>
            </div>
            <div className="qd-filter-group">
              <label>Salesperson</label>
              <select className="qd-fi">
                <option value="">All</option>
                <option>Ravi Sharma</option><option>Priya Mehta</option>
                <option>Amit Patel</option><option>Sunita Roy</option>
              </select>
            </div>
            <div className="qd-filter-actions">
              <button className="qd-btn qd-btn-ghost" style={{padding:"8px 14px",fontSize:".74rem"}}>
                {I.srch("currentColor",13)} Search
              </button>
              <button className="qd-btn qd-btn-ghost" style={{padding:"8px 14px",fontSize:".74rem"}}>
                {I.exp("currentColor")} Export
              </button>
            </div>
          </div>
        </div>

        {/* ── QUOTATIONS TABLE ── */}
        <div className="qd-sec-lbl">Recent Quotations<span>{rows.length} of {QUOTES.length} showing</span></div>
        <div className="qd-table-card">
          <div className="qd-toolbar">
            <div>
              <div className="qd-tbl-t">Quotation Records</div>
              <div className="qd-tbl-s">All quotation details with status and actions</div>
            </div>
            <div className="qd-tabs">
              {["All","Draft","Sent","Approved","Rejected","Converted"].map(t=>(
                <button key={t} className={`qd-tab${tab===t?" on":""}`}
                  onClick={()=>setTab(t)}>{t}</button>
              ))}
            </div>
          </div>

          {/* Desktop Table */}
          <div className="qd-tscr">
            <table className="qd-tbl">
              <thead>
                <tr>
                  <th>Quote #</th><th>Customer</th><th>Opportunity</th>
                  <th>Quote Date</th><th>Valid Until</th><th>Amount</th>
                  <th>Status</th><th>PO Number</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((q,i)=>(
                  <tr key={i} style={{animationDelay:`${i*40}ms`}}>
                    <td><span className="t-qn">{q.id}</span></td>
                    <td>
                      <div className="t-cust">
                        <div className="t-av" style={{background:avC(q.cust)}}>
                          {q.cust.split(" ").map(w=>w[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div className="t-cn">{q.cust}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="t-opp">{q.opp}</span></td>
                    <td><span className="t-dt">{q.qdate}</span></td>
                    <td><span className={`t-dt${q.late?" t-late":""}`}>{q.late?"⚠ ":""}{q.vdate}</span></td>
                    <td><span className="t-amt">{q.amt}</span></td>
                    <td>
                      <span className={`sts ${STS_CLS[q.sts]||"sts-draft"}`}
                        style={{animationDelay:`${i*40}ms`}}>
                        <span className="sts-dot"/>{q.sts}
                      </span>
                    </td>
                    <td>
                      {q.po==="—"
                        ? <span className="t-po na">—</span>
                        : <span className="t-po">{q.po}</span>}
                    </td>
                    <td>
                      <div className="t-acts">
                        <button className="t-ic"   data-tip="View"            >{I.eye("currentColor")}</button>
                        <button className="t-ic"   data-tip="Edit"            >{I.edit("currentColor")}</button>
                        <button className="t-ic"   data-tip="Send Quotation"  >{I.sendic("currentColor")}</button>
                        <button className="t-ic a" data-tip="Download PDF"    >{I.pdf("currentColor")}</button>
                        <button className="t-ic e" data-tip="Convert to Order">{I.cvt("currentColor")}</button>
                        <button className="t-ic r" data-tip="Delete"          >{I.del("currentColor")}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="qd-mob">
            {rows.map((q,i)=>(
              <div key={i} className="qd-mob-card" style={{animationDelay:`${i*45}ms`}}>
                <div className="qd-mob-band"
                  style={{background:`linear-gradient(90deg,${q.clr},${q.clr}55)`}}/>
                <div className="qd-mob-r1">
                  <div>
                    <div className="qd-mob-qn">{q.id}</div>
                    <div className="qd-mob-cust">{q.cust}</div>
                  </div>
                  <span className={`sts ${STS_CLS[q.sts]||"sts-draft"}`} style={{fontSize:".62rem"}}>
                    <span className="sts-dot"/>{q.sts}
                  </span>
                </div>
                <div className="qd-mob-r2">
                  <span style={{fontSize:".63rem",overflow:"hidden",textOverflow:"ellipsis",maxWidth:"60%",display:"block"}}>{q.opp}</span>
                  <span style={{color:"var(--t4)",fontSize:".63rem"}}>{q.vdate}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span className="qd-mob-amt">{q.amt}</span>
                  {q.po!=="—"&&<span className="t-po">{q.po}</span>}
                </div>
                <div className="qd-mob-acts">
                  <button className="qd-mob-act">👁 View</button>
                  <button className="qd-mob-act">✏️ Edit</button>
                  <button className="qd-mob-act">📤 Send</button>
                  <button className="qd-mob-act">⬇️ PDF</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="qd-pgr">
            <span className="qd-pi">
              Showing <strong>{rows.length}</strong> of <strong>{QUOTES.length}</strong> quotations
            </span>
            <div className="qd-pbs">
              <button className="qd-pb">‹</button>
              {[1,2,3,"…",5].map((p,i)=>(
                <button key={i} className={`qd-pb${pg===p?" on":""}`}
                  onClick={()=>typeof p==="number"&&setPg(p)}>{p}</button>
              ))}
              <button className="qd-pb">›</button>
            </div>
          </div>
        </div>

      </div>

      {/* ── MODAL ── */}
      {modal&&(
        <div className="qd-ov" onClick={()=>setModal(false)}>
          <div className="qd-modal" onClick={e=>e.stopPropagation()}>
            <div className="qd-mhd">
              <div>
                <div className="qd-mt">Create New Quotation</div>
                <div className="qd-ms">Fill details to generate a quotation for a customer</div>
              </div>
              <button className="qd-mx" onClick={()=>setModal(false)}>✕</button>
            </div>
            <div className="qd-mbody">
              <div className="qd-mg">
                <div className="qd-ff"><label>Quote Number</label><input type="text" placeholder="QT-2026-009"/></div>
                <div className="qd-ff"><label>Customer Name</label><select><option>ABC Industries</option><option>XYZ Pvt Ltd</option><option>TechCorp Ltd</option></select></div>
                <div className="qd-ff full"><label>Opportunity / Product</label><input type="text" placeholder="e.g. Steel Frame Manufacturing"/></div>
                <div className="qd-ff"><label>Quote Date</label><input type="date"/></div>
                <div className="qd-ff"><label>Valid Until</label><input type="date"/></div>
                <div className="qd-ff"><label>Amount (₹)</label><input type="number" placeholder="e.g. 250000"/></div>
                <div className="qd-ff"><label>Salesperson</label><select><option>Ravi Sharma</option><option>Priya Mehta</option><option>Amit Patel</option></select></div>
                <div className="qd-ff"><label>Status</label><select><option>Draft</option><option>Sent</option><option>Approved</option></select></div>
                <div className="qd-ff full"><label>Notes</label><input type="text" placeholder="Optional notes…"/></div>
              </div>
            </div>
            <div className="qd-mft">
              <button className="qd-mcan" onClick={()=>setModal(false)}>Cancel</button>
              <button className="qd-msav" onClick={()=>setModal(false)}>Create Quotation</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}