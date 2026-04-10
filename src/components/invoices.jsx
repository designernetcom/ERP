import { useState, useEffect } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

:root {
  --bg:         #f4f6fb;
  --bg2:        #eef1f8;
  --white:      #ffffff;
  --surface:    #f9fafe;

  --border:     #e4e9f5;
  --border2:    #d5ddf0;

  --ink:        #111827;
  --ink2:       #374151;
  --ink3:       #6b7280;
  --ink4:       #9ca3af;

  --blue:       #3b6ff0;
  --blue-d:     #2855cc;
  --blue-l:     #eef2fe;
  --blue-xl:    #f5f7ff;
  --blue-glow:  rgba(59,111,240,0.18);

  --green:      #059669;
  --green-l:    #ecfdf5;
  --green-b:    #d1fae5;

  --amber:      #d97706;
  --amber-l:    #fffbeb;
  --amber-b:    #fde68a;

  --red:        #dc2626;
  --red-l:      #fef2f2;
  --red-b:      #fecaca;

  --violet:     #7c3aed;
  --violet-l:   #f5f3ff;
  --violet-b:   #ddd6fe;

  --teal:       #0891b2;
  --teal-l:     #ecfeff;

  --r:    14px;
  --r-lg: 20px;
  --r-sm: 10px;
  --r-xs: 6px;

  --s1: 0 1px 3px rgba(17,24,39,0.06), 0 1px 2px rgba(17,24,39,0.04);
  --s2: 0 4px 16px rgba(17,24,39,0.07), 0 1px 4px rgba(17,24,39,0.04);
  --s3: 0 10px 32px rgba(17,24,39,0.09), 0 2px 8px rgba(17,24,39,0.05);
  --s4: 0 20px 48px rgba(17,24,39,0.11), 0 4px 14px rgba(17,24,39,0.06);
  --s-blue: 0 8px 28px rgba(59,111,240,0.22);

  --font: 'Poppins', sans-serif;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button, input, select, textarea { font-family: var(--font); }
button { cursor: pointer; }

/* ── KEYFRAMES ── */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.94) translateY(14px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes countUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fillBar {
  from { width: 0; }
  to   { width: var(--target-w); }
}
@keyframes rowSlide {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes badgePop {
  0%   { transform: scale(0.75) rotate(-4deg); opacity: 0; }
  65%  { transform: scale(1.07) rotate(1deg); }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes pulse {
  0%,100% { opacity: 1; }
  50%      { opacity: 0.4; }
}
@keyframes shimmer {
  0%   { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}
@keyframes modalIn {
  from { opacity: 0; transform: scale(0.92) translateY(24px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes overlayIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes iconWiggle {
  0%   { transform: rotate(0deg) scale(1); }
  25%  { transform: rotate(-8deg) scale(1.15); }
  50%  { transform: rotate(6deg) scale(1.1); }
  75%  { transform: rotate(-3deg) scale(1.05); }
  100% { transform: rotate(0deg) scale(1); }
}
@keyframes lineGrow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes floatY {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-4px); }
}

/* ── ROOT ── */

.bd {
  font-family: var(--font);
  min-height: 100vh;
  padding: 28px 32px 40px;
  color: var(--ink);
  box-sizing: border-box;
  width: 100%;
}

/* Desktop */
@media (min-width: 992px) {
  .bd {
    width: calc(100vw - 300px);
  }
}

/* Subtle grid texture */
.bd::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(59,111,240,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59,111,240,0.025) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  z-index: 0;
}
.bd > * { position: relative; z-index: 1; }

/* ── PAGE HEADER ── */
.bd-hdr {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;
  animation: slideUp .55s cubic-bezier(.22,.68,0,1.2) both;
}
.bd-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: .65rem;
  font-weight: 600;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--blue);
  margin-bottom: 7px;
}
.bd-eyebrow-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--blue);
  animation: pulse 2.2s ease-in-out infinite;
}
.bd-h1 {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -.04em;
  color: var(--ink);
  line-height: 1.1;
}
.bd-h1 em {
  font-style: normal;
  color: var(--blue);
}
.bd-sub {
  font-size: .76rem;
  color: var(--ink3);
  margin-top: 5px;
  font-weight: 400;
}

.bd-hdr-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

.bd-btn-ghost {
  display: flex; align-items: center; gap: 8px;
  background: var(--white);
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 10px 20px;
  font-size: .78rem; font-weight: 600; color: var(--ink2);
  box-shadow: var(--s1);
  transition: all .22s cubic-bezier(.22,.68,0,1.2);
}
.bd-btn-ghost:hover {
  border-color: var(--blue);
  color: var(--blue);
  background: var(--blue-xl);
  box-shadow: var(--s-blue);
  transform: translateY(-2px);
}

.bd-btn-primary {
  display: flex; align-items: center; gap: 9px;
  background: var(--blue);
  color: #fff; border: none;
  border-radius: var(--r-sm);
  padding: 10px 24px;
  font-size: .82rem; font-weight: 700;
  box-shadow: var(--s-blue);
  transition: all .28s cubic-bezier(.22,.68,0,1.2);
  position: relative; overflow: hidden;
}
.bd-btn-primary::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent);
  background-size: 200% 100%;
  opacity: 0; transition: opacity .2s;
}
.bd-btn-primary:hover::after { opacity: 1; animation: shimmer .6s ease; }
.bd-btn-primary:hover { background: var(--blue-d); transform: translateY(-2px); box-shadow: 0 12px 32px rgba(59,111,240,.35); }
.bd-btn-primary:active { transform: scale(.97); }
.bd-btn-plus {
  width: 20px; height: 20px;
  border-radius: 5px;
  background: rgba(255,255,255,.22);
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; font-weight: 400;
}

/* ── METRIC STRIP (horizontal rows, no cards) ── */
.bd-metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  margin-bottom: 28px;
  background: var(--white);
  border-radius: var(--r-lg);
  border: 1.5px solid var(--border);
  box-shadow: var(--s2);
  overflow: hidden;
  animation: slideUp .58s cubic-bezier(.22,.68,0,1.2) .04s both;
}

.bd-mc {
  padding: 24px 28px 22px;
  position: relative;
  border-right: 1.5px solid var(--border);
  transition: background .25s ease;
  cursor: default;
  overflow: hidden;
}
.bd-mc:last-child { border-right: none; }
.bd-mc::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 3px;
  background: var(--mc-accent, var(--blue));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .35s cubic-bezier(.22,.68,0,1.2);
}
.bd-mc:hover::after { transform: scaleX(1); }
.bd-mc:hover { background: var(--blue-xl); }
.bd-mc:hover .bd-mc-icon { animation: iconWiggle .5s ease; }

.bd-mc-top {
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 14px;
}
.bd-mc-icon {
  width: 46px; height: 46px;
  border-radius: 13px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  transition: transform .25s ease;
}
.bd-mc-icon svg { width: 21px; height: 21px; }
.bd-mc-badge {
  font-size: .65rem; font-weight: 700;
  padding: 3px 9px; border-radius: 20px;
  display: inline-flex; align-items: center; gap: 3px;
  animation: badgePop .5s cubic-bezier(.22,.68,0,1.2) both;
  letter-spacing: .01em;
}
.b-up   { background: var(--green-b); color: var(--green); }
.b-down { background: var(--red-b);   color: var(--red); }
.b-warn { background: var(--amber-b); color: var(--amber); }
.b-neu  { background: var(--blue-l);  color: var(--blue); }

.bd-mc-val {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -.05em;
  color: var(--ink);
  line-height: 1;
  margin-bottom: 3px;
  animation: countUp .65s cubic-bezier(.22,.68,0,1.2) both;
}
.bd-mc-label {
  font-size: .71rem; font-weight: 500; color: var(--ink3);
  margin-bottom: 14px;
}

/* Progress track */
.bd-mc-track {
  height: 4px;
  background: var(--border);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 12px;
}
.bd-mc-fill {
  height: 100%; border-radius: 99px;
  width: 0;
  transition: width 1.4s cubic-bezier(.22,.68,0,1.2);
  background: var(--mc-accent, var(--blue));
  opacity: .7;
}
.bd-mc-fill.on { width: var(--target-w); }

.bd-mc-foot {
  display: flex; align-items: center; justify-content: space-between;
}
.bd-mc-flabel { font-size: .62rem; color: var(--ink4); font-weight: 500; }
.bd-mc-fval   { font-size: .7rem; font-weight: 700; color: var(--ink2); }

/* ── STAT ROW (replaces extra cards — clean horizontal list) ── */
.bd-statrow {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 24px;
  animation: slideUp .62s cubic-bezier(.22,.68,0,1.2) .08s both;
}

.bd-stat {
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: var(--r-lg);
  padding: 20px 22px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: var(--s1);
  transition: all .3s cubic-bezier(.22,.68,0,1.2);
  position: relative;
  overflow: hidden;
  cursor: default;
}
.bd-stat::before {
  content: '';
  position: absolute;
  top: 0; left: 0; bottom: 0;
  width: 4px;
  background: var(--st-color, var(--blue));
  border-radius: 2px 0 0 2px;
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform .35s cubic-bezier(.22,.68,0,1.2);
}
.bd-stat:hover::before { transform: scaleY(1); }
.bd-stat:hover {
  transform: translateY(-4px);
  box-shadow: var(--s3);
  border-color: transparent;
  border-left-color: transparent;
}
.bd-stat:hover .bd-stat-ico { animation: iconWiggle .5s ease; }

.bd-stat-ico {
  width: 50px; height: 50px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.35rem;
  flex-shrink: 0;
  transition: transform .25s ease;
}
.bd-stat-body { flex: 1; }
.bd-stat-val   { font-size: 1.3rem; font-weight: 800; letter-spacing: -.03em; color: var(--ink); }
.bd-stat-label { font-size: .7rem; font-weight: 500; color: var(--ink3); margin-top: 1px; }
.bd-stat-badge {
  font-size: .65rem; font-weight: 700;
  padding: 4px 10px; border-radius: 20px;
  animation: badgePop .5s ease both;
  flex-shrink: 0;
}

/* ── FILTERS ── */
.bd-filters {
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: var(--r-lg);
  padding: 22px 26px;
  margin-bottom: 22px;
  box-shadow: var(--s1);
  animation: slideUp .65s cubic-bezier(.22,.68,0,1.2) .1s both;
}
.bd-ftitle {
  font-size: .72rem; font-weight: 700; color: var(--ink2);
  margin-bottom: 16px;
  display: flex; align-items: center; gap: 7px;
  text-transform: uppercase; letter-spacing: .09em;
}
.bd-ftitle svg { color: var(--blue); }
.bd-filter-row {
  display: grid;
  grid-template-columns: 2fr 2fr 1.3fr 1.3fr auto;
  gap: 12px; align-items: end;
}
.bd-flabel {
  font-size: .67rem; font-weight: 600; color: var(--ink3);
  display: block; margin-bottom: 5px;
  text-transform: uppercase; letter-spacing: .06em;
}
.bd-fi { position: relative; display: flex; align-items: center; }
.bd-fi-ic {
  position: absolute; left: 11px;
  color: var(--ink4); pointer-events: none; z-index: 1;
  transition: color .2s;
}
.bd-fi:focus-within .bd-fi-ic { color: var(--blue); }
.bd-inp {
  width: 100%;
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 12px 9px 34px;
  font-size: .78rem; font-weight: 500;
  color: var(--ink); background: var(--surface);
  outline: none; transition: all .22s;
  font-family: var(--font);
}
.bd-inp::placeholder { color: var(--ink4); }
.bd-inp:focus {
  border-color: var(--blue);
  background: var(--white);
  box-shadow: 0 0 0 3px rgba(59,111,240,.1);
}
.bd-sel {
  width: 100%;
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 28px 9px 12px;
  font-size: .78rem; font-weight: 500; color: var(--ink2);
  background: var(--surface);
  appearance: none; outline: none; cursor: pointer;
  font-family: var(--font);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%236b7280' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 10px center;
  transition: all .22s;
}
.bd-sel:focus { border-color: var(--blue); background-color: var(--white); box-shadow: 0 0 0 3px rgba(59,111,240,.1); }
.bd-date {
  width: 100%;
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm);
  padding: 9px 12px;
  font-size: .78rem; font-weight: 500; color: var(--ink2);
  background: var(--surface); outline: none; transition: all .22s;
  font-family: var(--font);
}
.bd-date:focus { border-color: var(--blue); background: var(--white); box-shadow: 0 0 0 3px rgba(59,111,240,.1); }
.bd-factions { display: flex; gap: 8px; align-items: flex-end; }
.bd-btn-exp {
  display: flex; align-items: center; gap: 7px;
  background: var(--surface); border: 1.5px solid var(--border2);
  border-radius: var(--r-sm); padding: 9px 17px;
  font-size: .78rem; font-weight: 600; color: var(--ink2);
  transition: all .22s; white-space: nowrap; font-family: var(--font);
}
.bd-btn-exp:hover { background: var(--blue-xl); border-color: var(--blue); color: var(--blue); transform: translateY(-1px); }
.bd-btn-rst {
  display: flex; align-items: center; justify-content: center;
  width: 38px; height: 38px;
  background: var(--surface); border: 1.5px solid var(--border2);
  border-radius: var(--r-sm); color: var(--ink3); transition: all .25s; flex-shrink: 0;
}
.bd-btn-rst:hover { background: var(--red-l); border-color: var(--red); color: var(--red); transform: rotate(180deg); }

/* ── TABLE PANEL ── */
.bd-panel {
  background: var(--white);
  border: 1.5px solid var(--border);
  border-radius: var(--r-lg);
  box-shadow: var(--s2);
  overflow: hidden;
  animation: slideUp .7s cubic-bezier(.22,.68,0,1.2) .12s both;
  transition: box-shadow .3s ease;
}
.bd-panel:hover { box-shadow: var(--s3); }

.bd-toolbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 26px 16px;
  border-bottom: 1.5px solid var(--border);
  gap: 12px; flex-wrap: wrap;
}
.bd-tbl-title { font-size: .93rem; font-weight: 700; letter-spacing: -.015em; color: var(--ink); }
.bd-tbl-count { font-size: .7rem; color: var(--ink3); margin-top: 2px; font-weight: 400; }

.bd-tabs {
  display: flex; gap: 2px;
  background: var(--surface);
  border-radius: var(--r-sm);
  padding: 3px;
  border: 1.5px solid var(--border);
}
.bd-tab {
  padding: 5px 15px; border: none;
  border-radius: var(--r-xs);
  font-size: .73rem; font-weight: 600;
  color: var(--ink3); background: transparent;
  transition: all .22s; font-family: var(--font);
}
.bd-tab.on { background: var(--white); color: var(--blue); box-shadow: var(--s1); }
.bd-tab:hover:not(.on) { color: var(--ink2); background: rgba(59,111,240,.05); }

/* TABLE */
.bd-tbl-wrap { overflow-x: auto; }
table.bd-tbl { width: 100%; border-collapse: collapse; }
.bd-tbl thead th {
  padding: 11px 20px;
  font-size: .64rem; font-weight: 700;
  letter-spacing: .1em; text-transform: uppercase;
  color: var(--ink4); text-align: left;
  background: var(--surface);
  border-bottom: 1.5px solid var(--border);
  position: sticky; top: 0; z-index: 2; white-space: nowrap;
}
.bd-tbl tbody tr {
  border-bottom: 1px solid var(--border);
  transition: background .15s ease;
  animation: rowSlide .38s ease both;
}
.bd-tbl tbody tr:last-child { border-bottom: none; }
.bd-tbl tbody tr:hover { background: var(--blue-xl); }
.bd-tbl td { padding: 14px 20px; font-size: .8rem; color: var(--ink2); vertical-align: middle; white-space: nowrap; }

.td-inv {
  font-size: .75rem; font-weight: 700; color: var(--blue);
  background: var(--blue-l);
  border: 1px solid rgba(59,111,240,.2);
  border-radius: 6px; padding: 4px 10px; display: inline-block;
  letter-spacing: .02em;
  transition: all .2s;
}
.bd-tbl tbody tr:hover .td-inv { background: var(--blue); color: #fff; }

.td-cust { display: flex; align-items: center; gap: 10px; }
.td-av {
  width: 34px; height: 34px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: .62rem; font-weight: 800; color: #fff;
  flex-shrink: 0; transition: transform .25s ease;
  letter-spacing: .02em;
}
.bd-tbl tbody tr:hover .td-av { transform: scale(1.12) rotate(-4deg); }
.td-cname { font-weight: 600; color: var(--ink); font-size: .82rem; }
.td-csub  { font-size: .67rem; color: var(--ink4); margin-top: 1px; }
.td-amt   { font-size: .92rem; font-weight: 800; letter-spacing: -.025em; color: var(--ink); }
.td-gst   { font-size: .67rem; color: var(--ink4); margin-top: 2px; }
.td-date  { font-size: .74rem; color: var(--ink3); }
.td-due   { font-size: .68rem; color: var(--ink4); margin-top: 2px; }

/* Status chips */
.sc {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 11px; border-radius: 20px;
  font-size: .71rem; font-weight: 700;
  letter-spacing: .01em;
  animation: badgePop .4s ease both;
  transition: transform .2s ease;
}
.sc:hover { transform: scale(1.06); }
.sc-paid    { background: var(--green-l); color: var(--green); }
.sc-pending { background: var(--amber-l); color: var(--amber); }
.sc-overdue { background: var(--red-l);   color: var(--red); }
.sc-draft   { background: var(--blue-l);  color: var(--blue); }
.sc-partial { background: var(--violet-l);color: var(--violet); }
.sc-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: currentColor;
}
.sc-pending .sc-dot, .sc-overdue .sc-dot { animation: pulse 1.8s ease-in-out infinite; }

/* Action icons */
.td-acts { display: flex; align-items: center; gap: 2px; }
.aico {
  width: 30px; height: 30px; border-radius: 7px; border: none;
  background: transparent; color: var(--ink4);
  display: flex; align-items: center; justify-content: center;
  transition: all .2s cubic-bezier(.22,.68,0,1.2);
  position: relative;
}
.aico:hover { background: var(--blue-l); color: var(--blue); transform: scale(1.18); }
.aico.red:hover   { background: var(--red-l);   color: var(--red);   transform: scale(1.18); }
.aico.green:hover { background: var(--green-l); color: var(--green); transform: scale(1.18); }
.aico[data-t]:hover::after {
  content: attr(data-t);
  position: absolute; bottom: calc(100% + 7px); left: 50%;
  transform: translateX(-50%);
  background: var(--ink); color: #fff;
  font-size: .6rem; font-weight: 600;
  padding: 4px 9px; border-radius: 5px;
  white-space: nowrap; z-index: 30; pointer-events: none;
  font-family: var(--font); letter-spacing: .02em;
}

/* MOBILE CARDS */
.bd-mob { display: none; padding: 14px; }
.bd-mob-card {
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--r); padding: 16px; margin-bottom: 10px;
  box-shadow: var(--s1); transition: all .25s cubic-bezier(.22,.68,0,1.2);
  animation: slideUp .4s ease both;
}
.bd-mob-card:hover { box-shadow: var(--s3); transform: translateY(-2px); border-color: var(--border2); }
.bd-mob-band { height: 3px; border-radius: 4px; margin-bottom: 14px; }
.bd-mob-r1 { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
.bd-mob-id  { font-size: .84rem; font-weight: 800; color: var(--ink); }
.bd-mob-sub { font-size: .67rem; color: var(--blue); font-weight: 600; margin-top: 2px; }
.bd-mob-amt { font-size: 1.12rem; font-weight: 800; letter-spacing: -.03em; }
.bd-mob-r2  { display: flex; justify-content: space-between; align-items: center; font-size: .74rem; color: var(--ink3); margin-bottom: 8px; }
.bd-mob-acts { display: flex; gap: 7px; border-top: 1px solid var(--border); padding-top: 10px; }
.bd-mob-act {
  flex: 1; padding: 8px; border-radius: 8px;
  border: 1.5px solid var(--border); background: var(--surface);
  font-size: .71rem; font-weight: 600; color: var(--ink2);
  transition: all .2s; text-align: center; font-family: var(--font);
}
.bd-mob-act:hover { background: var(--blue-xl); border-color: var(--blue); color: var(--blue); }

/* PAGINATION */
.bd-pager {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 26px; border-top: 1.5px solid var(--border);
  flex-wrap: wrap; gap: 10px;
}
.bd-pi { font-size: .72rem; color: var(--ink3); }
.bd-pi strong { color: var(--ink2); }
.bd-pbtns { display: flex; gap: 4px; }
.bd-pbtn {
  min-width: 30px; height: 30px; border-radius: 7px;
  border: 1.5px solid var(--border2);
  background: var(--white);
  font-size: .74rem; font-weight: 600; color: var(--ink2);
  transition: all .2s; display: flex; align-items: center; justify-content: center;
  padding: 0 6px; font-family: var(--font);
}
.bd-pbtn:hover { background: var(--blue-l); border-color: var(--blue); color: var(--blue); }
.bd-pbtn.on    { background: var(--blue); border-color: var(--blue); color: #fff; box-shadow: 0 4px 12px rgba(59,111,240,.35); }

/* MODAL */
.bd-overlay {
  position: fixed; inset: 0;
  background: rgba(17,24,39,.45);
  backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex; align-items: center; justify-content: center; padding: 20px;
  animation: overlayIn .22s ease;
}
.bd-modal {
  background: var(--white);
  border-radius: var(--r-lg);
  width: 100%; max-width: 580px;
  box-shadow: 0 40px 80px rgba(17,24,39,.18), 0 0 0 1px var(--border);
  animation: modalIn .32s cubic-bezier(.22,.68,0,1.2);
  overflow: hidden;
}
.bd-modal-hd {
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-d) 100%);
  padding: 22px 28px;
  display: flex; align-items: flex-start; justify-content: space-between;
  position: relative; overflow: hidden;
}
.bd-modal-hd::before {
  content: '';
  position: absolute; top: -50px; right: -50px;
  width: 180px; height: 180px; border-radius: 50%;
  background: rgba(255,255,255,.08);
  pointer-events: none;
}
.bd-modal-title { font-size: 1.05rem; font-weight: 800; letter-spacing: -.02em; color: #fff; }
.bd-modal-sub   { font-size: .72rem; color: rgba(255,255,255,.72); margin-top: 3px; }
.bd-modal-close {
  width: 30px; height: 30px; border-radius: 8px;
  border: 1.5px solid rgba(255,255,255,.25);
  background: rgba(255,255,255,.15);
  color: #fff; display: flex; align-items: center; justify-content: center;
  font-size: .9rem; transition: all .2s;
}
.bd-modal-close:hover { background: rgba(255,255,255,.28); transform: rotate(90deg); }
.bd-modal-body { padding: 24px 28px; }
.bd-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.bd-fm { margin: 0; }
.bd-fm label {
  display: block; font-size: .68rem; font-weight: 700;
  color: var(--ink2); margin-bottom: 5px;
  text-transform: uppercase; letter-spacing: .07em;
}
.bd-fm input, .bd-fm select {
  width: 100%; border: 1.5px solid var(--border2);
  border-radius: var(--r-sm); padding: 10px 13px;
  font-size: .8rem; font-weight: 500;
  color: var(--ink); background: var(--surface);
  outline: none; transition: all .22s; font-family: var(--font);
}
.bd-fm input::placeholder { color: var(--ink4); }
.bd-fm input:focus, .bd-fm select:focus {
  border-color: var(--blue); background: var(--white);
  box-shadow: 0 0 0 3px rgba(59,111,240,.1);
}
.bd-fm-full { grid-column: 1/-1; }
.bd-modal-foot {
  display: flex; gap: 10px; padding: 0 28px 24px;
}
.bd-mcancel {
  flex: 1; padding: 11px;
  border: 1.5px solid var(--border2);
  border-radius: var(--r-sm); background: var(--surface);
  font-size: .82rem; font-weight: 600; color: var(--ink2);
  transition: all .2s; font-family: var(--font);
}
.bd-mcancel:hover { border-color: var(--ink3); color: var(--ink); background: var(--bg2); }
.bd-msave {
  flex: 2; padding: 11px; border: none;
  border-radius: var(--r-sm);
  background: var(--blue);
  color: #fff; font-size: .82rem; font-weight: 700;
  box-shadow: var(--s-blue);
  transition: all .25s; font-family: var(--font);
  position: relative; overflow: hidden;
}
.bd-msave::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.14), transparent);
  opacity: 0; transition: opacity .2s;
}
.bd-msave:hover::after { opacity: 1; animation: shimmer .5s ease; }
.bd-msave:hover { background: var(--blue-d); transform: translateY(-1px); }

/* RESPONSIVE */
@media (max-width:1300px) {
  .bd-metrics { grid-template-columns: repeat(2,1fr); }
  .bd-mc { border-right: none; border-bottom: 1.5px solid var(--border); }
  .bd-mc:nth-child(odd)  { border-right: 1.5px solid var(--border); }
  .bd-mc:nth-last-child(-n+2) { border-bottom: none; }
}
@media (max-width:1100px) {
  .bd-filter-row { grid-template-columns: 1fr 1fr; }
  .bd-factions { grid-column: 1/-1; justify-content: flex-end; }
  .bd-statrow { grid-template-columns: repeat(2,1fr); }
}
@media (max-width:820px) {
  .bd { padding: 20px 18px 36px; }
  .bd-h1 { font-size: 1.65rem; }
  .bd-form-grid { grid-template-columns: 1fr; }
  .bd-statrow { grid-template-columns: 1fr; }
}
@media (max-width:580px) {
  .bd-metrics { grid-template-columns: 1fr; }
  .bd-mc { border-right: none; border-bottom: 1.5px solid var(--border); }
  .bd-mc:last-child { border-bottom: none; }
  .bd-filter-row { grid-template-columns: 1fr; }
  .bd-tbl-wrap { display: none; }
  .bd-mob { display: block; }
  .bd-hdr-actions { width: 100%; }
  .bd-btn-primary, .bd-btn-ghost { width: 100%; justify-content: center; }
  .bd-toolbar { flex-direction: column; align-items: flex-start; }
  .bd-tabs { width: 100%; }
  .bd-tab { flex: 1; text-align: center; }
}
`;

/* ── DATA ── */
const METRICS = [
  {
    label: "Total Invoices", val: "284", badge: "+32 this month", type: "neu",
    iconBg: "#eef2fe", iconColor: "#3b6ff0", accent: "#3b6ff0",
    pct: .72, foot: "This quarter", footVal: "284 total", icon: "total",
    delay: "0ms",
  },
  {
    label: "Paid Invoices", val: "198", badge: "+21", type: "up",
    iconBg: "#ecfdf5", iconColor: "#059669", accent: "#059669",
    pct: .70, foot: "Payment rate", footVal: "69.7%", icon: "paid",
    delay: "60ms",
  },
  {
    label: "Pending", val: "62", badge: "+8", type: "warn",
    iconBg: "#fffbeb", iconColor: "#d97706", accent: "#d97706",
    pct: .22, foot: "Avg wait", footVal: "4.2 days", icon: "pending",
    delay: "120ms",
  },
  {
    label: "Total Revenue", val: "₹12.4L", badge: "+18%", type: "up",
    iconBg: "#f5f3ff", iconColor: "#7c3aed", accent: "#7c3aed",
    pct: .85, foot: "vs last month", footVal: "₹10.5L", icon: "revenue",
    delay: "180ms",
  },
];

const STATS = [
  { label: "Overdue Payments",   val: "24",    icon: "⚠️", bg: "#fef2f2", color: "#dc2626", badge: "Critical", badgeCls: "b-down", delay: "0ms" },
  { label: "This Month Revenue", val: "₹4.8L", icon: "📈", bg: "#eef2fe", color: "#3b6ff0", badge: "+12%",     badgeCls: "b-up",   delay: "60ms" },
  { label: "Draft Invoices",     val: "15",    icon: "📝", bg: "#f5f3ff", color: "#7c3aed", badge: "In draft", badgeCls: "b-neu",  delay: "120ms" },
];

const INVOICES = [
  { inv:"INV-001", cust:"ABC Pvt Ltd",          sub:"Technology",    amt:"₹50,000",   gst:"₹9,000",   status:"Paid",    date:"10 Mar 2025", due:"Settled",     col:"#3b6ff0" },
  { inv:"INV-002", cust:"XYZ Ltd",              sub:"Consulting",    amt:"₹35,000",   gst:"₹6,300",   status:"Pending", date:"11 Mar 2025", due:"Due 18 Mar",  col:"#059669" },
  { inv:"INV-003", cust:"Infosys Corp",         sub:"IT Services",   amt:"₹1,20,000", gst:"₹21,600",  status:"Paid",    date:"12 Mar 2025", due:"Settled",     col:"#0891b2" },
  { inv:"INV-004", cust:"TCS Global",           sub:"Development",   amt:"₹80,000",   gst:"₹14,400",  status:"Overdue", date:"05 Mar 2025", due:"Overdue 5d",  col:"#7c3aed" },
  { inv:"INV-005", cust:"Wipro Ltd",            sub:"Analytics",     amt:"₹45,000",   gst:"₹8,100",   status:"Partial", date:"13 Mar 2025", due:"Due 20 Mar",  col:"#d97706" },
  { inv:"INV-006", cust:"HCL Technologies",     sub:"Cloud",         amt:"₹62,000",   gst:"₹11,160",  status:"Paid",    date:"09 Mar 2025", due:"Settled",     col:"#059669" },
  { inv:"INV-007", cust:"Reliance Industries",  sub:"Enterprise",    amt:"₹2,50,000", gst:"₹45,000",  status:"Pending", date:"14 Mar 2025", due:"Due 21 Mar",  col:"#dc2626" },
  { inv:"INV-008", cust:"Bajaj Auto",           sub:"Manufacturing", amt:"₹38,000",   gst:"₹6,840",   status:"Draft",   date:"08 Mar 2025", due:"Not sent",    col:"#3b6ff0" },
  { inv:"INV-009", cust:"Mahindra Group",       sub:"Automotive",    amt:"₹95,000",   gst:"₹17,100",  status:"Paid",    date:"07 Mar 2025", due:"Settled",     col:"#0891b2" },
  { inv:"INV-010", cust:"HDFC Bank",            sub:"Financial",     amt:"₹1,40,000", gst:"₹25,200",  status:"Overdue", date:"01 Mar 2025", due:"Overdue 14d", col:"#7c3aed" },
];

const SCL = { Paid:"sc-paid", Pending:"sc-pending", Overdue:"sc-overdue", Draft:"sc-draft", Partial:"sc-partial" };
const AVC = ["#3b6ff0","#059669","#d97706","#dc2626","#7c3aed","#0891b2","#374151","#b45309"];
const avc = n => AVC[n.charCodeAt(0) % AVC.length];

const ICONS = {
  total:   c => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  paid:    c => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  pending: c => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  revenue: c => <svg viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
};

export default function BillingDashboard() {
  const [ready,  setReady]  = useState(false);
  const [tab,    setTab]    = useState("All");
  const [search, setSearch] = useState("");
  const [statF,  setStatF]  = useState("All");
  const [dateF,  setDateF]  = useState("");
  const [custF,  setCustF]  = useState("");
  const [modal,  setModal]  = useState(false);
  const [page,   setPage]   = useState(1);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);

  const filtered = INVOICES.filter(inv => {
    const q = search.toLowerCase();
    const c = custF.toLowerCase();
    return (
      (inv.inv.toLowerCase().includes(q) || inv.cust.toLowerCase().includes(q)) &&
      (c === "" || inv.cust.toLowerCase().includes(c)) &&
      (statF === "All" || inv.status === statF) &&
      (tab   === "All" || inv.status === tab)
    );
  });

  return (
    <>
      <style>{CSS}</style>
      <div className="bd">

        {/* PAGE HEADER */}
        <div className="bd-hdr">
          <div>
            <div className="bd-eyebrow">
              <span className="bd-eyebrow-dot"/>
              ERP · Billing Module
            </div>
            <h1 className="bd-h1">Billing Dashboard</h1>
            <p className="bd-sub">Manage invoices, track payments and monitor billing records</p>
          </div>
          <div className="bd-hdr-actions">
            <button className="bd-btn-ghost">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export
            </button>
            <button className="bd-btn-primary" onClick={() => setModal(true)}>
              <span className="bd-btn-plus">+</span>
              <span>Create Invoice</span>
            </button>
          </div>
        </div>

        {/* METRIC STRIP — unified panel, no individual cards */}
        <div className="bd-metrics">
          {METRICS.map((m, i) => (
            <div key={i} className="bd-mc"
              style={{
                "--mc-accent": m.accent,
                animationDelay: m.delay,
              }}>
              <div className="bd-mc-top">
                <div className="bd-mc-icon" style={{ background: m.iconBg }}>
                  {ICONS[m.icon]?.(m.iconColor)}
                </div>
                <span className={`bd-mc-badge b-${m.type}`}
                  style={{ animationDelay: `${0.3 + i * 0.07}s` }}>
                  {m.type === "up" ? "↑" : m.type === "warn" ? "~" : "•"} {m.badge}
                </span>
              </div>
              <div className="bd-mc-val" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
                {m.val}
              </div>
              <div className="bd-mc-label">{m.label}</div>
              <div className="bd-mc-track">
                <div
                  className={`bd-mc-fill${ready ? " on" : ""}`}
                  style={{
                    "--target-w": `${m.pct * 100}%`,
                    transitionDelay: `${0.4 + i * 0.1}s`,
                  }}
                />
              </div>
              <div className="bd-mc-foot">
                <span className="bd-mc-flabel">{m.foot}</span>
                <span className="bd-mc-fval">{m.footVal}</span>
              </div>
            </div>
          ))}
        </div>

        {/* STAT ROW */}
        <div className="bd-statrow">
          {STATS.map((s, i) => (
            <div key={i} className="bd-stat"
              style={{
                "--st-color": s.color,
                animationDelay: s.delay,
              }}>
              <div className="bd-stat-ico" style={{ background: s.bg }}>{s.icon}</div>
              <div className="bd-stat-body">
                <div className="bd-stat-val">{s.val}</div>
                <div className="bd-stat-label">{s.label}</div>
              </div>
              <span className={`bd-stat-badge bd-mc-badge ${s.badgeCls}`}
                style={{ animationDelay: `${0.2 + i * 0.07}s` }}>
                {s.badge}
              </span>
            </div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="bd-filters">
          <div className="bd-ftitle">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filter Invoices
          </div>
          <div className="bd-filter-row">
            <div>
              <label className="bd-flabel">Invoice / Customer</label>
              <div className="bd-fi">
                <span className="bd-fi-ic">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </span>
                <input className="bd-inp" placeholder="Search invoice no. or name…"
                  value={search} onChange={e => setSearch(e.target.value)}/>
              </div>
            </div>
            <div>
              <label className="bd-flabel">Customer Name</label>
              <div className="bd-fi">
                <span className="bd-fi-ic">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <input className="bd-inp" placeholder="Filter by customer…"
                  value={custF} onChange={e => setCustF(e.target.value)}/>
              </div>
            </div>
            <div>
              <label className="bd-flabel">Status</label>
              <select className="bd-sel" value={statF} onChange={e => setStatF(e.target.value)}>
                <option value="All">All Status</option>
                <option>Paid</option><option>Pending</option>
                <option>Overdue</option><option>Draft</option><option>Partial</option>
              </select>
            </div>
            <div>
              <label className="bd-flabel">Invoice Date</label>
              <input className="bd-date" type="date" value={dateF} onChange={e => setDateF(e.target.value)}/>
            </div>
            <div className="bd-factions">
              <button className="bd-btn-exp">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Export
              </button>
              <button className="bd-btn-rst" title="Reset"
                onClick={() => { setSearch(""); setCustF(""); setStatF("All"); setDateF(""); setTab("All"); }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* TABLE PANEL */}
        <div className="bd-panel">
          <div className="bd-toolbar">
            <div>
              <div className="bd-tbl-title">Invoice Records</div>
              <div className="bd-tbl-count">{filtered.length} invoices found</div>
            </div>
            <div className="bd-tabs">
              {["All","Paid","Pending","Overdue","Draft"].map(t => (
                <button key={t} className={`bd-tab${tab===t?" on":""}`}
                  onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>
          </div>

          {/* Desktop table */}
          <div className="bd-tbl-wrap">
            <table className="bd-tbl">
              <thead>
                <tr>
                  <th>Invoice No</th><th>Customer</th><th>Amount</th>
                  <th>Status</th><th>Date</th><th>Due</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((inv, i) => (
                  <tr key={i} style={{ animationDelay: `${i * 38}ms` }}>
                    <td><span className="td-inv">{inv.inv}</span></td>
                    <td>
                      <div className="td-cust">
                        <div className="td-av" style={{ background: avc(inv.cust) }}>
                          {inv.cust.split(" ").map(w => w[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div className="td-cname">{inv.cust}</div>
                          <div className="td-csub">{inv.sub}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="td-amt">{inv.amt}</div>
                      <div className="td-gst">GST: {inv.gst}</div>
                    </td>
                    <td>
                      <span className={`sc ${SCL[inv.status]}`} style={{ animationDelay: `${i*38}ms` }}>
                        <span className="sc-dot"/>{inv.status}
                      </span>
                    </td>
                    <td><div className="td-date">{inv.date}</div></td>
                    <td>
                      <div className="td-date"
                        style={{ color: inv.status==="Overdue"?"var(--red)":"var(--ink3)", fontWeight: inv.status==="Overdue"?700:400 }}>
                        {inv.due}
                      </div>
                    </td>
                    <td>
                      <div className="td-acts">
                        <button className="aico" data-t="View">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        </button>
                        <button className="aico" data-t="Download PDF">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        </button>
                        <button className="aico" data-t="Edit">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </button>
                        <button className="aico" data-t="Send Email">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        </button>
                        {inv.status !== "Paid" && inv.status !== "Draft" && (
                          <button className="aico green" data-t="Mark Paid">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                          </button>
                        )}
                        <button className="aico red" data-t="Delete">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="bd-mob">
            {filtered.map((inv, i) => (
              <div key={i} className="bd-mob-card" style={{ animationDelay:`${i*42}ms` }}>
                <div className="bd-mob-band" style={{ background:`linear-gradient(90deg,${inv.col},${inv.col}66)` }}/>
                <div className="bd-mob-r1">
                  <div>
                    <div className="bd-mob-id">{inv.inv}</div>
                    <div className="bd-mob-sub">{inv.sub}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div className="bd-mob-amt">{inv.amt}</div>
                    <span className={`sc ${SCL[inv.status]}`} style={{fontSize:".64rem",marginTop:4,display:"inline-flex"}}>
                      <span className="sc-dot"/>{inv.status}
                    </span>
                  </div>
                </div>
                <div className="bd-mob-r2">
                  <span style={{fontWeight:600,color:"var(--ink2)"}}>{inv.cust}</span>
                  <span>{inv.date}</span>
                </div>
                <div style={{fontSize:".68rem",color:inv.status==="Overdue"?"var(--red)":"var(--ink4)",marginBottom:8,fontWeight:inv.status==="Overdue"?700:400}}>{inv.due}</div>
                <div className="bd-mob-acts">
                  <button className="bd-mob-act">👁 View</button>
                  <button className="bd-mob-act">⬇ PDF</button>
                  <button className="bd-mob-act">✏️ Edit</button>
                  <button className="bd-mob-act">📧 Send</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="bd-pager">
            <span className="bd-pi">Showing <strong>{filtered.length}</strong> of <strong>{INVOICES.length}</strong> invoices</span>
            <div className="bd-pbtns">
              <button className="bd-pbtn">‹</button>
              {[1,2,3,"…",6].map((p,i) => (
                <button key={i} className={`bd-pbtn${page===p?" on":""}`}
                  onClick={() => typeof p==="number" && setPage(p)}>{p}</button>
              ))}
              <button className="bd-pbtn">›</button>
            </div>
          </div>
        </div>

        {/* MODAL */}
        {modal && (
          <div className="bd-overlay" onClick={() => setModal(false)}>
            <div className="bd-modal" onClick={e => e.stopPropagation()}>
              <div className="bd-modal-hd">
                <div>
                  <div className="bd-modal-title">Create New Invoice</div>
                  <div className="bd-modal-sub">Fill in the details to generate a new invoice</div>
                </div>
                <button className="bd-modal-close" onClick={() => setModal(false)}>✕</button>
              </div>
              <div className="bd-modal-body">
                <div className="bd-form-grid">
                  <div className="bd-fm"><label>Customer Name</label><input type="text" placeholder="e.g. Reliance Industries"/></div>
                  <div className="bd-fm"><label>Invoice Number</label><input type="text" placeholder="e.g. INV-011"/></div>
                  <div className="bd-fm"><label>Amount (₹)</label><input type="number" placeholder="e.g. 50000"/></div>
                  <div className="bd-fm"><label>GST Amount (₹)</label><input type="number" placeholder="e.g. 9000"/></div>
                  <div className="bd-fm"><label>Invoice Date</label><input type="date"/></div>
                  <div className="bd-fm"><label>Due Date</label><input type="date"/></div>
                  <div className="bd-fm"><label>Status</label><select><option>Draft</option><option>Pending</option><option>Paid</option><option>Overdue</option></select></div>
                  <div className="bd-fm"><label>Payment Method</label><select><option>Bank Transfer</option><option>UPI</option><option>Card</option><option>Cash</option><option>Cheque</option></select></div>
                  <div className="bd-fm bd-fm-full"><label>Description / Notes</label><input type="text" placeholder="Service description or internal notes…"/></div>
                </div>
              </div>
              <div className="bd-modal-foot">
                <button className="bd-mcancel" onClick={() => setModal(false)}>Cancel</button>
                <button className="bd-msave"   onClick={() => setModal(false)}>Create Invoice</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}