import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

const T = {
  purple:"#6C63FF", purpleLight:"#EEF0FF", purpleMid:"#C4BFFF",
  violet:"#8B5CF6", violetLight:"#F3EEFF",
  teal:"#0EA5E9",   tealLight:"#E0F5FF",
  green:"#10B981",  greenLight:"#D1FAE5",
  amber:"#F59E0B",  amberLight:"#FEF3C7",
  rose:"#F43F5E",   roseLight:"#FFE4E9",
  pink:"#EC4899",   pinkLight:"#FCE7F3",
  sky:"#38BDF8",    skyLight:"#E0F5FF",
  bg:"#F7F8FC", bgCard:"#FFFFFF",
  navy:"#1A1844", navyMid:"#2D2B6B",
  gray:"#64748B", grayLight:"#E2E8F0",
  grayXLight:"#F1F5F9", grayULight:"#F8FAFC",
  border:"rgba(100,116,139,0.11)",
};

const LEADS_DATA = [
  { id:"LD-0045", name:"Ravi Shankar",      company:"TCS",           product:"ERP Suite",    source:"Website",      status:"New",            exec:"Rahul Sharma", created:"01 Apr 2026", value:"₹1,20,000", phone:"+91 98765 43210", email:"ravi@tcs.com" },
  { id:"LD-0044", name:"Priya Mehta",       company:"Infosys",       product:"CRM",          source:"Reference",    status:"Assigned",        exec:"Priya Mehta",  created:"31 Mar 2026", value:"₹85,000",   phone:"+91 99001 23456", email:"priya@infosys.com" },
  { id:"LD-0043", name:"Amit Kumar",        company:"Wipro",         product:"HRM",          source:"Exhibition",   status:"Follow-up",       exec:"Amit Kumar",   created:"29 Mar 2026", value:"₹2,40,000", phone:"+91 97654 32109", email:"amit@wipro.com" },
  { id:"LD-0042", name:"Sneha Reddy",       company:"HCL Tech",      product:"Analytics",    source:"Cold Call",    status:"Quotation Sent",  exec:"Sneha Reddy",  created:"28 Mar 2026", value:"₹3,50,000", phone:"+91 98888 77766", email:"sneha@hcl.com" },
  { id:"LD-0041", name:"Vikram Nair",       company:"Tech Mahindra", product:"ERP Suite",    source:"Social Media", status:"Won",             exec:"Rahul Sharma", created:"25 Mar 2026", value:"₹5,20,000", phone:"+91 91234 56789", email:"vikram@techmahindra.com" },
  { id:"LD-0040", name:"Anita Joshi",       company:"Mphasis",       product:"Payroll",      source:"Website",      status:"Lost",            exec:"Priya Mehta",  created:"22 Mar 2026", value:"₹45,000",   phone:"+91 96543 21098", email:"anita@mphasis.com" },
  { id:"LD-0039", name:"Suresh Pillai",     company:"L&T Infotech",  product:"CRM",          source:"Reference",    status:"New",             exec:"",             created:"20 Mar 2026", value:"₹1,80,000", phone:"+91 94321 09876", email:"suresh@lnti.com" },
  { id:"LD-0038", name:"Kavya Sharma",      company:"Bajaj Finserv", product:"BI Tool",      source:"Website",      status:"Assigned",        exec:"Amit Kumar",   created:"18 Mar 2026", value:"₹2,20,000", phone:"+91 93210 98765", email:"kavya@bajaj.com" },
  { id:"LD-0037", name:"Deepak Verma",      company:"HDFC Bank",     product:"Core Banking", source:"Exhibition",   status:"Follow-up",       exec:"Sneha Reddy",  created:"15 Mar 2026", value:"₹8,50,000", phone:"+91 92109 87654", email:"deepak@hdfc.com" },
  { id:"LD-0036", name:"Meena Iyer",        company:"ICICI Bank",    product:"Analytics",    source:"Cold Call",    status:"Quotation Sent",  exec:"Rahul Sharma", created:"12 Mar 2026", value:"₹4,10,000", phone:"+91 91098 76543", email:"meena@icici.com" },
];

const FOLLOWUPS_DATA = [
  { id:"FU-001", lead:"LD-0043", name:"Amit Kumar",   company:"Wipro",        product:"HRM",          date:"08 Apr 2026", time:"10:00 AM", type:"Phone Call", status:"Pending",   notes:"Discuss pricing for 200 users",  priority:"High"   },
  { id:"FU-002", lead:"LD-0037", name:"Deepak Verma", company:"HDFC Bank",    product:"Core Banking", date:"08 Apr 2026", time:"02:30 PM", type:"Meeting",    status:"Pending",   notes:"Demo presentation at their HQ",  priority:"High"   },
  { id:"FU-003", lead:"LD-0042", name:"Sneha Reddy",  company:"HCL Tech",     product:"Analytics",    date:"09 Apr 2026", time:"11:00 AM", type:"Email",      status:"Scheduled", notes:"Send updated quotation",         priority:"Medium" },
  { id:"FU-004", lead:"LD-0044", name:"Priya Mehta",  company:"Infosys",      product:"CRM",          date:"09 Apr 2026", time:"03:00 PM", type:"Phone Call", status:"Scheduled", notes:"Follow up on requirements",      priority:"Medium" },
  { id:"FU-005", lead:"LD-0036", name:"Meena Iyer",   company:"ICICI Bank",   product:"Analytics",    date:"10 Apr 2026", time:"10:30 AM", type:"Meeting",    status:"Scheduled", notes:"Final negotiation meeting",      priority:"Low"    },
  { id:"FU-006", lead:"LD-0038", name:"Kavya Sharma", company:"Bajaj Finserv",product:"BI Tool",      date:"07 Apr 2026", time:"09:00 AM", type:"Phone Call", status:"Completed", notes:"Completed successfully",         priority:"Low"    },
];

const trendData = [
  { month:"Nov", leads:8,  won:1 },
  { month:"Dec", leads:12, won:2 },
  { month:"Jan", leads:18, won:3 },
  { month:"Feb", leads:9,  won:1 },
  { month:"Mar", leads:22, won:4 },
  { month:"Apr", leads:7,  won:1 },
];
const sourceData = [
  { name:"Website",      value:30, color:T.purple },
  { name:"Reference",    value:5,  color:T.green  },
  { name:"Exhibition",   value:4,  color:T.amber  },
  { name:"Manual Entry", value:2,  color:T.teal   },
  { name:"Cold Call",    value:2,  color:T.pink   },
  { name:"Social Media", value:2,  color:T.rose   },
];
const execData = [
  { name:"Rahul S.", assigned:10, won:1 },
  { name:"Priya M.", assigned:8,  won:0 },
  { name:"Amit K.",  assigned:6,  won:0 },
  { name:"Sneha R.", assigned:5,  won:0 },
];

function getInitials(n){ return n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase(); }
const AV_COLORS=[T.purple,T.teal,T.amber,T.pink,T.green,T.rose,T.violet,T.sky];
function avColor(n){ let h=0; for(let c of n) h=(h*31+c.charCodeAt(0))%AV_COLORS.length; return AV_COLORS[h]; }

const SM = {
  "New":           {bg:"#EEF0FF",  tc:T.purple,  dot:T.purple },
  "Assigned":      {bg:T.tealLight,tc:"#0369A1", dot:T.teal   },
  "Follow-up":     {bg:T.amberLight,tc:"#B45309",dot:T.amber  },
  "Quotation Sent":{bg:T.violetLight,tc:T.violet,dot:T.violet },
  "Won":           {bg:T.greenLight,tc:"#047857", dot:T.green  },
  "Lost":          {bg:T.roseLight, tc:"#BE123C", dot:T.rose   },
  "Pending":       {bg:T.amberLight,tc:"#B45309", dot:T.amber  },
  "Scheduled":     {bg:"#EEF0FF",  tc:T.purple,  dot:T.purple },
  "Completed":     {bg:T.greenLight,tc:"#047857", dot:T.green  },
};
const Sbadge=({label})=>{
  const m=SM[label]||{bg:T.grayXLight,tc:T.gray,dot:T.gray};
  return <span style={{display:"inline-flex",alignItems:"center",gap:5,background:m.bg,color:m.tc,
    fontSize:11,fontWeight:600,padding:"4px 10px",borderRadius:20,whiteSpace:"nowrap"}}>
    <span style={{width:6,height:6,borderRadius:"50%",background:m.dot,display:"inline-block"}}/>
    {label}</span>;
};

const PM={High:{bg:"#FFE4E9",tc:T.rose},Medium:{bg:T.amberLight,tc:"#B45309"},Low:{bg:T.greenLight,tc:"#047857"}};
const Pbadge=({label})=>{const m=PM[label]||{bg:T.grayXLight,tc:T.gray};
  return <span style={{background:m.bg,color:m.tc,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:20}}>{label}</span>;};

function useIn(delay=0){
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    el.style.cssText+="opacity:0;transform:translateY(18px);";
    const t=setTimeout(()=>{
      el.style.transition=`opacity .55s ease ${delay}ms,transform .55s cubic-bezier(.22,1,.36,1) ${delay}ms`;
      el.style.opacity="1"; el.style.transform="translateY(0)";
    },60);
    return ()=>clearTimeout(t);
  },[delay]);
  return ref;
}

const Card=({children,style={},d=0,nh=false})=>{
  const ref=useIn(d);
  const [hov,setHov]=useState(false);
  return <div ref={ref}
    onMouseEnter={()=>!nh&&setHov(true)} onMouseLeave={()=>setHov(false)}
    style={{background:T.bgCard,borderRadius:20,
      border:`1.5px solid ${hov?T.purpleMid+"60":T.border}`,
      boxShadow:hov?"0 8px 40px rgba(108,99,255,.12),0 2px 8px rgba(0,0,0,.04)":"0 2px 16px rgba(100,116,139,.07)",
      padding:"22px 24px",transition:"all .3s cubic-bezier(.22,1,.36,1)",
      transform:hov?"translateY(-2px)":"translateY(0)",...style}}>
    {children}
  </div>;
};

const ST=({title,sub,right})=>(
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10,marginBottom:18}}>
    <div>
      <p style={{margin:0,fontWeight:700,fontSize:15,color:T.navy}}>{title}</p>
      {sub&&<p style={{margin:"4px 0 0",fontSize:12,color:T.gray}}>{sub}</p>}
    </div>
    {right}
  </div>
);

const G = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Poppins',sans-serif;background:${T.bg};color:${T.navy};}
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-thumb{background:${T.purpleMid};border-radius:10px;}
.crm-btn{font-family:'Poppins',sans-serif;cursor:pointer;border:none;font-weight:600;
  border-radius:12px;transition:all .2s;display:inline-flex;align-items:center;gap:6px;}
.crm-btn:hover{transform:translateY(-1px);}
.crm-btn:active{transform:scale(.97);}
.btn-p{background:linear-gradient(135deg,#6C63FF,#8B5CF6);color:#fff;padding:10px 22px;font-size:13px;
  box-shadow:0 4px 14px rgba(108,99,255,.35);}
.btn-p:hover{box-shadow:0 6px 20px rgba(108,99,255,.45);}
.btn-o{background:#fff;color:${T.purple};border:1.5px solid ${T.purpleMid};padding:8px 18px;font-size:13px;}
.btn-o:hover{background:${T.purpleLight};}
.btn-g{background:transparent;color:${T.gray};border:1.5px solid ${T.grayLight};padding:8px 16px;font-size:12px;}
.btn-g:hover{background:${T.grayXLight};color:${T.navy};}
.btn-d{background:${T.roseLight};color:${T.rose};padding:7px 14px;font-size:12px;}
.btn-s{background:${T.greenLight};color:#047857;padding:7px 14px;font-size:12px;}
.tp{padding:9px 20px;border-radius:50px;cursor:pointer;font-size:13px;font-weight:600;
  border:1.5px solid transparent;transition:all .25s;font-family:'Poppins',sans-serif;white-space:nowrap;}
.tp.on{background:linear-gradient(135deg,#6C63FF,#8B5CF6);color:#fff;box-shadow:0 4px 14px rgba(108,99,255,.3);}
.tp.off{background:#fff;color:${T.gray};border-color:${T.grayLight};}
.tp.off:hover{border-color:${T.purpleMid};color:${T.purple};background:${T.purpleLight};}
.kg{display:grid;gap:14px;grid-template-columns:repeat(6,1fr);}
@media(max-width:1200px){.kg{grid-template-columns:repeat(3,1fr);}}
@media(max-width:640px){.kg{grid-template-columns:repeat(2,1fr);}}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px;}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
@media(max-width:900px){.g2{grid-template-columns:1fr;}.g3{grid-template-columns:1fr;}}
.tw{overflow-x:auto;}
table{width:100%;border-collapse:collapse;min-width:680px;}
th{background:${T.grayULight};padding:13px 16px;text-align:left;font-size:11px;color:${T.gray};
  font-weight:700;text-transform:uppercase;letter-spacing:.04em;border-bottom:1.5px solid ${T.grayLight};
  white-space:nowrap;}
td{padding:13px 16px;font-size:13px;color:${T.navy};border-bottom:1px solid ${T.grayXLight};vertical-align:middle;}
tr:last-child td{border-bottom:none;}
tr:hover td{background:rgba(108,99,255,.03);}
.fg{display:flex;flex-direction:column;gap:6px;}
.fl{font-size:12px;font-weight:600;color:${T.navy};}
.fi{width:100%;padding:11px 14px;border-radius:12px;font-size:13px;
  border:1.5px solid ${T.grayLight};background:#fff;color:${T.navy};
  font-family:'Poppins',sans-serif;transition:border-color .2s,box-shadow .2s;outline:none;}
.fi:focus{border-color:${T.purple};box-shadow:0 0 0 3px rgba(108,99,255,.12);}
.fi::placeholder{color:#9CA3AF;}
select.fi{cursor:pointer;}
textarea.fi{resize:vertical;min-height:88px;}
.fg2{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media(max-width:600px){.fg2{grid-template-columns:1fr;}}
.mov{position:fixed;inset:0;background:rgba(26,24,68,.5);z-index:1000;
  display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px);}
.mb{background:#fff;border-radius:24px;width:100%;max-width:700px;max-height:92vh;
  overflow-y:auto;padding:32px;box-shadow:0 24px 60px rgba(0,0,0,.2);
  animation:mIn .35s cubic-bezier(.22,1,.36,1);}
@keyframes mIn{from{opacity:0;transform:scale(.9) translateY(20px);}to{opacity:1;transform:scale(1) translateY(0);}}
.pe{animation:pIn .4s cubic-bezier(.22,1,.36,1);}
@keyframes pIn{from{opacity:0;transform:translateX(10px);}to{opacity:1;transform:translateX(0);}}
.sbar{height:4px;border-radius:10px;background:${T.grayXLight};overflow:hidden;margin-top:7px;}
.sbf{height:100%;border-radius:10px;transition:width 1s cubic-bezier(.22,1,.36,1);}
.av{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:800;flex-shrink:0;}
.avl{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;
  font-size:14px;font-weight:800;flex-shrink:0;}
.fu-item{border:1.5px solid ${T.grayLight};border-radius:16px;padding:16px 18px;
  transition:all .25s;cursor:pointer;}
.fu-item:hover{border-color:${T.purpleMid};background:rgba(108,99,255,.03);transform:translateX(3px);}
.fu-item.h{border-left:4px solid ${T.rose};border-radius:0 16px 16px 0;}
.fu-item.m{border-left:4px solid ${T.amber};border-radius:0 16px 16px 0;}
.fu-item.l{border-left:4px solid ${T.green};border-radius:0 16px 16px 0;}
.sb{display:flex;align-items:center;gap:10px;padding:9px 14px;
  border:1.5px solid ${T.grayLight};border-radius:12px;background:#fff;
  transition:border-color .2s,box-shadow .2s;}
.sb:focus-within{border-color:${T.purple};box-shadow:0 0 0 3px rgba(108,99,255,.1);}
.sb input{border:none;outline:none;font-size:13px;font-family:'Poppins',sans-serif;
  color:${T.navy};background:transparent;width:190px;}
.sb input::placeholder{color:#9CA3AF;}
.pc{flex:1;height:2px;background:${T.grayLight};min-width:20px;margin-bottom:30px;}
.pc.on{background:linear-gradient(90deg,${T.purple},${T.purpleMid});}
@media(max-width:640px){.mb{padding:20px;}.sb input{width:130px;}}
`;

// ── KPI CARDS ──
const KPIS=[
  {label:"Total Leads", value:"45",  sub:"All time",   icon:"◈", bg:"#EEF0FF",   ic:T.purple, pct:100},
  {label:"New Leads",   value:"7",   sub:"Unassigned", icon:"✦", bg:T.tealLight,  ic:T.teal,   pct:15 },
  {label:"In Progress", value:"14",  sub:"31% active", icon:"⟳", bg:T.amberLight, ic:T.amber,  pct:31 },
  {label:"Won",         value:"1",   sub:"₹5,20,000",  icon:"✓", bg:T.greenLight, ic:T.green,  pct:2  },
  {label:"Lost",        value:"1",   sub:"2% rate",    icon:"✕", bg:T.roseLight,  ic:T.rose,   pct:2  },
  {label:"Conversion",  value:"2%",  sub:"Win rate",   icon:"↑", bg:T.violetLight,ic:T.violet, pct:2  },
];
const Kcard=({label,value,sub,icon,bg,ic,pct,delay=0})=>{
  const ref=useIn(delay);
  const [hov,setHov]=useState(false);
  return <div ref={ref}
    onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
    style={{background:T.bgCard,borderRadius:20,
      border:`1.5px solid ${hov?ic+"50":T.border}`,
      boxShadow:hov?`0 8px 30px ${ic}20`:"0 2px 16px rgba(100,116,139,.07)",
      padding:"20px",transition:"all .3s cubic-bezier(.22,1,.36,1)",
      transform:hov?"translateY(-4px)":"translateY(0)"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
      <div style={{width:44,height:44,borderRadius:14,background:bg,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:20,color:ic,transition:"transform .3s",
        transform:hov?"scale(1.12) rotate(-5deg)":"scale(1)"}}>{icon}</div>
      <span style={{fontSize:10,fontWeight:700,color:ic,background:bg,padding:"3px 9px",borderRadius:20}}>{pct}%</span>
    </div>
    <div style={{fontSize:28,fontWeight:900,color:T.navy,lineHeight:1,letterSpacing:"-0.02em"}}>{value}</div>
    <div style={{fontSize:12,color:T.gray,marginTop:4,fontWeight:500}}>{label}</div>
    <div className="sbar">
      <div className="sbf" style={{width:`${hov?pct:Math.max(pct*.5,3)}%`,background:`linear-gradient(90deg,${ic},${ic}99)`}}/>
    </div>
    <div style={{fontSize:11,color:ic,marginTop:7,fontWeight:700}}>{sub}</div>
  </div>;
};

// ── PIPELINE ──
const STGS=[
  {label:"New / Entry",  count:7,  icon:"⬡",active:true },
  {label:"Assigned",     count:0,  icon:"◆",active:false},
  {label:"Follow-up",    count:14, icon:"◉",active:true },
  {label:"Quotation",    count:0,  icon:"≡",active:false},
  {label:"Won",          count:1,  icon:"✓",active:true },
];
const Pipeline=()=><Card d={300}>
  <ST title="Lead Pipeline Process" sub="Track leads through each stage of the sales funnel"/>
  <div style={{display:"flex",alignItems:"center",overflowX:"auto",paddingBottom:4}}>
    {STGS.map((s,i)=>(
      <div key={i} style={{display:"flex",alignItems:"center",flex:1,minWidth:80}}>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:1}}>
          <div style={{width:52,height:52,borderRadius:"50%",
            background:s.active?"linear-gradient(135deg,#6C63FF,#8B5CF6)":T.grayXLight,
            border:`2.5px solid ${s.active?T.purple:T.grayLight}`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:20,color:s.active?"#fff":T.gray,fontWeight:700,
            boxShadow:s.active?"0 4px 16px rgba(108,99,255,.3)":"none"}}>{s.icon}</div>
          <div style={{fontSize:11,color:s.active?T.navy:T.gray,fontWeight:600,
            marginTop:10,textAlign:"center",lineHeight:1.3}}>{s.label}</div>
          <div style={{fontSize:11,color:s.active?T.purple:T.gray,fontWeight:700,marginTop:3}}>
            {s.count} leads</div>
        </div>
        {i<STGS.length-1&&<div className={`pc${s.active?" on":""}`}/>}
      </div>
    ))}
  </div>
</Card>;

// ── CHARTS ──
const TrendChart=()=><Card d={100}>
  <ST title="Monthly Lead Trend" sub="New leads vs Won — last 6 months"/>
  <ResponsiveContainer width="100%" height={200}>
    <AreaChart data={trendData} margin={{top:5,right:10,left:-20,bottom:0}}>
      <defs>
        <linearGradient id="gL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={T.purple} stopOpacity={0.2}/>
          <stop offset="95%" stopColor={T.purple} stopOpacity={0}/>
        </linearGradient>
        <linearGradient id="gW" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={T.green} stopOpacity={0.2}/>
          <stop offset="95%" stopColor={T.green} stopOpacity={0}/>
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke={T.grayLight} vertical={false}/>
      <XAxis dataKey="month" tick={{fontSize:11,fill:T.gray,fontFamily:"Poppins"}} axisLine={false} tickLine={false}/>
      <YAxis tick={{fontSize:11,fill:T.gray,fontFamily:"Poppins"}} axisLine={false} tickLine={false}/>
      <Tooltip contentStyle={{borderRadius:12,border:"none",boxShadow:"0 4px 20px rgba(0,0,0,.1)",fontSize:12,fontFamily:"Poppins"}}/>
      <Area type="monotone" dataKey="leads" name="Leads" stroke={T.purple} strokeWidth={2.5} fill="url(#gL)" dot={{r:4,fill:T.purple,strokeWidth:0}}/>
      <Area type="monotone" dataKey="won" name="Won" stroke={T.green} strokeWidth={2.5} fill="url(#gW)" dot={{r:4,fill:T.green,strokeWidth:0}}/>
    </AreaChart>
  </ResponsiveContainer>
  <div style={{display:"flex",gap:20,marginTop:10,justifyContent:"center"}}>
    {[["Leads",T.purple],["Won",T.green]].map(([l,c])=>(
      <div key={l} style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:T.gray}}>
        <div style={{width:10,height:10,borderRadius:"50%",background:c}}/>{l}</div>
    ))}
  </div>
</Card>;

const SourceChart=()=><Card d={150}>
  <ST title="Leads by Source" sub="Distribution across all channels"/>
  <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:16}}>
    <div style={{flex:"0 0 170px",minWidth:130}}>
      <ResponsiveContainer width="100%" height={170}>
        <PieChart>
          <Pie data={sourceData} cx="50%" cy="50%" innerRadius={48} outerRadius={78}
            dataKey="value" paddingAngle={3}>
            {sourceData.map((e,i)=><Cell key={i} fill={e.color}/>)}
          </Pie>
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
            <tspan x="50%" dy="-7" style={{fontSize:22,fontWeight:900,fill:T.navy,fontFamily:"Poppins"}}>45</tspan>
            <tspan x="50%" dy="18" style={{fontSize:10,fill:T.gray,fontFamily:"Poppins"}}>Total</tspan>
          </text>
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div style={{flex:1,minWidth:130}}>
      {sourceData.map((s,i)=>(
        <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
          padding:"5px 0",borderBottom:i<sourceData.length-1?`1px solid ${T.grayXLight}`:"none"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,fontSize:12,color:T.navy}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:s.color,flexShrink:0}}/>{s.name}
          </div>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            <span style={{fontSize:12,fontWeight:800,color:T.navy}}>{s.value}</span>
            <span style={{fontSize:10,color:T.gray}}>({Math.round(s.value/45*100)}%)</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</Card>;

const StatusDistCard=()=>{
  const items=[
    {label:"Follow-up",count:14,c:T.amber},{label:"New",count:7,c:T.purple},
    {label:"Quotation",count:6,c:T.violet},{label:"Assigned",count:16,c:T.teal},
    {label:"Won",count:1,c:T.green},{label:"Lost",count:1,c:T.rose},
  ];
  const max=Math.max(...items.map(x=>x.count));
  return <Card d={200}>
    <ST title="Status Distribution" sub="Lead counts per status"/>
    {items.map((s,i)=>(
      <div key={i} style={{marginBottom:10}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:T.navy,marginBottom:4}}>
          <span style={{fontWeight:500}}>{s.label}</span><span style={{fontWeight:800}}>{s.count}</span>
        </div>
        <div className="sbar"><div className="sbf" style={{width:`${(s.count/max)*100}%`,background:s.c}}/></div>
      </div>
    ))}
  </Card>;
};

const ExecCard=()=><Card d={250}>
  <ST title="Executive Performance" sub="Leads assigned & won per exec"/>
  <ResponsiveContainer width="100%" height={180}>
    <BarChart data={execData} margin={{top:5,right:5,left:-20,bottom:0}}>
      <CartesianGrid strokeDasharray="3 3" stroke={T.grayLight} vertical={false}/>
      <XAxis dataKey="name" tick={{fontSize:10,fill:T.gray,fontFamily:"Poppins"}} axisLine={false} tickLine={false}/>
      <YAxis tick={{fontSize:10,fill:T.gray,fontFamily:"Poppins"}} axisLine={false} tickLine={false}/>
      <Tooltip contentStyle={{borderRadius:10,border:"none",fontSize:12,fontFamily:"Poppins"}}/>
      <Bar dataKey="assigned" name="Assigned" fill={T.purpleMid} radius={[5,5,0,0]}/>
      <Bar dataKey="won" name="Won" fill={T.green} radius={[5,5,0,0]}/>
    </BarChart>
  </ResponsiveContainer>
</Card>;

const FunnelCard=()=>{
  const f=[
    {label:"Total Leads",val:45,pct:100,c:T.purple},
    {label:"Contacted",  val:14,pct:31, c:T.teal  },
    {label:"Quotation",  val:6, pct:13, c:T.amber  },
    {label:"Won",        val:1, pct:2,  c:T.green  },
  ];
  return <Card d={300}>
    <ST title="Conversion Funnel" sub="Stage-by-stage drop-off"/>
    {f.map((x,i)=>(
      <div key={i} style={{marginBottom:13}}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:T.navy,marginBottom:5}}>
          <span style={{fontWeight:500}}>{x.label}</span>
          <span style={{fontWeight:800}}>{x.val}
            <span style={{color:T.gray,fontWeight:400,marginLeft:4}}>({x.pct}%)</span>
          </span>
        </div>
        <div className="sbar" style={{height:8}}>
          <div className="sbf" style={{width:`${x.pct}%`,background:x.c}}/>
        </div>
      </div>
    ))}
  </Card>;
};

// ── DASHBOARD PAGE ──
const DashPage=()=>{
  const b=useIn(0);
  return <div className="pe">
    {/* Banner */}
    <div ref={b} style={{background:"linear-gradient(135deg,#EEF0FF 0%,#F3EEFF 50%,#E0F5FF 100%)",
      border:`1.5px solid ${T.purpleMid}40`,borderRadius:22,
      padding:"20px 26px",display:"flex",justifyContent:"space-between",
      alignItems:"center",flexWrap:"wrap",gap:14,marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:16}}>
        <div style={{width:52,height:52,borderRadius:16,
          background:"linear-gradient(135deg,#6C63FF,#8B5CF6)",
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,
          boxShadow:"0 6px 20px rgba(108,99,255,.35)"}}>📅</div>
        <div>
          <div style={{fontSize:18,fontWeight:900,color:T.navy,letterSpacing:"-0.02em"}}>Today — 8 Apr 2026</div>
          <div style={{fontSize:12,color:T.gray,marginTop:3}}>
            <span style={{color:T.amber,fontWeight:700}}>14</span> leads in progress ·{" "}
            <span style={{color:T.green,fontWeight:700}}>1</span> won ·{" "}
            <span style={{color:T.rose,fontWeight:700}}>1</span> lost
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        {[["✓ 1 Won",T.green,T.greenLight],["✕ 1 Lost",T.rose,T.roseLight],["◉ 14 Active",T.purple,T.purpleLight]].map(([l,c,bg])=>(
          <span key={l} style={{background:bg,color:c,fontSize:12,fontWeight:700,padding:"7px 16px",borderRadius:50}}>{l}</span>
        ))}
      </div>
    </div>
    {/* KPIs */}
    <div className="kg" style={{marginBottom:22}}>
      {KPIS.map((k,i)=><Kcard key={i} {...k} delay={i*55}/>)}
    </div>
    <div style={{marginBottom:22}}><Pipeline/></div>
    <div className="g2" style={{marginBottom:22}}><TrendChart/><SourceChart/></div>
    <div className="g3" style={{marginBottom:22}}><StatusDistCard/><ExecCard/><FunnelCard/></div>
    {/* Follow-up + Recent */}
    <div className="g2" style={{marginBottom:22}}>
      <Card d={350}>
        <ST title="Follow-ups Due Today" sub="Wednesday, 8 April"
          right={<span style={{background:T.amberLight,color:T.amber,fontSize:12,fontWeight:700,padding:"5px 14px",borderRadius:20}}>1 pending</span>}/>
        <div style={{border:`1.5px solid ${T.amberLight}`,borderLeft:`4px solid ${T.amber}`,
          borderRadius:"0 14px 14px 0",padding:"16px 18px",
          display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:T.navy}}>Elon Musk</div>
            <div style={{fontSize:12,color:T.gray,marginTop:3}}>Amazon · dmart</div>
            <div style={{marginTop:10}}><Sbadge label="Follow-up"/></div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:12,fontWeight:700,color:T.amber,background:T.amberLight,padding:"4px 12px",borderRadius:20}}>Today</span>
            <button className="crm-btn btn-o" style={{fontSize:12,padding:"7px 16px"}}>View →</button>
          </div>
        </div>
      </Card>
      <Card d={400}>
        <ST title="Recent Leads" sub="Latest 5 leads added"
          right={<button className="crm-btn btn-o" style={{fontSize:12,padding:"6px 14px"}}>View All</button>}/>
        {LEADS_DATA.slice(0,5).map((l,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 0",
            borderBottom:i<4?`1px solid ${T.grayXLight}`:"none"}}>
            <div className="av" style={{background:avColor(l.name)+"22",color:avColor(l.name)}}>{getInitials(l.name)}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:13,fontWeight:600,color:T.navy,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{l.name}</div>
              <div style={{fontSize:11,color:T.gray,marginTop:2}}>{l.company} · {l.product}</div>
            </div>
            <Sbadge label={l.status}/>
          </div>
        ))}
      </Card>
    </div>
    {/* Stale */}
    {(()=>{
      const ref=useIn(500);
      const stale=[
        {id:"LD-0024",company:"NBS",      assigned:"Rahul Sharma",last:"26 Mar 2026",days:"13d"},
        {id:"LD-0018",company:"Infosys",  assigned:"Priya Mehta", last:"22 Mar 2026",days:"17d"},
        {id:"LD-0031",company:"TechCorp", assigned:"Amit Kumar",  last:"20 Mar 2026",days:"19d"},
      ];
      return <div ref={ref} style={{background:T.bgCard,borderRadius:20,border:`1.5px solid ${T.border}`,
        boxShadow:"0 2px 16px rgba(100,116,139,.07)",padding:"22px 24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12,marginBottom:8}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <p style={{margin:0,fontWeight:700,fontSize:15,color:T.navy}}>Stale Leads — Eligible for De-assignment</p>
              <span style={{background:T.roseLight,color:T.rose,fontSize:12,fontWeight:700,padding:"3px 12px",borderRadius:20}}>8</span>
            </div>
            <p style={{margin:"6px 0 0",fontSize:12,color:T.gray,maxWidth:500}}>
              Assigned leads with no activity for 3+ days. De-assign to return to the unassigned pool.
            </p>
          </div>
          <button className="crm-btn btn-g">↻ Refresh</button>
        </div>
        <div className="tw" style={{marginTop:16}}>
          <table>
            <thead><tr>{["Lead","Company","Assigned To","Last Activity","Days Inactive","Status","Action"].map(h=><th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {stale.map((r,i)=>(
                <tr key={i}>
                  <td><span style={{fontWeight:700,color:T.purple,fontSize:12}}>{r.id}</span></td>
                  <td>{r.company}</td>
                  <td><div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div className="av" style={{width:28,height:28,fontSize:10,background:avColor(r.assigned)+"22",color:avColor(r.assigned)}}>{getInitials(r.assigned)}</div>
                    {r.assigned}</div></td>
                  <td style={{color:T.gray}}>{r.last}</td>
                  <td><span style={{background:T.roseLight,color:T.rose,fontSize:12,fontWeight:700,padding:"4px 10px",borderRadius:20}}>{r.days}</span></td>
                  <td><Sbadge label="Assigned"/></td>
                  <td><button className="crm-btn btn-d">Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>;
    })()}
  </div>;
};

// ── LEADS TABLE PAGE ──
const LeadsPage=({onAdd})=>{
  const [q,setQ]=useState("");
  const [st,setSt]=useState("All");
  const [src,setSrc]=useState("All");
  const [sc,setSc]=useState("id");
  const [sd,setSd]=useState("desc");
  const [sel,setSel]=useState(null);
  const ref=useIn(0);

  const filtered=LEADS_DATA
    .filter(l=>(st==="All"||l.status===st)&&(src==="All"||l.source===src)&&
      (l.name.toLowerCase().includes(q.toLowerCase())||l.company.toLowerCase().includes(q.toLowerCase())||l.id.toLowerCase().includes(q.toLowerCase())))
    .sort((a,b)=>sd==="asc"?a[sc]>b[sc]?1:-1:a[sc]<b[sc]?1:-1);

  const toggleSort=c=>{if(sc===c)setSd(d=>d==="asc"?"desc":"asc");else{setSc(c);setSd("asc");}};

  return <div className="pe" ref={ref}>
    {/* Summary pills */}
    <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:22}}>
      {[["Total",45,T.purple,T.purpleLight],["New",7,T.teal,T.tealLight],
        ["In Progress",14,T.amber,T.amberLight],["Won",1,T.green,T.greenLight],["Lost",1,T.rose,T.roseLight]].map(([l,v,c,bg])=>(
        <div key={l} style={{background:bg,borderRadius:16,padding:"14px 20px",flex:"1 1 110px",border:`1.5px solid ${c}30`}}>
          <div style={{fontSize:24,fontWeight:900,color:c}}>{v}</div>
          <div style={{fontSize:12,color:c,fontWeight:600,marginTop:2}}>{l}</div>
        </div>
      ))}
    </div>

    {/* Controls */}
    <div style={{background:T.bgCard,borderRadius:20,border:`1.5px solid ${T.border}`,
      padding:"16px 20px",marginBottom:18,display:"flex",
      justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
      <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
        <div className="sb">
          <span style={{fontSize:15,color:T.gray}}>🔍</span>
          <input placeholder="Search leads..." value={q} onChange={e=>setQ(e.target.value)}/>
        </div>
        {[
          [st,setSt,["All","New","Assigned","Follow-up","Quotation Sent","Won","Lost"]],
          [src,setSrc,["All","Website","Reference","Exhibition","Cold Call","Social Media","Manual Entry"]],
        ].map(([val,fn,opts],i)=>(
          <select key={i} value={val} onChange={e=>fn(e.target.value)}
            style={{padding:"9px 14px",border:`1.5px solid ${T.grayLight}`,borderRadius:12,
              fontSize:13,fontFamily:"Poppins",color:T.navy,background:"#fff",cursor:"pointer",outline:"none"}}>
            {opts.map(o=><option key={o}>{o}</option>)}
          </select>
        ))}
      </div>
      <div style={{display:"flex",gap:10}}>
        <button className="crm-btn btn-g" style={{fontSize:12}}>⬇ Export</button>
        <button className="crm-btn btn-p" onClick={onAdd}>+ Add New Lead</button>
      </div>
    </div>

    {/* Table */}
    <div style={{background:T.bgCard,borderRadius:20,border:`1.5px solid ${T.border}`,
      boxShadow:"0 2px 16px rgba(100,116,139,.07)",overflow:"hidden"}}>
      <div className="tw">
        <table>
          <thead>
            <tr>
              {[["id","Lead ID"],["name","Name"],["company","Company"],["product","Product"],
                ["source","Source"],["status","Status"],["exec","Executive"],["value","Value"],["","Actions"]].map(([c,h])=>(
                <th key={h} onClick={()=>c&&toggleSort(c)}
                  style={{cursor:c?"pointer":"default",userSelect:"none"}}>
                  {h}{c&&sc===c?(sd==="asc"?" ↑":" ↓"):""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((l,i)=>(
              <tr key={i}>
                <td><span style={{fontWeight:700,color:T.purple,fontSize:12}}>{l.id}</span></td>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div className="av" style={{width:32,height:32,fontSize:11,background:avColor(l.name)+"22",color:avColor(l.name)}}>{getInitials(l.name)}</div>
                    <div>
                      <div style={{fontWeight:600,fontSize:13}}>{l.name}</div>
                      <div style={{fontSize:11,color:T.gray}}>{l.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{fontWeight:500}}>{l.company}</td>
                <td style={{color:T.gray}}>{l.product}</td>
                <td><span style={{background:T.grayXLight,color:T.gray,fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:20}}>{l.source}</span></td>
                <td><Sbadge label={l.status}/></td>
                <td>
                  {l.exec
                    ?<div style={{display:"flex",alignItems:"center",gap:7}}>
                      <div className="av" style={{width:24,height:24,fontSize:9,background:avColor(l.exec)+"22",color:avColor(l.exec)}}>{getInitials(l.exec)}</div>
                      <span style={{fontSize:12}}>{l.exec}</span>
                    </div>
                    :<span style={{fontSize:11,color:T.gray,fontStyle:"italic"}}>Unassigned</span>}
                </td>
                <td><span style={{fontWeight:700,color:T.green,fontSize:13}}>{l.value}</span></td>
                <td>
                  <div style={{display:"flex",gap:6}}>
                    <button className="crm-btn btn-o" style={{fontSize:11,padding:"5px 12px"}} onClick={()=>setSel(l)}>View</button>
                    <button className="crm-btn btn-g" style={{fontSize:11,padding:"5px 10px"}}>✎</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length&&<div style={{textAlign:"center",padding:"50px 20px",color:T.gray}}>
          <div style={{fontSize:40,marginBottom:12}}>🔍</div>
          <div style={{fontWeight:600}}>No leads found</div>
          <div style={{fontSize:13,marginTop:6}}>Try adjusting your filters</div>
        </div>}
      </div>
      <div style={{padding:"14px 20px",borderTop:`1px solid ${T.grayXLight}`,
        display:"flex",justifyContent:"space-between",alignItems:"center",
        fontSize:12,color:T.gray,flexWrap:"wrap",gap:8}}>
        <span>Showing <b style={{color:T.navy}}>{filtered.length}</b> of <b style={{color:T.navy}}>{LEADS_DATA.length}</b> leads</span>
        <div style={{display:"flex",gap:8}}>
          <button className="crm-btn btn-g" style={{fontSize:11,padding:"5px 14px"}}>← Prev</button>
          <button className="crm-btn btn-g" style={{fontSize:11,padding:"5px 14px",background:T.purpleLight,color:T.purple,borderColor:T.purpleMid}}>1</button>
          <button className="crm-btn btn-g" style={{fontSize:11,padding:"5px 14px"}}>Next →</button>
        </div>
      </div>
    </div>

    {/* Lead Detail Modal */}
    {sel&&(
      <div className="mov" onClick={()=>setSel(null)}>
        <div className="mb" onClick={e=>e.stopPropagation()}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
            <div style={{display:"flex",alignItems:"center",gap:14}}>
              <div className="avl" style={{background:avColor(sel.name)+"22",color:avColor(sel.name)}}>{getInitials(sel.name)}</div>
              <div>
                <h2 style={{fontSize:18,fontWeight:800,color:T.navy,margin:0}}>{sel.name}</h2>
                <p style={{fontSize:13,color:T.gray,margin:"4px 0 0"}}>{sel.company} · {sel.product}</p>
              </div>
            </div>
            <button onClick={()=>setSel(null)} style={{background:T.grayXLight,border:"none",cursor:"pointer",width:34,height:34,borderRadius:"50%",fontSize:15,color:T.gray,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
            {[["Lead ID",sel.id],["Status","__badge"],["Source",sel.source],["Exec",sel.exec||"Unassigned"],["Phone",sel.phone],["Email",sel.email],["Value",sel.value],["Created",sel.created]].map(([k,v])=>(
              <div key={k} style={{background:T.grayULight,borderRadius:12,padding:"12px 14px"}}>
                <div style={{fontSize:10,color:T.gray,fontWeight:700,textTransform:"uppercase",letterSpacing:".05em",marginBottom:5}}>{k}</div>
                {v==="__badge"?<Sbadge label={sel.status}/>:<div style={{fontSize:13,fontWeight:600,color:T.navy}}>{v}</div>}
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button className="crm-btn btn-g" onClick={()=>setSel(null)}>Close</button>
            <button className="crm-btn btn-p">Edit Lead</button>
          </div>
        </div>
      </div>
    )}
  </div>;
};

// ── FOLLOWUPS PAGE ──
const FUPage=()=>{
  const [filter,setFilter]=useState("All");
  const [sel,setSel]=useState(null);
  const ref=useIn(0);
  const tabs=["All","Pending","Scheduled","Completed"];

  const today=FOLLOWUPS_DATA.filter(f=>f.date==="08 Apr 2026"&&f.status!=="Completed");
  const upcoming=FOLLOWUPS_DATA.filter(f=>f.date!=="08 Apr 2026"&&f.status!=="Completed");
  const done=FOLLOWUPS_DATA.filter(f=>f.status==="Completed");
  const filtered=filter==="All"?FOLLOWUPS_DATA:FOLLOWUPS_DATA.filter(f=>f.status===filter);

  const FUI=({f})=>(
    <div className={`fu-item ${f.priority==="High"?"h":f.priority==="Medium"?"m":"l"}`}
      onClick={()=>setSel(f)}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div className="av" style={{background:avColor(f.name)+"22",color:avColor(f.name)}}>{getInitials(f.name)}</div>
          <div>
            <div style={{fontWeight:700,fontSize:14,color:T.navy}}>{f.name}</div>
            <div style={{fontSize:12,color:T.gray,marginTop:2}}>{f.company} · {f.product}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <Pbadge label={f.priority}/><Sbadge label={f.status}/>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12,flexWrap:"wrap",gap:8}}>
        <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
          {[["🕐",f.time],["📋",f.type],["📎",f.lead]].map(([ic,v])=>(
            <div key={v} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:T.gray}}>
              <span style={{fontSize:14}}>{ic}</span>{v}
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:8}} onClick={e=>e.stopPropagation()}>
          {f.status!=="Completed"&&<button className="crm-btn btn-s" style={{fontSize:11,padding:"5px 14px"}}>✓ Done</button>}
          <button className="crm-btn btn-o" style={{fontSize:11,padding:"5px 12px"}} onClick={()=>setSel(f)}>View</button>
        </div>
      </div>
      {f.notes&&<div style={{marginTop:10,fontSize:12,color:T.gray,background:T.grayULight,
        borderRadius:8,padding:"8px 12px",fontStyle:"italic"}}>"{f.notes}"</div>}
    </div>
  );

  return <div className="pe" ref={ref}>
    {/* Summary */}
    <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:22}}>
      {[["Today",today.length,"📅",T.amber,T.amberLight],
        ["Upcoming",upcoming.length,"📆",T.purple,T.purpleLight],
        ["Completed",done.length,"✅",T.green,T.greenLight],
        ["Total",FOLLOWUPS_DATA.length,"📋",T.teal,T.tealLight]].map(([l,v,ic,c,bg])=>(
        <div key={l} style={{background:bg,borderRadius:16,padding:"16px 20px",flex:"1 1 130px",
          border:`1.5px solid ${c}30`,display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:44,height:44,borderRadius:14,background:`${c}22`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{ic}</div>
          <div>
            <div style={{fontSize:26,fontWeight:900,color:c,lineHeight:1}}>{v}</div>
            <div style={{fontSize:12,color:c,fontWeight:600,marginTop:2}}>{l}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Filter tabs */}
    <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
      {tabs.map(t=>(
        <button key={t} className={`tp ${filter===t?"on":"off"}`} style={{fontSize:12,padding:"7px 18px"}}
          onClick={()=>setFilter(t)}>
          {t}
          <span style={{marginLeft:6,background:filter===t?"rgba(255,255,255,.25)":"rgba(108,99,255,.15)",
            color:filter===t?"#fff":T.purple,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:20}}>
            {t==="All"?FOLLOWUPS_DATA.length:FOLLOWUPS_DATA.filter(f=>f.status===t).length}
          </span>
        </button>
      ))}
    </div>

    {filter==="All"
      ?<div className="g2">
        <Card d={100} nh>
          <ST title="📅 Due Today" sub="8 April 2026"
            right={<span style={{background:T.amberLight,color:T.amber,fontSize:12,fontWeight:700,padding:"4px 12px",borderRadius:20}}>{today.length} pending</span>}/>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {today.length?today.map((f,i)=><FUI key={i} f={f}/>):
              <div style={{textAlign:"center",padding:"30px 0",color:T.gray,fontSize:13}}>No follow-ups today 🎉</div>}
          </div>
        </Card>
        <Card d={150} nh>
          <ST title="📆 Upcoming" sub="Next 7 days"/>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {upcoming.map((f,i)=><FUI key={i} f={f}/>)}
          </div>
          {done.length>0&&<>
            <div style={{margin:"20px 0 14px",fontWeight:700,fontSize:12,color:T.gray,
              display:"flex",alignItems:"center",gap:8}}>
              <div style={{flex:1,height:1,background:T.grayLight}}/>Completed<div style={{flex:1,height:1,background:T.grayLight}}/>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {done.map((f,i)=><FUI key={i} f={f}/>)}
            </div>
          </>}
        </Card>
      </div>
      :<Card nh>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {filtered.length?filtered.map((f,i)=><FUI key={i} f={f}/>):
            <div style={{textAlign:"center",padding:"40px 0",color:T.gray}}>No {filter.toLowerCase()} follow-ups</div>}
        </div>
      </Card>}

    {sel&&(
      <div className="mov" onClick={()=>setSel(null)}>
        <div className="mb" onClick={e=>e.stopPropagation()}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <h2 style={{fontSize:17,fontWeight:800,color:T.navy,margin:0}}>Follow-up Details</h2>
            <button onClick={()=>setSel(null)} style={{background:T.grayXLight,border:"none",cursor:"pointer",width:34,height:34,borderRadius:"50%",fontSize:15,color:T.gray,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:14,padding:"16px",background:T.grayULight,borderRadius:14,marginBottom:20}}>
            <div className="avl" style={{background:avColor(sel.name)+"22",color:avColor(sel.name)}}>{getInitials(sel.name)}</div>
            <div>
              <div style={{fontWeight:800,fontSize:15,color:T.navy}}>{sel.name}</div>
              <div style={{fontSize:12,color:T.gray,marginTop:3}}>{sel.company} · {sel.product}</div>
              <div style={{display:"flex",gap:8,marginTop:8}}>
                <Sbadge label={sel.status}/><Pbadge label={sel.priority}/>
              </div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
            {[["Type",sel.type],["Date",sel.date],["Time",sel.time],["Lead ID",sel.lead]].map(([k,v])=>(
              <div key={k} style={{background:T.grayULight,borderRadius:10,padding:"10px 12px"}}>
                <div style={{fontSize:10,color:T.gray,fontWeight:700,textTransform:"uppercase",marginBottom:4}}>{k}</div>
                <div style={{fontSize:13,fontWeight:600,color:T.navy}}>{v}</div>
              </div>
            ))}
          </div>
          {sel.notes&&<div style={{background:T.amberLight,borderRadius:12,padding:"12px 16px",marginBottom:20}}>
            <div style={{fontSize:10,color:T.amber,fontWeight:700,textTransform:"uppercase",marginBottom:5}}>Notes</div>
            <div style={{fontSize:13,color:T.navy}}>{sel.notes}</div>
          </div>}
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <button className="crm-btn btn-g" onClick={()=>setSel(null)}>Close</button>
            {sel.status!=="Completed"&&<button className="crm-btn btn-s">Mark as Done</button>}
            <button className="crm-btn btn-p">Edit Follow-up</button>
          </div>
        </div>
      </div>
    )}
  </div>;
};

// ── ADD LEAD MODAL ──
const AddModal=({onClose})=>{
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({
    name:"",email:"",phone:"",company:"",designation:"",
    product:"",source:"Website",status:"New",priority:"Medium",
    exec:"",value:"",address:"",notes:"",fuDate:"",fuType:"Phone Call",fuNotes:"",
  });
  const [err,setErr]=useState({});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));

  const v1=()=>{
    const e={};
    if(!form.name.trim()) e.name="Name required";
    if(!form.email.trim()||!/\S+@\S+\.\S+/.test(form.email)) e.email="Valid email required";
    if(!form.phone.trim()) e.phone="Phone required";
    setErr(e); return !Object.keys(e).length;
  };
  const v2=()=>{
    const e={};
    if(!form.company.trim()) e.company="Company required";
    if(!form.product.trim()) e.product="Product required";
    setErr(e); return !Object.keys(e).length;
  };
  const next=()=>{ if(step===1&&v1()) setStep(2); else if(step===2&&v2()) setStep(3); };

  const STEPS=[{n:1,label:"Contact Info",ic:"👤"},{n:2,label:"Lead Details",ic:"📋"},{n:3,label:"Follow-up",ic:"📅"}];

  const FI=({label,k,type="text",ph,req,opts})=>(
    <div className="fg">
      <label className="fl">{label}{req&&<span style={{color:T.rose}}> *</span>}</label>
      {opts?<select className="fi" value={form[k]} onChange={e=>set(k,e.target.value)}>
          {opts.map(o=><option key={o}>{o}</option>)}</select>
        :type==="textarea"?<textarea className="fi" placeholder={ph} value={form[k]} onChange={e=>set(k,e.target.value)}/>
        :<input className="fi" type={type} placeholder={ph} value={form[k]} onChange={e=>set(k,e.target.value)}
          style={err[k]?{borderColor:T.rose,boxShadow:`0 0 0 3px ${T.rose}20`}:{}}/>}
      {err[k]&&<span style={{fontSize:11,color:T.rose,fontWeight:600}}>⚠ {err[k]}</span>}
    </div>
  );

  return <div className="mov">
    <div className="mb" style={{maxWidth:700}}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:28}}>
        <div>
          <h2 style={{fontSize:20,fontWeight:900,color:T.navy,margin:0,letterSpacing:"-0.02em"}}>Add New Lead</h2>
          <p style={{margin:"5px 0 0",fontSize:13,color:T.gray}}>Fill in the details to create a new lead</p>
        </div>
        <button onClick={onClose} style={{background:T.grayXLight,border:"none",cursor:"pointer",
          width:36,height:36,borderRadius:"50%",fontSize:15,color:T.gray,
          display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
      </div>

      {/* Step indicator */}
      <div style={{display:"flex",alignItems:"center",marginBottom:30}}>
        {STEPS.map((s,i)=>(
          <div key={s.n} style={{display:"flex",alignItems:"center",flex:i<2?1:"auto"}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{width:42,height:42,borderRadius:"50%",display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,
                background:step>s.n?T.green:step===s.n?"linear-gradient(135deg,#6C63FF,#8B5CF6)":T.grayXLight,
                color:step>=s.n?"#fff":T.gray,
                boxShadow:step===s.n?"0 4px 14px rgba(108,99,255,.35)":"none",
                transition:"all .3s"}}>
                {step>s.n?"✓":s.ic}
              </div>
              <span style={{fontSize:10,fontWeight:700,color:step>=s.n?T.purple:T.gray,whiteSpace:"nowrap"}}>{s.label}</span>
            </div>
            {i<2&&<div style={{flex:1,height:2,borderRadius:2,margin:"0 8px",marginBottom:20,
              background:step>s.n?`linear-gradient(90deg,${T.green},${T.teal})`:T.grayLight,
              transition:"background .4s"}}/>}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step===1&&<div className="pe">
        <div style={{background:T.purpleLight,borderRadius:12,padding:"11px 16px",marginBottom:20,
          display:"flex",alignItems:"center",gap:10,border:`1px solid ${T.purpleMid}50`}}>
          <span style={{fontSize:18}}>👤</span>
          <span style={{fontSize:13,color:T.navyMid,fontWeight:600}}>Contact Information</span>
        </div>
        <div className="fg2">
          <FI label="Full Name" k="name" ph="e.g. Ravi Shankar" req/>
          <FI label="Email Address" k="email" type="email" ph="e.g. ravi@company.com" req/>
          <FI label="Phone Number" k="phone" ph="+91 98765 43210" req/>
          <FI label="Designation" k="designation" ph="e.g. Manager, Director"/>
          <div style={{gridColumn:"1/-1"}}><FI label="Address" k="address" type="textarea" ph="Office address (optional)..."/></div>
        </div>
      </div>}

      {/* Step 2 */}
      {step===2&&<div className="pe">
        <div style={{background:T.tealLight,borderRadius:12,padding:"11px 16px",marginBottom:20,
          display:"flex",alignItems:"center",gap:10,border:`1px solid ${T.teal}30`}}>
          <span style={{fontSize:18}}>📋</span>
          <span style={{fontSize:13,color:T.navyMid,fontWeight:600}}>Lead Details</span>
        </div>
        <div className="fg2">
          <FI label="Company Name" k="company" ph="e.g. Wipro Ltd." req/>
          <FI label="Product / Service" k="product" ph="e.g. ERP Suite" req/>
          <FI label="Lead Source" k="source" opts={["Website","Reference","Exhibition","Cold Call","Social Media","Manual Entry"]}/>
          <FI label="Status" k="status" opts={["New","Assigned","Follow-up","Quotation Sent","Won","Lost"]}/>
          <FI label="Assigned Executive" k="exec" opts={["","Rahul Sharma","Priya Mehta","Amit Kumar","Sneha Reddy"]}/>
          <FI label="Priority" k="priority" opts={["High","Medium","Low"]}/>
          <FI label="Estimated Value" k="value" ph="e.g. ₹1,20,000"/>
          <div style={{gridColumn:"1/-1"}}><FI label="Notes" k="notes" type="textarea" ph="Add any initial notes or requirements..."/></div>
        </div>
      </div>}

      {/* Step 3 */}
      {step===3&&<div className="pe">
        <div style={{background:T.amberLight,borderRadius:12,padding:"11px 16px",marginBottom:20,
          display:"flex",alignItems:"center",gap:10,border:`1px solid ${T.amber}30`}}>
          <span style={{fontSize:18}}>📅</span>
          <span style={{fontSize:13,color:T.navyMid,fontWeight:600}}>Schedule Follow-up (Optional)</span>
        </div>
        <div className="fg2" style={{marginBottom:16}}>
          <FI label="Follow-up Date" k="fuDate" type="date"/>
          <FI label="Follow-up Type" k="fuType" opts={["Phone Call","Meeting","Email","Demo","Site Visit"]}/>
        </div>
        <FI label="Follow-up Notes" k="fuNotes" type="textarea" ph="What should be covered in this follow-up?"/>

        {/* Preview */}
        <div style={{marginTop:24,background:`linear-gradient(135deg,${T.purpleLight},${T.tealLight}50)`,
          borderRadius:16,padding:"20px",border:`1.5px solid ${T.purpleMid}40`}}>
          <div style={{fontSize:11,fontWeight:700,color:T.purple,marginBottom:14,
            textTransform:"uppercase",letterSpacing:".06em"}}>Lead Summary Preview</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[["Name",form.name||"—"],["Company",form.company||"—"],
              ["Product",form.product||"—"],["Source",form.source],
              ["Status",form.status],["Value",form.value||"—"]].map(([k,v])=>(
              <div key={k} style={{background:"rgba(255,255,255,.75)",borderRadius:10,padding:"10px 12px"}}>
                <div style={{fontSize:10,color:T.gray,fontWeight:700,marginBottom:3}}>{k}</div>
                <div style={{fontSize:13,fontWeight:600,color:T.navy}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>}

      {/* Footer */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
        marginTop:28,paddingTop:20,borderTop:`1.5px solid ${T.grayLight}`}}>
        <div>{step>1&&<button className="crm-btn btn-g" onClick={()=>setStep(s=>s-1)}>← Back</button>}</div>
        <div style={{display:"flex",gap:10}}>
          <button className="crm-btn btn-g" onClick={onClose}>Cancel</button>
          {step<3
            ?<button className="crm-btn btn-p" onClick={next}>Next Step →</button>
            :<button className="crm-btn btn-p" onClick={onClose}
              style={{background:`linear-gradient(135deg,${T.green},#059669)`}}>✓ Create Lead</button>}
        </div>
      </div>
    </div>
  </div>;
};

// ── APP ──
export default function App(){
  const [tab,setTab]=useState("dashboard");
  const [modal,setModal]=useState(false);
  const TABS=[
    {id:"dashboard",label:"Dashboard", ic:"▦"},
    {id:"leads",    label:"Leads Table",ic:"☰"},
    {id:"followups",label:"Follow-ups", ic:"📋"},
  ];
  return <>
    <style>{G}</style>
   <div 
  style={{
    minHeight: "100vh",
  
    margin: "0 auto",
    background: T.bg,
    fontFamily: "'Poppins', sans-serif"
  }}
>
      {/* Nav */}
      {/* <div style={{background:T.bgCard,borderBottom:`1.5px solid ${T.border}`,
        position:"sticky",top:0,zIndex:100,
        boxShadow:"0 2px 24px rgba(100,116,139,.08)"}}>
        <div style={{maxWidth:1440,margin:"0 auto",padding:"0 24px",
          display:"flex",justifyContent:"space-between",alignItems:"center",
          minHeight:66,flexWrap:"wrap",gap:10,paddingTop:8,paddingBottom:8}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:40,height:40,borderRadius:12,
              background:"linear-gradient(135deg,#6C63FF,#8B5CF6)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:18,color:"#fff",boxShadow:"0 4px 14px rgba(108,99,255,.35)"}}>◈</div>
            <div>
              <div style={{fontSize:15,fontWeight:800,color:T.navy,letterSpacing:"-0.02em"}}>LeadFlow CRM</div>
              <div style={{fontSize:10,color:T.gray}}>Lead Management System</div>
            </div>
          </div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {TABS.map(t=>(
              <button key={t.id} className={`tp ${tab===t.id?"on":"off"}`}
                style={{fontSize:12,padding:"7px 18px"}} onClick={()=>setTab(t.id)}>
                {t.ic} {t.label}
              </button>
            ))}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:10,background:T.amberLight,
              display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",position:"relative"}}>
              <span style={{fontSize:17}}>🔔</span>
              <span style={{position:"absolute",top:7,right:7,width:7,height:7,
                borderRadius:"50%",background:T.rose,border:"1.5px solid #fff"}}/>
            </div>
            <button className="crm-btn btn-p" style={{fontSize:13}} onClick={()=>setModal(true)}>+ Add New Lead</button>
         <div style={{width:36,height:36,borderRadius:"50%",
              background:"linear-gradient(135deg,#6C63FF,#8B5CF6)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:12,fontWeight:800,color:"#fff",cursor:"pointer",
              boxShadow:"0 3px 12px rgba(108,99,255,.3)"}}>RS</div> 
          </div>
        </div>
      </div> */}

      {/* Page Content */}
      <div style={{maxWidth:1440,margin:"0 auto",padding:"28px 6px"}}>
        <div style={{marginBottom:22}}>
          <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:T.gray,marginBottom:8}}>
            <span style={{color:T.purple,fontWeight:700,cursor:"pointer"}}>CRM</span>
            <span>/</span><span>Lead Management</span>
            <span>/</span>
            <span style={{color:T.navy,fontWeight:600}}>
              {tab==="dashboard"?"Dashboard":tab==="leads"?"Leads Table":"Follow-ups"}
            </span>
          </div>
          <h1 style={{fontSize:24,fontWeight:900,color:T.navy,margin:0,letterSpacing:"-0.02em"}}>
            {tab==="dashboard"&&"Lead Generation & Management"}
            {tab==="leads"&&"Leads Table"}
            {tab==="followups"&&"Follow-ups Tracker"}
          </h1>
        </div>
        {tab==="dashboard"&&<DashPage/>}
        {tab==="leads"&&<LeadsPage onAdd={()=>setModal(true)}/>}
        {tab==="followups"&&<FUPage/>}
      </div>
    </div>
    {modal&&<AddModal onClose={()=>setModal(false)}/>}
  </>;
}