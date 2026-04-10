import { useState, useEffect } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

:root {
  --bg:         #f0f4ff;
  --white:      #ffffff;
  --surface:    #f8faff;
  --border:     #e8edf8;
  --border2:    #dde3f5;

  --ink:        #0f1523;
  --ink2:       #2d3550;
  --ink3:       #64718f;
  --ink4:       #a8b2cc;

  --blue:       #4361ee;
  --blue-d:     #3451d1;
  --blue-l:     #eef1fd;
  --blue-xl:    #f5f7ff;

  --green:      #06d6a0;
  --green-d:    #04b885;
  --green-l:    #e8fdf7;

  --amber:      #f4a261;
  --amber-d:    #e07b30;
  --amber-l:    #fff4ec;

  --red:        #ef476f;
  --red-d:      #d42d56;
  --red-l:      #ffeef3;

  --purple:     #7b5ea7;
  --purple-l:   #f3eefc;

  --teal:       #0096c7;
  --teal-l:     #e6f6fc;

  --r:    16px;
  --r-lg: 22px;
  --r-sm: 10px;
  --r-xs: 7px;

  --s1: 0 1px 3px rgba(15,21,35,.05);
  --s2: 0 4px 16px rgba(15,21,35,.07), 0 1px 4px rgba(15,21,35,.04);
  --s3: 0 8px 32px rgba(15,21,35,.10), 0 2px 8px rgba(15,21,35,.05);
  --s4: 0 20px 60px rgba(15,21,35,.13), 0 6px 16px rgba(15,21,35,.07);
  --s5: 0 32px 80px rgba(15,21,35,.16), 0 8px 24px rgba(15,21,35,.09);

  --font: 'Poppins', sans-serif;
}

*,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
button,input,select,textarea { font-family:var(--font); }
button { cursor:pointer; }

/* ─── ANIMATIONS ─── */
@keyframes up    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
@keyframes left  { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
@keyframes fin   { from{opacity:0} to{opacity:1} }
@keyframes pop   { 0%{opacity:0;transform:scale(.88)} 70%{transform:scale(1.04)} 100%{opacity:1;transform:scale(1)} }
@keyframes barUp { from{transform:scaleY(0)} to{transform:scaleY(1)} }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
@keyframes spin  { to{transform:rotate(360deg)} }
@keyframes glow  { 0%,100%{box-shadow:0 0 0 0 rgba(67,97,238,.18)} 50%{box-shadow:0 0 0 10px rgba(67,97,238,0)} }
@keyframes numUp { from{opacity:0;transform:translateY(12px) scale(.9)} to{opacity:1;transform:translateY(0) scale(1)} }
@keyframes modalSlide { from{opacity:0;transform:scale(.93) translateY(24px)} to{opacity:1;transform:scale(1) translateY(0)} }
@keyframes overlayFade { from{opacity:0} to{opacity:1} }
@keyframes shimmer {
  0%   {background-position:-600px 0}
  100% {background-position:600px 0}
}
@keyframes floatBg {
  0%,100%{transform:translateY(0) rotate(0deg) scale(1)}
  33%    {transform:translateY(-8px) rotate(2deg) scale(1.05)}
  66%    {transform:translateY(-4px) rotate(-1deg) scale(1.02)}
}
@keyframes iconBounce {
  0%,100%{transform:translateY(0) rotate(0deg)}
  40%    {transform:translateY(-4px) rotate(-5deg)}
  70%    {transform:translateY(-2px) rotate(3deg)}
}

/* ─── ROOT WRAPPER ─── */
.pd {
  font-family: var(--font);
  min-height: 100vh;
  padding: 28px 32px 40px;
  color: var(--ink);
  box-sizing: border-box;
  width: 100%;
}

/* Desktop */
@media (min-width: 992px) {
  .pd {
    width: calc(100vw - 300px);
  }
}

/* ─── TOPBAR ─── */
.pd-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 28px;
  gap: 16px;
  flex-wrap: wrap;
  animation: up .6s cubic-bezier(.22,.68,0,1.2) both;
}
.pd-top-left {}
.pd-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .68rem;
  font-weight: 600;
  letter-spacing: .13em;
  text-transform: uppercase;
  color: var(--blue);
  margin-bottom: 6px;
}
.pd-eyebrow-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--blue);
  animation: pulse 2s infinite;
}
.pd-h1 {
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -.035em;
  color: var(--ink);
  line-height: 1.1;
}
.pd-h1 span {
  background: linear-gradient(135deg, var(--blue) 0%, #7b5ea7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.pd-sub {
  font-size: .78rem;
  color: var(--ink3);
  margin-top: 5px;
  font-weight: 400;
}
.pd-top-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.pd-btn-outline {
  display: flex; align-items: center; gap: 7px;
  background: var(--white);
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 10px 18px;
  font-size: .78rem; font-weight: 600;
  color: var(--ink2);
  box-shadow: var(--s1);
  transition: all .22s;
}
.pd-btn-outline:hover { border-color:var(--blue); color:var(--blue); background:var(--blue-xl); transform:translateY(-1px); box-shadow:var(--s2); }
.pd-btn-primary {
  display: flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-d) 100%);
  color: var(--white);
  border: none;
  border-radius: var(--r-sm);
  padding: 10px 22px;
  font-size: .82rem; font-weight: 700;
  letter-spacing: -.01em;
  box-shadow: 0 4px 20px rgba(67,97,238,.35);
  transition: all .22s cubic-bezier(.22,.68,0,1.2);
  position: relative; overflow: hidden;
}
.pd-btn-primary::before {
  content:''; position:absolute; inset:0;
  background:linear-gradient(135deg,rgba(255,255,255,.15) 0%,transparent 55%);
}
.pd-btn-primary:hover { transform:translateY(-2px) scale(1.025); box-shadow:0 8px 28px rgba(67,97,238,.45); }
.pd-btn-primary:active { transform:scale(.98); }
.pd-btn-plus {
  width:20px; height:20px; border-radius:5px;
  background:rgba(255,255,255,.22);
  display:flex; align-items:center; justify-content:center;
  font-size:1rem; font-weight:300; line-height:1;
  position:relative; z-index:1;
}
.pd-btn-primary span:last-child { position:relative; z-index:1; }

/* ─── METRIC CARDS ─── */
.pd-metrics {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 18px;
  margin-bottom: 24px;
  width: 100%;
}
.pd-mc {
  background: var(--white);
  border-radius: var(--r-lg);
  padding: 0;
  border: 1px solid var(--border);
  box-shadow: var(--s2);
  position: relative;
  overflow: hidden;
  cursor: default;
  transition: transform .32s cubic-bezier(.22,.68,0,1.2), box-shadow .32s ease;
  animation: up .55s cubic-bezier(.22,.68,0,1.2) both;
}
/* gradient top band */
.pd-mc-band {
  height: 5px;
  width: 100%;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
}
.pd-mc-body { padding: 20px 22px 22px; }

/* floating decorative circle */
.pd-mc-orb {
  position: absolute;
  width: 110px; height: 110px;
  border-radius: 50%;
  right: -30px; bottom: -30px;
  opacity: .08;
  animation: floatBg 6s ease-in-out infinite;
  transition: opacity .3s, transform .3s;
}
.pd-mc:hover .pd-mc-orb { opacity: .16; }
.pd-mc:hover { transform: translateY(-6px) scale(1.015); box-shadow: var(--s4); }

.pd-mc-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:18px; }
.pd-mc-icon {
  width: 48px; height: 48px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  position: relative;
  transition: transform .3s cubic-bezier(.22,.68,0,1.2);
  flex-shrink: 0;
}
.pd-mc-icon svg { width: 22px; height: 22px; }
.pd-mc:hover .pd-mc-icon { animation: iconBounce .5s ease; }
.pd-mc-badge {
  font-size: .67rem; font-weight: 700;
  padding: 4px 9px; border-radius: 20px;
  display: flex; align-items: center; gap: 3px;
  letter-spacing: .01em;
}
.b-up   { background:var(--green-l);  color:var(--green-d); }
.b-down { background:var(--red-l);    color:var(--red-d); }
.b-warn { background:var(--amber-l);  color:var(--amber-d); }

.pd-mc-val {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -.045em;
  color: var(--ink);
  line-height: 1;
  margin-bottom: 5px;
  animation: numUp .65s cubic-bezier(.22,.68,0,1.2) both;
}
.pd-mc-label {
  font-size: .72rem;
  font-weight: 500;
  color: var(--ink3);
  margin-bottom: 14px;
}
/* mini sparkline bar */
.pd-mc-spark {
  height: 4px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
}
.pd-mc-spark-fill {
  height: 100%;
  border-radius: 99px;
  transform-origin: left;
  transform: scaleX(0);
  transition: transform 1.3s cubic-bezier(.22,.68,0,1.2);
}
.pd-mc-spark-fill.on { transform: scaleX(1); }
/* bottom stat row */
.pd-mc-foot {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 12px;
}
.pd-mc-foot-label { font-size: .64rem; font-weight: 500; color: var(--ink4); }
.pd-mc-foot-val { font-size: .72rem; font-weight: 700; color: var(--ink2); }

/* ─── CHARTS ─── */
.pd-charts {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 18px;
  margin-bottom: 24px;
  width: 100%;
}
.pd-panel {
  background: var(--white);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  box-shadow: var(--s2);
  padding: 24px 26px;
  animation: up .6s cubic-bezier(.22,.68,0,1.2) both;
  transition: box-shadow .3s;
  width: 100%;
}
.pd-panel:hover { box-shadow: var(--s3); }
.pd-panel-hd {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 24px; gap: 12px; flex-wrap: wrap;
}
.pd-panel-title { font-size: .95rem; font-weight: 700; letter-spacing: -.015em; color: var(--ink); margin-bottom: 3px; }
.pd-panel-sub   { font-size: .71rem; color: var(--ink3); font-weight: 400; }
.pd-legend { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
.pd-legend-item {
  display:flex; align-items:center; gap:5px;
  font-size:.68rem; font-weight:600; color:var(--ink3);
}
.pd-legend-dot { width:8px; height:8px; border-radius:50%; }

/* BAR CHART */
.bar-chart-wrap {
  display: flex;
  gap: 20px;
  height: 327px;
  align-items: flex-end;
  padding-bottom: 0;
}
.bar-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  cursor: pointer;
  position: relative;
}
.bar-track {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  position: relative;
}
.bar-fill {
  width: 100%;
  border-radius: 7px 7px 4px 4px;
  transform-origin: bottom;
  transform: scaleY(0);
  transition:
    transform .85s cubic-bezier(.22,.68,0,1.2),
    filter .2s ease,
    width .2s ease;
  position: relative;
}
.bar-fill.animated { transform: scaleY(1); }
.bar-fill-normal { background: linear-gradient(180deg, #6e8efb 0%, #4361ee 100%); }
.bar-fill-peak   { background: linear-gradient(180deg, #7b5ea7 0%, #4361ee 100%); }
.bar-col:hover .bar-fill { filter: brightness(.85); }

.bar-tooltip {
  position: absolute;
  top: -38px; left: 50%;
  transform: translateX(-50%) translateY(4px);
  background: var(--ink);
  color: #fff;
  font-size: .62rem; font-weight: 700;
  padding: 4px 9px; border-radius: 7px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .18s, transform .18s;
  z-index: 5;
  font-family: var(--font);
}
.bar-tooltip::after {
  content:''; position:absolute;
  top:100%; left:50%; transform:translateX(-50%);
  border:4px solid transparent;
  border-top-color: var(--ink);
}
.bar-col:hover .bar-tooltip { opacity:1; transform:translateX(-50%) translateY(0); }
.bar-label { font-size:.61rem; font-weight:600; color:var(--ink3); margin-top:7px; white-space:nowrap; }

/* DONUT */
.donut-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}
.donut-svg-outer {
  position: relative;
  width: 180px; height: 180px;
}
.donut-svg-outer svg { overflow: visible; }
.donut-arc {
  fill: none;
  cursor: pointer;
  transition:
    stroke-dasharray 1.1s cubic-bezier(.22,.68,0,1.2),
    stroke-width .25s ease,
    filter .22s ease;
}
.donut-arc:hover { filter: brightness(.8) drop-shadow(0 4px 10px rgba(0,0,0,.22)); }
.donut-inner {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
}
.donut-val   { font-size: 1.6rem; font-weight: 800; letter-spacing: -.04em; color: var(--ink); }
.donut-sub   { font-size: .65rem; font-weight: 500; color: var(--ink3); margin-top: 1px; }
.donut-methods {
  display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 100%;
}
.dmi {
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--r-sm);
  padding: 10px 12px;
  display: flex; align-items: center; gap: 8px;
  cursor: pointer;
  transition: all .22s;
}
.dmi:hover { background:var(--white); box-shadow:var(--s2); transform:translateY(-2px); }
.dmi-bar { width:4px; height:32px; border-radius:4px; flex-shrink:0; }
.dmi-label { font-size:.67rem; font-weight:600; color:var(--ink3); margin-bottom:2px; }
.dmi-pct   { font-size:.88rem; font-weight:800; color:var(--ink); letter-spacing:-.02em; }

/* ─── QUICK STATS ─── */
.pd-quick {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 16px;
  margin-bottom: 24px;
  width: 100%;
  animation: up .65s cubic-bezier(.22,.68,0,1.2) .07s both;
}
.pd-qc {
  background: var(--white);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  box-shadow: var(--s2);
  padding: 18px 20px;
  display: flex; align-items: center; gap: 14px;
  position: relative; overflow: hidden;
  transition: all .28s cubic-bezier(.22,.68,0,1.2);
  cursor: default;
}
.pd-qc::after {
  content:''; position:absolute; inset:0;
  background:linear-gradient(135deg, var(--qbg,rgba(67,97,238,.04)) 0%, transparent 65%);
  opacity:0; transition:opacity .25s;
}
.pd-qc:hover { transform:translateY(-3px); box-shadow:var(--s3); }
.pd-qc:hover::after { opacity:1; }
.pd-q-icon {
  width:46px; height:46px; border-radius:13px;
  display:flex; align-items:center; justify-content:center;
  font-size:1.25rem; flex-shrink:0; position:relative; z-index:1;
  transition: transform .28s cubic-bezier(.22,.68,0,1.2);
}
.pd-qc:hover .pd-q-icon { transform:scale(1.12) rotate(-6deg); }
.pd-q-text { position:relative; z-index:1; }
.pd-q-label { font-size:.68rem; font-weight:500; color:var(--ink3); margin-bottom:3px; }
.pd-q-val   { font-size:1.05rem; font-weight:800; color:var(--ink); letter-spacing:-.025em; }

/* ─── FILTERS ─── */
.pd-filters {
  background: var(--white);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  box-shadow: var(--s1);
  padding: 16px 22px;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  margin-bottom: 18px;
  animation: up .7s cubic-bezier(.22,.68,0,1.2) .1s both;
  width: 100%;
}
.pd-fi { position:relative; display:flex; align-items:center; }
.pd-fi-ic {
  position:absolute; left:11px; z-index:1; color:var(--ink4);
  pointer-events:none; transition:color .2s;
}
.pd-finput {
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 12px 9px 34px;
  font-size: .78rem; font-weight: 500;
  color: var(--ink); background: var(--surface);
  outline: none; min-width: 210px;
  transition: all .2s;
}
.pd-finput:focus { border-color:var(--blue); background:var(--white); box-shadow:0 0 0 3px rgba(67,97,238,.1); }
.pd-fsel {
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 28px 9px 12px;
  font-size: .78rem; font-weight: 500; color: var(--ink2);
  background: var(--surface); outline: none; min-width: 140px;
  cursor: pointer; transition: all .2s; appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2364718f' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 10px center;
}
.pd-fsel:focus { border-color:var(--blue); background:var(--white); box-shadow:0 0 0 3px rgba(67,97,238,.1); }
.pd-fdate {
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 12px; font-size:.78rem; font-weight:500;
  color:var(--ink2); background:var(--surface);
  outline:none; transition:all .2s;
}
.pd-fdate:focus { border-color:var(--blue); background:var(--white); box-shadow:0 0 0 3px rgba(67,97,238,.1); }
.pd-fspacer { flex:1; min-width:10px; }
.pd-btn-export {
  display:flex; align-items:center; gap:6px;
  background:var(--surface);
  border:1.5px solid var(--border2);
  border-radius:var(--r-sm);
  padding:9px 16px; font-size:.78rem; font-weight:600; color:var(--ink2);
  transition:all .2s;
}
.pd-btn-export:hover { background:var(--blue-xl); border-color:var(--blue); color:var(--blue); transform:translateY(-1px); }

/* ─── TABLE PANEL ─── */
.pd-table-wrap {
  background: var(--white);
  border-radius: var(--r-lg);
  border: 1px solid var(--border);
  box-shadow: var(--s2);
  overflow: hidden;
  animation: up .75s cubic-bezier(.22,.68,0,1.2) .12s both;
  width: 100%;
}
.pd-table-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid var(--border);
  gap: 12px; flex-wrap: wrap;
}
.pd-th-left .pd-th-title { font-size:.96rem; font-weight:700; letter-spacing:-.015em; color:var(--ink); }
.pd-th-left .pd-th-count { font-size:.7rem; color:var(--ink3); margin-top:2px; font-weight:400; }
.pd-tabs {
  display:flex; gap:3px;
  background:var(--surface); border-radius:var(--r-sm); padding:3px;
  border:1px solid var(--border);
}
.pd-tab {
  padding:5px 15px; border:none;
  border-radius:var(--r-xs); font-size:.74rem; font-weight:600;
  color:var(--ink3); background:transparent; transition:all .2s;
}
.pd-tab.on  { background:var(--white); color:var(--ink); box-shadow:var(--s1); }
.pd-tab:hover:not(.on) { color:var(--ink2); }

/* TABLE */
.pd-tbl-scroll { overflow-x:auto; }
table.pd-tbl { width:100%; border-collapse:collapse; }
.pd-tbl thead th {
  padding: 11px 18px;
  font-size: .67rem; font-weight: 700;
  letter-spacing: .08em; text-transform: uppercase;
  color: var(--ink4); text-align: left;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; z-index: 2; white-space: nowrap;
}
.pd-tbl tbody tr {
  border-bottom: 1px solid var(--border);
  transition: background .14s, transform .2s;
  animation: fin .35s ease both;
}
.pd-tbl tbody tr:last-child { border-bottom:none; }
.pd-tbl tbody tr:hover { background: var(--surface); }
.pd-tbl td { padding:14px 18px; font-size:.8rem; color:var(--ink2); vertical-align:middle; white-space:nowrap; }

.td-id {
  font-size:.76rem; font-weight:700; color:var(--ink);
  background:var(--blue-xl); border:1px solid var(--blue-l);
  border-radius:6px; padding:3px 9px; display:inline-block;
}
.td-inv  { font-weight:700; color:var(--blue); font-size:.78rem; }
.td-ccell { display:flex; align-items:center; gap:9px; }
.td-av {
  width:30px; height:30px; border-radius:9px;
  display:flex; align-items:center; justify-content:center;
  font-size:.66rem; font-weight:800; color:#fff; flex-shrink:0;
}
.td-cname { font-weight:600; color:var(--ink); font-size:.8rem; }
.td-amt   { font-size:.9rem; font-weight:800; color:var(--ink); letter-spacing:-.025em; }
.td-meth  {
  display:inline-flex; align-items:center; gap:5px;
  padding:4px 11px; border-radius:20px; font-size:.71rem; font-weight:600;
  background:var(--surface); color:var(--ink2); border:1px solid var(--border);
}
.td-sc {
  display:inline-flex; align-items:center; gap:5px;
  padding:4px 11px; border-radius:20px; font-size:.71rem; font-weight:700;
}
.sc-paid    { background:var(--green-l); color:var(--green-d); }
.sc-pending { background:var(--amber-l); color:var(--amber-d); }
.sc-overdue { background:var(--red-l);   color:var(--red-d); }
.sc-partial { background:var(--purple-l);color:var(--purple); }
.sc-dot { width:6px; height:6px; border-radius:50%; background:currentColor; animation:pulse 2s infinite; }
.sc-paid .sc-dot, .sc-partial .sc-dot { animation:none; }
.td-date { font-size:.74rem; color:var(--ink3); }

/* action icons */
.td-acts { display:flex; align-items:center; gap:2px; }
.aico {
  width:30px; height:30px; border-radius:7px; border:none;
  background:transparent; color:var(--ink4);
  display:flex; align-items:center; justify-content:center;
  transition:all .18s; position:relative;
}
.aico:hover { background:var(--blue-l); color:var(--blue); transform:scale(1.12); }
.aico[data-t]:hover::after {
  content:attr(data-t);
  position:absolute; bottom:calc(100% + 6px); left:50%;
  transform:translateX(-50%);
  background:var(--ink); color:#fff;
  font-size:.6rem; font-weight:600;
  padding:3px 8px; border-radius:5px;
  white-space:nowrap; z-index:30; pointer-events:none;
  font-family:var(--font);
}

/* MOBILE CARDS */
.pd-mob { display:none; padding:14px; }
.pd-mob-card {
  background:var(--white); border:1px solid var(--border);
  border-radius:var(--r); padding:16px; margin-bottom:10px;
  box-shadow:var(--s1); transition:all .22s;
}
.pd-mob-card:hover { box-shadow:var(--s3); transform:translateY(-2px); }
.pd-mob-r1 { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; }
.pd-mob-id  { font-size:.83rem; font-weight:800; color:var(--ink); }
.pd-mob-inv { font-size:.68rem; color:var(--blue); font-weight:600; margin-top:2px; }
.pd-mob-amt { font-size:1.1rem; font-weight:800; letter-spacing:-.03em; }
.pd-mob-r2  { display:flex; justify-content:space-between; align-items:center; font-size:.74rem; color:var(--ink3); margin-bottom:8px; }
.pd-mob-acts { display:flex; gap:7px; border-top:1px solid var(--border); padding-top:10px; }
.pd-mob-act {
  flex:1; padding:8px; border-radius:8px;
  border:1.5px solid var(--border); background:var(--surface);
  font-size:.72rem; font-weight:600; color:var(--ink2);
  transition:all .18s; text-align:center;
}
.pd-mob-act:hover { background:var(--blue-xl); border-color:var(--blue); color:var(--blue); }

/* PAGINATION */
.pd-pager {
  display:flex; align-items:center; justify-content:space-between;
  padding:14px 24px; border-top:1px solid var(--border);
  flex-wrap:wrap; gap:10px;
}
.pd-pi { font-size:.73rem; color:var(--ink3); }
.pd-pbtns { display:flex; gap:4px; }
.pd-pbtn {
  min-width:30px; height:30px; border-radius:7px;
  border:1.5px solid var(--border); background:var(--surface);
  font-size:.76rem; font-weight:600; color:var(--ink2);
  transition:all .18s; display:flex; align-items:center; justify-content:center; padding:0 6px;
}
.pd-pbtn:hover { background:var(--blue-xl); border-color:var(--blue); color:var(--blue); }
.pd-pbtn.on    { background:var(--blue); border-color:var(--blue); color:#fff; box-shadow:0 4px 12px rgba(67,97,238,.35); }

/* MODAL */
.pd-overlay {
  position:fixed; inset:0;
  background:rgba(15,21,35,.5);
  backdrop-filter:blur(7px); z-index:1000;
  display:flex; align-items:center; justify-content:center; padding:20px;
  animation:overlayFade .2s ease;
}
.pd-modal {
  background:var(--white); border-radius:var(--r-lg);
  padding:30px 32px; width:100%; max-width:500px;
  box-shadow:var(--s5); animation:modalSlide .32s cubic-bezier(.22,.68,0,1.2);
  border:1px solid var(--border);
}
.pd-mhd { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:24px; }
.pd-mtitle { font-size:1.25rem; font-weight:800; letter-spacing:-.03em; color:var(--ink); }
.pd-msub   { font-size:.73rem; color:var(--ink3); margin-top:3px; }
.pd-mclose {
  width:32px; height:32px; border-radius:9px;
  border:1.5px solid var(--border); background:var(--surface);
  color:var(--ink3); display:flex; align-items:center; justify-content:center; transition:all .18s;
}
.pd-mclose:hover { background:var(--red-l); border-color:var(--red); color:var(--red); }
.pd-field { margin-bottom:15px; }
.pd-field label { display:block; font-size:.72rem; font-weight:700; color:var(--ink2); margin-bottom:6px; }
.pd-field input,.pd-field select {
  width:100%; border:1.5px solid var(--border2);
  border-radius:var(--r-sm); padding:10px 13px;
  font-size:.82rem; font-weight:500; color:var(--ink); background:var(--surface);
  outline:none; transition:all .2s;
}
.pd-field input:focus,.pd-field select:focus {
  border-color:var(--blue); background:var(--white);
  box-shadow:0 0 0 3px rgba(67,97,238,.1);
}
.pd-mfooter { display:flex; gap:10px; margin-top:24px; }
.pd-mcancel {
  flex:1; padding:11px; border:1.5px solid var(--border);
  border-radius:var(--r-sm); background:var(--surface);
  font-size:.82rem; font-weight:600; color:var(--ink2); transition:all .2s;
}
.pd-mcancel:hover { border-color:var(--ink3); color:var(--ink); }
.pd-msave {
  flex:1; padding:11px; border:none;
  border-radius:var(--r-sm);
  background:linear-gradient(135deg,var(--blue) 0%,var(--blue-d) 100%);
  color:#fff; font-size:.82rem; font-weight:700;
  box-shadow:0 4px 18px rgba(67,97,238,.35);
  transition:all .22s;
}
.pd-msave:hover { transform:translateY(-1px); box-shadow:0 6px 24px rgba(67,97,238,.45); }

/* ─── RESPONSIVE ─── */
@media (max-width:1380px) {
  .pd-metrics { grid-template-columns:repeat(3,1fr); }
}
@media (max-width:1100px) {
  .pd-charts { grid-template-columns:1fr; }
  .pd-quick  { grid-template-columns:repeat(2,1fr); }
}
@media (max-width:820px) {
  .pd          { padding:18px 16px 30px; }
  .pd-metrics  { grid-template-columns:repeat(2,1fr); }
  .pd-h1       { font-size:1.5rem; }
}
@media (max-width:560px) {
  .pd-metrics  { grid-template-columns:1fr; }
  .pd-quick    { grid-template-columns:repeat(2,1fr); }
  .pd-tbl-scroll { display:none; }
  .pd-mob        { display:block; }
  .pd-finput,.pd-fsel,.pd-fdate { min-width:unset; width:100%; }
  .pd-fspacer    { display:none; }
  .pd-btn-export,.pd-btn-primary,.pd-btn-outline { width:100%; justify-content:center; }
  .pd-top-actions { width:100%; }
  .pd-table-header { flex-direction:column; align-items:flex-start; }
}
`;

/* ── DATA ── */
const BAR_DATA = [
  {m:"Jan",v:58},{m:"Feb",v:47},{m:"Mar",v:74},{m:"Apr",v:66},
  {m:"May",v:88},{m:"Jun",v:55},{m:"Jul",v:82},{m:"Aug",v:70},
  {m:"Sep",v:96},{m:"Oct",v:75},{m:"Nov",v:89},{m:"Dec",v:100},
];
const MAX_BAR = Math.max(...BAR_DATA.map(d=>d.v));

const DONUT = [
  {label:"UPI",           pct:42, color:"#4361ee", light:"#eef1fd"},
  {label:"Bank Transfer", pct:28, color:"#06d6a0", light:"#e8fdf7"},
  {label:"Card",          pct:18, color:"#f4a261", light:"#fff4ec"},
  {label:"Cash",          pct:12, color:"#ef476f", light:"#ffeef3"},
];

const PAYMENTS = [
  {id:"PAY-001",inv:"INV-101",cust:"ABC Pvt Ltd",          amt:"₹50,000",   method:"UPI",  status:"Paid",    date:"10 Mar 2025"},
  {id:"PAY-002",inv:"INV-102",cust:"XYZ Ltd",              amt:"₹35,000",   method:"Bank", status:"Pending", date:"11 Mar 2025"},
  {id:"PAY-003",inv:"INV-103",cust:"Infosys Corp",         amt:"₹1,20,000", method:"Card", status:"Paid",    date:"12 Mar 2025"},
  {id:"PAY-004",inv:"INV-104",cust:"TCS Global",           amt:"₹80,000",   method:"UPI",  status:"Overdue", date:"05 Mar 2025"},
  {id:"PAY-005",inv:"INV-105",cust:"Wipro Ltd",            amt:"₹45,000",   method:"Cash", status:"Partial", date:"13 Mar 2025"},
  {id:"PAY-006",inv:"INV-106",cust:"HCL Technologies",    amt:"₹62,000",   method:"Bank", status:"Paid",    date:"09 Mar 2025"},
  {id:"PAY-007",inv:"INV-107",cust:"Reliance Industries",  amt:"₹2,50,000", method:"Bank", status:"Pending", date:"14 Mar 2025"},
  {id:"PAY-008",inv:"INV-108",cust:"Bajaj Auto",           amt:"₹38,000",   method:"UPI",  status:"Paid",    date:"08 Mar 2025"},
];

const METRICS = [
  {
    label:"Total Received", val:"₹12,50,000", badge:"+18%", type:"up",
    band:"linear-gradient(90deg,#4361ee,#7b5ea7)",
    iconBg:"#eef1fd", iconColor:"#4361ee",
    orb:"#4361ee", pct:.78,
    foot:"vs last month", footVal:"₹10,59,300",
    icon:"received",
  },
  {
    label:"Pending Payments", val:"₹3,20,000", badge:"+5%", type:"warn",
    band:"linear-gradient(90deg,#f4a261,#ef476f)",
    iconBg:"#fff4ec", iconColor:"#f4a261",
    orb:"#f4a261", pct:.45,
    foot:"26 invoices", footVal:"Awaiting",
    icon:"pending",
  },
  {
    label:"Overdue Payments", val:"₹80,000", badge:"-2%", type:"down",
    band:"linear-gradient(90deg,#ef476f,#7b5ea7)",
    iconBg:"#ffeef3", iconColor:"#ef476f",
    orb:"#ef476f", pct:.12,
    foot:"4 invoices", footVal:"Critical",
    icon:"overdue",
  },
  {
    label:"Total Transactions", val:"156", badge:"+24", type:"up",
    band:"linear-gradient(90deg,#7b5ea7,#4361ee)",
    iconBg:"#f3eefc", iconColor:"#7b5ea7",
    orb:"#7b5ea7", pct:.62,
    foot:"This month", footVal:"132 prior",
    icon:"txns",
  },
  {
    label:"Month Revenue", val:"₹4,80,000", badge:"+12%", type:"up",
    band:"linear-gradient(90deg,#06d6a0,#0096c7)",
    iconBg:"#e8fdf7", iconColor:"#06d6a0",
    orb:"#06d6a0", pct:.55,
    foot:"Target: ₹5L", footVal:"96% done",
    icon:"revenue",
  },
];

const QUICK = [
  {label:"Daily Collections", val:"₹18,400",   icon:"📅", bg:"#eef1fd", qbg:"rgba(67,97,238,.04)"},
  {label:"Weekly Revenue",    val:"₹1,12,000",  icon:"📆", bg:"#e8fdf7", qbg:"rgba(6,214,160,.04)"},
  {label:"Success Rate",      val:"94.2%",      icon:"✅", bg:"#f3eefc", qbg:"rgba(123,94,167,.04)"},
  {label:"Top Customer",      val:"TCS Global", icon:"🏆", bg:"#fff4ec", qbg:"rgba(244,162,97,.04)"},
];

const MI   = {UPI:"💳",Bank:"🏦",Card:"💰",Cash:"💵"};
const SCL  = {Paid:"sc-paid",Pending:"sc-pending",Overdue:"sc-overdue",Partial:"sc-partial"};
const AVCOLS = ["#4361ee","#06d6a0","#f4a261","#ef476f","#7b5ea7","#0096c7","#0f1523"];
const avColor = n => AVCOLS[n.charCodeAt(0) % AVCOLS.length];

/* ── ICONS ── */
const ICONS = {
  received: (c) => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  pending:  (c) => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  overdue:  (c) => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  txns:     (c) => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
  revenue:  (c) => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
};

/* ── MAIN COMPONENT ── */
export default function PaymentDashboard() {
  const [ready,   setReady]   = useState(false);
  const [barOn,   setBarOn]   = useState(false);
  const [donutOn, setDonutOn] = useState(false);
  const [tab,     setTab]     = useState("All");
  const [search,  setSearch]  = useState("");
  const [statF,   setStatF]   = useState("All");
  const [methF,   setMethF]   = useState("All");
  const [modal,   setModal]   = useState(false);
  const [page,    setPage]    = useState(1);
  const [hDonut,  setHDonut]  = useState(null);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true),   80);
    const t2 = setTimeout(() => setBarOn(true),   600);
    const t3 = setTimeout(() => setDonutOn(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const filtered = PAYMENTS.filter(p => {
    const q = search.toLowerCase();
    return (
      (p.id.toLowerCase().includes(q) || p.cust.toLowerCase().includes(q) || p.inv.toLowerCase().includes(q)) &&
      (statF === "All" || p.status === statF) &&
      (methF === "All" || p.method === methF) &&
      (tab   === "All" || p.status === tab)
    );
  });

  /* build donut arcs */
  let arcOffset = 0;
  const arcs = DONUT.map(d => {
    const circ = 2 * Math.PI * 70;
    const dash = (d.pct / 100) * circ;
    const gap  = circ - dash;
    const rot  = (arcOffset / 100) * 360;
    arcOffset += d.pct;
    return { ...d, circ, dash, gap, rot };
  });

  return (
    <>
      <style>{CSS}</style>
      <div className="pd">

        {/* ── TOPBAR ── */}
        <div className="pd-top">
          <div className="pd-top-left">
            <div className="pd-eyebrow">
              <span className="pd-eyebrow-dot"/>
              Financial Overview · March 2025
            </div>
            <h1 className="pd-h1">Payment Dashboard</h1>
            <p className="pd-sub">All transactions, analytics and reports at a glance</p>
          </div>
          <div className="pd-top-actions">
            <button className="pd-btn-outline">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export Report
            </button>
            <button className="pd-btn-primary" onClick={() => setModal(true)}>
              <span className="pd-btn-plus">+</span>
              <span>Record Payment</span>
            </button>
          </div>
        </div>

        {/* ── METRIC CARDS ── */}
        <div className="pd-metrics">
          {METRICS.map((m, i) => (
            <div key={i} className="pd-mc" style={{ animationDelay: `${i * 65}ms` }}>
              {/* Gradient top band */}
              <div className="pd-mc-band" style={{ background: m.band }} />
              {/* Floating orb */}
              <div className="pd-mc-orb" style={{
                background: `radial-gradient(circle, ${m.orb} 0%, transparent 70%)`,
                animationDelay: `${i * 0.8}s`,
              }} />
              <div className="pd-mc-body">
                <div className="pd-mc-top">
                  <div className="pd-mc-icon" style={{ background: m.iconBg }}>
                    {ICONS[m.icon]?.(m.iconColor)}
                  </div>
                  <span className={`pd-mc-badge b-${m.type}`}>
                    {m.type === "up" ? "↑" : m.type === "down" ? "↓" : "~"} {m.badge}
                  </span>
                </div>
                <div className="pd-mc-val">{m.val}</div>
                <div className="pd-mc-label">{m.label}</div>
                <div className="pd-mc-spark">
                  <div
                    className={`pd-mc-spark-fill${ready ? " on" : ""}`}
                    style={{
                      width: `${m.pct * 100}%`,
                      background: m.band,
                      transitionDelay: `${0.35 + i * 0.09}s`,
                    }}
                  />
                </div>
                <div className="pd-mc-foot">
                  <span className="pd-mc-foot-label">{m.foot}</span>
                  <span className="pd-mc-foot-val">{m.footVal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── CHARTS ── */}
        <div className="pd-charts">
          {/* Bar Chart */}
          <div className="pd-panel" style={{ animationDelay: "0.08s" }}>
            <div className="pd-panel-hd">
              <div>
                <div className="pd-panel-title">Monthly Revenue Overview</div>
                <div className="pd-panel-sub">Jan – Dec 2025 · Hover each bar for details</div>
              </div>
              <div className="pd-legend">
                <div className="pd-legend-item"><div className="pd-legend-dot" style={{ background: "linear-gradient(#6e8efb,#4361ee)", borderRadius: 4, width: 12, height: 8 }}/> Revenue</div>
                <div className="pd-legend-item"><div className="pd-legend-dot" style={{ background: "linear-gradient(#7b5ea7,#4361ee)", borderRadius: 4, width: 12, height: 8 }}/> Peak</div>
              </div>
            </div>
            <div className="bar-chart-wrap">
              {BAR_DATA.map((d, i) => {
                const h = (d.v / MAX_BAR) * 100;
                const isPeak = d.v === MAX_BAR;
                return (
                  <div key={i} className="bar-col">
                    <div className="bar-track">
                      <div
                        className={`bar-fill${isPeak ? " bar-fill-peak" : " bar-fill-normal"}${barOn ? " animated" : ""}`}
                        style={{
                          height: `${h}%`,
                          transitionDelay: `${i * 60}ms`,
                        }}
                      >
                        <div className="bar-tooltip">₹{(d.v * 12500).toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                    <div className="bar-label">{d.m}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Donut */}
          <div className="pd-panel" style={{ animationDelay: "0.14s" }}>
            <div className="pd-panel-hd">
              <div>
                <div className="pd-panel-title">Payment Methods</div>
                <div className="pd-panel-sub">Distribution across channels</div>
              </div>
            </div>
            <div className="donut-wrap">
              <div className="donut-svg-outer">
                <svg viewBox="0 0 180 180" width="180" height="180">
                  {arcs.map((a, i) => (
                    <circle key={i}
                      className="donut-arc"
                      cx="90" cy="90" r="70"
                      stroke={a.color}
                      strokeWidth={hDonut === i ? 22 : 17}
                      strokeDasharray={donutOn ? `${a.dash} ${a.gap}` : `0 ${a.circ}`}
                      strokeLinecap="butt"
                      style={{
                        transform: `rotate(${a.rot - 90}deg)`,
                        transformOrigin: "90px 90px",
                        transitionDelay: `${i * 190}ms`,
                      }}
                      onMouseEnter={() => setHDonut(i)}
                      onMouseLeave={() => setHDonut(null)}
                    />
                  ))}
                  <circle cx="90" cy="90" r="55" fill="white" />
                </svg>
                <div className="donut-inner">
                  <div className="donut-val">156</div>
                  <div className="donut-sub">transactions</div>
                </div>
              </div>
              <div className="donut-methods">
                {DONUT.map((d, i) => (
                  <div key={i} className="dmi"
                    style={{
                      borderColor: hDonut === i ? d.color : "var(--border)",
                      background: hDonut === i ? d.light : undefined,
                    }}
                    onMouseEnter={() => setHDonut(i)}
                    onMouseLeave={() => setHDonut(null)}
                  >
                    <div className="dmi-bar" style={{ background: d.color }} />
                    <div>
                      <div className="dmi-label">{d.label}</div>
                      <div className="dmi-pct">{d.pct}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── QUICK STATS ── */}
        <div className="pd-quick">
          {QUICK.map((q, i) => (
            <div key={i} className="pd-qc" style={{ "--qbg": q.qbg, animationDelay: `${i * 55}ms` }}>
              <div className="pd-q-icon" style={{ background: q.bg }}>{q.icon}</div>
              <div className="pd-q-text">
                <div className="pd-q-label">{q.label}</div>
                <div className="pd-q-val">{q.val}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── FILTERS ── */}
        <div className="pd-filters">
          <div className="pd-fi">
            <span className="pd-fi-ic">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input className="pd-finput" placeholder="Search invoice, customer, ID…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="pd-fsel" value={statF} onChange={e => setStatF(e.target.value)}>
            <option value="All">All Status</option>
            <option>Paid</option><option>Pending</option><option>Overdue</option><option>Partial</option>
          </select>
          <select className="pd-fsel" value={methF} onChange={e => setMethF(e.target.value)}>
            <option value="All">All Methods</option>
            <option>UPI</option><option>Bank</option><option>Card</option><option>Cash</option>
          </select>
          <input className="pd-fdate" type="date" />
          <div className="pd-fspacer" />
          <button className="pd-btn-export">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export CSV
          </button>
        </div>

        {/* ── TABLE ── */}
        <div className="pd-table-wrap">
          <div className="pd-table-header">
            <div className="pd-th-left">
              <div className="pd-th-title">Payment Transactions</div>
              <div className="pd-th-count">{filtered.length} records found</div>
            </div>
            <div className="pd-tabs">
              {["All", "Paid", "Pending", "Overdue"].map(t => (
                <button key={t} className={`pd-tab${tab === t ? " on" : ""}`} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>
          </div>

          {/* Desktop table */}
          <div className="pd-tbl-scroll">
            <table className="pd-tbl">
              <thead>
                <tr>
                  <th>Payment ID</th><th>Invoice</th><th>Customer</th>
                  <th>Amount</th><th>Method</th><th>Status</th>
                  <th>Date</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={i} style={{ animationDelay: `${i * 40}ms` }}>
                    <td><span className="td-id">{p.id}</span></td>
                    <td><span className="td-inv">{p.inv}</span></td>
                    <td>
                      <div className="td-ccell">
                        <div className="td-av" style={{ background: avColor(p.cust) }}>
                          {p.cust.split(" ").map(w => w[0]).slice(0, 2).join("")}
                        </div>
                        <span className="td-cname">{p.cust}</span>
                      </div>
                    </td>
                    <td><span className="td-amt">{p.amt}</span></td>
                    <td><span className="td-meth">{MI[p.method]} {p.method}</span></td>
                    <td>
                      <span className={`td-sc ${SCL[p.status]}`}>
                        <span className="sc-dot" />{p.status}
                      </span>
                    </td>
                    <td><span className="td-date">{p.date}</span></td>
                    <td>
                      <div className="td-acts">
                        <button className="aico" data-t="View Details">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </button>
                        <button className="aico" data-t="Download Receipt">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        </button>
                        <button className="aico" data-t="Edit Payment">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button className="aico" data-t="Send Receipt">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        </button>
                        {p.status !== "Paid" && (
                          <button className="aico" data-t="Mark as Paid" style={{ color: "var(--green-d)" }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="pd-mob">
            {filtered.map((p, i) => (
              <div key={i} className="pd-mob-card">
                <div className="pd-mob-r1">
                  <div>
                    <div className="pd-mob-id">{p.id}</div>
                    <div className="pd-mob-inv">{p.inv}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="pd-mob-amt">{p.amt}</div>
                    <span className={`td-sc ${SCL[p.status]}`} style={{ fontSize: ".65rem", marginTop: 4, display: "inline-flex" }}>
                      <span className="sc-dot" />{p.status}
                    </span>
                  </div>
                </div>
                <div className="pd-mob-r2">
                  <span>{p.cust}</span>
                  <span className="td-meth">{MI[p.method]} {p.method}</span>
                </div>
                <div style={{ fontSize: ".7rem", color: "var(--ink4)", marginBottom: 8 }}>{p.date}</div>
                <div className="pd-mob-acts">
                  <button className="pd-mob-act">👁 View</button>
                  <button className="pd-mob-act">⬇ Receipt</button>
                  <button className="pd-mob-act">✏️ Edit</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pd-pager">
            <span className="pd-pi">Showing {filtered.length} of {PAYMENTS.length} entries</span>
            <div className="pd-pbtns">
              <button className="pd-pbtn">‹</button>
              {[1, 2, 3, "…", 8].map((p, i) => (
                <button key={i} className={`pd-pbtn${page === p ? " on" : ""}`}
                  onClick={() => typeof p === "number" && setPage(p)}>{p}</button>
              ))}
              <button className="pd-pbtn">›</button>
            </div>
          </div>
        </div>

        {/* ── MODAL ── */}
        {modal && (
          <div className="pd-overlay" onClick={() => setModal(false)}>
            <div className="pd-modal" onClick={e => e.stopPropagation()}>
              <div className="pd-mhd">
                <div>
                  <div className="pd-mtitle">Record Payment</div>
                  <div className="pd-msub">Manually log an offline or cash payment</div>
                </div>
                <button className="pd-mclose" onClick={() => setModal(false)}>✕</button>
              </div>
              {[
                ["Customer Name",  "text",   "e.g. Reliance Industries"],
                ["Invoice Number", "text",   "e.g. INV-109"],
                ["Amount (₹)",     "number", "e.g. 50000"],
              ].map(([lbl, type, ph], i) => (
                <div key={i} className="pd-field">
                  <label>{lbl}</label>
                  <input type={type} placeholder={ph} />
                </div>
              ))}
              <div className="pd-field">
                <label>Payment Method</label>
                <select>
                  <option>UPI</option><option>Bank Transfer</option>
                  <option>Card</option><option>Cash</option>
                </select>
              </div>
              <div className="pd-field">
                <label>Payment Date</label>
                <input type="date" />
              </div>
              <div className="pd-mfooter">
                <button className="pd-mcancel" onClick={() => setModal(false)}>Cancel</button>
                <button className="pd-msave"   onClick={() => setModal(false)}>Save Payment</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}