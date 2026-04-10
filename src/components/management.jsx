import { useState, useMemo, useEffect } from "react";
import React from "react";

/* ═══════════════════════════════════════════════════════════════
   SCOPED CSS  — all selectors prefixed with .im2-
═══════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

.im2-root *,
.im2-root *::before,
.im2-root *::after { box-sizing: border-box; margin: 0; padding: 0; }

.im2-root {
  --c-bg      : #f0f4f9;
  --c-surface : #ffffff;
  --c-surface2: #f7f9fc;
  --c-border  : #e3eaf3;
  --c-t1      : #0f1f2e;
  --c-t2      : #3b526a;
  --c-t3      : #7e97b0;
  --c-blue    : #2563eb;
  --c-blue-l  : #eff6ff;
  --c-blue-ll : #dbeafe;
  --rad       : 16px;
  --rad-sm    : 10px;
  --sh-sm     : 0 1px 4px rgba(15,31,46,.06),0 4px 14px rgba(15,31,46,.06);
  --sh-md     : 0 4px 24px rgba(15,31,46,.09),0 1px 4px rgba(15,31,46,.04);
  --sh-lg     : 0 8px 40px rgba(15,31,46,.13),0 2px 8px rgba(15,31,46,.05);

  font-family : 'Plus Jakarta Sans', sans-serif;
  background  : var(--c-bg);
  min-height  : 100%;
  width       : 100%;
  overflow-x  : hidden;
  padding     : 20px 16px 32px;
  color       : var(--c-t1);
}

@keyframes im2-up   {from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes im2-in   {from{opacity:0}to{opacity:1}}
@keyframes im2-bar  {from{width:0}to{}}
@keyframes im2-pls  {0%,100%{opacity:1}50%{opacity:.35}}
@keyframes im2-pop  {0%{opacity:0;transform:scale(.9) translateY(-6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
@keyframes im2-rip  {to{transform:scale(4);opacity:0}}
@keyframes im2-slid {from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}

.im2-a0{animation:im2-up .45s ease both}
.im2-a1{animation:im2-up .45s .07s ease both}
.im2-a2{animation:im2-up .45s .14s ease both}
.im2-a3{animation:im2-up .45s .21s ease both}
.im2-a4{animation:im2-up .45s .28s ease both}
.im2-a5{animation:im2-up .45s .35s ease both}
.im2-a6{animation:im2-up .45s .42s ease both}

/* ── Header ── */
.im2-hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:22px;flex-wrap:wrap}
.im2-hdr-l{display:flex;align-items:center;gap:13px;min-width:0}
.im2-hdr-ico{width:46px;height:46px;border-radius:14px;flex-shrink:0;background:linear-gradient(135deg,#2563eb,#1d4ed8);display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(37,99,235,.36)}
.im2-hdr-title{font-size:clamp(17px,2.8vw,22px);font-weight:800;color:var(--c-t1);letter-spacing:-.03em;line-height:1.15}
.im2-hdr-sub{font-size:12.5px;color:var(--c-t3);margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.im2-live-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block;animation:im2-pls 2s infinite}
.im2-live{color:#16a34a;font-weight:600;font-size:12px;display:flex;align-items:center;gap:4px}
.im2-btn-new{display:inline-flex;align-items:center;gap:7px;padding:10px 20px;border-radius:12px;border:none;cursor:pointer;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;font-size:13.5px;font-weight:700;font-family:'Plus Jakarta Sans',sans-serif;box-shadow:0 6px 20px rgba(37,99,235,.32);white-space:nowrap;flex-shrink:0;transition:transform .2s cubic-bezier(.34,1.56,.64,1),box-shadow .2s}
.im2-btn-new:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(37,99,235,.42)}

/* ── Cards grid ── */
.im2-cgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:22px}
@media(max-width:1100px){.im2-cgrid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:575px) {.im2-cgrid{grid-template-columns:repeat(2,1fr);gap:10px}}
@media(max-width:360px) {.im2-cgrid{grid-template-columns:1fr}}

.im2-card{background:var(--c-surface);border-radius:var(--rad);padding:20px 16px 16px;border:1.5px solid var(--c-border);box-shadow:var(--sh-sm);position:relative;overflow:hidden;transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s;cursor:default;min-width:0;height:100%}
.im2-card:hover{transform:translateY(-5px) scale(1.014);box-shadow:var(--sh-lg)}
.im2-card:hover .im2-corb{animation:im2-pls 3s ease infinite}
.im2-card:hover .im2-cico{transform:scale(1.09) rotate(-4deg)}
.im2-corb{position:absolute;border-radius:50%;pointer-events:none;width:110px;height:110px;right:-28px;bottom:-28px;opacity:.07}
.im2-ctop{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px}
.im2-cico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;transition:transform .3s cubic-bezier(.34,1.56,.64,1);flex-shrink:0}
.im2-cbadge{padding:3px 9px;border-radius:20px;font-size:9.5px;font-weight:700;letter-spacing:.04em;white-space:nowrap;line-height:1.6}
.im2-cnum{font-size:clamp(26px,3.5vw,36px);font-weight:800;color:var(--c-t1);letter-spacing:-.04em;line-height:1}
.im2-clbl{font-size:12px;color:var(--c-t2);font-weight:500;margin-top:3px;line-height:1.3}
.im2-cprog{margin-top:12px}
.im2-cprog-row{display:flex;justify-content:space-between;margin-bottom:5px}
.im2-cprog-lbl{font-size:10px;color:#a0aec0;font-weight:500}
.im2-cprog-pct{font-size:10px;font-weight:700}
.im2-ptrack{height:5px;border-radius:5px;overflow:hidden}
.im2-pfill{height:100%;border-radius:5px;animation:im2-bar 1.3s cubic-bezier(.4,0,.2,1) both}
.im2-cline{position:absolute;bottom:0;left:0;right:0;height:3px}

/* ── Filter ── */
.im2-fpanel{background:var(--c-surface);border-radius:var(--rad);border:1.5px solid var(--c-border);box-shadow:var(--sh-sm);margin-bottom:20px;overflow:hidden}
.im2-fhdr{display:flex;justify-content:space-between;align-items:center;padding:14px 18px;cursor:pointer;background:transparent;border:none;width:100%;transition:background .15s;border-bottom:1.5px solid transparent}
.im2-fhdr:hover{background:var(--c-surface2)}
.im2-fhdr.open{border-bottom-color:var(--c-border)}
.im2-fhdr-l{display:flex;align-items:center;gap:10px}
.im2-ficon-w{width:33px;height:33px;border-radius:10px;background:var(--c-blue-l);display:flex;align-items:center;justify-content:center;border:1px solid var(--c-blue-ll);flex-shrink:0}
.im2-ftitle{font-size:14px;font-weight:700;color:var(--c-t1)}
.im2-abadge{padding:3px 9px;border-radius:20px;background:var(--c-blue-ll);color:#1d4ed8;font-size:10px;font-weight:700}
.im2-chev{transition:transform .22s;color:var(--c-t3)}
.im2-chev.open{transform:rotate(180deg)}
.im2-fbody{padding:18px;animation:im2-slid .22s ease}

.im2-fgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin-bottom:15px}
@media(max-width:1100px){.im2-fgrid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:575px) {.im2-fgrid{grid-template-columns:1fr;gap:10px}}
.im2-scol{grid-column:span 2}
@media(max-width:575px){.im2-scol{grid-column:span 1}}

.im2-flbl{display:block;font-size:10px;font-weight:700;color:var(--c-t3);letter-spacing:.07em;text-transform:uppercase;margin-bottom:5px}
.im2-finput,.im2-fsel{width:100%;height:40px;padding:0 12px;border-radius:var(--rad-sm);border:1.5px solid var(--c-border);background:var(--c-surface);color:var(--c-t1);font-size:13px;font-family:'Plus Jakarta Sans',sans-serif;transition:border-color .18s,box-shadow .18s;outline:none}
.im2-finput:focus,.im2-fsel:focus{border-color:var(--c-blue);box-shadow:0 0 0 3px rgba(37,99,235,.1)}
.im2-fsel{appearance:none;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%237e97b0' stroke-width='2.2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
.im2-srchw{position:relative}
.im2-srchico{position:absolute;left:11px;top:50%;transform:translateY(-50%);pointer-events:none}
.im2-srchinp{padding-left:33px!important}
.im2-factions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.im2-breset{display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:var(--rad-sm);font-size:13px;font-weight:600;cursor:pointer;background:var(--c-surface2);color:var(--c-t2);border:1.5px solid var(--c-border);font-family:'Plus Jakarta Sans',sans-serif;transition:background .15s}
.im2-breset:hover{background:#e8eef6}
.im2-bapply{display:inline-flex;align-items:center;gap:6px;padding:8px 18px;border-radius:var(--rad-sm);font-size:13px;font-weight:700;cursor:pointer;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:none;font-family:'Plus Jakarta Sans',sans-serif;box-shadow:0 4px 14px rgba(37,99,235,.26);letter-spacing:.02em;transition:transform .15s,box-shadow .15s}
.im2-bapply:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(37,99,235,.36)}

/* ── Table card ── */
.im2-tcard{background:var(--c-surface);border-radius:var(--rad);border:1.5px solid var(--c-border);box-shadow:var(--sh-sm);overflow:hidden}
.im2-topbar{padding:12px 14px;border-bottom:1.5px solid #f0f4f8;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.im2-tabs{display:flex;gap:2px;background:#eef2f7;border-radius:11px;padding:3px;flex-shrink:0;overflow-x:auto}
.im2-tab{display:flex;align-items:center;gap:5px;white-space:nowrap;padding:6px 12px;border-radius:8px;border:none;cursor:pointer;font-size:12.5px;font-family:'Plus Jakarta Sans',sans-serif;background:transparent;color:var(--c-t3);font-weight:500;transition:all .18s}
.im2-tab.on{background:var(--c-surface);color:var(--c-blue);font-weight:700;box-shadow:0 2px 8px rgba(15,31,46,.09)}
.im2-tn{padding:1px 6px;border-radius:8px;font-size:10px;font-weight:700;background:transparent;color:#a0aec0}
.im2-tab.on .im2-tn{background:var(--c-blue-ll);color:var(--c-blue)}
.im2-tright{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}
.im2-showrow{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--c-t3);font-weight:500}
.im2-selsm{height:33px;padding:0 26px 0 9px;border-radius:8px;border:1.5px solid var(--c-border);background:var(--c-surface);color:var(--c-t1);font-size:12.5px;font-family:'Plus Jakarta Sans',sans-serif;appearance:none;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%237e97b0' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 7px center;outline:none;transition:border-color .15s}
.im2-selsm:focus{border-color:var(--c-blue)}
.im2-ubtn{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;transition:background .15s;white-space:nowrap}

/* Table */
.im2-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}
.im2-tw::-webkit-scrollbar{height:4px}
.im2-tw::-webkit-scrollbar-thumb{background:#c5d0dc;border-radius:3px}
.im2-table{width:100%;min-width:900px;border-collapse:collapse;font-size:13px}
.im2-table thead th{padding:10px 12px;background:#f7f9fc;border-bottom:1.5px solid var(--c-border);font-size:9.5px;font-weight:700;color:var(--c-t3);letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif}
.im2-table thead th:first-child{padding-left:16px}
.im2-table tbody tr{border-bottom:1px solid #f0f4f8;transition:background .1s;animation:im2-in .28s ease both}
.im2-table tbody tr:hover td{background:#f5f9ff}
.im2-table tbody tr:hover .im2-tdf{border-left-color:var(--c-blue)}
.im2-tdf{border-left:3px solid transparent;transition:border-color .12s;padding-left:14px!important}
.im2-table tbody td{padding:12px 12px;color:var(--c-t2);vertical-align:middle}

.im2-inno{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:600;color:var(--c-blue);padding:3px 8px;border-radius:6px;background:var(--c-blue-l);border:1px solid var(--c-blue-ll);cursor:pointer;display:inline-block;transition:background .12s;white-space:nowrap}
.im2-inno:hover{background:var(--c-blue-ll)}
.im2-wo{font-family:'JetBrains Mono',monospace;font-size:11px;color:#475569;font-weight:500;white-space:nowrap}
.im2-mono{font-family:'JetBrains Mono',monospace;font-size:12px}
.im2-dash{color:#d0daea;font-family:'JetBrains Mono',monospace}

.im2-sbadge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:10px;font-weight:700;letter-spacing:.03em;white-space:nowrap;transition:transform .12s}
.im2-sbadge:hover{transform:scale(1.05)}
.im2-sdot{width:5px;height:5px;border-radius:50%;flex-shrink:0;animation:im2-pls 2s ease infinite}
.im2-rej{padding:3px 7px;border-radius:6px;font-weight:700;font-size:11px;font-family:'JetBrains Mono',monospace}

.im2-av{width:27px;height:27px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0}

.im2-ab{width:28px;height:28px;border-radius:7px;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--c-border);background:#f8fafc;color:#94a3b8;position:relative;overflow:hidden;transition:transform .18s cubic-bezier(.34,1.56,.64,1),box-shadow .18s,background .12s,border-color .12s,color .12s}
.im2-ab:hover{transform:translateY(-2px) scale(1.1)}
.im2-ab .im2-rip{position:absolute;border-radius:50%;width:70px;height:70px;margin:-35px;animation:im2-rip .48s linear;pointer-events:none;background:rgba(255,255,255,.3)}

.im2-dw{position:relative}
.im2-drop{position:absolute;right:0;top:calc(100% + 6px);z-index:400;background:var(--c-surface);border-radius:13px;min-width:190px;box-shadow:var(--sh-lg);border:1.5px solid var(--c-border);padding:5px;animation:im2-pop .17s cubic-bezier(.34,1.56,.64,1);transform-origin:top right}
.im2-ditem{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;background:transparent;border:none;cursor:pointer;font-size:12.5px;font-weight:500;border-radius:8px;font-family:'Plus Jakarta Sans',sans-serif;text-align:left;transition:background .1s,padding-left .12s}
.im2-ditem:hover{background:var(--c-surface2);padding-left:14px}
.im2-dico{width:26px;height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;flex-shrink:0}

.im2-empty{padding:50px 0;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
.im2-emico{width:52px;height:52px;border-radius:16px;background:#f0f4f8;display:flex;align-items:center;justify-content:center}

/* Pagination */
.im2-pag{padding:13px 16px;border-top:1.5px solid #f0f4f8;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.im2-paginfo{font-size:12.5px;color:var(--c-t3)}
.im2-paginfo strong{color:var(--c-t1);font-weight:700}
.im2-pagbtns{display:flex;gap:3px;align-items:center;flex-wrap:wrap}
.im2-pb{width:32px;height:32px;border-radius:8px;border:1.5px solid var(--c-border);background:var(--c-surface);color:var(--c-t2);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:500;font-family:'Plus Jakarta Sans',sans-serif;transition:all .14s;outline:none}
.im2-pb:hover:not(:disabled){background:#f0f4f8}
.im2-pb:disabled{background:var(--c-surface2);color:#d0daea;cursor:not-allowed}
.im2-pb.on{border:none;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;font-weight:700;box-shadow:0 4px 12px rgba(37,99,235,.34)}

/* Mobile overrides */
@media(max-width:767px){
  .im2-root{padding:14px 10px 28px}
  .im2-topbar{flex-direction:column;align-items:flex-start}
  .im2-tright{margin-left:0;width:100%}
  .im2-pag{flex-direction:column;align-items:center;text-align:center}
}
@media(max-width:575px){
  .im2-btn-new{font-size:12.5px;padding:9px 14px}
  .im2-hdr-title{font-size:17px}
  .im2-hdr-sub .im2-hide-xs{display:none}
}
`;

/* ── Icons ── */
const P = {
  clipboard:"M9 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-2M9 2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2H9V2zM9 12h6M9 16h4",
  clock:    "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zM12 6v6l4 2",
  checkC:   "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
  alert:    "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  filter:   "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  search:   "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
  cD:"M6 9l6 6 6-6", cL:"M15 18l-6-6 6-6", cR:"M9 18l6-6-6-6",
  eye:      "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  edit:     "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  play:     "M5 3l14 9-14 9V3z",
  thumbUp:  "M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3",
  printer:  "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6v-8z",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  refresh:  "M1 4v6h6M23 20v-6h-6M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 0 1 3.51 15",
  moreV:    "M12 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  undo:     "M9 14L4 9l5-5M20 20v-7a4 4 0 0 0-4-4H4",
  plus:     "M12 5v14M5 12h14",
  tag:      "M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01",
};
const Ic = ({ n, s = 16, c = "currentColor", w = 1.8 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c}
    strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    {P[n]?.split("M").filter(Boolean).map((d, i) => <path key={i} d={`M${d}`} />)}
  </svg>
);

/* ── Data ── */
const DATA = [
  { id:"INS-2024-001",date:"2024-06-01",wo:"WO-8821",product:"Bearing Housing A",  tQ:200,aQ:192,rQ:8,  status:"Approved",         by:"Rohan Singh" },
  { id:"INS-2024-002",date:"2024-06-03",wo:"WO-8834",product:"Gear Shaft B2",       tQ:150,aQ:0,  rQ:0,  status:"Draft",             by:"Anil Mehta" },
  { id:"INS-2024-003",date:"2024-06-05",wo:"WO-8842",product:"Valve Body V7",       tQ:300,aQ:0,  rQ:0,  status:"Waiting Approval",  by:"Priya Kumar" },
  { id:"INS-2024-004",date:"2024-06-07",wo:"WO-8857",product:"Spindle Unit S3",     tQ:100,aQ:72, rQ:28, status:"Rejected",          by:"Rohan Singh" },
  { id:"INS-2024-005",date:"2024-06-09",wo:"WO-8861",product:"Piston Ring PR4",     tQ:500,aQ:480,rQ:20, status:"Approved",          by:"Seema Desai" },
  { id:"INS-2024-006",date:"2024-06-11",wo:"WO-8879",product:"Housing Cover HC1",   tQ:80, aQ:60, rQ:20, status:"Rework",            by:"Anil Mehta" },
  { id:"INS-2024-007",date:"2024-06-12",wo:"WO-8885",product:"Bearing Housing A",   tQ:120,aQ:0,  rQ:0,  status:"Waiting Approval",  by:"Priya Kumar" },
  { id:"INS-2024-008",date:"2024-06-14",wo:"WO-8901",product:"Gear Shaft B2",       tQ:75, aQ:0,  rQ:0,  status:"Draft",             by:"Seema Desai" },
  { id:"INS-2024-009",date:"2024-06-15",wo:"WO-8912",product:"Valve Body V7",       tQ:250,aQ:235,rQ:15, status:"Approved",          by:"Rohan Singh" },
  { id:"INS-2024-010",date:"2024-06-16",wo:"WO-8928",product:"Spindle Unit S3",     tQ:90, aQ:65, rQ:25, status:"Rework",            by:"Anil Mehta" },
  { id:"INS-2024-011",date:"2024-06-17",wo:"WO-8933",product:"Piston Ring PR4",     tQ:400,aQ:0,  rQ:0,  status:"Waiting Approval",  by:"Priya Kumar" },
  { id:"INS-2024-012",date:"2024-06-18",wo:"WO-8945",product:"Housing Cover HC1",   tQ:60, aQ:58, rQ:2,  status:"Approved",          by:"Seema Desai" },
];
const PRODUCTS   = ["All Products","Bearing Housing A","Gear Shaft B2","Valve Body V7","Spindle Unit S3","Piston Ring PR4","Housing Cover HC1"];
const STATUSES   = ["All Statuses","Draft","Waiting Approval","Approved","Rejected","Rework"];
const INSPECTORS = ["All Inspectors","Rohan Singh","Anil Mehta","Priya Kumar","Seema Desai"];
const SM = {
  "Draft":            {bg:"#f1f5f9",tx:"#475569",bd:"#cbd5e1",dot:"#94a3b8"},
  "Waiting Approval": {bg:"#fff7ed",tx:"#c2410c",bd:"#fed7aa",dot:"#f97316"},
  "Approved":         {bg:"#f0fdf4",tx:"#15803d",bd:"#86efac",dot:"#22c55e"},
  "Rejected":         {bg:"#fef2f2",tx:"#b91c1c",bd:"#fca5a5",dot:"#ef4444"},
  "Rework":           {bg:"#faf5ff",tx:"#7e22ce",bd:"#d8b4fe",dot:"#a855f7"},
};
const rPct = (r,t) => t > 0 ? ((r/t)*100).toFixed(1) : "0.0";

/* ── Sub-components ── */

const StatusBadge = ({ status }) => {
  const m = SM[status] || SM["Draft"];
  return (
    <span className="im2-sbadge" style={{background:m.bg,color:m.tx,border:`1px solid ${m.bd}`}}>
      <span className="im2-sdot" style={{background:m.dot}}/>
      {status}
    </span>
  );
};

const Av = ({ name }) => {
  const ini = name.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();
  const cs  = ["#2563eb","#0891b2","#7c3aed","#0d9488","#b45309"];
  const c   = cs[name.charCodeAt(0) % cs.length];
  return <div className="im2-av" style={{background:`${c}15`,border:`1.5px solid ${c}25`,color:c}}>{ini}</div>;
};

const RejCell = ({ r, t }) => {
  const p = parseFloat(rPct(r, t));
  if (r === 0) return <span className="im2-dash">—</span>;
  const c = p > 10 ? "#dc2626" : p > 5 ? "#f97316" : "#64748b";
  return <span className="im2-rej" style={{background:`${c}12`,color:c}}>{p.toFixed(1)}%</span>;
};

const ActBtn = ({ tip, icon, accent, hbg, onClick }) => {
  const ripple = e => {
    const b=e.currentTarget, el=document.createElement("span");
    el.className="im2-rip";
    const r=b.getBoundingClientRect();
    el.style.left=`${e.clientX-r.left}px`; el.style.top=`${e.clientY-r.top}px`;
    b.appendChild(el); setTimeout(()=>el.remove(),500);
  };
  return (
    <button title={tip} className="im2-ab"
      onClick={e=>{ripple(e);onClick&&onClick(e);}}
      onMouseEnter={e=>{const t=e.currentTarget;t.style.background=hbg;t.style.borderColor=accent+"55";t.style.color=accent;t.style.boxShadow=`0 3px 10px ${accent}28`;}}
      onMouseLeave={e=>{const t=e.currentTarget;t.style.background="#f8fafc";t.style.borderColor="#e3eaf3";t.style.color="#94a3b8";t.style.boxShadow="none";}}>
      <Ic n={icon} s={12} c="currentColor"/>
    </button>
  );
};

const MCard = ({ label, value, icon, accent, lightBg, borderColor, badge, badgeBg, badgeTx, total, animCls }) => {
  const pct = total > 0 ? Math.min((value/total)*100, 100) : 0;
  return (
    <div className={`im2-card ${animCls}`} style={{borderColor}}>
      <div className="im2-corb" style={{background:accent}}/>
      <div className="im2-ctop">
        <div className="im2-cico" style={{background:`linear-gradient(135deg,${lightBg},${borderColor})`,border:`1.5px solid ${borderColor}`,boxShadow:`0 4px 14px ${accent}20`}}>
          <Ic n={icon} s={20} c={accent} w={2.2}/>
        </div>
        <span className="im2-cbadge" style={{background:badgeBg,color:badgeTx,border:`1px solid ${borderColor}`}}>{badge}</span>
      </div>
      <p className="im2-cnum">{value}</p>
      <p className="im2-clbl">{label}</p>
      <div className="im2-cprog">
        <div className="im2-cprog-row">
          <span className="im2-cprog-lbl">Share of total</span>
          <span className="im2-cprog-pct" style={{color:accent}}>{pct.toFixed(0)}%</span>
        </div>
        <div className="im2-ptrack" style={{background:lightBg}}>
          <div className="im2-pfill" style={{width:`${pct}%`,background:`linear-gradient(90deg,${accent}70,${accent})`,boxShadow:`0 2px 6px ${accent}35`}}/>
        </div>
      </div>
      <div className="im2-cline" style={{background:`linear-gradient(90deg,transparent,${accent}55,transparent)`}}/>
    </div>
  );
};

/* ══════════════════════ MAIN ══════════════════════ */
export default function InspectionManagement() {
  const [fOpen,    setFOpen]    = useState(true);
  const [draft,    setDraft]    = useState({dateFrom:"",dateTo:"",product:"All Products",status:"All Statuses",inspector:"All Inspectors",search:""});
  const [applied,  setApplied]  = useState({...draft});
  const [tab,      setTab]      = useState("all");
  const [page,     setPage]     = useState(1);
  const [perPage,  setPerPage]  = useState(10);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(()=>{
    const id="im2-css";
    if(!document.getElementById(id)){
      const s=document.createElement("style");s.id=id;s.textContent=CSS;
      document.head.appendChild(s);
    }
  },[]);

  const filtered = useMemo(()=>DATA.filter(r=>{
    if(tab==="pending"   &&!["Draft","Waiting Approval"].includes(r.status))return false;
    if(tab==="completed" &&!["Approved","Rejected","Rework"].includes(r.status))return false;
    if(applied.product!=="All Products"  &&r.product!==applied.product)return false;
    if(applied.status!=="All Statuses"   &&r.status!==applied.status) return false;
    if(applied.inspector!=="All Inspectors"&&r.by!==applied.inspector)return false;
    if(applied.dateFrom&&r.date<applied.dateFrom)return false;
    if(applied.dateTo  &&r.date>applied.dateTo)  return false;
    if(applied.search){const q=applied.search.toLowerCase();if(!r.id.toLowerCase().includes(q)&&!r.product.toLowerCase().includes(q)&&!r.wo.toLowerCase().includes(q))return false;}
    return true;
  }),[applied,tab]);

  const totalPages = Math.max(1,Math.ceil(filtered.length/perPage));
  const paged      = filtered.slice((page-1)*perPage,page*perPage);
  const metrics    = useMemo(()=>({
    total:    DATA.length,
    pending:  DATA.filter(r=>["Draft","Waiting Approval"].includes(r.status)).length,
    approved: DATA.filter(r=>r.status==="Approved").length,
    rejected: DATA.filter(r=>["Rejected","Rework"].includes(r.status)).length,
  }),[]);

  const setF  = (k,v) => setDraft(p=>({...p,[k]:v}));
  const apply = () => {setApplied({...draft});setPage(1);};
  const reset = () => {
    const d={dateFrom:"",dateTo:"",product:"All Products",status:"All Statuses",inspector:"All Inspectors",search:""};
    setDraft(d);setApplied(d);setPage(1);
  };
  const activeCount = Object.entries(applied).filter(([,v])=>v&&!["All Products","All Statuses","All Inspectors",""].includes(v)).length;

  const CARDS = [
    {label:"Total Inspections",  value:metrics.total,    icon:"clipboard",accent:"#2563eb",lightBg:"#eff6ff",borderColor:"#bfdbfe",badge:"All Records",  badgeBg:"#dbeafe",badgeTx:"#1e40af",animCls:"im2-a1"},
    {label:"Pending Inspections",value:metrics.pending,  icon:"clock",    accent:"#f97316",lightBg:"#fff7ed",borderColor:"#fed7aa",badge:"In Progress",  badgeBg:"#ffedd5",badgeTx:"#c2410c",animCls:"im2-a2"},
    {label:"Approved",           value:metrics.approved, icon:"checkC",   accent:"#16a34a",lightBg:"#f0fdf4",borderColor:"#86efac",badge:"Passed QC",    badgeBg:"#dcfce7",badgeTx:"#15803d",animCls:"im2-a3"},
    {label:"Rejected / Rework",  value:metrics.rejected, icon:"alert",    accent:"#dc2626",lightBg:"#fef2f2",borderColor:"#fca5a5",badge:"Needs Action", badgeBg:"#fee2e2",badgeTx:"#991b1b",animCls:"im2-a4"},
  ];
  const TABS = [
    {k:"all",       l:"All",       n:DATA.length},
    {k:"pending",   l:"Pending",   n:metrics.pending},
    {k:"completed", l:"Completed", n:metrics.approved+metrics.rejected},
  ];

  /* smart page range */
  const pageNums = (() => {
    if(totalPages<=5) return Array.from({length:totalPages},(_,i)=>i+1);
    const s = Math.max(1,Math.min(page-2,totalPages-4));
    return Array.from({length:5},(_,i)=>s+i);
  })();

  return (
    <div className="im2-root">

      {/* ═══ HEADER ═══ */}
      <div className="im2-hdr im2-a0">
        <div className="im2-hdr-l">
          <div className="im2-hdr-ico"><Ic n="tag" s={20} c="#fff" w={2.2}/></div>
          <div>
            <h1 className="im2-hdr-title">Inspection Management</h1>
            <div className="im2-hdr-sub">
              <span className="im2-hide-xs">Quality Control · Manufacturing ERP</span>
              <span className="im2-live"><span className="im2-live-dot"/>Live</span>
            </div>
          </div>
        </div>
        <button className="im2-btn-new"><Ic n="plus" s={14} c="#fff" w={2.5}/> New Inspection</button>
      </div>

      {/* ═══ CARDS ═══ */}
      <div className="im2-cgrid">
        {CARDS.map(c=><MCard key={c.label} {...c} total={metrics.total}/>)}
      </div>

      {/* ═══ FILTERS ═══ */}
      <div className="im2-fpanel im2-a3">
        <button className={`im2-fhdr ${fOpen?"open":""}`} onClick={()=>setFOpen(p=>!p)}>
          <div className="im2-fhdr-l">
            <div className="im2-ficon-w"><Ic n="filter" s={14} c="#2563eb"/></div>
            <span className="im2-ftitle">Advanced Filters</span>
            {activeCount>0&&<span className="im2-abadge">{activeCount} active</span>}
          </div>
          <div className={`im2-chev ${fOpen?"open":""}`}><Ic n="cD" s={15} c="#7e97b0"/></div>
        </button>
        {fOpen&&(
          <div className="im2-fbody">
            <div className="im2-fgrid">
              <div>
                <label className="im2-flbl">From Date</label>
                <input type="date" className="im2-finput" value={draft.dateFrom} onChange={e=>setF("dateFrom",e.target.value)}/>
              </div>
              <div>
                <label className="im2-flbl">To Date</label>
                <input type="date" className="im2-finput" value={draft.dateTo} onChange={e=>setF("dateTo",e.target.value)}/>
              </div>
              <div>
                <label className="im2-flbl">Product</label>
                <select className="im2-fsel" value={draft.product} onChange={e=>setF("product",e.target.value)}>
                  {PRODUCTS.map(p=><option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="im2-flbl">Status</label>
                <select className="im2-fsel" value={draft.status} onChange={e=>setF("status",e.target.value)}>
                  {STATUSES.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="im2-flbl">Inspector</label>
                <select className="im2-fsel" value={draft.inspector} onChange={e=>setF("inspector",e.target.value)}>
                  {INSPECTORS.map(i=><option key={i}>{i}</option>)}
                </select>
              </div>
              <div className="im2-scol">
                <label className="im2-flbl">Search</label>
                <div className="im2-srchw">
                  <span className="im2-srchico"><Ic n="search" s={13} c="#a0aec0"/></span>
                  <input type="text" className="im2-finput im2-srchinp"
                    placeholder="Inspection No, Product, Work Order…"
                    value={draft.search} onChange={e=>setF("search",e.target.value)}/>
                </div>
              </div>
            </div>
            <div className="im2-factions">
              <button className="im2-breset" onClick={reset}><Ic n="refresh" s={12}/> Reset</button>
              <button className="im2-bapply" onClick={apply}><Ic n="filter" s={12}/> Apply Filters</button>
            </div>
          </div>
        )}
      </div>

      {/* ═══ TABLE CARD ═══ */}
      <div className="im2-tcard im2-a5">
        {/* Topbar */}
        <div className="im2-topbar">
          <div className="im2-tabs">
            {TABS.map(t=>(
              <button key={t.k} className={`im2-tab ${tab===t.k?"on":""}`} onClick={()=>{setTab(t.k);setPage(1);}}>
                {t.l} <span className="im2-tn">{t.n}</span>
              </button>
            ))}
          </div>
          <div className="im2-tright">
            <div className="im2-showrow">
              <span>Show</span>
              <select className="im2-selsm" value={perPage} onChange={e=>{setPerPage(Number(e.target.value));setPage(1);}}>
                {[5,10,25,50].map(n=><option key={n}>{n}</option>)}
              </select>
            </div>
            <button className="im2-ubtn" style={{background:"#f0fdf4",color:"#16a34a",border:"1.5px solid #86efac"}}
              onMouseEnter={e=>e.currentTarget.style.background="#dcfce7"}
              onMouseLeave={e=>e.currentTarget.style.background="#f0fdf4"}>
              <Ic n="download" s={13} c="#16a34a"/> Export
            </button>
            <button className="im2-ubtn" style={{background:"#eff6ff",color:"#2563eb",border:"1.5px solid #93c5fd"}}
              onMouseEnter={e=>e.currentTarget.style.background="#dbeafe"}
              onMouseLeave={e=>e.currentTarget.style.background="#eff6ff"}>
              <Ic n="printer" s={13} c="#2563eb"/> Print
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="im2-tw">
          <table className="im2-table">
            <thead>
              <tr>
                {[["Inspection No","l"],["Date","l"],["Work Order","l"],["Product","l"],
                  ["Total Qty","r"],["Approved","r"],["Rejected","r"],["Rej %","r"],
                  ["Status","l"],["Created By","l"],["Actions","l"]
                ].map(([h,a])=>(
                  <th key={h} style={{textAlign:a==="r"?"right":"left"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.length===0?(
                <tr><td colSpan={11}>
                  <div className="im2-empty">
                    <div className="im2-emico"><Ic n="search" s={24} c="#c5d0dc"/></div>
                    <p style={{color:"#a0aec0",fontSize:13.5,fontWeight:500}}>No records match your filters</p>
                  </div>
                </td></tr>
              ):paged.map((row,idx)=>(
                <tr key={row.id} style={{animationDelay:`${idx*28}ms`}}>
                  <td className="im2-tdf"><span className="im2-inno">{row.id}</span></td>
                  <td style={{fontSize:12.5,whiteSpace:"nowrap"}}>{row.date}</td>
                  <td><span className="im2-wo">{row.wo}</span></td>
                  <td style={{maxWidth:145,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:"#0f1f2e",fontWeight:600}}>{row.product}</td>
                  <td style={{textAlign:"right"}} className="im2-mono"><strong style={{color:"#0f1f2e"}}>{row.tQ.toLocaleString()}</strong></td>
                  <td style={{textAlign:"right"}} className="im2-mono">
                    {row.aQ>0?<span style={{color:"#16a34a",fontWeight:700}}>{row.aQ.toLocaleString()}</span>:<span className="im2-dash">—</span>}
                  </td>
                  <td style={{textAlign:"right"}} className="im2-mono">
                    {row.rQ>0?<span style={{color:"#dc2626",fontWeight:700}}>{row.rQ.toLocaleString()}</span>:<span className="im2-dash">—</span>}
                  </td>
                  <td style={{textAlign:"right"}}><RejCell r={row.rQ} t={row.tQ}/></td>
                  <td><StatusBadge status={row.status}/></td>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:7}}>
                      <Av name={row.by}/>
                      <span style={{fontSize:12.5,color:"#3b526a",fontWeight:500,whiteSpace:"nowrap"}}>{row.by}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:3}}>
                      <ActBtn tip="View"    icon="eye"     accent="#2563eb" hbg="#eff6ff"/>
                      {row.status==="Draft"&&
                        <ActBtn tip="Edit"  icon="edit"    accent="#f59e0b" hbg="#fffbeb"/>}
                      {["Draft","Waiting Approval"].includes(row.status)&&
                        <ActBtn tip="Continue" icon="play" accent="#7c3aed" hbg="#faf5ff"/>}
                      {row.status==="Waiting Approval"&&
                        <ActBtn tip="Approve" icon="thumbUp" accent="#16a34a" hbg="#f0fdf4"/>}
                      <div className="im2-dw">
                        <ActBtn tip="More" icon="moreV" accent="#64748b" hbg="#f1f5f9"
                          onClick={()=>setOpenMenu(openMenu===row.id?null:row.id)}/>
                        {openMenu===row.id&&(
                          <div className="im2-drop">
                            {[
                              {icon:"printer",label:"Print Report",           color:"#3b526a"},
                              {icon:"thumbUp",label:"Mark as Approved",        color:"#16a34a"},
                              {icon:"undo",   label:"Send Back for Correction",color:"#dc2626"},
                            ].map(a=>(
                              <button key={a.label} className="im2-ditem" style={{color:a.color}} onClick={()=>setOpenMenu(null)}>
                                <span className="im2-dico" style={{background:`${a.color}12`}}><Ic n={a.icon} s={12} c={a.color}/></span>
                                {a.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="im2-pag">
          <span className="im2-paginfo">
            Showing <strong>{Math.min((page-1)*perPage+1,filtered.length)}</strong>–<strong>{Math.min(page*perPage,filtered.length)}</strong> of <strong>{filtered.length}</strong> records
          </span>
          <div className="im2-pagbtns">
            <button className="im2-pb" disabled={page===1} onClick={()=>setPage(p=>p-1)}><Ic n="cL" s={13}/></button>
            {pageNums.map(p=>(
              <button key={p} className={`im2-pb ${page===p?"on":""}`} onClick={()=>setPage(p)}>{p}</button>
            ))}
            <button className="im2-pb" disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}><Ic n="cR" s={13}/></button>
          </div>
        </div>
      </div>

      {openMenu&&<div onClick={()=>setOpenMenu(null)} style={{position:"fixed",inset:0,zIndex:399}}/>}
    </div>
  );
}