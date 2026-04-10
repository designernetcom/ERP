import { useState, useEffect } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

.pp-root *, .pp-root *::before, .pp-root *::after {
  box-sizing: border-box; margin: 0; padding: 0;
}
.pp-root button, .pp-root input, .pp-root select {
  font-family: 'Poppins', sans-serif; cursor: pointer;
}
.pp-root {
  --bg:#f0f4ff; --white:#ffffff; --surf:#f7f9ff; --bdr:#e2e9f8; --bdr2:#cdd6f0;
  --ink:#0d1426; --ink2:#253048; --ink3:#596282; --ink4:#9aa3be;
  --blue:#3d5af1; --blue-d:#2d48d8; --blue-l:#eaedfe; --blue-xl:#f3f5ff;
  --green:#00c896; --green-d:#00a87e; --green-l:#e0faf4;
  --teal:#00b4d8; --teal-l:#e0f7fd;
  --amber:#f59e0b; --amber-d:#d97706; --amber-l:#fef3c7;
  --red:#f0415a; --red-d:#d42d47; --red-l:#ffeaee;
  --purple:#8b5cf6; --purple-l:#f3effe;
  --orange:#ff6b35;
  --r:16px; --r-lg:20px; --r-sm:10px; --r-xs:7px;
  --s1:0 1px 4px rgba(13,20,38,.05);
  --s2:0 4px 18px rgba(13,20,38,.07),0 1px 3px rgba(13,20,38,.04);
  --s3:0 8px 32px rgba(13,20,38,.09),0 2px 8px rgba(13,20,38,.05);
  --s4:0 16px 48px rgba(13,20,38,.12),0 4px 12px rgba(13,20,38,.06);
  --sb:0 6px 28px rgba(61,90,241,.28);
  font-family:'Poppins',sans-serif;
  // background:var(--bg); min-height:100vh;
  width:100%; max-width:100vw; overflow-x:hidden;
  padding:24px 24px 48px; color:var(--ink);
}

@media (max-width: 940px) {
  .pp-root {
    width: 100% !important;
    padding: 0 16px;
  }
}

@keyframes pp-up  {from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes pp-cnt {from{opacity:0;transform:translateY(10px)scale(.9)}to{opacity:1;transform:translateY(0)scale(1)}}
@keyframes pp-pop {0%{transform:scale(.7)}65%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes pp-pls {0%,100%{opacity:1}50%{opacity:.35}}
@keyframes pp-rng {0%{transform:scale(1);opacity:.55}100%{transform:scale(2.2);opacity:0}}
@keyframes pp-orb {0%,100%{transform:translateY(0)scale(1)rotate(0)}45%{transform:translateY(-9px)scale(1.07)rotate(4deg)}72%{transform:translateY(-4px)scale(1.03)rotate(-2deg)}}
@keyframes pp-ico {0%,100%{transform:translateY(0)rotate(0)}35%{transform:translateY(-5px)rotate(-7deg)}65%{transform:translateY(-2px)rotate(3deg)}}
@keyframes pp-row {from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:translateX(0)}}
@keyframes pp-bdg {0%{transform:scale(.65)}65%{transform:scale(1.1)}100%{transform:scale(1)}}
@keyframes pp-mod {from{opacity:0;transform:scale(.93)translateY(20px)}to{opacity:1;transform:scale(1)translateY(0)}}
@keyframes pp-ov  {from{opacity:0}to{opacity:1}}

/* HEADER */
.pp-hdr{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:24px;animation:pp-up .55s cubic-bezier(.22,.68,0,1.2) both;}
.pp-eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:.64rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--blue);margin-bottom:6px;}
.pp-live{width:7px;height:7px;border-radius:50%;background:var(--green);position:relative;flex-shrink:0;}
.pp-live::after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid var(--green);animation:pp-rng 1.6s infinite;}
.pp-h1{font-size:1.7rem;font-weight:800;letter-spacing:-.04em;line-height:1.1;color:var(--ink);}
.pp-h1 em{font-style:normal;background:linear-gradient(135deg,var(--blue) 0%,var(--purple) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.pp-sub{font-size:.74rem;color:var(--ink3);margin-top:5px;}
.pp-acts{display:flex;gap:9px;flex-wrap:wrap;align-items:center;}
.pp-ghost{display:flex;align-items:center;gap:7px;background:var(--white);border:1.5px solid var(--bdr2);border-radius:var(--r-sm);padding:9px 16px;font-size:.75rem;font-weight:600;color:var(--ink2);box-shadow:var(--s1);transition:all .22s;}
.pp-ghost:hover{border-color:var(--blue);color:var(--blue);background:var(--blue-xl);transform:translateY(-1px);box-shadow:var(--s2);}
.pp-prime{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,var(--blue),var(--blue-d));color:#fff;border:none;border-radius:var(--r-sm);padding:9px 20px;font-size:.78rem;font-weight:700;box-shadow:var(--sb);transition:all .22s cubic-bezier(.22,.68,0,1.2);position:relative;overflow:hidden;}
.pp-prime::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.16),transparent 55%);}
.pp-prime:hover{transform:translateY(-2px)scale(1.025);box-shadow:0 10px 36px rgba(61,90,241,.42);}
.pp-prime>*{position:relative;z-index:1;}
.pp-plus-ic{width:20px;height:20px;border-radius:5px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;}

/* KPI 3+3 */
.pp-kpi{display:grid;grid-template-columns:repeat(6,1fr);gap:15px;margin-bottom:22px;width:100%;}
.pp-kc{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bdr);box-shadow:var(--s2);position:relative;overflow:hidden;transition:transform .32s cubic-bezier(.22,.68,0,1.2),box-shadow .32s;animation:pp-up .56s cubic-bezier(.22,.68,0,1.2) both;cursor:default;}
.pp-kc:hover{transform:translateY(-6px)scale(1.018);box-shadow:var(--s4);}
.pp-kc:hover .pp-kc-orb{opacity:.2;transform:scale(1.4)translateY(-5px);}
.pp-kc:hover .pp-kc-ico{animation:pp-ico .5s ease;}
.pp-kc-band{height:4px;border-radius:var(--r-lg) var(--r-lg) 0 0;}
.pp-kc-orb{position:absolute;width:110px;height:110px;border-radius:50%;right:-28px;bottom:-28px;background:radial-gradient(circle,var(--kcc,#3d5af1) 0%,transparent 70%);opacity:.08;pointer-events:none;transition:opacity .3s,transform .35s;animation:pp-orb 8s ease-in-out infinite;}
.pp-kc-body{padding:17px 17px 18px;}
.pp-kc-hd{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:13px;}
.pp-kc-ico{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.pp-kc-ico svg{width:21px;height:21px;}
.pp-badge{font-size:.61rem;font-weight:700;padding:3px 8px;border-radius:20px;display:flex;align-items:center;gap:3px;animation:pp-bdg .45s ease both;}
.cu {background:var(--green-l);color:var(--green-d);}
.cw {background:var(--amber-l);color:var(--amber-d);}
.cd {background:var(--red-l);  color:var(--red-d);}
.cn {background:var(--blue-l); color:var(--blue);}
.ci {background:var(--teal-l); color:var(--teal);}
.cv {background:var(--purple-l);color:var(--purple);}
.pp-kc-val{font-size:1.9rem;font-weight:900;letter-spacing:-.05em;color:var(--ink);line-height:1;margin-bottom:4px;animation:pp-cnt .65s cubic-bezier(.22,.68,0,1.2) both;}
.pp-kc-lbl{font-size:.68rem;font-weight:600;color:var(--ink3);margin-bottom:11px;}
.pp-kc-bar{height:3px;background:var(--bdr);border-radius:99px;overflow:hidden;}
.pp-kc-fill{height:100%;border-radius:99px;transform:scaleX(0);transform-origin:left;transition:transform 1.4s cubic-bezier(.22,.68,0,1.2);}
.pp-kc-fill.on{transform:scaleX(1);}
.pp-kc-ft{display:flex;justify-content:space-between;margin-top:9px;}
.pp-kc-ft-l{font-size:.6rem;color:var(--ink4);}
.pp-kc-ft-r{font-size:.66rem;font-weight:700;color:var(--ink2);}

/* WORKFLOW */
.pp-wf{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bdr);box-shadow:var(--s2);padding:19px 21px;margin-bottom:22px;animation:pp-up .6s cubic-bezier(.22,.68,0,1.2) .05s both;}
.pp-ttl{font-size:.87rem;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:8px;margin-bottom:16px;}
.pp-ttl::before{content:'';display:inline-block;width:4px;height:16px;background:linear-gradient(180deg,var(--blue),var(--purple));border-radius:4px;}
.pp-wf-scrl{overflow-x:auto;padding-bottom:5px;}
.pp-wf-scrl::-webkit-scrollbar{height:3px;}
.pp-wf-scrl::-webkit-scrollbar-track{background:var(--surf);}
.pp-wf-scrl::-webkit-scrollbar-thumb{background:var(--bdr2);border-radius:3px;}
.pp-wf-tr{display:flex;min-width:max-content;padding:3px 0 8px;}
.pp-wf-st{display:flex;flex-direction:column;align-items:center;width:104px;position:relative;padding-top:3px;}
.pp-wf-st:not(:last-child)::after{content:'';position:absolute;top:24px;left:calc(50% + 24px);right:0;height:2px;background:linear-gradient(90deg,var(--wfc) 0%,rgba(200,210,235,.35) 100%);z-index:0;}
.pp-wf-ci{width:48px;height:48px;border-radius:50%;background:var(--wfbg);border:2.5px solid var(--wfc);display:flex;align-items:center;justify-content:center;position:relative;z-index:1;box-shadow:0 3px 11px rgba(13,20,38,.1);transition:all .28s cubic-bezier(.22,.68,0,1.2);}
.pp-wf-st:hover .pp-wf-ci{transform:scale(1.17)translateY(-3px);box-shadow:0 7px 20px rgba(13,20,38,.14);}
.pp-wf-ci svg{width:21px;height:21px;}
.pp-wf-nm{font-size:.58rem;font-weight:700;color:var(--ink2);text-align:center;margin-top:7px;line-height:1.35;padding:0 3px;}
.pp-wf-n{font-size:.74rem;font-weight:900;color:var(--wfc);text-align:center;margin-top:2px;}
.pp-wf-s{font-size:.55rem;font-weight:500;color:var(--ink3);text-align:center;}

/* ANALYTICS GRID */
.pp-ana{display:grid;grid-template-columns:1fr 1.55fr 1fr;gap:17px;margin-bottom:22px;width:100%;min-width:0;}
.pp-pnl{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bdr);box-shadow:var(--s2);padding:20px 21px;min-width:0;overflow:hidden;animation:pp-up .68s cubic-bezier(.22,.68,0,1.2) .07s both;transition:box-shadow .3s;}
.pp-pnl:hover{box-shadow:var(--s3);}
.pp-pnl-t{font-size:.85rem;font-weight:700;color:var(--ink);margin-bottom:3px;}
.pp-pnl-s{font-size:.66rem;color:var(--ink3);margin-bottom:15px;}

/* DONUT */
.dnt-wrap{display:flex;flex-direction:column;gap:13px;align-items:center;}
.dnt-pos{position:relative;width:158px;height:158px;flex-shrink:0;}
.dnt-arc{fill:none;cursor:pointer;transition:stroke-width .22s,stroke-dasharray 1.2s cubic-bezier(.22,.68,0,1.2);}
.dnt-arc:hover{filter:brightness(.8)drop-shadow(0 3px 9px rgba(0,0,0,.22));}
.dnt-ctr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.dnt-v{font-size:1.55rem;font-weight:900;letter-spacing:-.05em;color:var(--ink);}
.dnt-l{font-size:.59rem;font-weight:500;color:var(--ink3);}
.dnt-leg{display:grid;grid-template-columns:1fr 1fr;gap:7px;width:100%;}
.dlt{display:flex;align-items:center;gap:7px;padding:7px 9px;background:var(--surf);border-radius:9px;border:1.5px solid transparent;cursor:pointer;transition:all .22s;}
.dlt:hover,.dlt.hl{background:var(--white);box-shadow:var(--s2);transform:translateX(2px);border-color:var(--dc);}
.dlt-bar{width:4px;height:26px;border-radius:4px;flex-shrink:0;}
.dlt-l{font-size:.62rem;font-weight:600;color:var(--ink3);}
.dlt-v{font-size:.84rem;font-weight:800;color:var(--ink);}
.dlt-p{font-size:.58rem;font-weight:600;margin-top:1px;}

/* MACHINE CARDS */
.mach-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.mach-card{background:var(--surf);border-radius:13px;border:1.5px solid var(--bdr);padding:13px;position:relative;overflow:hidden;transition:all .28s cubic-bezier(.22,.68,0,1.2);cursor:default;}
.mach-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--mcg);border-radius:13px 13px 0 0;transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.22,.68,0,1.2);}
.mach-card:hover{background:var(--white);box-shadow:var(--s3);transform:translateY(-4px);}
.mach-card:hover::before{transform:scaleX(1);}
.mach-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;}
.mach-ic{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:var(--mcbg);}
.mach-ic svg{width:15px;height:15px;}
.mach-sch{font-size:.57rem;font-weight:700;padding:2px 7px;border-radius:20px;}
.mach-nm{font-size:.7rem;font-weight:700;color:var(--ink);margin-bottom:1px;}
.mach-ty{font-size:.58rem;color:var(--ink3);margin-bottom:8px;}
.gauge-row{display:flex;align-items:center;gap:8px;}
.gauge-svg{position:relative;width:56px;height:56px;flex-shrink:0;}
.gauge-svg svg{transform:rotate(-90deg);}
.g-track{fill:none;stroke:var(--bdr);stroke-width:5;stroke-linecap:round;}
.g-fill{fill:none;stroke-width:5;stroke-linecap:round;stroke-dasharray:138.23;stroke-dashoffset:138.23;transition:stroke-dashoffset 1.4s cubic-bezier(.22,.68,0,1.2);}
.gauge-lbl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;}
.g-pct{font-size:.62rem;font-weight:900;color:var(--ink);line-height:1;}
.g-txt{font-size:.42rem;color:var(--ink3);font-weight:500;}
.mach-bc{flex:1;min-width:0;}
.mach-bh{display:flex;justify-content:space-between;font-size:.57rem;font-weight:600;color:var(--ink3);margin-bottom:4px;}
.mach-bt{height:6px;background:var(--bdr);border-radius:99px;overflow:hidden;margin-bottom:4px;}
.mach-bf{height:100%;border-radius:99px;background:var(--mcg);transition:width 1.4s cubic-bezier(.22,.68,0,1.2);}
.mach-bft{display:flex;justify-content:space-between;font-size:.54rem;color:var(--ink4);}

/* MATERIALS */
.mat-list{display:flex;flex-direction:column;gap:8px;}
.mat-item{background:var(--surf);border-radius:11px;border:1.5px solid var(--bdr);padding:11px 12px;transition:all .25s cubic-bezier(.22,.68,0,1.2);}
.mat-item:hover{background:var(--white);box-shadow:var(--s3);transform:translateY(-3px);}
.mat-r1{display:flex;align-items:flex-start;justify-content:space-between;gap:7px;margin-bottom:7px;}
.mat-ic{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.mat-ic svg{width:14px;height:14px;}
.mat-inf{flex:1;min-width:0;}
.mat-nm{font-size:.71rem;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mat-sp{font-size:.59rem;color:var(--ink3);margin-top:1px;}
.mat-chip{font-size:.6rem;font-weight:700;padding:2px 7px;border-radius:20px;white-space:nowrap;animation:pp-bdg .4s ease both;}
.mat-qty{display:flex;justify-content:space-between;font-size:.61rem;color:var(--ink3);margin-bottom:5px;}
.mat-qty span:last-child{font-weight:700;color:var(--ink2);}
.mat-pt{height:4px;background:var(--bdr);border-radius:99px;overflow:hidden;margin-bottom:6px;}
.mat-pf{height:100%;border-radius:99px;transition:width 1.3s cubic-bezier(.22,.68,0,1.2);}
.mat-af{display:flex;justify-content:flex-end;}
.mat-btn{font-size:.61rem;font-weight:700;padding:4px 10px;border-radius:7px;border:none;transition:all .2s;display:flex;align-items:center;gap:3px;}
.mb-r{background:var(--red-l);  color:var(--red-d);}  .mb-r:hover{background:var(--red);  color:#fff;}
.mb-w{background:var(--amber-l);color:var(--amber-d);}.mb-w:hover{background:var(--amber);color:#fff;}
.mb-g{background:var(--green-l);color:var(--green-d);cursor:default;}

/* TABLE */
.pp-tbl-card{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bdr);box-shadow:var(--s2);overflow:hidden;width:100%;animation:pp-up .72s cubic-bezier(.22,.68,0,1.2) .1s both;transition:box-shadow .3s;}
.pp-tbl-card:hover{box-shadow:var(--s3);}
.pp-tb{display:flex;align-items:center;justify-content:space-between;padding:16px 20px 12px;border-bottom:1px solid var(--bdr);gap:12px;flex-wrap:wrap;}
.pp-tb-t{font-size:.88rem;font-weight:700;color:var(--ink);}
.pp-tb-s{font-size:.66rem;color:var(--ink3);margin-top:2px;}
.pp-tabs{display:flex;gap:3px;background:var(--surf);border-radius:9px;padding:3px;border:1px solid var(--bdr);}
.pp-tab{padding:5px 12px;border:none;border-radius:7px;font-size:.7rem;font-weight:600;color:var(--ink3);background:transparent;transition:all .2s;}
.pp-tab.on{background:var(--white);color:var(--ink);box-shadow:var(--s1);}
.pp-tab:hover:not(.on){color:var(--ink2);}
.pp-tscr{overflow-x:auto;}
table.pp-t{width:100%;border-collapse:collapse;}
.pp-t thead th{padding:9px 12px;font-size:.61rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--ink4);text-align:left;background:var(--surf);border-bottom:1px solid var(--bdr);white-space:nowrap;}
.pp-t tbody tr{border-bottom:1px solid var(--bdr);transition:background .13s;animation:pp-row .38s ease both;}
.pp-t tbody tr:last-child{border-bottom:none;}
.pp-t tbody tr:hover{background:var(--surf);}
.pp-t td{padding:12px 12px;font-size:.76rem;color:var(--ink2);vertical-align:middle;white-space:nowrap;}
.t-wo{font-size:.7rem;font-weight:700;color:var(--ink);background:var(--blue-xl);border:1px solid var(--blue-l);border-radius:5px;padding:3px 7px;display:inline-block;}
.t-so{font-size:.63rem;color:var(--blue);font-weight:600;margin-top:2px;display:block;}
.t-pc{display:flex;align-items:center;gap:8px;}
.t-av{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:.58rem;font-weight:800;color:#fff;flex-shrink:0;}
.t-pn{font-size:.76rem;font-weight:600;color:var(--ink);}
.t-ps{font-size:.61rem;color:var(--ink3);}
.t-mc{font-size:.67rem;font-weight:600;background:var(--surf);border:1px solid var(--bdr);border-radius:5px;padding:3px 7px;display:inline-block;color:var(--ink2);}
.t-op{font-size:.72rem;font-weight:500;}
.t-dt{font-size:.68rem;color:var(--ink3);}
.t-late{color:var(--red);font-weight:600;}
.t-pg{min-width:78px;}
.t-pg-t{font-size:.62rem;font-weight:700;color:var(--ink2);margin-bottom:4px;}
.t-pg-tr{height:5px;background:var(--bdr);border-radius:99px;overflow:hidden;}
.t-pg-f{height:100%;border-radius:99px;transition:width 1.3s cubic-bezier(.22,.68,0,1.2);}
.t-pri{font-size:.61rem;font-weight:700;padding:3px 8px;border-radius:20px;display:inline-block;animation:pp-bdg .4s ease both;}
.px{background:linear-gradient(135deg,#3d0020,#6d0038);color:#ff8fab;}
.ph{background:var(--red-l);  color:var(--red-d);}
.pm{background:var(--amber-l);color:var(--amber-d);}
.pl{background:var(--green-l);color:var(--green-d);}
.sc{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:.66rem;font-weight:700;animation:pp-bdg .4s ease both;}
.sp{background:var(--blue-l);  color:var(--blue);}
.ss{background:var(--teal-l);  color:var(--teal);}
.sq{background:var(--purple-l);color:var(--purple);}
.sd{background:var(--green-l); color:var(--green-d);}
.sc-d{width:5px;height:5px;border-radius:50%;background:currentColor;animation:pp-pls 2s infinite;}
.sd .sc-d,.sq .sc-d{animation:none;}
.t-acs{display:flex;gap:1px;}
.t-ic{width:27px;height:27px;border-radius:7px;border:none;background:transparent;color:var(--ink4);display:flex;align-items:center;justify-content:center;transition:all .18s;position:relative;}
.t-ic:hover{background:var(--blue-l);color:var(--blue);transform:scale(1.12);}
.t-ic[data-t]:hover::after{content:attr(data-t);position:absolute;bottom:calc(100%+6px);left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;font-size:.56rem;font-weight:600;padding:3px 7px;border-radius:5px;white-space:nowrap;z-index:50;pointer-events:none;font-family:'Poppins',sans-serif;}

/* MOBILE */
.pp-mob{display:none;padding:10px;}
.pp-mc{background:var(--white);border:1px solid var(--bdr);border-radius:var(--r);padding:13px;margin-bottom:9px;box-shadow:var(--s1);transition:all .22s;animation:pp-up .4s ease both;}
.pp-mc:hover{box-shadow:var(--s3);transform:translateY(-2px);}
.pp-mc-band{height:3px;border-radius:3px;margin-bottom:11px;}
.pp-mc-r1{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:7px;}
.pp-mc-wo{font-size:.78rem;font-weight:800;color:var(--ink);}
.pp-mc-prod{font-size:.64rem;color:var(--blue);font-weight:600;margin-top:1px;}
.pp-mc-r2{display:flex;justify-content:space-between;font-size:.69rem;color:var(--ink3);margin-bottom:7px;}
.pp-mc-acts{display:flex;gap:5px;border-top:1px solid var(--bdr);padding-top:9px;}
.pp-mc-act{flex:1;padding:6px;border-radius:7px;border:1.5px solid var(--bdr);background:var(--surf);font-size:.66rem;font-weight:600;color:var(--ink2);transition:all .18s;text-align:center;}
.pp-mc-act:hover{background:var(--blue-xl);border-color:var(--blue);color:var(--blue);}

/* PAGINATION */
.pp-pgr{display:flex;align-items:center;justify-content:space-between;padding:12px 20px;border-top:1px solid var(--bdr);flex-wrap:wrap;gap:8px;}
.pp-pi{font-size:.68rem;color:var(--ink3);}
.pp-pbs{display:flex;gap:3px;}
.pp-pb{min-width:26px;height:26px;border-radius:6px;border:1.5px solid var(--bdr);background:var(--surf);font-size:.7rem;font-weight:600;color:var(--ink2);transition:all .18s;display:flex;align-items:center;justify-content:center;padding:0 4px;}
.pp-pb:hover{background:var(--blue-xl);border-color:var(--blue);color:var(--blue);}
.pp-pb.on{background:var(--blue);border-color:var(--blue);color:#fff;box-shadow:var(--sb);}

/* MODAL */
.pp-ov{position:fixed;inset:0;background:rgba(13,20,38,.54);backdrop-filter:blur(8px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;animation:pp-ov .2s ease;}
.pp-modal{background:var(--white);border-radius:var(--r-lg);width:100%;max-width:580px;box-shadow:0 32px 80px rgba(0,0,0,.18);animation:pp-mod .32s cubic-bezier(.22,.68,0,1.2);border:1px solid var(--bdr);overflow:hidden;}
.pp-mhd{background:linear-gradient(135deg,var(--blue),var(--blue-d));padding:20px 24px;display:flex;align-items:flex-start;justify-content:space-between;}
.pp-mt{font-size:1rem;font-weight:800;color:#fff;}
.pp-ms{font-size:.68rem;color:rgba(255,255,255,.7);margin-top:3px;}
.pp-mx{width:27px;height:27px;border-radius:7px;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.15);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.88rem;transition:all .18s;}
.pp-mx:hover{background:rgba(255,255,255,.28);}
.pp-mb{padding:20px 24px;}
.pp-fg{display:grid;grid-template-columns:1fr 1fr;gap:11px;}
.pp-ff label{display:block;font-size:.67rem;font-weight:700;color:var(--ink2);margin-bottom:5px;}
.pp-ff input,.pp-ff select{width:100%;border:1.5px solid var(--bdr2);border-radius:var(--r-sm);padding:9px 11px;font-size:.76rem;font-weight:500;color:var(--ink);background:var(--surf);outline:none;transition:all .2s;}
.pp-ff input:focus,.pp-ff select:focus{border-color:var(--blue);background:var(--white);box-shadow:0 0 0 3px rgba(61,90,241,.1);}
.pp-ff-f{grid-column:1/-1;}
.pp-mft{display:flex;gap:10px;padding:0 24px 20px;}
.pp-mcan{flex:1;padding:10px;border:1.5px solid var(--bdr);border-radius:var(--r-sm);background:var(--surf);font-size:.77rem;font-weight:600;color:var(--ink2);transition:all .2s;}
.pp-mcan:hover{border-color:var(--ink3);color:var(--ink);}
.pp-msav{flex:2;padding:10px;border:none;border-radius:var(--r-sm);background:linear-gradient(135deg,var(--blue),var(--blue-d));color:#fff;font-size:.77rem;font-weight:700;box-shadow:var(--sb);transition:all .22s;}
.pp-msav:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(61,90,241,.42);}

/* RESPONSIVE */
@media(max-width:1280px){.pp-root{padding:20px 18px 40px;}.pp-ana{grid-template-columns:1fr 1.4fr 1fr;gap:14px;}}
@media(max-width:1060px){.pp-ana{grid-template-columns:1fr 1fr;gap:14px;}.pp-ana .pp-pnl:last-child{grid-column:1/-1;}}
@media(max-width:860px){.pp-root{padding:16px 14px 36px;}.pp-h1{font-size:1.5rem;}.pp-kpi{grid-template-columns:repeat(2,1fr);gap:11px;}.pp-ana{grid-template-columns:1fr;}.pp-ana .pp-pnl:last-child{grid-column:auto;}.mach-grid{grid-template-columns:1fr 1fr;}.pp-fg{grid-template-columns:1fr;}}
@media(max-width:620px){.pp-root{padding:14px 11px 30px;}.pp-h1{font-size:1.3rem;}.pp-kpi{grid-template-columns:repeat(2,1fr);gap:8px;}.pp-acts{width:100%;}.pp-prime,.pp-ghost{width:100%;justify-content:center;}.pp-tscr{display:none;}.pp-mob{display:block;}.pp-tb{flex-direction:column;align-items:flex-start;}.pp-tabs{width:100%;overflow-x:auto;}.pp-tab{font-size:.66rem;padding:4px 9px;}.mach-grid{grid-template-columns:1fr;}.dnt-leg{grid-template-columns:1fr 1fr;}}
@media(max-width:400px){.pp-kpi{grid-template-columns:1fr 1fr;}.pp-kc-val{font-size:1.65rem;}}
`;

/* ═══ SVG ICON LIBRARY ═══ */
const Ic = {
  orders: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  cal: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  clk: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  chk: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  trk: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  wrn: (c, s = 21) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  exp: (c, s = 13) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  pls: (c, s = 12) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.8"
      strokeLinecap="round"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  eye: (c, s = 12) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  edt: (c, s = 12) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  ),
  ref: (c, s = 12) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
  ),
  dl: (c, s = 12) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  cpu: (c, s = 15) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  ),
  box: (c, s = 14) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    </svg>
  ),
  crt: (c, s = 11) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  // workflow
  cb: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  ),
  srh: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  arc: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <polyline points="21 8 21 21 3 21 3 8" />
      <rect x="1" y="3" width="22" height="5" rx="1" />
    </svg>
  ),
  sho: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  shd: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  inb: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  ),
  usr: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  tol: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  gr: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  zp: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  ds2: (c, s = 20) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 24 24"
      fill="none"
      stroke={c}
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
};
const WF_ICS = [
  Ic.cb,
  Ic.srh,
  Ic.arc,
  Ic.sho,
  Ic.shd,
  Ic.inb,
  Ic.usr,
  Ic.tol,
  Ic.gr,
  Ic.zp,
  Ic.chk,
  Ic.ds2,
];
const KPI_ICS = [Ic.orders, Ic.cal, Ic.clk, Ic.chk, Ic.trk, Ic.wrn];

/* ═══ DATA ═══ */
const KPI = [
  {
    lbl: "Total Orders",
    val: 18,
    badge: "Active",
    bt: "cn",
    band: "linear-gradient(135deg,#3d5af1,#8b5cf6)",
    bg: "#eaedfe",
    clr: "#3d5af1",
    pct: 0.72,
    sub: "All work orders",
    dl: "0ms",
  },
  {
    lbl: "Scheduled",
    val: 6,
    badge: "Planned",
    bt: "ci",
    band: "linear-gradient(135deg,#00b4d8,#00c896)",
    bg: "#e0f7fd",
    clr: "#00b4d8",
    pct: 0.33,
    sub: "Ready to start",
    dl: "55ms",
  },
  {
    lbl: "In Progress",
    val: 5,
    badge: "Live",
    bt: "cu",
    band: "linear-gradient(135deg,#00c896,#00b4d8)",
    bg: "#e0faf4",
    clr: "#00c896",
    pct: 0.28,
    sub: "Actively running",
    dl: "110ms",
  },
  {
    lbl: "Quality Check",
    val: 3,
    badge: "Review",
    bt: "cv",
    band: "linear-gradient(135deg,#8b5cf6,#3d5af1)",
    bg: "#f3effe",
    clr: "#8b5cf6",
    pct: 0.17,
    sub: "Under QC review",
    dl: "165ms",
  },
  {
    lbl: "Ready to Dispatch",
    val: 4,
    badge: "Ready",
    bt: "cw",
    band: "linear-gradient(135deg,#f59e0b,#f0415a)",
    bg: "#fef3c7",
    clr: "#f59e0b",
    pct: 0.22,
    sub: "Awaiting pickup",
    dl: "220ms",
  },
  {
    lbl: "Material Shortage",
    val: 2,
    badge: "Alert!",
    bt: "cd",
    band: "linear-gradient(135deg,#f0415a,#ff6b35)",
    bg: "#ffeaee",
    clr: "#f0415a",
    pct: 0.11,
    sub: "Needs restocking",
    dl: "275ms",
  },
];
const WF = [
  {
    nm: "Sales Order",
    cnt: 5,
    sub: "5 received",
    clr: "#3d5af1",
    bg: "#eaedfe",
  },
  {
    nm: "BOM Review",
    cnt: 5,
    sub: "5 reviewed",
    clr: "#00b4d8",
    bg: "#e0f7fd",
  },
  {
    nm: "Stock Check",
    cnt: 2,
    sub: "2 shortage",
    clr: "#f0415a",
    bg: "#ffeaee",
  },
  {
    nm: "Purchase Request",
    cnt: 3,
    sub: "3 raised",
    clr: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    nm: "PR Approval",
    cnt: 2,
    sub: "2 approved",
    clr: "#8b5cf6",
    bg: "#f3effe",
  },
  {
    nm: "Material Rcvd",
    cnt: 1,
    sub: "1 received",
    clr: "#00c896",
    bg: "#e0faf4",
  },
  {
    nm: "Supervisor",
    cnt: 4,
    sub: "4 assigned",
    clr: "#00b4d8",
    bg: "#e0f7fd",
  },
  { nm: "Work Order", cnt: 6, sub: "6 created", clr: "#3d5af1", bg: "#eaedfe" },
  { nm: "Scheduling", cnt: 6, sub: "6 sched.", clr: "#8b5cf6", bg: "#f3effe" },
  { nm: "Execution", cnt: 5, sub: "5 active", clr: "#00c896", bg: "#e0faf4" },
  {
    nm: "Quality Check",
    cnt: 3,
    sub: "3 in QC",
    clr: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    nm: "Dispatch Ready",
    cnt: 4,
    sub: "4 ready",
    clr: "#f0415a",
    bg: "#ffeaee",
  },
];
const DONUT = [
  { lbl: "Scheduled", val: 6, clr: "#00b4d8" },
  { lbl: "In Progress", val: 5, clr: "#00c896" },
  { lbl: "Quality Check", val: 3, clr: "#8b5cf6" },
  { lbl: "Dispatch", val: 4, clr: "#f59e0b" },
];
const MACH = [
  {
    nm: "Dev Station 1",
    tp: "Software Dev",
    pct: 75,
    clr: "#3d5af1",
    g: "linear-gradient(90deg,#3d5af1,#8b5cf6)",
    bg: "#eaedfe",
    sts: "Active",
    sc: "cn",
    ops: 3,
    jobs: 4,
  },
  {
    nm: "Dev Station 2",
    tp: "Web & Mobile",
    pct: 90,
    clr: "#f0415a",
    g: "linear-gradient(90deg,#f0415a,#ff6b35)",
    bg: "#ffeaee",
    sts: "Critical",
    sc: "cd",
    ops: 2,
    jobs: 5,
  },
  {
    nm: "Dev Station 3",
    tp: "Backend API",
    pct: 55,
    clr: "#00c896",
    g: "linear-gradient(90deg,#00c896,#00b4d8)",
    bg: "#e0faf4",
    sts: "Active",
    sc: "cu",
    ops: 2,
    jobs: 3,
  },
  {
    nm: "Dev Station 4",
    tp: "QA Testing",
    pct: 40,
    clr: "#f59e0b",
    g: "linear-gradient(90deg,#f59e0b,#ff6b35)",
    bg: "#fef3c7",
    sts: "Idle",
    sc: "cw",
    ops: 1,
    jobs: 2,
  },
  {
    nm: "Conf Room A",
    tp: "Project Mgmt",
    pct: 65,
    clr: "#8b5cf6",
    g: "linear-gradient(90deg,#8b5cf6,#3d5af1)",
    bg: "#f3effe",
    sts: "Active",
    sc: "cv",
    ops: 4,
    jobs: 3,
  },
  {
    nm: "Conf Room B",
    tp: "Client Review",
    pct: 88,
    clr: "#00b4d8",
    g: "linear-gradient(90deg,#00b4d8,#3d5af1)",
    bg: "#e0f7fd",
    sts: "Busy",
    sc: "ci",
    ops: 2,
    jobs: 4,
  },
];
const MATS = [
  {
    nm: "Steel Sheets",
    sp: "Grade 304",
    req: 500,
    avail: 120,
    unit: "kg",
    sts: "Shortage",
    sc: "cd",
    ic: "#f0415a",
    ibg: "#ffeaee",
  },
  {
    nm: "Copper Wire",
    sp: "2.5mm AWG",
    req: 200,
    avail: 85,
    unit: "m",
    sts: "Low Stock",
    sc: "cw",
    ic: "#f59e0b",
    ibg: "#fef3c7",
  },
  {
    nm: "Aluminium Rods",
    sp: "6061-T6",
    req: 300,
    avail: 420,
    unit: "kg",
    sts: "OK",
    sc: "cu",
    ic: "#00c896",
    ibg: "#e0faf4",
  },
  {
    nm: "PCB Components",
    sp: "SMD Series",
    req: 150,
    avail: 340,
    unit: "pcs",
    sts: "OK",
    sc: "cu",
    ic: "#00c896",
    ibg: "#e0faf4",
  },
];
const ORDERS = [
  {
    wo: "WO-001",
    so: "SO-001",
    prod: "ERP Software Setup",
    sub: "IT Services",
    qty: "1 Unit",
    st: "22 Feb",
    due: "15 Mar",
    mach: "Dev Stn 1",
    op: "Ravi K.",
    prog: 45,
    pri: "High",
    sts: "In Progress",
    late: false,
    clr: "#3d5af1",
  },
  {
    wo: "WO-002",
    so: "SO-002",
    prod: "Website Development",
    sub: "Web & Design",
    qty: "1 Proj",
    st: "01 Mar",
    due: "20 Mar",
    mach: "Dev Stn 2",
    op: "Priya S.",
    prog: 95,
    pri: "Critical",
    sts: "Quality Check",
    late: false,
    clr: "#8b5cf6",
  },
  {
    wo: "WO-003",
    so: "SO-003",
    prod: "HR Portal Implementation",
    sub: "HR Module",
    qty: "1 Module",
    st: "05 Mar",
    due: "30 Mar",
    mach: "Dev Stn 3",
    op: "Anil M.",
    prog: 20,
    pri: "Medium",
    sts: "In Progress",
    late: false,
    clr: "#00c896",
  },
  {
    wo: "WO-004",
    so: "SO-004",
    prod: "Mobile App Development",
    sub: "Mobile",
    qty: "2 Apps",
    st: "10 Mar",
    due: "10 Apr",
    mach: "Dev Stn 4",
    op: "Sunita R.",
    prog: 10,
    pri: "Low",
    sts: "Scheduled",
    late: false,
    clr: "#00b4d8",
  },
  {
    wo: "WO-005",
    so: "SO-005",
    prod: "Database Migration",
    sub: "Infrastructure",
    qty: "1 DB",
    st: "01 Feb",
    due: "28 Feb",
    mach: "Conf Rm A",
    op: "Karan T.",
    prog: 60,
    pri: "High",
    sts: "In Progress",
    late: true,
    clr: "#f59e0b",
  },
  {
    wo: "WO-006",
    so: "SO-006",
    prod: "API Integration Suite",
    sub: "Backend",
    qty: "5 APIs",
    st: "15 Mar",
    due: "05 Apr",
    mach: "Conf Rm B",
    op: "Meera V.",
    prog: 78,
    pri: "Medium",
    sts: "Quality Check",
    late: false,
    clr: "#f0415a",
  },
  {
    wo: "WO-007",
    so: "SO-007",
    prod: "Cloud Infra Deployment",
    sub: "DevOps",
    qty: "1 Env",
    st: "18 Mar",
    due: "31 Mar",
    mach: "Dev Stn 1",
    op: "Aman B.",
    prog: 100,
    pri: "High",
    sts: "Dispatch Ready",
    late: false,
    clr: "#00c896",
  },
  {
    wo: "WO-008",
    so: "SO-008",
    prod: "Security Audit & Patch",
    sub: "Security",
    qty: "3 Systems",
    st: "20 Mar",
    due: "28 Mar",
    mach: "Dev Stn 2",
    op: "Neha P.",
    prog: 5,
    pri: "Critical",
    sts: "Scheduled",
    late: false,
    clr: "#f0415a",
  },
];
const SCLS = {
  "In Progress": "sp",
  Scheduled: "ss",
  "Quality Check": "sq",
  "Dispatch Ready": "sd",
  "On Hold": "sc",
};
const PCLS = { High: "ph", Medium: "pm", Low: "pl", Critical: "px" };
const AVC = [
  "#3d5af1",
  "#00c896",
  "#f59e0b",
  "#f0415a",
  "#8b5cf6",
  "#00b4d8",
  "#0d1426",
  "#ff6b35",
];
const avc = (n) => AVC[n.charCodeAt(0) % AVC.length];
const pg = (p) =>
  p >= 90
    ? "linear-gradient(90deg,#00c896,#00a87e)"
    : p >= 60
      ? "linear-gradient(90deg,#3d5af1,#8b5cf6)"
      : p >= 30
        ? "linear-gradient(90deg,#f59e0b,#ff6b35)"
        : "linear-gradient(90deg,#f0415a,#d42d47)";
const CIRC = 2 * Math.PI * 22; // r=22 → 138.23

export default function ProductionDashboard() {
  const [rdy, setRdy] = useState(false);
  const [gOn, setGOn] = useState(false);
  const [dOn, setDOn] = useState(false);
  const [tab, setTab] = useState("All");
  const [mod, setMod] = useState(false);
  const [pg2, setPg2] = useState(1);
  const [hD, setHD] = useState(null);

  useEffect(() => {
    const t1 = setTimeout(() => setRdy(true), 120);
    const t2 = setTimeout(() => setGOn(true), 640);
    const t3 = setTimeout(() => setDOn(true), 840);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const rows = ORDERS.filter(
    (o) =>
      tab === "All" ||
      (tab === "In Progress" && o.sts === "In Progress") ||
      (tab === "Scheduled" && o.sts === "Scheduled") ||
      (tab === "QC" && o.sts === "Quality Check") ||
      (tab === "Dispatched" && o.sts === "Dispatch Ready"),
  );

  const tot = DONUT.reduce((s, d) => s + d.val, 0);
  let ao = 0;
  const arcs = DONUT.map((d) => {
    const c = 2 * Math.PI * 65,
      dash = (d.val / tot) * c,
      gap = c - dash,
      rot = (ao / tot) * 360;
    ao += d.val;
    return { ...d, c, dash, gap, rot };
  });

  return (
    <>
      <style>{CSS}</style>
      <div className="pp-root">
        {/* HEADER */}
        <div className="pp-hdr">
          <div>
            <div className="pp-eyebrow">
              <span className="pp-live" />
              ERP · Production Module · Live
            </div>
            <h1 className="pp-h1">
              Production Planning
            </h1>
            <p className="pp-sub">
              Real-time scheduling, work orders and production analytics
            </p>
          </div>
          <div className="pp-acts">
            <button className="pp-ghost">
              {Ic.exp("currentColor")} Export Report
            </button>
            <button className="pp-prime" onClick={() => setMod(true)}>
              <span className="pp-plus-ic">{Ic.pls("#fff")}</span>
              <span>New Work Order</span>
            </button>
          </div>
        </div>

        {/* KPI 3+3 */}
        <div className="pp-kpi">
          {KPI.map((k, i) => (
            <div
              key={i}
              className="pp-kc"
              style={{ "--kcc": k.clr, animationDelay: k.dl }}
            >
              <div className="pp-kc-band" style={{ background: k.band }} />
              <div
                className="pp-kc-orb"
                style={{ animationDelay: `${i * 1.1}s` }}
              />
              <div className="pp-kc-body">
                <div className="pp-kc-hd">
                  <div className="pp-kc-ico" style={{ background: k.bg }}>
                    {KPI_ICS[i]?.(k.clr)}
                  </div>
                  <span
                    className={`pp-badge ${k.bt}`}
                    style={{ animationDelay: `${0.15 + i * 0.06}s` }}
                  >
                    {k.bt === "cu"
                      ? "↑"
                      : k.bt === "cd"
                        ? "↓"
                        : k.bt === "cw"
                          ? "~"
                          : "•"}{" "}
                    {k.badge}
                  </span>
                </div>
                <div className="pp-kc-val" style={{ animationDelay: k.dl }}>
                  {k.val}
                </div>
                <div className="pp-kc-lbl">{k.lbl}</div>
                <div className="pp-kc-bar">
                  <div
                    className={`pp-kc-fill${rdy ? " on" : ""}`}
                    style={{
                      width: `${k.pct * 100}%`,
                      background: k.band,
                      transitionDelay: `${0.4 + i * 0.09}s`,
                    }}
                  />
                </div>
                <div className="pp-kc-ft">
                  <span className="pp-kc-ft-l">{k.sub}</span>
                  <span className="pp-kc-ft-r" style={{ color: k.clr }}>
                    {Math.round(k.pct * 100)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* WORKFLOW */}
        <div className="pp-wf">
          <div className="pp-ttl">
            Production Pipeline Workflow
            <span
              style={{
                fontWeight: 400,
                color: "var(--ink3)",
                fontSize: ".66rem",
                marginLeft: "auto",
              }}
            >
              12 stages
            </span>
          </div>
          <div className="pp-wf-scrl">
            <div className="pp-wf-tr">
              {WF.map((s, i) => (
                <div
                  key={i}
                  className="pp-wf-st"
                  style={{ "--wfc": s.clr, "--wfbg": s.bg }}
                >
                  <div className="pp-wf-ci">{WF_ICS[i]?.(s.clr, 20)}</div>
                  <div className="pp-wf-nm">{s.nm}</div>
                  <div className="pp-wf-n">{s.cnt}</div>
                  <div className="pp-wf-s">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ANALYTICS */}
        <div className="pp-ttl" style={{ marginBottom: 14 }}>
          Analytics &amp; Insights
        </div>
        <div className="pp-ana">
          {/* Donut */}
          <div className="pp-pnl">
            <div className="pp-pnl-t">Order Distribution</div>
            <div className="pp-pnl-s">Live status breakdown</div>
            <div className="dnt-wrap">
              <div className="dnt-pos">
                <svg viewBox="0 0 170 170" width="158" height="158">
                  {arcs.map((a, i) => (
                    <circle
                      key={i}
                      className="dnt-arc"
                      cx="85"
                      cy="85"
                      r="65"
                      stroke={a.clr}
                      strokeWidth={hD === i ? 21 : 15}
                      strokeDasharray={dOn ? `${a.dash} ${a.gap}` : `0 ${a.c}`}
                      strokeLinecap="butt"
                      style={{
                        transform: `rotate(${a.rot - 90}deg)`,
                        transformOrigin: "85px 85px",
                        transitionDelay: `${i * 180}ms`,
                      }}
                      onMouseEnter={() => setHD(i)}
                      onMouseLeave={() => setHD(null)}
                    />
                  ))}
                  <circle cx="85" cy="85" r="50" fill="white" />
                </svg>
                <div className="dnt-ctr">
                  <div className="dnt-v">{tot}</div>
                  <div className="dnt-l">orders</div>
                </div>
              </div>
              <div className="dnt-leg">
                {DONUT.map((d, i) => (
                  <div
                    key={i}
                    className={`dlt${hD === i ? " hl" : ""}`}
                    style={{ "--dc": d.clr }}
                    onMouseEnter={() => setHD(i)}
                    onMouseLeave={() => setHD(null)}
                  >
                    <div className="dlt-bar" style={{ background: d.clr }} />
                    <div>
                      <div className="dlt-l">{d.lbl}</div>
                      <div className="dlt-v">{d.val}</div>
                      <div className="dlt-p" style={{ color: d.clr }}>
                        {Math.round((d.val / tot) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Machine Gauges */}
          <div className="pp-pnl">
            <div className="pp-pnl-t">Machine Utilization</div>
            <div className="pp-pnl-s">
              Real-time resource usage — all workstations
            </div>
            <div className="mach-grid">
              {MACH.map((m, i) => {
                const off = CIRC - (m.pct / 100) * CIRC;
                return (
                  <div
                    key={i}
                    className="mach-card"
                    style={{ "--mcg": m.g, "--mcbg": m.bg, "--mcc": m.clr }}
                  >
                    <div className="mach-top">
                      <div className="mach-ic">{Ic.cpu(m.clr, 15)}</div>
                      <span className={`mach-sch pp-badge ${m.sc}`}>
                        {m.sts}
                      </span>
                    </div>
                    <div className="mach-nm">{m.nm}</div>
                    <div className="mach-ty">{m.tp}</div>
                    <div className="gauge-row">
                      <div className="gauge-svg">
                        <svg width="56" height="56" viewBox="0 0 56 56">
                          <circle className="g-track" cx="28" cy="28" r="22" />
                          <circle
                            className="g-fill"
                            cx="28"
                            cy="28"
                            r="22"
                            stroke={m.clr}
                            style={{
                              strokeDasharray: CIRC,
                              strokeDashoffset: gOn ? off : CIRC,
                              transition: `stroke-dashoffset 1.4s cubic-bezier(.22,.68,0,1.2) ${i * 110}ms`,
                              transformOrigin: "28px 28px",
                              transform: "rotate(-90deg)",
                            }}
                          />
                        </svg>
                        <div className="gauge-lbl">
                          <span
                            className="g-pct"
                            style={{
                              color: m.pct >= 85 ? m.clr : "var(--ink)",
                            }}
                          >
                            {m.pct}
                          </span>
                          <span className="g-txt">%</span>
                        </div>
                      </div>
                      <div className="mach-bc">
                        <div className="mach-bh">
                          <span>Usage</span>
                          <span
                            style={{
                              color:
                                m.pct >= 85
                                  ? "var(--red)"
                                  : m.pct >= 70
                                    ? m.clr
                                    : "var(--green)",
                            }}
                          >
                            {m.pct}%
                          </span>
                        </div>
                        <div className="mach-bt">
                          <div
                            className="mach-bf"
                            style={{
                              width: gOn ? `${m.pct}%` : "0%",
                              transitionDelay: `${i * 110}ms`,
                            }}
                          />
                        </div>
                        <div className="mach-bft">
                          <span>{m.ops} operators</span>
                          <span>{m.jobs} jobs</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Materials */}
          <div className="pp-pnl">
            <div className="pp-pnl-t">Material Alerts</div>
            <div className="pp-pnl-s">Stock vs. production requirements</div>
            <div className="mat-list">
              {MATS.map((m, i) => {
                const pct = Math.min((m.avail / m.req) * 100, 100);
                const bc =
                  m.sts === "Shortage"
                    ? "var(--red)"
                    : m.sts === "Low Stock"
                      ? "var(--amber)"
                      : "var(--green)";
                return (
                  <div key={i} className="mat-item">
                    <div className="mat-r1">
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 7,
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        <div className="mat-ic" style={{ background: m.ibg }}>
                          {Ic.box(m.ic, 14)}
                        </div>
                        <div className="mat-inf">
                          <div className="mat-nm">{m.nm}</div>
                          <div className="mat-sp">{m.sp}</div>
                        </div>
                      </div>
                      <span
                        className={`mat-chip pp-badge ${m.sc}`}
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        {m.sts}
                      </span>
                    </div>
                    <div className="mat-qty">
                      <span>
                        Req: {m.req} {m.unit}
                      </span>
                      <span>
                        Avail: {m.avail} {m.unit}
                      </span>
                    </div>
                    <div className="mat-pt">
                      <div
                        className="mat-pf"
                        style={{
                          width: gOn ? `${pct}%` : "0%",
                          background: bc,
                          transitionDelay: `${i * 100}ms`,
                        }}
                      />
                    </div>
                    <div className="mat-af">
                      {m.sts === "Shortage" && (
                        <button className="mat-btn mb-r">
                          {Ic.crt("currentColor", 11)} Order
                        </button>
                      )}
                      {m.sts === "Low Stock" && (
                        <button className="mat-btn mb-w">
                          {Ic.crt("currentColor", 11)} Reorder
                        </button>
                      )}
                      {m.sts === "OK" && (
                        <button className="mat-btn mb-g">✓ OK</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="pp-ttl" style={{ marginBottom: 14 }}>
          Work Orders
        </div>
        <div className="pp-tbl-card">
          <div className="pp-tb">
            <div>
              <div className="pp-tb-t">Production Orders Overview</div>
              <div className="pp-tb-s">
                {rows.length} of {ORDERS.length} work orders
              </div>
            </div>
            <div className="pp-tabs">
              {["All", "In Progress", "Scheduled", "QC", "Dispatched"].map(
                (t) => (
                  <button
                    key={t}
                    className={`pp-tab${tab === t ? " on" : ""}`}
                    onClick={() => setTab(t)}
                  >
                    {t}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Desktop */}
          <div className="pp-tscr">
            <table className="pp-t">
              <thead>
                <tr>
                  <th>Work Order</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Start</th>
                  <th>Due</th>
                  <th>Machine</th>
                  <th>Operator</th>
                  <th>Progress</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o, i) => (
                  <tr key={i} style={{ animationDelay: `${i * 42}ms` }}>
                    <td>
                      <span className="t-wo">{o.wo}</span>
                      <span className="t-so">{o.so}</span>
                    </td>
                    <td>
                      <div className="t-pc">
                        <div
                          className="t-av"
                          style={{ background: avc(o.prod) }}
                        >
                          {o.prod
                            .split(" ")
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <div>
                          <div className="t-pn">{o.prod}</div>
                          <div className="t-ps">{o.sub}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: 700 }}>{o.qty}</td>
                    <td>
                      <span className="t-dt">{o.st}</span>
                    </td>
                    <td>
                      <span className={`t-dt${o.late ? " t-late" : ""}`}>
                        {o.late ? "⚠ " : ""}
                        {o.due}
                      </span>
                    </td>
                    <td>
                      <span className="t-mc">{o.mach}</span>
                    </td>
                    <td>
                      <span className="t-op">{o.op}</span>
                    </td>
                    <td>
                      <div className="t-pg">
                        <div className="t-pg-t">{o.prog}%</div>
                        <div className="t-pg-tr">
                          <div
                            className="t-pg-f"
                            style={{
                              width: rdy ? `${o.prog}%` : "0%",
                              background: pg(o.prog),
                              transitionDelay: `${0.3 + i * 0.06}s`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`t-pri ${PCLS[o.pri] || "pl"}`}
                        style={{ animationDelay: `${i * 42}ms` }}
                      >
                        {o.pri}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`sc ${SCLS[o.sts] || "ss"}`}
                        style={{ animationDelay: `${i * 42}ms` }}
                      >
                        <span className="sc-d" />
                        {o.sts}
                      </span>
                    </td>
                    <td>
                      <div className="t-acs">
                        <button className="t-ic" data-t="View">
                          {Ic.eye("currentColor", 12)}
                        </button>
                        <button className="t-ic" data-t="Edit">
                          {Ic.edt("currentColor", 12)}
                        </button>
                        <button className="t-ic" data-t="Update">
                          {Ic.ref("currentColor", 12)}
                        </button>
                        <button className="t-ic" data-t="Download">
                          {Ic.dl("currentColor", 12)}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile */}
          <div className="pp-mob">
            {rows.map((o, i) => (
              <div
                key={i}
                className="pp-mc"
                style={{ animationDelay: `${i * 45}ms` }}
              >
                <div
                  className="pp-mc-band"
                  style={{
                    background: `linear-gradient(90deg,${o.clr},${o.clr}66)`,
                  }}
                />
                <div className="pp-mc-r1">
                  <div>
                    <div className="pp-mc-wo">{o.wo}</div>
                    <div className="pp-mc-prod">{o.prod}</div>
                  </div>
                  <span className={`t-pri ${PCLS[o.pri] || "pl"}`}>
                    {o.pri}
                  </span>
                </div>
                <div className="pp-mc-r2">
                  <span>{o.mach}</span>
                  <span
                    className={`sc ${SCLS[o.sts] || "ss"}`}
                    style={{ fontSize: ".63rem" }}
                  >
                    <span className="sc-d" />
                    {o.sts}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: ".67rem",
                    color: "var(--ink3)",
                    marginBottom: 6,
                  }}
                >
                  <span>{o.op}</span>
                  <span className={o.late ? "t-late" : ""}>
                    {o.late ? "⚠ " : ""}
                    {o.due}
                  </span>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div
                    style={{
                      fontSize: ".62rem",
                      fontWeight: 700,
                      color: "var(--ink2)",
                      marginBottom: 4,
                    }}
                  >
                    {o.prog}% Complete
                  </div>
                  <div
                    style={{
                      height: 5,
                      background: "var(--bdr)",
                      borderRadius: 99,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: rdy ? `${o.prog}%` : "0%",
                        background: pg(o.prog),
                        borderRadius: 99,
                        transition: `width 1.3s cubic-bezier(.22,.68,0,1.2) ${0.3 + i * 0.06}s`,
                      }}
                    />
                  </div>
                </div>
                <div className="pp-mc-acts">
                  <button className="pp-mc-act">👁 View</button>
                  <button className="pp-mc-act">✏️ Edit</button>
                  <button className="pp-mc-act">🔄 Update</button>
                </div>
              </div>
            ))}
          </div>

          <div className="pp-pgr">
            <span className="pp-pi">
              Showing <strong>{rows.length}</strong> of{" "}
              <strong>{ORDERS.length}</strong> orders
            </span>
            <div className="pp-pbs">
              <button className="pp-pb">‹</button>
              {[1, 2, 3, "…", 5].map((p, i) => (
                <button
                  key={i}
                  className={`pp-pb${pg2 === p ? " on" : ""}`}
                  onClick={() => typeof p === "number" && setPg2(p)}
                >
                  {p}
                </button>
              ))}
              <button className="pp-pb">›</button>
            </div>
          </div>
        </div>

        {/* MODAL */}
        {mod && (
          <div className="pp-ov" onClick={() => setMod(false)}>
            <div className="pp-modal" onClick={(e) => e.stopPropagation()}>
              <div className="pp-mhd">
                <div>
                  <div className="pp-mt">Create New Work Order</div>
                  <div className="pp-ms">
                    Schedule a task and assign resources
                  </div>
                </div>
                <button className="pp-mx" onClick={() => setMod(false)}>
                  ✕
                </button>
              </div>
              <div className="pp-mb">
                <div className="pp-fg">
                  <div className="pp-ff">
                    <label>Work Order No.</label>
                    <input type="text" placeholder="WO-2026-009" />
                  </div>
                  <div className="pp-ff">
                    <label>Sales Order Ref.</label>
                    <input type="text" placeholder="SO-2026-009" />
                  </div>
                  <div className="pp-ff pp-ff-f">
                    <label>Product / Item</label>
                    <input type="text" placeholder="e.g. ERP Software Module" />
                  </div>
                  <div className="pp-ff">
                    <label>Quantity</label>
                    <input type="text" placeholder="e.g. 2 Units" />
                  </div>
                  <div className="pp-ff">
                    <label>Priority</label>
                    <select>
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div className="pp-ff">
                    <label>Start Date</label>
                    <input type="date" />
                  </div>
                  <div className="pp-ff">
                    <label>Due Date</label>
                    <input type="date" />
                  </div>
                  <div className="pp-ff">
                    <label>Machine / Station</label>
                    <select>
                      <option>Dev Station 1</option>
                      <option>Dev Station 2</option>
                      <option>Dev Station 3</option>
                      <option>Dev Station 4</option>
                      <option>Conf Room A</option>
                      <option>Conf Room B</option>
                    </select>
                  </div>
                  <div className="pp-ff">
                    <label>Operator</label>
                    <input type="text" placeholder="e.g. Ravi K." />
                  </div>
                  <div className="pp-ff">
                    <label>Status</label>
                    <select>
                      <option>Scheduled</option>
                      <option>In Progress</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="pp-mft">
                <button className="pp-mcan" onClick={() => setMod(false)}>
                  Cancel
                </button>
                <button className="pp-msav" onClick={() => setMod(false)}>
                  Create Work Order
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
