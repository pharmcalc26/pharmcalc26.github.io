var KEY="pharmcalc_disclaimer_v1";
function acked(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
function setAck(){try{localStorage.setItem(KEY,"1")}catch(e){}}
var $=function(i){return document.getElementById(i)};
var ag=$("ag"),go=$("go");
ag.onchange=function(){go.disabled=!ag.checked};
go.onclick=function(){if(!ag.checked)return;setAck();unlock()};
function unlock(){$("gate").style.display="none";document.body.classList.remove("locked");$("app").removeAttribute("inert");route()}
function lock(){$("app").setAttribute("inert","")}

var R={
cg:"Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31-41.",
dev:"Devine BJ. Gentamicin therapy. Drug Intell Clin Pharm. 1974;8:650-655.",
win:"Winter ME. Basic Clinical Pharmacokinetics. 5th ed. Philadelphia, PA: Lippincott Williams & Wilkins; 2010.",
ryb:"Rybak MJ, Le J, Lodise TP, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline and review. Am J Health Syst Pharm. 2020;77(11):835-864.",
pay:"Payne RB, Little AJ, Williams RB, Milner JR. Interpretation of serum calcium in patients with abnormal serum proteins. Br Med J. 1973;4(5893):643-646.",
mos:"Mosteller RD. Simplified calculation of body-surface area. N Engl J Med. 1987;317(17):1098.",
map:"DeMers D, Wachs D. Physiology, Mean Arterial Pressure. In: StatPearls. Treasure Island, FL: StatPearls Publishing.",
ssc:"Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143.",
ash:"Ashton CH. Benzodiazepines: How They Work and How to Withdraw (The Ashton Manual). Newcastle upon Tyne, UK; 2002.",
mei:"Meikle AW, Tyler FH Jr. Potency and duration of action of glucocorticoids. Am J Med. 1977;63(2):200-207.",
wen:"Weng TC, Yang YH, Lin SJ, Tai SH. A systematic review and meta-analysis on the therapeutic equivalence of statins. J Clin Pharm Ther. 2010;35(2):139-151.",
lab:"Manufacturer prescribing information (FDA-approved labeling) for each agent; verify against current labeling.",
cdc:"Dowell D, Ragan KR, Jones CM, Baldwin GT, Chou R. CDC clinical practice guideline for prescribing opioids for pain, United States, 2022. MMWR Recomm Rep. 2022;71(RR-3):1-95.",
ctc:"National Cancer Institute. Common Terminology Criteria for Adverse Events (CTCAE) v5.0. Bethesda, MD: U.S. Department of Health and Human Services; 2017.",
ink:"Inker LA, Eneanya ND, Coresh J, et al. New creatinine- and cystatin C-based equations to estimate GFR without race. N Engl J Med. 2021;385(19):1737-1749.",
kdg:"Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2012 clinical practice guideline for the evaluation and management of chronic kidney disease. Kidney Int Suppl. 2013;3(1):1-150.",
nico:"Nicolau DP, Freeman CD, Belliveau PP, Nightingale CH, Ross JW, Quintiliani R. Experience with a once-daily aminoglycoside program administered to 2,184 adult patients. Antimicrob Agents Chemother. 1995;39(3):650-655.",
hol:"Holliday MA, Segar WE. The maintenance need for water in parenteral fluid therapy. Pediatrics. 1957;19(5):823-832.",
nat:"Nathan DM, Kuenen J, Borg R, Zheng H, Schoenfeld D, Heine RJ. Translating the A1C assay into estimated average glucose values. Diabetes Care. 2008;31(8):1473-1478.",
rum:"Rumack BH, Matthew H. Acetaminophen poisoning and toxicity. Pediatrics. 1975;55(6):871-876.",
dart:"Dart RC, Mullins ME, Matoushek T, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739.",
acet:"Acetadote (acetylcysteine) injection. Prescribing information. Current labeling.",
ped:"Taketomo CK, Hodding JH, Kraus DM. Pediatric & Neonatal Dosage Handbook. Hudson, OH: Lexicomp (current edition).",
aap:"Sullivan JE, Farrar HC; Section on Clinical Pharmacology and Therapeutics; Committee on Drugs. Fever and antipyretic use in children. Pediatrics. 2011;127(3):580-587.",
vitk:"American Academy of Pediatrics Committee on Fetus and Newborn. Controversies concerning vitamin K and the newborn. Pediatrics. 2003;112(1):191-192.",
nrp:"Weiner GM, Zaichkin J, eds. Textbook of Neonatal Resuscitation (NRP). 8th ed. Itasca, IL: American Academy of Pediatrics; 2021.",
gel:"Harris DL, Weston PJ, Signal M, Chase JG, Harding JE. Dextrose gel for neonatal hypoglycaemia (the sugar babies study): a randomised, double-blind, placebo-controlled trial. Lancet. 2013;382(9910):2077-2083.",
sch:"Schwartz GJ, Muñoz A, Schneider MF, et al. New equations to estimate GFR in children with CKD. J Am Soc Nephrol. 2009;20(3):629-637.",
mtz:"Matzke GR, McGory RW, Halstenson CE, Keane WF. Pharmacokinetics of vancomycin in patients with various degrees of renal function. Antimicrob Agents Chemother. 1984;25(4):433-437.",
gah:"Gahart BL, Nazareno AR. Intravenous Medications. St. Louis, MO: Elsevier (current edition)."
};
function lim(lo,hi,u,conv,name){return function(x){var b=conv?conv(x):x.n;var s=u?" "+u:"";return b<lo||b>hi?name+" of "+Math.round(b*100)/100+s+" is outside the plausible range ("+lo+" to "+hi+s+"). Check the value"+(u?" and the unit.":"."):""}}
function devine(sex,hin){return Math.max((sex==="male"?50:45.5)+2.3*Math.max(0,hin-60),45.5)}
var SEX={k:"sex",l:"Sex",sel:["male","female"]};
var WT=function(k,l){return{k:k,l:l,units:["kg","lbs"],chk:lim(0.3,350,"kg",function(x){return toKg(x)},"Weight")}};
var HT={k:"ht",l:"Height",units:["inches","cm"],chk:lim(30,250,"cm",function(x){return toIn(x)*2.54},"Height")};
var SCR={k:"scr",l:"Serum creatinine",step:"0.01",units:["mg/dL","µmol/L"],chk:lim(0.1,25,"mg/dL",function(x){return toMg(x)},"Serum creatinine")};
var AGE={k:"age",l:"Age (years)",chk:function(x){return x.n<18||x.n>120?"This calculator is validated in adults: enter an age from 18 to 120 years.":""}};
function toKg(f){return f.u==="lbs"?f.n/2.20462:f.n}
function toIn(f){return f.u==="cm"?f.n/2.54:f.n}
function toMg(f){return f.u==="µmol/L"?f.n/88.4:f.n}
var r2=function(x){return Math.round(x*100)/100};

var CALCS=[
{id:"crcl",name:"Creatinine Clearance",desc:"Cockcroft-Gault using actual, ideal and adjusted body weight",
 fields:[SEX,AGE,WT("wt","Weight"),HT,SCR],
 run:function(v){
  var w=toKg(v.wt),h=toIn(v.ht),s=toMg(v.scr);
  var ibw=devine(v.sex,h);
  var adj=ibw+0.4*(w-ibw);
  var cg=function(x){var c=((140-v.age.n)*x)/(72*s);if(v.sex==="female")c*=0.85;return r2(c)};
  return{rows:[["Actual body weight ("+r2(w)+" kg)",cg(w)+" mL/min"],["Ideal body weight ("+r2(ibw)+" kg)",cg(ibw)+" mL/min"],["Adjusted body weight ("+r2(adj)+" kg)",cg(adj)+" mL/min"]],
  note:"Cockcroft-Gault estimates are commonly interpreted using actual weight in underweight patients, ideal weight in normal-weight patients and adjusted weight in obesity. Choose per your institution’s policy. Ideal body weight uses the Devine formula and, as on the Ideal Body Weight page, is not allowed to fall below 45.5 kg."}},
 refs:["cg","dev","win"]},
{id:"vanc",name:"Vancomycin Dosing",desc:"Dose (nearest 250 mg) and interval for an AUC24 or a peak-and-trough target",
 fields:[{k:"meth",l:"Target method",sel:[["auc","AUC24-guided (preferred, Rybak 2020)"],["pt","Peak and trough"]],def:"auc"},SEX,AGE,WT("wt","Actual body weight"),HT,SCR,
  {k:"ta",l:"Target AUC24 (mg·h/L)",def:"500",step:"1",show:function(g){return g("meth")==="auc"}},
  {k:"tp",l:"Target peak, not above (mg/L)",def:"40",step:"0.1",show:function(g){return g("meth")==="pt"}},{k:"tt",l:"Target trough, not below (mg/L)",def:"10",step:"0.1",show:function(g){return g("meth")==="pt"}}],
 run:function(v){
  var w=toKg(v.wt),s=toMg(v.scr),au=v.meth==="auc",TA=au?v.ta.n:0,P=au?0:v.tp.n,T=au?0:v.tt.n;
  if(!au&&T>=P)throw new Error("Target trough must be lower than target peak.");
  var c=((140-v.age.n)*w)/(72*s);if(v.sex==="female")c*=0.85;
  if(c<=0)throw new Error("Creatinine clearance is not positive with these inputs. Check age and creatinine.");
  var ke=0.00083*c+0.0044,vd=0.7*w,cl=ke*vd,t12=0.693/ke;
  var pkf=function(D,tau){var ti=Math.max(1,D/1000),k0=D/ti,mx=(k0/cl)*(1-Math.exp(-ke*ti))/(1-Math.exp(-ke*tau)),mn=mx*Math.exp(-ke*(tau-ti));return{D:D,tau:tau,ti:ti,pk:mx,tr:mn,auc:(D*24/tau)/cl}};
  var score=au?function(r){r.ok=r.auc>=400&&r.auc<=600;return Math.abs(r.auc-TA)/TA+(r.ok?0:1)+([8,12,24].indexOf(r.tau)<0?0.15:0)+Math.abs(r.tau-12)/12000}
   :function(r){var vio=Math.max(0,(r.pk-P)/P)+Math.max(0,(T-r.tr)/T);r.ok=vio===0;return vio>0?1000+vio:(P-r.pk)/P+(r.tr-T)/T};
  var TAUS=[6,8,12,18,24,36,48,72],cand=[];
  TAUS.forEach(function(tau){var b=null;for(var D=250;D<=2000;D+=250){var r=pkf(D,tau);r.sc=score(r);if(!b||r.sc<b.sc)b=r}cand.push(b)});
  var rec=cand[0];cand.forEach(function(r){if(r.sc<rec.sc)rec=r});
  var rows=[["Creatinine clearance (actual weight)",r2(c)+" mL/min"],["Estimated elimination rate / half-life",ke.toFixed(4)+" per h / "+r2(t12)+" h"],["Estimated Vd (0.7 L/kg)",r2(vd)+" L"],["Target",au?"AUC24 "+TA+" mg·h/L":"peak ≤ "+P+" mg/L, trough ≥ "+T+" mg/L"],
   ["Suggested regimen",rec.D+" mg IV every "+rec.tau+" hours (infuse over "+r2(rec.ti)+" h)"],["Total daily dose",Math.round(rec.D*24/rec.tau)+" mg/day"],["Dose per kg",r2(rec.D/w)+" mg/kg"],["Estimated AUC24 at steady state",Math.round(rec.auc)+" mg·h/L"],["Predicted peak (end of infusion)",r2(rec.pk)+" mg/L"],["Predicted trough",r2(rec.tr)+" mg/L"]];
  var warn=[];
  if(!rec.ok)warn.push(au?"No dose of 2,000 mg or less in 250 mg steps at the standard intervals gives an AUC24 of 400-600 mg·h/L. The closest regimen is shown; use measured levels.":"No dose of 2,000 mg or less in 250 mg steps at the standard intervals meets both targets. The closest regimen is shown; targets may be unrealistic for this patient’s renal function.");
  if(au&&(TA<400||TA>600))warn.push("The target AUC24 you entered is outside the 400-600 mg·h/L range in current guidance.");
  if(rec.D/w>20)warn.push("The suggested dose is above 20 mg/kg per dose; confirm it is appropriate.");
  if(rec.D*24/rec.tau>4000)warn.push("The total daily dose is above 4,000 mg/day, which carries a higher risk of nephrotoxicity; consider infectious diseases input or a continuous infusion, and follow levels closely.");
  if(c<15)warn.push("CrCl is below 15 mL/min: this population model is unreliable, so use measured levels and your renal replacement protocol.");
  if(!au&&(rec.auc<400||rec.auc>600))warn.push("Estimated AUC24 ("+Math.round(rec.auc)+" mg·h/L) is outside the 400-600 mg·h/L range targeted by current guidance.");
  return{rows:rows,warn:warn.join(" "),note:"One-compartment population model: ke = 0.00083 × CrCl + 0.0044 per h and Vd = 0.7 L/kg (Matzke 1984), infused at no more than 1 g/h (minimum 1 h), at steady state. AUC-guided dosing to an AUC24 of 400-600 mg·h/L is preferred for serious MRSA infections (Rybak 2020); the peak-and-trough method is kept for protocols that still use it. The suggested regimen is the dose in 250 mg steps (maximum 2,000 mg per dose) and the interval (6, 8, 12, 18, 24, 36, 48, 72 h) closest to the target, preferring every 8, 12 or 24 hours. A loading dose of 20-35 mg/kg (commonly capped at 2,000-3,000 mg) is used in seriously ill patients and is not calculated here. Peak is at the end of infusion, so a level drawn 1 h after infusion will be lower. CrCl uses actual body weight, which may overestimate renal function in obesity. This is a starting estimate: confirm with measured levels."}},
 refs:["mtz","ryb","cg","win"]},

{id:"ibw",name:"Ideal Body Weight",desc:"Devine IBW, adjusted weight, BMI and BSA",
 fields:[HT,WT("wt","Body weight"),SEX],
 run:function(v){
  var w=toKg(v.wt),hin=toIn(v.ht),hc=hin*2.54;
  var ibw=devine(v.sex,hin);
  var adj=ibw+0.4*(w-ibw),lean=w-w*0.3,bmi=w/Math.pow(hc/100,2),tw=22.5*Math.pow(hc/100,2),bsa=Math.sqrt(hc*w/3600),pct=(w-ibw)/ibw*100;
  return{rows:[["Ideal body weight (Devine)",ibw.toFixed(2)+" kg"],["Percent above IBW",pct.toFixed(1)+"%"],["Adjusted body weight",adj.toFixed(2)+" kg"],["Lean body weight (assumes 30% body fat)",lean.toFixed(2)+" kg"],["BMI",bmi.toFixed(2)+" kg/m²"],["Weight at BMI 22.5",tw.toFixed(2)+" kg"],["BSA (Mosteller)",bsa.toFixed(2)+" m²"]],
  note:"IBW uses the Devine formula and is not allowed to fall below 45.5 kg. Lean body weight here is a rough estimate that assumes 30% body fat; where lean weight matters for dosing, use the Janmahasatian formula instead."}},
 refs:["dev","mos","win"]},
{id:"ca",name:"Corrected Calcium",desc:"Total calcium corrected for low albumin",
 fields:[{k:"ca",l:"Total calcium",step:"0.01",units:["mg/dL","mmol/L"],chk:lim(2,20,"mg/dL",function(x){return x.u==="mmol/L"?x.n*4.008:x.n},"Total calcium")},{k:"alb",l:"Serum albumin",step:"0.1",units:["g/dL","g/L"],chk:lim(0.5,7,"g/dL",function(x){return x.u==="g/L"?x.n/10:x.n},"Albumin")},{k:"nalb",l:"Normal albumin (e.g., 4.0 g/dL)",step:"0.1",units:["g/dL","g/L"],chk:lim(3,5,"g/dL",function(x){return x.u==="g/L"?x.n/10:x.n},"Normal albumin")}],
 run:function(v){
  var ca=v.ca.u==="mmol/L"?v.ca.n*4.008:v.ca.n,al=v.alb.u==="g/L"?v.alb.n/10:v.alb.n,na=v.nalb.u==="g/L"?v.nalb.n/10:v.nalb.n;
  var c=ca+0.8*(na-al);
  return{rows:[["Corrected calcium",c.toFixed(2)+" mg/dL"],["Equivalent",(c/4.008).toFixed(2)+" mmol/L"]],
  note:"Corrected Ca = total Ca + 0.8 × (normal albumin − measured albumin). Correction equations are imprecise in critical illness; ionized calcium is preferred when accuracy matters."}},
 refs:["pay"]},
{id:"map",name:"Mean Arterial Pressure",desc:"MAP from systolic and diastolic pressure",
 fields:[{k:"sys",l:"Systolic BP (mmHg)",chk:lim(40,300,"mmHg",null,"Systolic pressure")},{k:"dia",l:"Diastolic BP (mmHg)",chk:lim(10,200,"mmHg",null,"Diastolic pressure")}],
 run:function(v){
  if(v.dia.n>v.sys.n)throw new Error("Diastolic pressure cannot be greater than systolic pressure");
  var m=Math.round((v.dia.n+(v.sys.n-v.dia.n)/3)*10)/10,t,c;
  if(m<60){t="Low (may indicate shock)";c="bad"}else if(m<70){t="Borderline low";c="mid"}else if(m<=100){t="Normal";c="ok"}else if(m<120){t="Elevated";c="mid"}else{t="High";c="bad"}
  return{rows:[["Mean arterial pressure",m+" mmHg"],["Interpretation",'<span class="'+c+'">'+t+"</span>"]],html:1,
  note:"MAP = diastolic + ⅓ (systolic − diastolic). Many septic shock guidelines use an initial MAP target of 65 mmHg; individualize targets."}},
 refs:["map","ssc"]},
{id:"drip",name:"IV Drip Rate",desc:"Drops per minute from volume, drop factor and time",
 fields:[{k:"vol",l:"Volume (mL)",chk:lim(1,10000,"mL",null,"Volume")},{k:"df",l:"Drop factor (gtts/mL, e.g., 10, 15, 20, 60)",chk:lim(5,100,"gtts/mL",null,"Drop factor")},{k:"hr",l:"Infusion time (hours)",step:"0.1",chk:lim(0.05,96,"h",null,"Infusion time")}],
 run:function(v){
  var g=r2(v.vol.n*v.df.n/(v.hr.n*60));
  return{rows:[["Volume",v.vol.n+" mL"],["Drop factor",v.df.n+" gtts/mL"],["Infusion time",v.hr.n+" h"],["Drip rate",g+" gtts/min"]],
  note:"Drops/min = (volume in mL × drop factor) ÷ time in minutes. Drops can only be counted in whole numbers; verify with the pump or tubing label."}},
 refs:["gah"]}
];

/* Approximate equivalence tiers, in total mg/day: doses at the same position in each list are treated as roughly equivalent; null means no dose at that level */
var TIERS={
ace:{drugs:{"Lisinopril":[5,10,20,40],"Enalapril":[5,10,20,40],"Benazepril":[5,10,20,40],"Quinapril":[5,10,20,40],"Fosinopril":[5,10,20,40],"Ramipril":[1.25,2.5,5,10],"Captopril":[25,50,100,150],"Perindopril":[2,4,8,16],"Moexipril":[3.75,7.5,15,30],"Trandolapril":[1,2,4,8]},
 freq:{"Captopril":" (given in 2 to 3 divided doses)"},
 extra:"Equivalence is for blood pressure effect. Heart failure target doses are agent-specific and come from the trials, not from this table. Check renal function and potassium after any switch."},
arb:{drugs:{"Losartan":[25,50,100,null],"Valsartan":[40,80,160,320],"Irbesartan":[75,150,300,null],"Candesartan":[4,8,16,32],"Olmesartan":[10,20,40,null],"Telmisartan":[20,40,80,null]},
 extra:"Losartan is often given twice daily; the others are usually once daily. Eprosartan has been removed because it is no longer marketed in the US."},
statin:{drugs:{"Atorvastatin":[null,10,20,40,80,null],"Rosuvastatin":[null,null,5,10,20,40],"Simvastatin":[10,20,40,80,null,null],"Pravastatin":[20,40,80,null,null,null],"Lovastatin":[20,40,80,null,null,null],"Fluvastatin":[40,80,null,null,null,null],"Pitavastatin":[1,2,4,null,null,null]},
 restrict:{"Simvastatin":{"80":"Simvastatin 80 mg/day is not recommended for new patients because of myopathy risk (FDA 2011); it is restricted to patients already taking it for 12 months or more without muscle toxicity. Choose a different statin."}},
 extra:"Tiers follow LDL-lowering intensity. Pitavastatin has no dose above 4 mg/day and fluvastatin none above 80 mg/day, so the high-intensity tiers are empty for them. Simvastatin and lovastatin have lower maximum doses with several interacting drugs."}
};
function tierCalc(id,name,desc,key,def,refs){
 var T=TIERS[key],D=T.drugs,names=Object.keys(D);
 return{id:id,g:"conv",name:name,desc:desc,refs:refs,
  fields:[{k:"src",l:"Current drug",sel:names,def:def[0]},
   {k:"dose",l:"Current total daily dose (mg/day)",def:def[1],opts:function(g){return D[g("src")].filter(function(x){return x!==null}).map(String)}},
   {k:"tgt",l:"Convert to",def:def[2],opts:function(g){return names.filter(function(n){return n!==g("src")})}}],
  run:function(v){var i=D[v.src].indexOf(parseFloat(v.dose)),t=D[v.tgt];if(i<0||!t)throw new Error("Choose a current dose from the list.");
   var d=t[i],fr=function(n){return(T.freq&&T.freq[n])||""},out,warn="";
   if(d!==null&&d!==undefined){var rs=T.restrict&&T.restrict[v.tgt]&&T.restrict[v.tgt][String(d)];
    if(rs){out="No recommended equivalent";warn=rs}else out=d+" mg/day "+v.tgt+fr(v.tgt)}
   else{var av=[];t.forEach(function(x,j){if(x!==null)av.push(j)});var lo=av[0],hi=av[av.length-1];
    out=i>hi?"No equivalent dose: the highest listed "+v.tgt+" dose ("+t[hi]+" mg/day) is less intensive":"No equivalent dose: the lowest listed "+v.tgt+" dose ("+t[lo]+" mg/day) is more intensive"}
   return{rows:[["Current",v.src+" "+v.dose+" mg/day"+fr(v.src)],["Approximate equivalent",out]],warn:warn,
   note:"Doses in the same tier of the underlying table are treated as roughly equivalent, and every conversion is reversible. Published equivalence tables differ, so these are approximations, not substitutes for labeling, guidelines or protocol. Check the target drug’s renal and hepatic limits and interactions, and monitor the response after switching. "+(T.extra||"")}}}}
/* mg of each drug roughly equivalent to diazepam 10 mg PO (Ashton Manual values for the oral agents) */
var BZ={"Alprazolam (Xanax) PO":0.5,"Chlordiazepoxide (Librium) PO":25,"Clonazepam (Klonopin) PO":0.5,"Diazepam (Valium) PO":10,"Lorazepam (Ativan) PO":1,"Midazolam (Versed) PO":7.5,"Oxazepam (Serax) PO":20,"Temazepam (Restoril) PO":20,"Triazolam (Halcion) PO":0.5,"Diazepam (Valium) IV":10,"Lorazepam (Ativan) IV":2,"Midazolam (Versed) IV":5};
var ST={hydrocortisone:["Hydrocortisone",20],prednisone:["Prednisone",5],prednisolone:["Prednisolone",5],methylprednisolone:["Methylprednisolone",4],dexamethasone:["Dexamethasone",0.75],betamethasone:["Betamethasone",0.6],triamcinolone:["Triamcinolone",4]};
var stOpts=Object.keys(ST).map(function(k){return[k,ST[k][0]]});
var FORMS=[["po","PO"],["iv","IV"]];
/* Conversion factors from the CDC 2022 clinical practice guideline MME table */
var OPI={morphine:["Morphine PO",1],codeine:["Codeine PO",0.15],oxycodone:["Oxycodone PO",1.5],hydrocodone:["Hydrocodone PO",1],hydromorphone:["Hydromorphone PO",5],oxymorphone:["Oxymorphone PO",3],tramadol:["Tramadol PO",0.2]};
var opiOpts=Object.keys(OPI).map(function(k){return[k,OPI[k][0]]});
function mmeRows(m){var f=function(x){return Math.round(x*100)/100},rg=function(x){return f(x*0.5)+" to "+f(x*0.75)+" mg/day"};
 return[["Total MME",f(m)+" mg/day"],["Oral morphine, full equivalent",f(m)+" mg/day"],["Oral morphine, after a 25-50% reduction",rg(m)],["Oral oxycodone, full equivalent",f(m/1.5)+" mg/day"],["Oral oxycodone, after a 25-50% reduction",rg(m/1.5)],["Oral hydrocodone, full equivalent",f(m)+" mg/day"],["Oral hydrocodone, after a 25-50% reduction",rg(m)]]}
var MNOTE="Factors are from the CDC 2022 guideline table (morphine 1, hydrocodone 1, codeine 0.15, tramadol 0.2, oxycodone 1.5, oxymorphone 3, hydromorphone 5, transdermal fentanyl 2.4 per mcg/hr); tramadol and hydromorphone differ from the 2016 values, so confirm against the table your institution uses. MME is for assessing overdose risk, not for switching opioids: equianalgesic values do not account for incomplete cross-tolerance, so the reduced ranges above are the usual starting point when rotating, with close monitoring and breakthrough cover. Methadone and sublingual buprenorphine are intentionally excluded because their conversions are non-linear or dose-dependent and need a dedicated reference.";
var CONV=[
tierCalc("ace","ACE Inhibitor Converter","Approximate equivalent daily doses between ACE inhibitors","ace",["Lisinopril","20","Enalapril"],["lab"]),
tierCalc("arb","ARB Converter","Approximate equivalent daily doses between ARBs","arb",["Losartan","50","Valsartan"],["lab"]),
tierCalc("statin","Statin Converter","Equivalent daily doses between statins, by LDL-lowering intensity","statin",["Atorvastatin","20","Simvastatin"],["wen","lab"]),
{id:"benzo",g:"conv",name:"Benzodiazepine Equivalency",desc:"Dose equivalents between benzodiazepines (PO and IV)",refs:["ash","lab"],
 fields:[{k:"src",l:"Current drug",sel:Object.keys(BZ),def:"Diazepam (Valium) PO"},{k:"dose",l:"Current dose (mg)",step:"0.01",chk:lim(0.01,200,"mg",null,"Dose")},{k:"tgt",l:"Convert to",sel:Object.keys(BZ),def:"Lorazepam (Ativan) PO"}],
 run:function(v){var d=Math.round(v.dose.n*BZ[v.tgt]/BZ[v.src]*100)/100,warn="";
  if(/PO$/.test(v.src)!==/PO$/.test(v.tgt))warn="This converts between an oral and an intravenous agent. Route changes alter onset, peak effect and bioavailability, so the figure shown is only a rough guide: use a route-specific reference and monitor sedation and respiration.";
  return{rows:[["Current",v.dose.n+" mg "+v.src],["Approximate equivalent",d+" mg "+v.tgt]],warn:warn,note:"Oral equivalents follow the Ashton Manual (diazepam 10 mg = alprazolam 0.5 mg = chlordiazepoxide 25 mg = clonazepam 0.5 mg = lorazepam 1 mg = oxazepam 20 mg = temazepam 20 mg); parenteral equivalents follow common practice (diazepam 10 mg IV = lorazepam 2 mg IV = midazolam 5 mg IV). Values vary between references and do not account for incomplete cross-tolerance. Individualize, and reduce and monitor when switching, especially in older adults and when converting from short- to long-acting agents."}}},
{id:"steroid",g:"conv",name:"Steroid Equivalency",desc:"Glucocorticoid dose equivalents",refs:["mei","lab"],
 fields:[{k:"fd",l:"Current drug",sel:stOpts,def:"prednisone"},{k:"ff",l:"Current route",sel:FORMS,def:"po"},{k:"dose",l:"Current dose (mg)",step:"0.01"},{k:"td",l:"Convert to",sel:stOpts,def:"dexamethasone"},{k:"tf",l:"Target route",sel:FORMS,def:"iv"}],
 run:function(v){var o=Math.round(v.dose.n/ST[v.fd][1]*ST[v.td][1]*100)/100;
  return{rows:[["Current",v.dose.n+" mg "+ST[v.fd][0]+" "+v.ff.toUpperCase()],["Approximate equivalent",o+" mg "+ST[v.td][0]+" "+v.tf.toUpperCase()]],note:"Based on anti-inflammatory potency (hydrocortisone 20 mg = prednisone 5 mg = methylprednisolone 4 mg = dexamethasone 0.75 mg). Mineralocorticoid activity, duration of action and bioavailability are not accounted for."}}},
{id:"mme",g:"conv",name:"Morphine MME (PO Only)",desc:"Morphine milligram equivalents for oral opioids",refs:["cdc"],
 fields:[{k:"op",l:"Opioid",sel:opiOpts,def:"morphine"},{k:"dose",l:"Total daily dose (mg/day)",step:"0.1"}],
 run:function(v){return{rows:mmeRows(v.dose.n*OPI[v.op][1]),note:MNOTE}}},
{id:"mmepatch",g:"conv",name:"Morphine MME (PO & Patches)",desc:"MME for oral opioids and transdermal fentanyl",refs:["cdc"],
 fields:[{k:"op",l:"Opioid",sel:opiOpts.concat([["fentanyl","Fentanyl patch (mcg/hr)"]]),def:"morphine"},{k:"dose",l:"Dose (mg per administration; for fentanyl patch, mcg/hr)",step:"0.1"},{k:"fr",l:"Frequency (oral only; ignored for fentanyl patch)",sel:[["1","Once daily (24 h)"],["2","Every 12 h (×2)"],["3","Every 8 h (×3)"]],def:"1"}],
 run:function(v){var m=v.op==="fentanyl"?v.dose.n*2.4:v.dose.n*parseInt(v.fr,10)*OPI[v.op][1];
  return{rows:mmeRows(m),note:MNOTE+" For a fentanyl patch, enter the labeled mcg/hr rate; the factor used is 2.4 MME mg/day per mcg/hr."}}}
];
(function(){var c=CONV.filter(function(x){return x.id==="statin"})[0],r=c.run;c.run=function(v){var o=r(v),w=[];
 if(v.src==="Atorvastatin"&&v.tgt==="Simvastatin"&&v.dose==="80")w.push("Atorvastatin 80 mg at 1:2 would be simvastatin 160 mg, which exceeds the 80 mg maximum, so 80 mg is shown.");
 if(v.src==="Simvastatin"&&v.tgt==="Atorvastatin"&&v.dose==="10")w.push("5 mg is not a standard atorvastatin tablet strength (10, 20, 40, 80 mg).");
 if(w.length)o.warn=w.join(" ");return o}})();
CALCS.forEach(function(c){c.g=c.g||"clin"});
CALCS=CALCS.concat(CONV);
var AGT={"Gentamicin":{"life-threatening":[8,2],"severe":[6,1.5],"urinary":[4,1]},"Tobramycin":{"life-threatening":[8,2],"severe":[6,1.5],"urinary":[4,1]}};
var NEWC=[
{id:"anc",g:"clin",name:"ANC Calculator",desc:"Absolute neutrophil count and neutropenia severity",refs:["ctc"],
 fields:[{k:"wbc",l:"WBC count (10^9/L, equal to 10³/µL)",step:"0.01",z:1,chk:lim(0,500,"10^9/L",null,"WBC count")},{k:"neu",l:"Neutrophils (%)",step:"0.1",z:1,chk:lim(0,100,"%",null,"Neutrophils")},{k:"bnd",l:"Bands (%), optional",step:"0.1",opt:1,z:1,chk:lim(0,100,"%",null,"Bands")}],
 run:function(v){if(v.neu.n+v.bnd.n>100)throw new Error("Neutrophils plus bands must be between 0% and 100%.");
  var a=Math.round(v.wbc.n*1000*((v.neu.n+v.bnd.n)/100)*10)/10,t=a<500?"Severe neutropenia":a<1000?"Moderate neutropenia":a<1500?"Mild neutropenia":"Within typical range";
  return{rows:[["Absolute neutrophil count",a+" cells/µL"],["Category",t]],note:"ANC = WBC × (neutrophils % + bands %) ÷ 100, with WBC in cells/µL. Thresholds here: <500 severe, 500-999 moderate, 1,000-1,499 mild. Interpretation depends on the clinical context and the laboratory’s reference range."}}},
{id:"gfr",g:"clin",name:"GFR Calculator",desc:"Estimated GFR (CKD-EPI 2021, race-free) with CKD category",refs:["ink","kdg"],
 fields:[SEX,AGE,SCR],
 run:function(v){var s=toMg(v.scr),f=v.sex==="female",k=f?0.7:0.9,a=f?-0.241:-0.302;
  var g=142*Math.pow(Math.min(s/k,1),a)*Math.pow(Math.max(s/k,1),-1.2)*Math.pow(0.9938,v.age.n)*(f?1.012:1),r=Math.round(g);
  var c,i;if(r>=90){c="G1";i="Normal or high kidney function"}else if(r>=60){c="G2";i="Mildly decreased kidney function"}else if(r>=45){c="G3a";i="Mildly to moderately decreased kidney function"}else if(r>=30){c="G3b";i="Moderately to severely decreased kidney function"}else if(r>=15){c="G4";i="Severely decreased kidney function"}else{c="G5";i="Kidney failure (may require dialysis)"}
  return{rows:[["eGFR",(Math.round(g*100)/100)+" mL/min/1.73 m²"],["GFR category",c],["Interpretation",i]],note:"CKD-EPI 2021 creatinine equation. eGFR is not valid in acute kidney injury or unstable creatinine, and is normalized to 1.73 m² body surface area; for drug dosing, many references use Cockcroft-Gault creatinine clearance instead. Categories also depend on albuminuria and persistence over 3 months."}}},
{id:"amino",g:"clin",name:"Aminoglycosides",desc:"Gentamicin and tobramycin dose (nearest 50 mg) and interval by CrCl",refs:["nico","dev","cg","win"],
 fields:[{k:"drug",l:"Drug",sel:["Gentamicin","Tobramycin"]},SEX,AGE,WT("wt","Actual body weight"),HT,SCR,
  {k:"type",l:"Dosing method",sel:[["conventional","Conventional (multiple daily doses)"],["extended","Extended-interval (once daily)"]]},
  {k:"sev",l:"Infection severity (conventional targets)",sel:[["life-threatening","Life-threatening"],["severe","Severe"],["urinary","Urinary tract"]],def:"severe",show:function(g){return g("type")==="conventional"}}],
 run:function(v){var w=toKg(v.wt),hin=toIn(v.ht),s=toMg(v.scr);
  var ibw=devine(v.sex,hin);
  var dw=Math.min(w,ibw),dt=dw===ibw?"Ideal body weight":"Actual body weight";
  var cr=function(x){var c=((140-v.age.n)*x)/(72*s);if(v.sex==="female")c*=0.85;return Math.round(c*100)/100};
  var c1=cr(w),c2=cr(dw),vd=Math.round(dw*0.25*100)/100,rows=[["Dosing weight ("+dt+")",r2(dw)+" kg"],["Ideal body weight",r2(ibw)+" kg"],["CrCl (actual weight)",c1+" mL/min"],["CrCl (dosing weight, used for interval)",c2+" mL/min"],["Estimated Vd (0.25 L/kg)",vd+" L"]],warn="";
  var r50=function(x){return Math.max(50,Math.round(x/50)*50)};
  var dose=function(label,mgkg){var raw=dw*mgkg;return[label+" ("+mgkg+" mg/kg = "+Math.round(raw)+" mg)",r50(raw)+" mg"]};
  if(v.type==="conventional"){var t=AGT[v.drug][v.sev];
   var iv=c2>60?"Every 8 hours":c2>=40?"Every 12 hours":c2>=20?"Every 24 hours":"Every 48 hours, guided by levels";
   rows.push(dose("Loading dose, rounded to 50 mg",2),dose("Maintenance dose, rounded to 50 mg",1.5),["Dosing interval for CrCl "+c2+" mL/min",iv],["Suggested peak target",t[0]+" mg/L"],["Suggested trough target","<"+t[1]+" mg/L"]);
   if(c2<20)warn="CrCl is below 20 mL/min: the interval is only a starting point. Obtain levels and give the next dose only when the level is below target."}
  else{var ei=c2>=60?"Every 24 hours":c2>=40?"Every 36 hours":c2>=20?"Every 48 hours":"Not recommended (CrCl below 20 mL/min)";
   rows.push(dose("Dose, rounded to 50 mg",7),["Dosing interval for CrCl "+c2+" mL/min",ei]);
   if(c2<20)warn="Extended-interval dosing is not recommended at a CrCl below 20 mL/min. Use conventional dosing guided by serum levels."}
  return{rows:rows,warn:warn,note:"Doses use the lesser of actual and ideal body weight and are rounded to the nearest 50 mg (minimum 50 mg). Intervals follow common CrCl bands and vary by institution. Conventional: above 60 mL/min every 8 h, 40-60 every 12 h, 20-39 every 24 h, below 20 every 48 h with levels. Extended-interval (7 mg/kg, Hartford-type): 60 or more every 24 h, 40-59 every 36 h, 20-39 every 48 h. Obese patients are often dosed on an adjusted weight under local protocols. Confirm with serum levels and renal monitoring. Amikacin is not included because it needs different mg/kg regimens."}}},
{id:"apap",g:"clin",name:"Acetaminophen Toxicity",desc:"Rumack-Matthew treatment line check and IV acetylcysteine dosing",refs:["rum","dart","acet"],
 fields:[{k:"mode",l:"Method",sel:[["nomo","Rumack-Matthew nomogram check + NAC dosing"],["wt","Weight-based NAC dosing only"]]},
  {k:"reg",l:"Acetylcysteine regimen",sel:[["three","Three-bag, 21 h (US labeling)"],["two","Two-bag, 20 h (Dart 2023 consensus)"]],def:"three"},WT("wt","Weight"),
  {k:"hr",l:"Hours since single acute ingestion",step:"0.1",chk:lim(0,96,"h",null,"Time since ingestion"),show:function(g){return g("mode")==="nomo"}},
  {k:"lvl",l:"Serum acetaminophen level (mcg/mL), optional",step:"0.1",opt:1,show:function(g){return g("mode")==="nomo"}},
  {k:"dose",l:"Reported ingested dose (mg), optional",opt:1,show:function(g){return g("mode")==="nomo"}}],
 run:function(v){var w=toKg(v.wt),rows=[],warn="";
  if(v.mode==="nomo"){var t=v.hr.n,l=v.lvl.n,d=v.dose.n,msg;
   if(t<4){msg="Nomogram not valid before 4 hours. Obtain a level at 4 hours or later.";if(d>150*w)warn="The reported dose exceeds 150 mg/kg and is potentially toxic. Contact a poison center now; do not wait for the level if treatment is indicated by your protocol."}
   else if(t>24){msg="Beyond the 24-hour range of the nomogram. Treatment decisions depend on the level, liver tests and clinical status. Consult a poison center."}
   else{var th=150*Math.pow(2,-(t-4)/4);rows.push(["Treatment line at "+t+" h",r2(th)+" mcg/mL"]);
    if(!l)msg="Enter a level to compare with the treatment line.";else msg=l>=th?"Level is AT OR ABOVE the treatment line: NAC indicated.":"Level is below the treatment line."}
   rows.push(["Nomogram interpretation",msg])}
  var cw=Math.min(w,100),ml=function(x){return(Math.round(x/200*10)/10)+" mL"},nac=function(mgkg,txt){var d=mgkg*cw;return["NAC "+txt,Math.round(d)+" mg ("+ml(d)+" of 200 mg/mL concentrate)"]};
  if(w>100)rows.push(["Dosing weight (capped at 100 kg)","100 kg"]);
  if(v.reg==="two")rows.push(nac(200,"first bag: 200 mg/kg over 4 h"),nac(100,"second bag: 100 mg/kg over 16 h"),["Total over 20 h",Math.round(300*cw)+" mg"]);
  else rows.push(nac(150,"loading: 150 mg/kg over 1 h"),nac(50,"second bag: 50 mg/kg over 4 h"),nac(100,"third bag: 100 mg/kg over 16 h"),["Total over 21 h",Math.round(300*cw)+" mg"]);
  return{rows:rows,warn:warn||"For any suspected overdose, contact a poison center (US: 1-800-222-1222) and follow your institution’s protocol.",note:"The Rumack-Matthew line (150 mcg/mL at 4 h, halving every 4 h) applies only to a single acute ingestion with a known time; it does not apply to chronic, repeated supratherapeutic or extended-release ingestions. Both regimens give the same total of 300 mg/kg: the two-bag regimen (200 mg/kg over 4 h, then 100 mg/kg over 16 h) is described in the 2023 North American consensus statement and causes fewer infusion reactions, while the three-bag regimen matches US labeling. Dosing weight is capped at 100 kg, as in the labeling. Acetylcysteine concentrate must be diluted before infusion, and therapy is continued beyond the listed hours when liver tests or levels remain abnormal; verify against current labeling."}}},
{id:"fluids",g:"flu",name:"IV Fluids (4-2-1)",desc:"Maintenance rate and bolus volumes by weight",refs:["hol"],
 fields:[WT("wt","Weight")],
 run:function(v){var w=toKg(v.wt),m=w<=10?w*4:w<=20?40+(w-10)*2:60+(w-20);
  return{rows:[["Maintenance rate (4-2-1)",Math.round(m)+" mL/hr"],["Maintenance range (±20%)",Math.round(m*0.8)+" to "+Math.round(m*1.2)+" mL/hr"],["Bolus 20 mL/kg",Math.round(w*20)+" mL"],["Bolus 15 mL/kg",Math.round(w*15)+" mL"],["Bolus 10 mL/kg",Math.round(w*10)+" mL"]],
  note:"4-2-1 rule: 4 mL/kg/hr for the first 10 kg, 2 mL/kg/hr for the next 10 kg, 1 mL/kg/hr above 20 kg. Bolus volumes are listed at 20, 15 and 10 mL/kg, the volumes commonly used for severe, moderate and mild dehydration; 10 mL/kg is usual in neonates and in children with cardiac or renal disease. Fluid choice and volumes must be individualized to the patient’s condition."}}},
{id:"gtts",g:"flu",name:"Gtts to mL/hr",desc:"Convert drops per minute and mL per hour",refs:["gah"],
 fields:[{k:"mode",l:"Conversion",sel:[["g2m","Drops/min → mL/hr"],["m2g","mL/hr → drops/min"]]},{k:"gpm",l:"Drops per minute (gtts/min)",chk:lim(1,300,"gtts/min",null,"Drip rate"),show:function(g){return g("mode")==="g2m"}},{k:"mlh",l:"Rate (mL/hr)",chk:lim(0.1,2000,"mL/hr",null,"Rate"),show:function(g){return g("mode")==="m2g"}},{k:"df",l:"Drop factor (gtts/mL, e.g., 10, 15, 20, 60)",chk:lim(5,100,"gtts/mL",null,"Drop factor")}],
 run:function(v){if(v.mode==="g2m")return{rows:[["Rate",r2(v.gpm.n/v.df.n*60)+" mL/hr"]],note:"mL/hr = (gtts/min ÷ drop factor) × 60."};
  return{rows:[["Drip rate",r2(v.mlh.n*v.df.n/60)+" gtts/min"]],note:"gtts/min = (mL/hr × drop factor) ÷ 60."}}},
{id:"hba1c",g:"clin",name:"HbA1c Converter",desc:"HbA1c and estimated average glucose (eAG)",refs:["nat"],
 fields:[{k:"mode",l:"Conversion",sel:[["a2e","HbA1c → eAG"],["e2a","eAG → HbA1c"]]},{k:"a1c",l:"HbA1c (%)",step:"0.1",show:function(g){return g("mode")==="a2e"}},{k:"eag",l:"Estimated average glucose",units:["mg/dL","mmol/L"],step:"0.1",show:function(g){return g("mode")==="e2a"}}],
 run:function(v){if(v.mode==="a2e"){if(v.a1c.n<4||v.a1c.n>14)throw new Error("Please enter a valid HbA1c value (4-14%).");var mg=Math.round((28.7*v.a1c.n-46.7)*10)/10;
   return{rows:[["eAG",mg+" mg/dL"],["eAG",(Math.round(mg/18*10)/10)+" mmol/L"]],note:"eAG (mg/dL) = 28.7 × HbA1c − 46.7. The estimate may not match individual glucose readings and is less reliable with conditions that alter red blood cell turnover."}}
  var m=v.eag.u==="mmol/L"?v.eag.n*18:v.eag.n;return{rows:[["HbA1c",(Math.round((m+46.7)/28.7*10)/10)+" %"]],note:"HbA1c = (eAG in mg/dL + 46.7) ÷ 28.7."}}}
];
CALCS=CALCS.concat(NEWC);
["drip"].forEach(function(i){CALCS.filter(function(c){return c.id===i})[0].g="flu"});

var PNOTE="Verify every dose against current product labeling and your institution’s pediatric reference. Infants under about 3 months with fever need medical evaluation, and these calculators do not replace prescriber direction.";
function peds(id,name,desc,ind,concs,max,maxMsg,extra,refs,minm,minMsg,dmax){
 return{id:id,g:"ped",name:name,desc:desc,refs:refs,
  fields:[{k:"ind",l:"Indication",sel:Object.keys(ind).map(function(k){return[k,ind[k][2]]}),def:"fever"},WT("wt","Weight"),{k:"mo",l:"Age in months (optional, for age checks)",opt:1,chk:lim(0,264,"months",null,"Age")}],
  run:function(v){var w=toKg(v.wt),a=ind[v.ind],lo=w*a[0],hi=w*a[1],same=a[0]===a[1],mo=v.mo.n,ws=[];
   var cl=Math.min(lo,max),ch=Math.min(hi,max);
   var rg=function(x,y,u){return same?r2(x)+" "+u:r2(x)+" to "+r2(y)+" "+u};
   var rows=[["Weight",r2(w)+" kg"],["Dose per administration ("+(same?a[0]:a[0]+"-"+a[1])+" mg/kg)",rg(lo,hi,"mg")]];
   if(hi>max)rows.push(["Dose after the "+max+" mg single-dose cap",rg(cl,ch,"mg")]);
   concs.forEach(function(c){rows.push(["Volume at "+c[0],rg(cl/c[1],ch/c[1],"mL")])});
   rows.push(["Daily maximum ("+dmax[0]+" mg/kg/day, not above "+dmax[1]+" mg)",Math.round(Math.min(w*dmax[0],dmax[1]))+" mg/day"]);
   if(hi>max)ws.push("The calculated dose exceeds the usual single-dose maximum of "+max+" mg, so the capped dose is shown. "+maxMsg);
   if(mo>0&&minm&&mo<minm)ws.push(minMsg);
   if(mo>1&&w/mo>1.5)ws.push("The weight looks high for the age entered; check both before dosing.");
   return{rows:rows,warn:ws.join(" "),note:extra+" "+PNOTE}}}}
;
var NEWP=[
peds("apapped","Acetaminophen (Pediatric)","Weight-based dose and liquid volumes",{fever:[10,15,"Fever reduction"],pain:[10,15,"Mild to moderate pain"],postop:[15,15,"Post-operative pain"]},[["160 mg/5 mL",32],["500 mg/15 mL",33.33]],1000,"Confirm the single-dose maximum in your reference.","Doses are per administration, typically every 4-6 hours as labeled, with no more than 5 doses in 24 hours. A 500 mg/5 mL concentration is deliberately not offered: it is not a standard pediatric liquid and is easily confused with 160 mg/5 mL products.",["ped","aap","lab"],3,"Under 3 months of age, acetaminophen should be given only on a clinician’s direction, and fever in this age group needs medical evaluation.",[75,4000]),
peds("ibuped","Ibuprofen (Pediatric)","Weight-based dose and liquid volumes",{fever:[5,10,"Fever reduction"],pain:[5,10,"Mild to moderate pain"],inflam:[10,10,"Anti-inflammatory"]},[["100 mg/5 mL",20],["50 mg/1.25 mL",40]],400,"Confirm the single-dose maximum in your reference.","Doses are per administration, typically every 6-8 hours. Use caution with dehydration, reduced kidney function or a bleeding risk.",["ped","aap","lab"],6,"Ibuprofen is not generally recommended under 6 months of age; use acetaminophen or seek clinician direction.",[40,1200]),
{id:"neo",g:"neon",name:"Neonatal Medications",desc:"Common NICU and delivery-room doses by weight",refs:["vitk","nrp","gel","ped","lab"],
 fields:[{k:"wt",l:"Weight",units:["kg","g"],step:"0.001",chk:lim(0.3,8,"kg",function(x){return x.u==="g"?x.n/1000:x.n},"Weight")},{k:"pa",l:"Postnatal age in days (optional)",opt:1,chk:lim(0,90,"days",null,"Postnatal age")}],
 run:function(v){var w=v.wt.u==="g"?v.wt.n/1000:v.wt.n,f1=function(x){return x.toFixed(1)},pa=v.pa.n;
  var amp=pa>0?(pa<=7?"Postnatal age 7 days or less":"Postnatal age over 7 days")+": 25 or 50 mg/kg per institutional protocol":"25 or 50 mg/kg per institutional protocol";
  var pm=function(x){return(w*x).toFixed(2)+" mL ("+Math.round(w*x*80)+" mg)"};
  return{rows:[["Weight",w.toFixed(3)+" kg"],
   ["D10W bolus 2 mL/kg (usual initial dose for hypoglycemia)",f1(w*2)+" mL ("+f1(w*0.2)+" g dextrose)"],
   ["D10W bolus 4 mL/kg (if your protocol specifies)",f1(w*4)+" mL ("+f1(w*0.4)+" g dextrose)"],
   ["Vitamin K IM ("+(w<1.5?"under 1,500 g":"1,500 g or more")+")",w<1.5?"0.5 mg IM":"1 mg IM"],
   ["Erythromycin ophthalmic ointment","1 cm ribbon to lower conjunctival sac of each eye"],
   ["Gentamicin 4 mg/kg",f1(w*4)+" mg"],["Gentamicin 5 mg/kg",f1(w*5)+" mg"],
   ["Ampicillin 25 mg/kg",f1(w*25)+" mg"],["Ampicillin 50 mg/kg",f1(w*50)+" mg"],["Ampicillin guidance",amp],
   ["Poractant alfa first dose (2.5 mL/kg)",pm(2.5)],["Poractant alfa repeat dose (1.25 mL/kg), up to 2 doses, first repeat 12 hours after the first dose",pm(1.25)],["Poractant alfa maximum total (5 mL/kg)",pm(5)],
   ["Glucose gel 40% (0.5 mL/kg)",f1(w*0.5)+" mL per dose"],
   ["Glycerin suppository",w<1.5?"0.5 g rectal":"1 g rectal"]],
  warn:"Gentamicin and ampicillin intervals in neonates depend on gestational age, postnatal age and renal function, so doses here are per-dose amounts only. Follow your NICU protocol.",
  note:"D10W is shown at both 2 mL/kg (0.2 g/kg of dextrose, the usual initial bolus for symptomatic neonatal hypoglycemia) and 4 mL/kg, which some protocols use; follow your own protocol and recheck the glucose after the bolus. Poractant alfa: first dose 2.5 mL/kg, then up to 2 repeat doses of 1.25 mL/kg, the first 12 hours after the first dose (maximum total 5 mL/kg), calculated at 80 mg/mL, the concentration of the marketed product. A rectal enema row was removed because no neonatal dose for it is well supported and phosphate enemas are contraindicated in this age group. "+PNOTE}}},
{id:"mgkg",g:"ped",name:"Weight-Based Dose (mg/kg)",desc:"Convert any mg/kg dose to mg and mL, with optional maximum",refs:["ped"],
 fields:[WT("wt","Weight"),{k:"dkg",l:"Ordered dose (mg/kg per dose)",step:"0.01",chk:lim(0.001,500,"mg/kg",null,"Ordered dose")},{k:"fr",l:"Doses per day (optional)",opt:1,chk:lim(1,24,"doses",null,"Doses per day")},{k:"mx",l:"Maximum single dose in mg (optional)",opt:1,step:"0.1"},{k:"cn",l:"Concentration in mg/mL (optional)",opt:1,step:"0.01"}],
 run:function(v){var w=toKg(v.wt),d=w*v.dkg.n,cap=v.mx.n>0&&d>v.mx.n,u=cap?v.mx.n:d,rows=[["Weight",r2(w)+" kg"],["Calculated dose",r2(d)+" mg"]];
  if(cap)rows.push(["Dose after maximum cap",r2(u)+" mg"],["Effective mg/kg",r2(u/w)+" mg/kg"]);
  if(v.cn.n>0)rows.push(["Volume per dose",r2(u/v.cn.n)+" mL"]);
  if(v.fr.n>0)rows.push(["Total daily dose ("+v.fr.n+" doses)",r2(u*v.fr.n)+" mg/day"],["Daily dose per kg",r2(u*v.fr.n/w)+" mg/kg/day"]);
  return{rows:rows,warn:cap?"The calculated dose exceeds the maximum you entered, so the capped dose is shown.":"",note:"This is arithmetic on the values you enter; it does not check whether the ordered dose is appropriate. Always compare the result with a reference range for the drug and indication."}}},
{id:"bsa",g:"ped",name:"Body Surface Area",desc:"BSA (Mosteller) from height and weight",refs:["mos"],
 fields:[HT,WT("wt","Weight")],
 run:function(v){var b=Math.sqrt(toIn(v.ht)*2.54*toKg(v.wt)/3600);return{rows:[["BSA (Mosteller)",b.toFixed(2)+" m²"]],note:"BSA = √(height in cm × weight in kg ÷ 3600). Used for chemotherapy and some pediatric dosing; confirm the dosing weight and BSA method required by your protocol."}}},
{id:"schwartz",g:"ped",name:"Pediatric eGFR (Bedside Schwartz)",desc:"Estimated GFR in children from height and creatinine",refs:["sch"],
 fields:[HT,SCR,{k:"yr",l:"Age in years (optional, for an age check)",opt:1,chk:lim(0,21,"years",null,"Age")}],
 run:function(v){var g=0.413*toIn(v.ht)*2.54/toMg(v.scr),y=v.yr.n;return{rows:[["eGFR (bedside Schwartz)",(Math.round(g*10)/10)+" mL/min/1.73 m²"]],warn:y>0&&(y<1||y>16)?"The bedside Schwartz equation was developed in children aged about 1 to 16 years, so treat a result outside that range with caution.":"",note:"eGFR = 0.413 × height (cm) ÷ serum creatinine (mg/dL). Developed in children aged about 1 to 16 years with chronic kidney disease; it is not validated in neonates, young infants or acute kidney injury."}}}
];
CALCS=CALCS.concat(NEWP);
/* ---- v2.4: anticoagulation, infusions, electrolytes, risk scores and insulin ---- */
R.rasc="Raschke RA, Reilly BM, Guidry JR, Fontana JR, Srinivas S. The weight-based heparin dosing nomogram compared with a \u201cstandard care\u201d nomogram: a randomized controlled trial. Ann Intern Med. 1993;119(9):874-881.";
R.acs="Amsterdam EA, Wenger NK, Brindis RG, et al. 2014 AHA/ACC guideline for the management of patients with non-ST-elevation acute coronary syndromes. J Am Coll Cardiol. 2014;64(24):e139-e228.";
R.garc="Garcia DA, Baglin TP, Weitz JI, Samama MM. Parenteral anticoagulants: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians evidence-based clinical practice guidelines. Chest. 2012;141(2 Suppl):e24S-e43S.";
R.lov="Lovenox (enoxaparin sodium injection). Prescribing information. Current FDA-approved labeling.";
R.doac="Eliquis (apixaban), Xarelto (rivaroxaban), Pradaxa (dabigatran etexilate) and Savaysa (edoxaban). Prescribing information. Current FDA-approved labeling.";
R.uwwf="UW Medicine Anticoagulation Services. Warfarin maintenance dose adjustment nomogram, goal INR 2-3. Seattle, WA: University of Washington (accessed December 2026).";
R.holb="Holbrook A, Schulman S, Witt DM, et al. Evidence-based management of anticoagulant therapy: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians evidence-based clinical practice guidelines. Chest. 2012;141(2 Suppl):e152S-e184S.";
R.kraft="Kraft MD, Btaiche IF, Sacks GS, Kudsk KA. Treatment of electrolyte disorders in adult patients in the intensive care unit. Am J Health Syst Pharm. 2005;62(16):1663-1682.";
R.hypok="Castro D, Sharma S. Hypokalemia. In: StatPearls. Treasure Island, FL: StatPearls Publishing.";
R.hypomg="Lewis JL III. Hypomagnesemia. Merck Manual Professional Version. Rahway, NJ: Merck & Co (reviewed June 2025).";
R.adro="Adrogu\u00e9 HJ, Madias NE. Hyponatremia. N Engl J Med. 2000;342(21):1581-1589.";
R.adrh="Adrogu\u00e9 HJ, Madias NE. Hypernatremia. N Engl J Med. 2000;342(20):1493-1499.";
R.verb="Verbalis JG, Goldsmith SR, Greenberg A, et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med. 2013;126(10 Suppl 1):S1-S42.";
R.lip="Lip GYH, Nieuwlaat R, Pisters R, Lane DA, Crijns HJGM. Refining clinical risk stratification for predicting stroke and thromboembolism in atrial fibrillation using a novel risk factor-based approach: the Euro Heart Survey on atrial fibrillation. Chest. 2010;137(2):263-272.";
R.af23="Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation. Circulation. 2024;149(1):e1-e156.";
R.pist="Pisters R, Lane DA, Nieuwlaat R, de Vos CB, Crijns HJGM, Lip GYH. A novel user-friendly score (HAS-BLED) to assess 1-year risk of major bleeding in patients with atrial fibrillation: the Euro Heart Survey. Chest. 2010;138(5):1093-1100.";
R.pugh="Pugh RNH, Murray-Lyon IM, Dawson JL, Pietroni MC, Williams R. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg. 1973;60(8):646-649.";
R.baz="Bazett HC. An analysis of the time-relations of electrocardiograms. Heart. 1920;7:353-370.";
R.frid="Fridericia LS. Die Systolendauer im Elektrokardiogramm bei normalen Menschen und bei Herzkranken. Acta Med Scand. 1920;53:469-486.";
R.sag="Sagie A, Larson MG, Goldberg RJ, Bengtson JR, Levy D. An improved method for adjusting the QT interval for heart rate (the Framingham Heart Study). Am J Cardiol. 1992;70(7):797-801.";
R.hod="Hodges M, Salerno D, Erlien D. Bazett\u2019s QT correction reviewed: evidence that a linear QT correction for heart rate is better [abstract]. J Am Coll Cardiol. 1983;1(2):694.";
R.rau="Rautaharju PM, Surawicz B, Gettes LS. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part IV: the ST segment, T and U waves, and the QT interval. J Am Coll Cardiol. 2009;53(11):982-991.";
R.drew="Drew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation. Circulation. 2010;121(8):1047-1060.";
R.umr="Umpierrez GE, Smiley D, Zisman A, et al. Randomized study of basal-bolus insulin therapy in the inpatient management of patients with type 2 diabetes (RABBIT 2 trial). Diabetes Care. 2007;30(9):2181-2186.";
R.endo="Umpierrez GE, Hellman R, Korytkowski MT, et al. Management of hyperglycemia in hospitalized patients in non-critical care setting: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2012;97(1):16-38.";
R.ada="American Diabetes Association Professional Practice Committee. Diabetes care in the hospital: Standards of Care in Diabetes. Diabetes Care (current annual supplement).";

var YN=function(k,l){return{k:k,l:l,sel:[["0","No"],["1","Yes"]]}};
var r1=function(x){return Math.round(x*10)/10};
function cgAct(v){var c=((140-v.age.n)*toKg(v.wt))/(72*toMg(v.scr));if(v.sex==="female")c*=0.85;return r2(c)}
function rnd(x,s){return Math.round(x/s)*s}
var HEPB=[["1","Below 35 s (under 1.2 \u00d7 control)"],["2","35 to 45 s (1.2 to 1.5 \u00d7 control)"],["3","46 to 70 s (1.5 to 2.3 \u00d7 control), therapeutic"],["4","71 to 90 s (2.3 to 3 \u00d7 control)"],["5","Above 90 s (over 3 \u00d7 control)"]];
var HEPA={"1":[80,0,4,"Bolus 80 units/kg and increase the rate by 4 units/kg/h"],"2":[40,0,2,"Bolus 40 units/kg and increase the rate by 2 units/kg/h"],"3":[0,0,0,"No change"],"4":[0,0,-2,"Decrease the rate by 2 units/kg/h"],"5":[0,60,-3,"Hold the infusion for 1 hour, then decrease the rate by 3 units/kg/h"]};
var ADJ=function(g){return g("mode")==="adj"},INI=function(g){return g("mode")!=="adj"};
var DU={"mcg/kg/min":[1,1,60],"mcg/min":[1,0,60],"mcg/kg/h":[1,1,1],"mg/min":[1000,0,60],"mg/h":[1000,0,1],"mg/kg/h":[1000,1,1],"units/min":[-1,0,60],"units/h":[-1,0,1],"units/kg/h":[-1,1,1]};
function glu(x){return x.u==="mmol/L"?x.n*18:x.n}
var GLU=function(k,l){return{k:k,l:l,units:["mg/dL","mmol/L"],step:"0.1",chk:lim(20,1500,"mg/dL",glu,"Glucose")}};
var RAB=[[180,2,4,6],[220,4,6,8],[260,6,8,10],[300,8,10,12],[350,10,12,14],[400,12,14,16],[1e9,14,16,18]];
var RABL=["141-180","181-220","221-260","261-300","301-350","351-400","above 400"];

var NEWX=[
{id:"hep",g:"ac",name:"Heparin Weight-Based Nomogram",desc:"Unfractionated heparin bolus, infusion and aPTT-based rate changes",refs:["rasc","acs","garc"],
 fields:[{k:"mode",l:"Step",sel:[["init","Starting doses"],["adj","Adjust for an aPTT result"]]},
  {k:"ind",l:"Indication",sel:[["vte","VTE treatment: 80 units/kg bolus, 18 units/kg/h"],["acs","ACS: 60 units/kg bolus (max 4,000), 12 units/kg/h (max 1,000 units/h)"]],show:INI},
  WT("wt","Dosing weight (actual body weight)"),
  {k:"cur",l:"Current rate (units/kg/h)",step:"0.1",chk:lim(1,40,"units/kg/h",null,"Current rate"),show:ADJ},
  {k:"apt",l:"aPTT result (Raschke bands; use your laboratory\u2019s equivalent range)",sel:HEPB,def:"3",show:ADJ},
  {k:"conc",l:"Bag concentration (units/mL; 25,000 units in 250 mL = 100)",def:"100",chk:lim(10,1000,"units/mL",null,"Concentration")}],
 run:function(v){var w=toKg(v.wt),c=v.conc.n,rows=[["Dosing weight",r2(w)+" kg"]],warn=[];
  var rate=function(ukh){var u=ukh*w;return[r2(ukh)+" units/kg/h = "+Math.round(u)+" units/h",r1(u/c)+" mL/h"]};
  if(v.mode!=="adj"){var acs=v.ind==="acs",b=(acs?60:80)*w,i=(acs?12:18)*w,bc=acs&&b>4000,ic=acs&&i>1000;
   if(bc)b=4000;if(ic)i=1000;b=rnd(b,100);
   rows.push(["Bolus"+(bc?" (capped at 4,000 units)":""),b.toLocaleString("en-US")+" units ("+r1(b/c)+" mL of the bag, or from a vial)"],["Initial infusion"+(ic?" (capped at 1,000 units/h)":""),Math.round(i)+" units/h ("+r2(i/w)+" units/kg/h)"],["Pump rate",r1(i/c)+" mL/h"],["First aPTT","6 hours after the bolus"]);
   if(!acs&&b>10000)warn.push("The bolus is above 10,000 units; many protocols cap the bolus at 10,000 units and the infusion at about 1,600 to 2,000 units/h. Check your protocol.");}
  else{var a=HEPA[v.apt],nr=v.cur.n+a[2];
   if(nr<=0)throw new Error("The new rate would be zero or less. Check the current rate and contact the prescriber.");
   rows.push(["Current rate"].concat(rate(v.cur.n)[0]));
   rows.push(["Action",a[3]]);
   if(a[0])rows.push(["Bolus ("+a[0]+" units/kg, nearest 100)",rnd(a[0]*w,100).toLocaleString("en-US")+" units"]);
   if(a[1])rows.push(["Hold","60 minutes"]);
   var nn=rate(nr);rows.push(["New rate",nn[0]],["New pump rate",nn[1]],["Next aPTT",v.apt==="3"?"Per protocol (after 2 therapeutic results, usually daily)":"6 hours after the change"]);
   if(v.apt==="5")warn.push("aPTT above 90 seconds: assess for bleeding before restarting.")}
  return{rows:rows,warn:warn.join(" "),note:"Raschke 1993 weight-based nomogram for VTE: 80 units/kg bolus and 18 units/kg/h, adjusted by aPTT (below 35 s: bolus 80 units/kg, rate +4; 35-45 s: bolus 40 units/kg, rate +2; 46-70 s: no change; 71-90 s: rate \u22122; above 90 s: hold 1 h, rate \u22123 units/kg/h), with an aPTT 6 hours after each change. The seconds come from the study\u2019s reagent (therapeutic 1.5-2.3 \u00d7 control); every laboratory sets its own range, and many hospitals now titrate on anti-Xa levels (about 0.3-0.7 units/mL), so use the band that matches your laboratory\u2019s range. The ACS starting doses (60 units/kg, max 4,000 units; 12 units/kg/h, max 1,000 units/h) follow ACC/AHA guidance; adjustment steps for ACS vary by protocol. Weight is actual body weight; some protocols use an adjusted or capped weight in obesity. Check platelets at baseline and during therapy for heparin-induced thrombocytopenia."}}},
{id:"enox",g:"ac",name:"Enoxaparin Dosing",desc:"Treatment and prophylaxis doses adjusted for kidney function",refs:["lov","garc","cg"],
 fields:[{k:"ind",l:"Indication",sel:[["tx12","Treatment: DVT/PE, or unstable angina/NSTEMI, every 12 h (1 mg/kg)"],["tx24","Treatment: DVT/PE (inpatient), once daily (1.5 mg/kg)"],["ppx","Prophylaxis (40 mg once daily)"]]},SEX,AGE,WT("wt","Actual body weight"),SCR,YN("dial","On dialysis")],
 run:function(v){var w=toKg(v.wt),c=cgAct(v),lo=c<30,warn=[],dose,fr,raw;
  if(v.ind==="ppx"){dose=lo?30:40;fr="once daily";raw=dose}
  else{var mk=lo?1:(v.ind==="tx24"?1.5:1);raw=mk*w;dose=rnd(raw,10);fr=lo||v.ind==="tx24"?"every 24 hours":"every 12 hours";}
  var rows=[["CrCl (Cockcroft-Gault, actual weight)",c+" mL/min"],["Renal adjustment",lo?"Yes: CrCl below 30 mL/min":"None (CrCl 30 mL/min or more)"]];
  if(v.ind!=="ppx")rows.push(["Calculated ("+(lo?1:(v.ind==="tx24"?1.5:1))+" mg/kg)",r1(raw)+" mg"]);
  rows.push(["Suggested dose",dose+" mg SC "+fr+(v.ind!=="ppx"?" (rounded to the nearest 10 mg)":"")],["Volume at 100 mg/mL",r2(dose/100)+" mL"]);
  if(v.dial==="1")warn.push("Enoxaparin is not recommended in patients on dialysis; unfractionated heparin is usually preferred.");
  if(v.ind!=="ppx"&&w>150)warn.push("Weight above 150 kg: data are limited; many protocols cap or adjust the dose and check anti-Xa levels.");
  if(v.ind==="ppx"&&w>=120)warn.push("Weight 120 kg or more: many protocols use a higher prophylaxis dose (for example 40 mg every 12 hours or 0.5 mg/kg daily). Check your protocol.");
  if((v.sex==="female"&&w<45)||(v.sex==="male"&&w<57))warn.push("Low body weight (under 45 kg in women, under 57 kg in men) increases exposure; monitor closely for bleeding.");
  if(lo&&v.ind!=="ppx")warn.push("CrCl below 30 mL/min: consider anti-Xa monitoring or unfractionated heparin.");
  return{rows:rows,warn:warn.join(" "),note:"US labeling: treatment 1 mg/kg SC every 12 hours (DVT/PE, unstable angina/NSTEMI) or 1.5 mg/kg once daily (inpatient DVT/PE); with CrCl below 30 mL/min, 1 mg/kg once daily. Prophylaxis 40 mg once daily (30 mg every 12 hours after knee or hip replacement, per labeling), 30 mg once daily with CrCl below 30 mL/min. CrCl uses Cockcroft-Gault with actual body weight. Dosing for STEMI (including 0.75 mg/kg in patients aged 75 or over) and pregnancy is not covered here. Check platelets during therapy; peak anti-Xa targets for treatment are about 0.5-1 units/mL (every 12 h) or 1-2 units/mL (once daily)."}}},
{id:"doac",g:"ac",name:"DOAC Dosing",desc:"Apixaban, rivaroxaban, dabigatran and edoxaban doses by kidney function",refs:["doac","cg"],
 fields:[{k:"drug",l:"Drug",sel:["Apixaban","Rivaroxaban","Dabigatran","Edoxaban"]},{k:"ind",l:"Indication",sel:[["af","Atrial fibrillation (stroke prevention)"],["vte","DVT/PE treatment"]]},SEX,AGE,WT("wt","Actual body weight"),SCR,YN("dial","On dialysis or end-stage kidney disease"),
  {k:"pgd",l:"P-gp inhibitor",sel:[["none","None"],["dk","Dronedarone or systemic ketoconazole"],["oth","Another P-gp inhibitor"]],show:function(g){return g("drug")==="Dabigatran"}},
  {k:"pge",l:"Taking verapamil, quinidine, or azithromycin, clarithromycin, erythromycin, oral itraconazole or oral ketoconazole",sel:[["0","No"],["1","Yes"]],show:function(g){return g("drug")==="Edoxaban"&&g("ind")==="vte"}}],
 run:function(v){var c=cgAct(v),w=toKg(v.wt),d=v.dial==="1",s=toMg(v.scr),af=v.ind==="af",out,warn=[];
  if(v.drug==="Apixaban"){
   if(af){if(d){out=(v.age.n>=80||w<=60)?"2.5 mg twice daily":"5 mg twice daily";warn.push("ESRD on dialysis: labeling gives this dose from pharmacokinetic data; patients on dialysis were not studied in ARISTOTLE.")}
    else{var n=(v.age.n>=80?1:0)+(w<=60?1:0)+(s>=1.5?1:0);out=n>=2?"2.5 mg twice daily ("+n+" of 3 dose-reduction criteria met)":"5 mg twice daily ("+n+" of 3 dose-reduction criteria met; 2 are needed to reduce)";
     if(c<25)warn.push("CrCl below 25 mL/min: such patients were excluded from ARISTOTLE, so data are limited.")}}
   else{out="10 mg twice daily for 7 days, then 5 mg twice daily";if(c<25||d)warn.push("Labeling gives no renal adjustment for DVT/PE, but patients with CrCl below 25 mL/min were not studied.")}}
  else if(v.drug==="Rivaroxaban"){
   if(af){out=c>50&&!d?"20 mg once daily with the evening meal":"15 mg once daily with the evening meal";
    if(c<30||d)warn.push("CrCl below 30 mL/min and dialysis were not studied in ROCKET AF; labeling bases the 15 mg dose on pharmacokinetic data only.")}
   else{if(c<15||d)out="Avoid: CrCl below 15 mL/min or dialysis";else{out="15 mg twice daily with food for 21 days, then 20 mg once daily with food";if(c<30)warn.push("CrCl 15 to 30 mL/min: monitor closely for bleeding.")}}}
  else if(v.drug==="Dabigatran"){
   if(af){if(c<15||d)out="No dosing recommendation in labeling (CrCl below 15 mL/min or dialysis)";
    else if(c<=30)out=v.pgd!=="none"?"Avoid: P-gp inhibitor with CrCl 30 mL/min or less":"75 mg twice daily";
    else if(c<=50&&v.pgd==="dk")out="75 mg twice daily (dronedarone or systemic ketoconazole with CrCl 30 to 50 mL/min)";
    else out="150 mg twice daily"}
   else{if(c<=30||d)out="No dosing recommendation in labeling (CrCl 30 mL/min or less, or dialysis)";
    else if(c<50&&v.pgd!=="none")out="Avoid: P-gp inhibitor with CrCl below 50 mL/min";
    else out="150 mg twice daily, after 5 to 10 days of parenteral anticoagulation"}}
  else{
   if(c<15||d)out="Not recommended (CrCl below 15 mL/min or dialysis)";
   else if(af){out=c>95?"Do not use: reduced efficacy with CrCl above 95 mL/min":c>50?"60 mg once daily":"30 mg once daily"}
   else{var rs=[];if(c<=50)rs.push("CrCl 15 to 50 mL/min");if(w<=60)rs.push("weight 60 kg or less");if(v.pge==="1")rs.push("P-gp inhibitor");
    out=(rs.length?"30 mg once daily ("+rs.join(", ")+")":"60 mg once daily")+", after 5 to 10 days of parenteral anticoagulation"}}
  return{rows:[["CrCl (Cockcroft-Gault, actual weight)",c+" mL/min"],["Suggested dose: "+v.drug,out]],warn:warn.join(" "),
  note:"Doses follow current US labeling and use Cockcroft-Gault CrCl with actual body weight, as the trials did. Apixaban for atrial fibrillation: 2.5 mg twice daily if at least 2 of: age 80 or over, weight 60 kg or less, serum creatinine 1.5 mg/dL or more. Rivaroxaban for atrial fibrillation: 20 mg if CrCl above 50 mL/min, otherwise 15 mg, with the evening meal. Dabigatran: 150 mg twice daily if CrCl above 30 mL/min, 75 mg twice daily at 15-30 mL/min for atrial fibrillation. Edoxaban for atrial fibrillation: 60 mg at CrCl above 50 to 95 mL/min, 30 mg at 15-50 mL/min, and not used above 95 mL/min. Check drug interactions (strong CYP3A4 and P-gp inhibitors and inducers), liver function, extremes of weight and bleeding risk, and verify against current labeling."}}},
{id:"warf",g:"ac",name:"Warfarin Dose Adjustment",desc:"Weekly dose change for an INR goal of 2 to 3",refs:["uwwf","holb"],
 fields:[{k:"inr",l:"Current INR",step:"0.1",chk:lim(0.8,20,"",null,"INR")},{k:"wk",l:"Current total weekly dose (mg/week)",step:"0.5",chk:lim(1,140,"mg/week",null,"Weekly dose")},{k:"bl",l:"Bleeding",sel:[["none","No bleeding"],["minor","Minor bleeding"],["major","Major or life-threatening bleeding"]]}],
 run:function(v){var i=v.inr.n,wk=v.wk.n,a,lo=0,hi=0,warn="";
  if(i<1.5){a="Increase the weekly dose by 10-20%. Consider a one-time booster of 1.5-2 times the daily dose; if doses were missed, consider resuming the prior dose.";lo=10;hi=20}
  else if(i<1.8){a="Increase the weekly dose by 5-15%. Consider a one-time booster; if doses were missed, consider resuming the prior dose.";lo=5;hi=15}
  else if(i<2){a="A change may not be needed if the last 2 INRs were in range and there is no clear cause; otherwise increase the weekly dose by 5-10%.";lo=5;hi=10}
  else if(i<=3){a="In range: no change."}
  else if(i<3.3){a="A change may not be needed if the last 2 INRs were in range and bleeding risk is low; otherwise decrease the weekly dose by 5-10%.";lo=-5;hi=-10}
  else if(i<3.5){a="Consider holding \u00bd to 1 dose, then decrease the weekly dose by 5-10% if needed.";lo=-5;hi=-10}
  else if(i<4){a="Consider holding 1 dose, then decrease the weekly dose by 5-15% if needed.";lo=-5;hi=-15}
  else{a="Hold until the INR is below 3, then restart with the weekly dose decreased by 5-15%.";lo=-5;hi=-15;
   warn=i>10?"INR above 10 without bleeding: oral vitamin K (2.5-5 mg is commonly used) is suggested (CHEST 2012).":i>=4.5?"INR 4.5-10 without bleeding: routine vitamin K is not suggested (CHEST 2012); a low oral dose may be considered for patients at high bleeding risk.":""}
  var rows=[["INR "+i+" (goal 2-3)",a]];
  if(lo){var x=wk*(1+lo/100),y=wk*(1+hi/100),q=function(z){return rnd(z,0.5)};rows.push(["New weekly dose ("+Math.abs(lo)+"-"+Math.abs(hi)+"% "+(lo>0?"increase":"decrease")+")",q(Math.min(x,y))+" to "+q(Math.max(x,y))+" mg/week (nearest 0.5 mg)"],["Average daily dose",r2(Math.min(x,y)/7)+" to "+r2(Math.max(x,y)/7)+" mg/day"])}
  if(v.bl==="major"){rows=[["INR "+i+" with major bleeding","Hold warfarin and reverse now"]];warn="Major bleeding: hold warfarin and give rapid reversal with 4-factor prothrombin complex concentrate plus vitamin K 5-10 mg by slow IV infusion (CHEST 2012), per your protocol."}
  else if(v.bl==="minor")warn=(warn?warn+" ":"")+"Minor bleeding: hold warfarin, evaluate the source and consider vitamin K; recheck the INR within 24 hours.";
  return{rows:rows,warn:warn,note:"Bands follow the UW Medicine Anticoagulation Services maintenance nomogram for a goal INR of 2-3; vitamin K advice follows the 2012 CHEST guideline. Before changing the dose, look for a cause (missed or extra doses, diet, new drugs, illness, alcohol). Recheck the INR in about 1 week after a dose change, sooner after a hold. Not for goal INR 2.5-3.5 (for example some mechanical mitral valves) or for starting doses."}}},

{id:"vaso",g:"flu",name:"IV Infusion Rate (Dose \u2194 mL/hr)",desc:"mL/hr from a weight-based or fixed dose (e.g., norepinephrine mcg/kg/min), and the reverse",refs:["gah"],
 fields:[{k:"mode",l:"Calculate",sel:[["d2r","Pump rate (mL/hr) from a dose"],["r2d","Dose from a pump rate"]]},
  {k:"du",l:"Dose unit",sel:Object.keys(DU),def:"mcg/kg/min"},
  {k:"dose",l:"Ordered dose",step:"any",chk:lim(0.0001,100000,"",null,"Dose"),show:function(g){return g("mode")==="d2r"}},
  {k:"rate",l:"Pump rate (mL/hr)",step:"0.1",chk:lim(0.1,1000,"mL/hr",null,"Rate"),show:function(g){return g("mode")==="r2d"}},
  {k:"wt",l:"Weight",units:["kg","lbs"],chk:lim(0.3,350,"kg",function(x){return toKg(x)},"Weight"),show:function(g){return DU[g("du")][1]===1}},
  {k:"amt",l:"Drug amount in the bag",def:"4",step:"any",units:["mg","mcg","units"],chk:lim(0.0001,1e7,"",null,"Drug amount")},
  {k:"vol",l:"Bag volume (mL)",def:"250",chk:lim(1,5000,"mL",null,"Bag volume")}],
 run:function(v){var u=DU[v.du],isU=v.amt.u==="units";
  if((u[0]<0)!==isU)throw new Error(isU?"The bag amount is in units, so choose a dose in units.":"The dose is in units, so enter the bag amount in units.");
  var amt=isU?v.amt.n:(v.amt.u==="mg"?v.amt.n*1000:v.amt.n),conc=amt/v.vol.n,f=(u[0]<0?1:u[0])*u[2],w=u[1]?toKg(v.wt):1;
  var base=isU?" units/mL":" mcg/mL",cs=isU?r2(conc)+base:(conc>=1000?r2(conc/1000)+" mg/mL ("+r2(conc)+base+")":r2(conc)+base);
  var rows=[["Concentration",cs]];if(u[1])rows.push(["Weight",r2(w)+" kg"]);
  if(v.mode==="d2r"){var mlh=v.dose.n*f*w/conc;rows.push(["Dose",v.dose.n+" "+v.du],["Pump rate",r2(mlh)+" mL/hr"]);
   if(mlh<0.1)return{rows:rows,warn:"The rate is below 0.1 mL/hr, which many pumps cannot deliver. Check the dose units and concentration."}}
  else{var d=v.rate.n*conc/(f*w);rows.push(["Pump rate",v.rate.n+" mL/hr"],["Dose delivered",(d<0.1?Math.round(d*10000)/10000:r2(d))+" "+v.du])}
  return{rows:rows,note:"mL/hr = dose \u00d7 weight (for per-kg doses) \u00d7 60 (for per-minute doses) \u00f7 concentration, with mg converted to mcg. Example: norepinephrine 4 mg in 250 mL is 16 mcg/mL, so 0.1 mcg/kg/min for 80 kg is 0.1 \u00d7 80 \u00d7 60 \u00f7 16 = 30 mL/hr. Check the dose unit on the order (mcg/min versus mcg/kg/min is a common error), use your institution\u2019s standard concentrations and smart-pump library, and confirm the dose range for the drug."}}},

{id:"kcl",g:"lyte",name:"Potassium Replacement",desc:"Suggested adult KCl dose and IV time by serum potassium",refs:["kraft","hypok"],
 fields:[{k:"k",l:"Serum potassium (mEq/L)",step:"0.1",chk:lim(1,9,"mEq/L",null,"Potassium")},YN("ren","CrCl below 30 mL/min, dialysis or rising creatinine"),{k:"acc",l:"IV access",sel:[["per","Peripheral line"],["cen","Central line with continuous ECG monitoring"]]}],
 run:function(v){var k=v.k.n,t,lo,hi,warn=[];
  if(k>=4){return{rows:[["Serum potassium",k+" mEq/L"],["Replacement","Not needed"]],warn:k>5?"Potassium above 5.0 mEq/L: stop supplements and assess for hyperkalemia.":"",note:"No replacement is suggested at 4.0 mEq/L or above."}}
  if(k>=3.5){lo=20;hi=40;t="Only if your target is 4.0 mEq/L or more (for example cardiac patients)"}
  else if(k>=3){lo=40;hi=60;t="Mild hypokalemia"}else if(k>=2.5){lo=60;hi=80;t="Moderate hypokalemia"}else{lo=80;hi=100;t="Severe hypokalemia"}
  if(v.ren==="1"){lo/=2;hi/=2;warn.push("Kidney impairment: the range has been halved; recheck potassium before giving more.")}
  var mx=v.acc==="cen"?20:10;
  if(k<2.5)warn.push("Potassium below 2.5 mEq/L: give IV with continuous ECG monitoring, and recheck after each 40 mEq.");
  if(k<3)warn.push("Check magnesium: hypokalemia does not correct while magnesium is low.");
  return{rows:[["Serum potassium",k+" mEq/L ("+t+")"],["Suggested KCl total",lo+" to "+hi+" mEq"],["Maximum IV rate ("+(v.acc==="cen"?"central":"peripheral")+")",mx+" mEq/h"],["Minimum IV time for "+hi+" mEq",r1(hi/mx)+" hours"],["Recheck","2 to 4 hours after an IV dose, or with the next labs"]],warn:warn.join(" "),
  note:"The dose tiers are typical of adult inpatient protocols (3.5-3.9: 20-40 mEq; 3.0-3.4: 40-60 mEq; 2.5-2.9: 60-80 mEq; below 2.5: 80-100 mEq) and are a starting point only; follow your institution\u2019s protocol. Oral replacement is preferred when the patient can take it and is not symptomatic. Peripheral infusion above 10 mEq/h causes pain and phlebitis, and above 20 mEq/h risks rebound hyperkalemia; up to 40 mEq/h is used in some protocols only via a central line with continuous ECG monitoring. The rise per dose varies widely, especially with ongoing losses, insulin, beta-agonists or alkalosis. Not for children or diabetic ketoacidosis."}}},
{id:"mg",g:"lyte",name:"Magnesium Replacement",desc:"Suggested adult IV magnesium sulfate dose by serum magnesium",refs:["kraft","hypomg"],
 fields:[{k:"mg",l:"Serum magnesium",step:"0.01",units:["mg/dL","mmol/L","mEq/L"],chk:lim(0.2,10,"mg/dL",function(x){return x.u==="mmol/L"?x.n*2.431:x.u==="mEq/L"?x.n*1.2155:x.n},"Magnesium")},YN("ren","CrCl below 30 mL/min, dialysis or rising creatinine")],
 run:function(v){var m=v.mg.u==="mmol/L"?v.mg.n*2.431:v.mg.u==="mEq/L"?v.mg.n*1.2155:v.mg.n,lo,hi,warn=[];
  if(m>=2)return{rows:[["Serum magnesium",r2(m)+" mg/dL"],["Replacement","Not needed"]],note:"No replacement is suggested at 2.0 mg/dL or above."};
  if(m>=1.6){lo=1;hi=2}else if(m>=1){lo=2;hi=4}else{lo=4;hi=8}
  if(v.ren==="1"){lo/=2;hi/=2;warn.push("Kidney impairment: the range has been halved because magnesium accumulates; recheck before giving more.")}
  if(m<1)warn.push("Magnesium below 1.0 mg/dL: monitor the ECG and reflexes.");
  return{rows:[["Serum magnesium",r2(m)+" mg/dL ("+r2(m/2.431)+" mmol/L)"],["Suggested magnesium sulfate IV",lo+" to "+hi+" g"],["Usual infusion time (about 1 g/h)",lo+" to "+hi+" hours"],["Magnesium content",r1(lo*8.12)+" to "+r1(hi*8.12)+" mEq"]],warn:warn.join(" "),
  note:"Tiers follow the Kraft 2005 ICU review (1.6-1.9 mg/dL: 1-2 g; 1.0-1.5 mg/dL: 2-4 g; below 1.0 mg/dL: 4-8 g). Give non-urgent doses at about 1 g/h, since faster infusion increases urinary loss; about half of an IV dose is excreted, so repeated doses over several days may be needed. Torsades de pointes or seizures need a faster emergency dose per ACLS or your protocol. 1 g magnesium sulfate = 8.12 mEq = 4.06 mmol. Follow your institution\u2019s protocol."}}},
{id:"na",g:"lyte",name:"Sodium Correction Rate",desc:"Expected change in serum sodium per liter of infusate (Adrogu\u00e9-Madias)",refs:["adro","adrh","verb"],
 fields:[SEX,{k:"age",l:"Age (years)",chk:lim(0,120,"years",null,"Age")},WT("wt","Weight"),{k:"na",l:"Serum sodium (mEq/L)",step:"1",chk:lim(100,190,"mEq/L",null,"Serum sodium")},
  {k:"inf",l:"Infusate",sel:[["513","3% sodium chloride (Na 513 mEq/L)"],["154","0.9% sodium chloride (Na 154)"],["lr","Lactated Ringer\u2019s (Na 130, K 4)"],["77","0.45% sodium chloride (Na 77)"],["34","0.2% sodium chloride (Na 34)"],["0","5% dextrose in water (Na 0)"]],def:"154"},
  {k:"kadd",l:"Potassium added to the infusate (mEq/L), optional",opt:1,chk:lim(0,80,"mEq/L",null,"Added potassium")},
  {k:"goal",l:"Planned change over 24 h (mEq/L)",def:"6",step:"0.5",chk:lim(0.5,20,"mEq/L",null,"Planned change")}],
 run:function(v){var w=toKg(v.wt),a=v.age.n,f=a<18?0.6:v.sex==="male"?(a>=65?0.5:0.6):(a>=65?0.45:0.5),tbw=w*f,
  inaN=v.inf==="lr"?130:parseFloat(v.inf),inaK=(v.inf==="lr"?4:0)+v.kadd.n,na=v.na.n,d=(inaN+inaK-na)/(tbw+1),warn=[];
  if(Math.abs(d)<0.05)throw new Error("This infusate would not change the serum sodium meaningfully. Choose another fluid.");
  var hypo=na<135,hyper=na>145;
  if(hypo&&d<0)throw new Error("This infusate would lower an already low sodium. Choose a fluid with a higher sodium content.");
  if(hyper&&d>0)throw new Error("This infusate would raise an already high sodium. Choose a fluid with a lower sodium content.");
  var L=v.goal.n/Math.abs(d);
  if(hypo&&v.goal.n>8)warn.push("For hyponatremia, the expert panel limit is 8 mEq/L in any 24 h for patients at high risk of osmotic demyelination (sodium 120 or below, alcohol use disorder, malnutrition, hypokalemia, liver disease) and 10-12 mEq/L for others.");
  if(hyper&&v.goal.n>10)warn.push("For chronic hypernatremia, lower sodium by no more than about 10 mEq/L in 24 h (0.5 mEq/L/h).");
  if(!hypo&&!hyper)warn.push("The sodium is in the normal range.");
  return{rows:[["Total body water ("+f+" \u00d7 weight)",r1(tbw)+" L"],["Expected change per 1 L of infusate",(d>0?"+":"")+r2(d)+" mEq/L"],["Volume for a "+v.goal.n+" mEq/L change",Math.round(L*1000)+" mL"],["Rate if given over 24 h",r1(L*1000/24)+" mL/h"],["Expected change per hour",r2(v.goal.n/24)+" mEq/L/h"]],warn:warn.join(" "),
  note:"Change in serum Na = (infusate Na + infusate K \u2212 serum Na) \u00f7 (total body water + 1). Total body water is 0.6 \u00d7 weight in children and younger men, 0.5 in younger women and older men, and 0.45 in older women (65 years or older). The formula ignores ongoing losses, urine output and the water diuresis that can follow correction, so it often underestimates the actual change. Check sodium every 2-4 hours during active correction. Severe symptomatic hyponatremia is treated with hypertonic saline boluses per protocol, not this rate alone."}}},

{id:"chads",g:"risk",name:"CHA\u2082DS\u2082-VASc",desc:"Stroke risk in atrial fibrillation and anticoagulation guidance",refs:["lip","af23"],
 fields:[SEX,AGE,YN("chf","Heart failure or LV dysfunction"),YN("htn","Hypertension"),YN("dm","Diabetes"),YN("st","Prior stroke, TIA or thromboembolism"),YN("vasc","Vascular disease (prior MI, peripheral artery disease, aortic plaque)")],
 run:function(v){var a=v.age.n,f=v.sex==="female",s=(a>=75?2:a>=65?1:0)+(f?1:0)+(+v.chf)+(+v.htn)+(+v.dm)+2*(+v.st)+(+v.vasc),nf=s-(f?1:0),t,c;
  if(nf>=2){t="Anticoagulation is recommended";c="bad"}else if(nf===1){t="Anticoagulation is reasonable (shared decision)";c="mid"}else{t="Anticoagulation is not indicated on this score";c="ok"}
  return{rows:[["CHA\u2082DS\u2082-VASc score",s+" of 9"],["Score without the sex point",String(nf)],["2023 ACC/AHA/ACCP/HRS guidance",'<span class="'+c+'">'+t+"</span>"]],html:1,
  note:"Points: heart failure 1, hypertension 1, age 75 or over 2, diabetes 1, stroke/TIA/thromboembolism 2, vascular disease 1, age 65-74 1, female sex 1. The 2023 US guideline recommends anticoagulation at a score of 2 or more in men or 3 or more in women, and considers it reasonable at 1 in men or 2 in women. Female sex is a risk modifier rather than a risk factor on its own; the 2024 ESC guideline uses CHA\u2082DS\u2082-VA, which drops it. Weigh bleeding risk and patient preference."}}},
{id:"hasbled",g:"risk",name:"HAS-BLED",desc:"One-year major bleeding risk on anticoagulation",refs:["pist","af23"],
 fields:[YN("h","Uncontrolled hypertension (systolic above 160 mmHg)"),YN("ren","Abnormal kidney function (dialysis, transplant, or creatinine 2.26 mg/dL / 200 \u00b5mol/L or more)"),YN("liv","Abnormal liver function (cirrhosis, or bilirubin over 2 \u00d7 ULN with AST/ALT/ALP over 3 \u00d7 ULN)"),YN("st","Prior stroke"),YN("bl","Prior major bleeding or predisposition to bleeding"),YN("inr","Labile INR (time in range below 60%)"),YN("el","Age over 65"),YN("dr","Antiplatelet or NSAID use"),YN("al","Alcohol use (8 or more drinks a week)")],
 run:function(v){var s=["h","ren","liv","st","bl","inr","el","dr","al"].reduce(function(t,k){return t+(+v[k])},0),hi=s>=3;
  return{rows:[["HAS-BLED score",s+" of 9"],["Bleeding risk",'<span class="'+(hi?"bad":s===2?"mid":"ok")+'">'+(hi?"High (3 or more)":s===2?"Moderate":"Low")+"</span>"]],html:1,
  note:"One point each for: uncontrolled hypertension, abnormal kidney function, abnormal liver function, stroke, bleeding history, labile INR, age over 65, antiplatelet/NSAID use, alcohol use. A score of 3 or more marks high bleeding risk and calls for closer follow-up and correction of modifiable factors (blood pressure, NSAIDs, alcohol, INR control). A high score alone is not a reason to withhold anticoagulation."}}},
{id:"pugh",g:"risk",name:"Child-Pugh Score",desc:"Severity of cirrhosis for prognosis and drug dosing",refs:["pugh","lab"],
 fields:[{k:"bili",l:"Total bilirubin",step:"0.1",units:["mg/dL","\u00b5mol/L"],chk:lim(0.1,60,"mg/dL",function(x){return x.u==="\u00b5mol/L"?x.n/17.1:x.n},"Bilirubin")},{k:"alb",l:"Serum albumin",step:"0.1",units:["g/dL","g/L"],chk:lim(0.5,7,"g/dL",function(x){return x.u==="g/L"?x.n/10:x.n},"Albumin")},{k:"inr",l:"INR",step:"0.1",chk:lim(0.8,15,"",null,"INR")},{k:"asc",l:"Ascites",sel:[["1","None"],["2","Mild (controlled with diuretics)"],["3","Moderate to severe (refractory)"]]},{k:"enc",l:"Hepatic encephalopathy",sel:[["1","None"],["2","Grade 1-2 (or controlled with medication)"],["3","Grade 3-4 (or refractory)"]]}],
 run:function(v){var b=v.bili.u==="\u00b5mol/L"?v.bili.n/17.1:v.bili.n,a=v.alb.u==="g/L"?v.alb.n/10:v.alb.n,i=v.inr.n;
  var pb=b<2?1:b<=3?2:3,pa=a>3.5?1:a>=2.8?2:3,pi=i<1.7?1:i<=2.3?2:3,s=pb+pa+pi+(+v.asc)+(+v.enc),cl=s<=6?"A":s<=9?"B":"C";
  return{rows:[["Points: bilirubin / albumin / INR",pb+" / "+pa+" / "+pi],["Points: ascites / encephalopathy",v.asc+" / "+v.enc],["Child-Pugh score",s+" (5-15)"],["Class",'<span class="'+(cl==="A"?"ok":cl==="B"?"mid":"bad")+'">Class '+cl+(cl==="A"?" (well-compensated)":cl==="B"?" (significant functional compromise)":" (decompensated)")+"</span>"]],html:1,
  note:"Bilirubin below 2 mg/dL (34 \u00b5mol/L) 1 point, 2-3 mg/dL 2, above 3 mg/dL 3; albumin above 3.5 g/dL 1, 2.8-3.5 g/dL 2, below 2.8 g/dL 3; INR below 1.7 1, 1.7-2.3 2, above 2.3 3; ascites and encephalopathy 1-3. Class A 5-6, B 7-9, C 10-15. In primary biliary cholangitis or sclerosing cholangitis, higher bilirubin cut-offs (1-4, 4-10, above 10 mg/dL) are often used. Drug labeling uses the class for hepatic dose adjustment; check each drug\u2019s labeling."}}},
{id:"qtc",g:"risk",name:"QTc Calculator",desc:"Corrected QT by Bazett, Fridericia, Framingham and Hodges",refs:["baz","frid","sag","hod","rau","drew"],
 fields:[SEX,{k:"qt",l:"Measured QT interval (ms)",chk:lim(200,800,"ms",null,"QT interval")},{k:"hr",l:"Heart rate (beats/min)",chk:lim(20,250,"beats/min",null,"Heart rate")},{k:"fm",l:"Formula to interpret",sel:[["baz","Bazett"],["fri","Fridericia"],["fra","Framingham"],["hod","Hodges"]],def:"fri"},{k:"base",l:"Baseline QTc (ms), optional",opt:1,chk:lim(250,800,"ms",null,"Baseline QTc")}],
 run:function(v){var qt=v.qt.n,hr=v.hr.n,rr=60/hr,q={baz:qt/Math.sqrt(rr),fri:qt/Math.cbrt(rr),fra:qt+154*(1-rr),hod:qt+1.75*(hr-60)},x=Math.round(q[v.fm]),f=v.sex==="female",lim2=f?460:450,t,c,warn=[];
  if(x>500){t="Markedly prolonged (above 500 ms): high risk of torsades de pointes";c="bad"}else if(x>=lim2){t="Prolonged ("+lim2+" ms or more in "+(f?"women":"men")+")";c="mid"}else if(x<=390){t="Short (390 ms or less)";c="mid"}else{t="Normal";c="ok"}
  if(v.base.n>0&&x-v.base.n>60)warn.push("QTc has increased by more than 60 ms from baseline ("+Math.round(x-v.base.n)+" ms), which also signals risk; review QT-prolonging drugs and electrolytes.");
  if(x>500)warn.push("Review and stop QT-prolonging drugs where possible, correct potassium and magnesium, and monitor the ECG.");
  if(hr>90||hr<60)warn.push("At heart rates outside 60-90, Bazett over- or under-corrects; Fridericia or Framingham is more reliable.");
  return{rows:[["RR interval",r2(rr*1000)+" ms"],["QTc Bazett",Math.round(q.baz)+" ms"],["QTc Fridericia",Math.round(q.fri)+" ms"],["QTc Framingham",Math.round(q.fra)+" ms"],["QTc Hodges",Math.round(q.hod)+" ms"],["Interpretation ("+{baz:"Bazett",fri:"Fridericia",fra:"Framingham",hod:"Hodges"}[v.fm]+")",'<span class="'+c+'">'+t+"</span>"]],html:1,warn:warn.join(" "),
  note:"RR = 60 \u00f7 heart rate (s). Bazett QT \u00f7 \u221aRR; Fridericia QT \u00f7 \u221bRR; Framingham QT + 154 \u00d7 (1 \u2212 RR); Hodges QT + 1.75 \u00d7 (HR \u2212 60). The AHA/ACCF/HRS thresholds for a prolonged QTc are 450 ms or more in men and 460 ms or more in women; a QTc above 500 ms, or a rise of more than 60 ms, indicates high risk of torsades de pointes. Measure QT in lead II or V5, and use a correction for wide QRS (bundle branch block or pacing)."}}},

{id:"basal",g:"ins",name:"Basal-Bolus Insulin Start",desc:"Starting total daily dose, basal and mealtime insulin for hospitalized adults",refs:["umr","endo","ada"],
 fields:[WT("wt","Weight"),GLU("bg","Current or average blood glucose"),{k:"age",l:"Age (years)",chk:lim(18,120,"years",null,"Age")},YN("ren","eGFR below 60 mL/min/1.73 m\u00b2"),{k:"eat",l:"Eating",sel:[["y","Eating meals"],["n","Not eating (NPO or poor intake)"]]}],
 run:function(v){var w=toKg(v.wt),g=glu(v.bg),low=v.age.n>=70||v.ren==="1",lo,hi,warn=[];
  if(g<140)warn.push("Glucose below 140 mg/dL: a scheduled basal-bolus start may not be needed; consider correction insulin only and reassess.");
  if(g>400)warn.push("Glucose above 400 mg/dL: assess for DKA or hyperosmolar state, which need an IV insulin protocol.");
  if(low){lo=0.2;hi=0.3}else if(g<=200){lo=hi=0.4}else{lo=hi=0.5}
  var t=function(k){return Math.round(w*k)},rg=function(a,b){return a===b?a+" units":a+" to "+b+" units"};
  var TL=t(lo),TH=t(hi),bL=Math.round(TL/2),bH=Math.round(TH/2),mL=Math.round(TL/6),mH=Math.round(TH/6);
  var rows=[["Weight-based factor",lo===hi?lo+" units/kg/day":lo+" to "+hi+" units/kg/day (age 70 or over, or eGFR below 60)"],["Total daily dose",rg(TL,TH)],["Basal (about 50%), once daily",rg(bL,bH)],["Mealtime rapid-acting, each of 3 meals",v.eat==="y"?rg(mL,mH):"Hold while not eating"],["Correction insulin","Add a correction scale (see the Insulin Correction Scale calculator)"]];
  if(v.eat==="n")warn.push("Not eating: give basal insulin with correction doses only; start mealtime insulin when the patient eats.");
  return{rows:rows,warn:warn.join(" "),note:"Starting doses follow the RABBIT 2 trial and the Endocrine Society guideline for non-critically ill adults with type 2 diabetes: 0.4 units/kg/day if glucose is 140-200 mg/dL, 0.5 units/kg/day if 201-400 mg/dL, and 0.2-0.3 units/kg/day for age 70 or over or eGFR below 60, split half basal (glargine or detemir once daily) and half mealtime rapid-acting insulin in 3 doses. Stop oral and non-insulin injectable agents in hospital per protocol. Adjust the basal dose by 10-20% every 1-2 days to reach a glucose of 100-180 mg/dL, and reduce it if any glucose is below 70 mg/dL. Patients with type 1 diabetes always need basal insulin, even when not eating."}}},
{id:"corr",g:"ins",name:"Insulin Correction Scale",desc:"Rapid-acting correction dose by glucose and insulin sensitivity",refs:["umr","endo"],
 fields:[GLU("bg","Current blood glucose"),{k:"col",l:"Scale",sel:[["1","Insulin-sensitive (older, kidney impairment, not eating)"],["2","Usual"],["3","Insulin-resistant (steroids, more than 80 units/day at home)"]],def:"2"},{k:"tm",l:"Timing",sel:[["meal","Before a meal"],["hs","Bedtime"]]}],
 run:function(v){var g=glu(v.bg),c=+v.col,d=0,warn="";
  if(g<70)return{rows:[["Blood glucose",Math.round(g)+" mg/dL"],["Correction dose","None: treat hypoglycemia now"]],warn:"Glucose below 70 mg/dL: follow your hypoglycemia protocol, recheck in 15 minutes, and move down one scale.",note:""};
  if(g>140)for(var i=0;i<RAB.length;i++)if(g<=RAB[i][0]){d=RAB[i][c];break}
  var bd=v.tm==="hs"?d/2:d;
  if(g>400)warn="Glucose above 400 mg/dL: notify the prescriber and consider checking for ketones.";
  var tab=RAB.map(function(r,i){return["  "+RABL[i]+" mg/dL",r[c]+" units"]});
  return{rows:[["Blood glucose",Math.round(g)+" mg/dL ("+r1(g/18)+" mmol/L)"],["Correction dose",bd+" units rapid-acting"+(v.tm==="hs"&&d?" (half the scale dose at bedtime)":"")]].concat([["Scale ("+["","insulin-sensitive","usual","insulin-resistant"][c]+")",""]]).concat(tab),warn:warn,
  note:"Supplemental scale from the RABBIT 2 trial and Endocrine Society guideline (units for glucose 141-180, 181-220, 221-260, 261-300, 301-350, 351-400, above 400 mg/dL): sensitive 2, 4, 6, 8, 10, 12, 14; usual 4, 6, 8, 10, 12, 14, 16; resistant 6, 8, 10, 12, 14, 16, 18. Give before meals with the mealtime dose, and half the dose at bedtime. In patients not eating, use the sensitive scale every 4-6 hours. Move up one scale if glucose stays above 140 mg/dL without hypoglycemia, and down one if any glucose is below 70 mg/dL. Correction insulin alone (sliding scale) is not recommended as the only regimen. Follow your institution\u2019s scale."}}}
];
CALCS=CALCS.concat(NEWX);
CALCS.forEach(function(c){if(c.id==="ca")c.g="lyte"});
/* ---- High-risk drug interaction screen (preview) ----
   Each drug carries tags; each rule fires for every pair of selected drugs where one has tag a and the other tag b.
   This is a curated screen of well-documented, high-harm combinations, not a complete interaction database. */
R.cred="Woosley RL, Heise CW, Romero KA. QTdrugs List (known risk of torsades de pointes). AZCERT, Inc. www.crediblemeds.org (accessed December 2026).";
R.boyer="Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med. 2005;352(11):1112-1120.";
R.fdaob="U.S. Food and Drug Administration. FDA Drug Safety Communication: FDA warns about serious risks and death when combining opioid pain or cough medicines with benzodiazepines; requires its strongest warning. August 31, 2016.";
R.fdagb="U.S. Food and Drug Administration. FDA Drug Safety Communication: FDA warns about serious breathing problems with seizure and nerve pain medicines gabapentin and pregabalin when used with CNS depressants or in patients with lung problems. December 19, 2019.";
R.fdaddi="U.S. Food and Drug Administration. Drug Development and Drug Interactions: Table of Substrates, Inhibitors and Inducers. Silver Spring, MD: FDA (current version).";
R.holbw="Holbrook AM, Pereira JA, Labiris R, et al. Systematic overview of warfarin and its drug and food interactions. Arch Intern Med. 2005;165(10):1095-1106.";
R.wigg="Wiggins BS, Saseen JJ, Page RL 2nd, et al. Recommendations for management of clinically significant drug-drug interactions with statins and select agents used in patients with cardiovascular disease: a scientific statement from the American Heart Association. Circulation. 2016;134(21):e468-e495.";
R.lapi="Lapi F, Azoulay L, Yin H, Nessim SJ, Suissa S. Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study. BMJ. 2013;346:e8525.";

var DX={
"Alprazolam":"benzo","Clonazepam":"benzo","Diazepam":"benzo","Lorazepam":"benzo","Midazolam":"benzo s3sub","Zolpidem":"benzo",
"Morphine":"opi","Hydromorphone":"opi","Oxycodone":"opi s3sub","Hydrocodone":"opi","Fentanyl":"opi sero s3sub","Methadone":"opi sero qt","Tramadol":"opi sero","Meperidine":"opi sero",
"Gabapentin":"gaba","Pregabalin":"gaba",
"Sertraline":"sero ssri","Fluoxetine":"sero ssri","Paroxetine":"sero ssri","Citalopram":"sero ssri qt","Escitalopram":"sero ssri qt","Fluvoxamine":"sero ssri tizx","Venlafaxine":"sero ssri","Duloxetine":"sero ssri",
"Trazodone":"sero","Sumatriptan":"sero","Dextromethorphan":"sero","Lithium":"sero li",
"Linezolid":"maoi","Phenelzine":"maoi","Selegiline":"maoi","Methylene blue":"maoi",
"Warfarin":"ac warf","Apixaban":"ac doac3 indsub","Rivaroxaban":"ac doac3 indsub","Dabigatran":"ac pgpsub indsub","Edoxaban":"ac pgpsub indsub","Enoxaparin":"ac","Heparin":"ac",
"Aspirin":"ap","Clopidogrel":"ap clop","Prasugrel":"ap","Ticagrelor":"ap s3sub",
"Ibuprofen":"nsaid","Naproxen":"nsaid","Ketorolac":"nsaid","Celecoxib":"nsaid","Meloxicam":"nsaid","Diclofenac":"nsaid",
"Amiodarone":"qt winc digup pgpi pgpo amio","Dronedarone":"qt digup pgpi pgpo","Sotalol":"qt","Dofetilide":"qt","Haloperidol":"qt","Droperidol":"qt","Chlorpromazine":"qt","Ondansetron":"qt","Hydroxychloroquine":"qt","Donepezil":"qt",
"Azithromycin":"qt","Erythromycin":"qt m3i sxc","Clarithromycin":"qt s3i digup pgpi","Levofloxacin":"qt","Moxifloxacin":"qt","Ciprofloxacin":"qt tizx",
"Fluconazole":"qt m3i winc","Ketoconazole":"s3i pgpi","Itraconazole":"s3i pgpi","Voriconazole":"s3i","Posaconazole":"s3i","Ritonavir (including nirmatrelvir-ritonavir)":"s3i pgpi",
"Diltiazem":"m3i ccb3","Verapamil":"m3i ccb3 digup pgpi",
"Rifampin":"ind","Carbamazepine":"ind","Phenytoin":"ind","St John\u2019s wort":"ind",
"Simvastatin":"statin sx","Lovastatin":"statin sx","Atorvastatin":"statin atv","Rosuvastatin":"statin","Pravastatin":"statin","Gemfibrozil":"fib",
"Tacrolimus":"s3sub indsub","Cyclosporine":"s3sub indsub pgpi pgpo sxc","Colchicine":"colch",
"Digoxin":"dig",
"Lisinopril":"raas acei hk","Enalapril":"raas acei hk","Ramipril":"raas acei hk","Losartan":"raas hk","Valsartan":"raas hk","Sacubitril-valsartan":"raas arni hk",
"Spironolactone":"hk ksp diur","Eplerenone":"hk ksp","Amiloride":"hk ksp","Triamterene":"hk ksp","Potassium chloride":"hk kcl",
"Sulfamethoxazole-trimethoprim":"hk tmp winc mtxup","Metronidazole":"winc",
"Furosemide":"diur","Bumetanide":"diur","Hydrochlorothiazide":"diur thz","Chlorthalidone":"diur thz",
"Methotrexate":"mtx","Azathioprine":"aza","Mercaptopurine":"aza","Allopurinol":"xo","Febuxostat":"xo",
"Sildenafil":"pde5","Tadalafil":"pde5","Nitroglycerin":"nit","Isosorbide mononitrate":"nit",
"Omeprazole":"ppi","Esomeprazole":"ppi","Tizanidine":"tiz"
};
var DXN=Object.keys(DX).sort(function(a,b){return a.localeCompare(b)});
function dxHas(d,t){return(" "+DX[d]+" ").indexOf(" "+t+" ")>=0}
/* [tag a, tag b, severity 0 contraindicated / 1 major / 2 moderate, title, what happens and what to do, ref ids] */
var DXR=[
["maoi","sero",0,"Serotonin syndrome: MAO inhibitor with a serotonergic drug","Linezolid, methylene blue and other MAO inhibitors with serotonergic drugs can cause serotonin syndrome (agitation, clonus, hyperthermia). Avoid; if the combination is unavoidable, monitor closely and follow labeling on washout periods.",["boyer","lab"]],
["opi","benzo",1,"Opioid with a benzodiazepine or sedative-hypnotic","Combined CNS and respiratory depression; FDA boxed warning. Avoid if possible; otherwise use the lowest doses, monitor sedation and breathing, and consider naloxone.",["fdaob"]],
["opi","gaba",1,"Opioid with gabapentin or pregabalin","Gabapentinoids add to opioid respiratory depression, especially in older adults and lung disease (FDA 2019). Start low, titrate slowly and monitor breathing.",["fdagb"]],
["qt","qt",1,"Two QT-prolonging drugs (known risk of torsades)","Additive QT prolongation. Get a baseline ECG, correct potassium and magnesium, avoid if QTc is above 500 ms, and look for an alternative to one agent (see the QTc calculator).",["cred","drew"]],
["sero","sero",2,"Two serotonergic drugs","Increased risk of serotonin syndrome, mostly at higher doses or when starting or increasing a drug. Monitor for tremor, clonus, agitation and hyperthermia.",["boyer"]],
["ac","ac",1,"Two anticoagulants","Duplicate anticoagulation markedly increases bleeding risk. Usually only intended during a planned transition or bridging; confirm the plan and timing.",["lab"]],
["ac","ap",1,"Anticoagulant with an antiplatelet","Bleeding risk is much higher. Confirm a clear indication (for example recent stent), keep the combination as short as possible, and consider gastroprotection.",["af23","lab"]],
["ac","nsaid",1,"Anticoagulant with an NSAID","NSAIDs add GI bleeding risk and platelet inhibition. Avoid; use acetaminophen where possible.",["lab"]],
["ac","ssri",2,"Anticoagulant with an SSRI or SNRI","SSRIs and SNRIs impair platelet serotonin uptake and increase bleeding. Monitor for bleeding; consider gastroprotection in higher-risk patients.",["lab"]],
["ap","nsaid",2,"Antiplatelet with an NSAID","Higher GI bleeding risk; ibuprofen can also blunt aspirin\u2019s antiplatelet effect. Avoid regular use or add gastroprotection.",["lab"]],
["nsaid","ssri",2,"NSAID with an SSRI or SNRI","Increased upper GI bleeding risk. Consider a proton pump inhibitor or an alternative analgesic.",["lab"]],
["nsaid","nsaid",2,"Two NSAIDs","Duplicate therapy: more GI, kidney and cardiovascular toxicity with no added benefit. Use one.",["lab"]],
["warf","winc",1,"Warfarin with a drug that raises the INR","Amiodarone, fluconazole, metronidazole and sulfamethoxazole-trimethoprim inhibit warfarin metabolism and can raise the INR sharply. Avoid if possible, or reduce the warfarin dose (often 25-50% with amiodarone) and check the INR within 3-5 days.",["holbw","lab"]],
["warf","ind",1,"Warfarin with an enzyme inducer","Rifampin, carbamazepine, phenytoin and St John\u2019s wort can markedly lower the INR; the effect builds over 1-2 weeks and reverses slowly after stopping. Monitor the INR closely.",["holbw","lab"]],
["doac3","s3i",1,"Apixaban or rivaroxaban with a strong CYP3A4 inhibitor","Higher DOAC levels and bleeding risk. Apixaban: reduce the dose by 50% (avoid if already on 2.5 mg twice daily). Rivaroxaban: avoid with combined strong CYP3A4 and P-gp inhibitors. Check labeling.",["doac","fdaddi"]],
["pgpsub","pgpi",2,"Dabigatran or edoxaban with a P-gp inhibitor","Higher DOAC levels. Dose changes depend on kidney function and the inhibitor; use the DOAC Dosing calculator and labeling.",["doac"]],
["indsub","ind",1,"Drug levels lowered by a strong enzyme inducer","Rifampin, carbamazepine, phenytoin and St John\u2019s wort can cut levels of DOACs, tacrolimus and cyclosporine enough to cause treatment failure (clots or rejection). Avoid the combination or monitor levels closely.",["fdaddi","lab"]],
["sx","s3i",0,"Simvastatin or lovastatin with a strong CYP3A4 inhibitor","Contraindicated: large rise in statin levels with risk of rhabdomyolysis. Hold the statin or switch to pravastatin or rosuvastatin.",["wigg","lab"]],
["sx","ccb3",1,"Simvastatin or lovastatin with diltiazem or verapamil","Raised statin levels. Limit simvastatin to 10 mg/day and lovastatin to 20 mg/day, or switch statin.",["wigg","lab"]],
["sx","amio",1,"Simvastatin or lovastatin with amiodarone","Myopathy risk. Limit simvastatin to 20 mg/day and lovastatin to 40 mg/day, or switch statin.",["wigg","lab"]],
["sx","sxc",0,"Simvastatin or lovastatin with erythromycin or cyclosporine","Contraindicated in labeling: raised statin levels and rhabdomyolysis risk. Hold the statin or use pravastatin or rosuvastatin at labeled doses.",["wigg","lab"]],
["atv","s3i",2,"Atorvastatin with a strong CYP3A4 inhibitor","Raised atorvastatin levels. Limit the dose (for example 20 mg/day with clarithromycin or itraconazole) per labeling, or switch to rosuvastatin or pravastatin.",["wigg","lab"]],
["statin","fib",1,"Statin with gemfibrozil","Gemfibrozil raises statin levels and myopathy risk; contraindicated with simvastatin and lovastatin. Prefer fenofibrate if a fibrate is needed.",["wigg","lab"]],
["s3sub","s3i",1,"Strong CYP3A4 inhibitor with a sensitive CYP3A4 substrate","Large rise in levels of drugs such as tacrolimus, cyclosporine, oxycodone, fentanyl, midazolam and ticagrelor: toxicity, oversedation or bleeding. Avoid, reduce the dose, or monitor levels closely.",["fdaddi","lab"]],
["colch","s3i",1,"Colchicine with a strong CYP3A4 or P-gp inhibitor","Fatal colchicine toxicity has occurred. Contraindicated with kidney or liver impairment; otherwise reduce the colchicine dose per labeling.",["lab"]],
["colch","pgpo",1,"Colchicine with a P-gp inhibitor","Raised colchicine levels and toxicity. Reduce the dose per labeling; avoid with kidney or liver impairment.",["lab"]],
["colch","m3i",2,"Colchicine with a moderate CYP3A4 inhibitor","Raised colchicine levels. Reduce the dose per labeling.",["lab"]],
["dig","digup",1,"Digoxin with a drug that raises digoxin levels","Amiodarone, dronedarone, verapamil and clarithromycin raise digoxin levels. Reduce the digoxin dose (often by 30-50% with amiodarone) and check levels.",["lab"]],
["acei","arni",0,"ACE inhibitor with sacubitril-valsartan","Contraindicated: angioedema risk. Stop the ACE inhibitor at least 36 hours before starting sacubitril-valsartan.",["lab"]],
["raas","raas",1,"Dual renin-angiotensin blockade","ACE inhibitor plus ARB (or two RAAS blockers) increases hyperkalemia, hypotension and kidney injury without outcome benefit. Avoid.",["lab"]],
["hk","ksp",1,"Hyperkalemia: potassium-sparing diuretic with another potassium-raising drug","Risk of dangerous hyperkalemia, especially with kidney impairment. Check potassium and creatinine within a week and regularly.",["lab"]],
["hk","kcl",1,"Hyperkalemia: potassium supplement with a potassium-raising drug","Review whether the supplement is still needed and check potassium soon after starting or changing doses.",["lab"]],
["raas","tmp",1,"Hyperkalemia: RAAS blocker with trimethoprim","Trimethoprim (in sulfamethoxazole-trimethoprim) acts like amiloride; with ACE inhibitors or ARBs it can cause severe hyperkalemia, especially in older adults. Check potassium within a few days.",["lab"]],
["mtx","mtxup",1,"Methotrexate with sulfamethoxazole-trimethoprim","Additive folate antagonism and reduced methotrexate clearance: bone marrow suppression, sometimes fatal. Avoid.",["lab"]],
["mtx","nsaid",2,"Methotrexate with an NSAID","NSAIDs reduce methotrexate clearance; most serious with high-dose methotrexate. Monitor blood counts and kidney function.",["lab"]],
["aza","xo",1,"Azathioprine or mercaptopurine with allopurinol or febuxostat","Xanthine oxidase inhibition causes severe bone marrow suppression. Febuxostat is contraindicated; with allopurinol, reduce azathioprine or mercaptopurine to about one quarter of the dose and monitor counts.",["lab"]],
["pde5","nit",0,"PDE-5 inhibitor with a nitrate","Contraindicated: profound hypotension. Do not give a nitrate within 24 h of sildenafil or 48 h of tadalafil.",["lab"]],
["clop","ppi",2,"Clopidogrel with omeprazole or esomeprazole","These PPIs inhibit CYP2C19 and reduce clopidogrel activation. Use pantoprazole if a PPI is needed.",["lab"]],
["li","raas",1,"Lithium with an ACE inhibitor or ARB","Reduced lithium clearance and toxicity. Check lithium levels within about 1 week of starting or changing the dose.",["lab"]],
["li","thz",1,"Lithium with a thiazide diuretic","Thiazides can raise lithium levels by about 25-40%. Reduce the lithium dose or monitor levels closely.",["lab"]],
["li","nsaid",1,"Lithium with an NSAID","NSAIDs raise lithium levels. Avoid or monitor levels closely.",["lab"]],
["tiz","tizx",0,"Tizanidine with ciprofloxacin or fluvoxamine","Contraindicated: CYP1A2 inhibition raises tizanidine levels many-fold, causing severe hypotension and sedation.",["lab"]]
];
var DXSEV=["Contraindicated","Major","Moderate"];
function triple(ds){var r=ds.filter(function(d){return dxHas(d,"raas")}),di=ds.filter(function(d){return dxHas(d,"diur")}),n=ds.filter(function(d){return dxHas(d,"nsaid")});
 return r.length&&di.length&&n.length?{s:1,t:"\u201cTriple whammy\u201d: RAAS blocker, diuretic and NSAID",x:"This combination substantially raises the risk of acute kidney injury, highest in the first 30 days (Lapi 2013). Avoid the NSAID or monitor creatinine closely.",p:[r[0],di[0],n[0]].join(" + "),refs:["lapi"]}:null}
var DDIF=[];for(var di=1;di<=8;di++)DDIF.push({k:"d"+di,l:"Drug "+di+(di>2?" (optional)":""),sel:[["","Choose a drug"]].concat(DXN)});
var DDI={id:"ddi",g:"ddi",name:"High-Risk Interaction Screen",desc:"Screens up to 8 drugs for "+DXR.length+" well-documented, high-harm interaction types",refs:["cred","boyer","fdaob","fdagb","fdaddi","holbw","wigg","lapi","doac","lab"],
 fields:DDIF,
 run:function(v){var ds=[];for(var i=1;i<=8;i++){var d=v["d"+i];if(d&&ds.indexOf(d)<0)ds.push(d)}
  if(ds.length<2)throw new Error("Choose at least 2 different drugs.");
  var F=[];
  DXR.forEach(function(r){var ps=[];
   for(var i=0;i<ds.length;i++)for(var j=0;j<ds.length;j++){if(i===j)continue;if(r[0]===r[1]&&j<i)continue;
    if(dxHas(ds[i],r[0])&&dxHas(ds[j],r[1])){var p=ds[i]+" + "+ds[j],q=ds[j]+" + "+ds[i];if(ps.indexOf(p)<0&&ps.indexOf(q)<0)ps.push(p)}}
   if(ps.length)F.push({s:r[2],t:r[3],x:r[4],p:ps.join("; "),refs:r[5]})});
  var tw=triple(ds);if(tw)F.push(tw);
  F.sort(function(a,b){return a.s-b.s});
  var n=[0,0,0];F.forEach(function(f){n[f.s]++});
  var rows=[["Drugs screened",ds.join(", ")],["Interactions flagged",F.length?F.length+" ("+DXSEV.map(function(s,i){return n[i]?n[i]+" "+s.toLowerCase():""}).filter(Boolean).join(", ")+")":"None in this screen\u2019s rule set"]];
  return{rows:rows,cards:F.map(function(f){return{sev:f.s,lab:DXSEV[f.s],t:f.t,p:f.p,x:f.x}}),
  warn:"This screen covers "+DXN.length+" drugs and "+(DXR.length+1)+" high-risk interaction types only. "+(F.length?"Other interactions between these drugs may exist.":"No flag does NOT mean the combination is safe.")+" Always check a full interaction reference (for example Lexicomp, Micromedex or the product labeling) and the patient\u2019s other drugs, kidney and liver function.",
  note:"Drugs are tagged by mechanism (QT prolongation, serotonergic, bleeding, CYP3A4 and P-gp inhibition or induction, potassium, CNS depression and others), and a flag appears for every pair that matches a rule. QT drugs are those CredibleMeds lists as known risk of torsades de pointes; CYP3A4 strength follows the FDA table. Severity labels follow the general consensus of labeling and the cited sources, but references differ, and dose, duration and patient factors change the real risk."}}};
CALCS.push(DDI);
var ORD=["fluids","drip","gtts","vaso","hep","enox","doac","warf","kcl","mg","ca","na","chads","hasbled","pugh","qtc","basal","corr","crcl","vanc","ibw","amino","gfr","anc","map","hba1c","apap","apapped","ibuped","neo","mgkg","bsa","schwartz"];
CALCS.sort(function(a,b){var x=ORD.indexOf(a.id),y=ORD.indexOf(b.id);return(x<0?99:x)-(y<0?99:y)});


var main=$("main");
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function optHtml(a){return a.map(function(o){var v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return'<option value="'+esc(v)+'">'+esc(l)+"</option>"}).join("")}
function gv(c,k){var e=$("f_"+k);if(e)return e.value;var f=c.fields.filter(function(x){return x.k===k})[0];if(f.def!==undefined)return f.def;var a=f.sel;return Array.isArray(a[0])?a[0][0]:a[0]}
function refList(ids){return '<ol class="refs">'+ids.map(function(i){return"<li>"+esc(R[i])+"</li>"}).join("")+"</ol>"}

var GN={clin:"Clinical",ac:"Anticoagulation",flu:"IV Fluids & Infusions",lyte:"Electrolytes",ddi:"Interactions",risk:"Risk Scores",ins:"Insulin",conv:"Drug Conversions",ped:"Pediatrics",neon:"Neonatal"};
var GD={clin:"Renal function, vancomycin and aminoglycoside dosing, body weight, ANC, blood pressure, HbA1c and acetaminophen overdose",
ac:"Heparin nomogram, enoxaparin and DOAC doses adjusted for kidney function, and warfarin dose changes",
flu:"Maintenance fluid rates, bolus volumes, drip rates, drops to mL/hr, and infusion rates from mcg/kg/min doses",
lyte:"Potassium and magnesium replacement, corrected calcium and safe sodium correction rates",
risk:"CHA\u2082DS\u2082-VASc, HAS-BLED, Child-Pugh and QTc",
ins:"Basal-bolus starting doses and correction scales for hospitalized adults",
ddi:"Screen a medication list for high-risk drug interactions (preview)",
conv:"Equivalent doses within a drug class, and opioid morphine milligram equivalents",
ped:"Weight-based pediatric dosing, body surface area and pediatric eGFR",
neon:"Delivery-room and NICU doses by weight, including dextrose, vitamin K, antibiotics and surfactant"};
var GRP=[["clin","Clinical","clinical"],["ac","Anticoagulation","anticoagulation"],["flu","IV Fluids & Infusions","iv"],["lyte","Electrolytes","electrolytes"],["risk","Risk Scores","risk-scores"],["ins","Insulin","insulin"],["ddi","Interactions","interactions"],["conv","Drug Conversions","conversions"],["ped","Pediatrics","pediatrics"],["neon","Neonatal","neonatal"]];
var GHASH={clinical:"clin",anticoagulation:"ac",electrolytes:"lyte","risk-scores":"risk",insulin:"ins",interactions:"ddi",iv:"flu",conversions:"conv",pediatrics:"ped",neonatal:"neon"};
var CUR=null,PREV=null;
var TKEY="pharmcalc_theme_v1",TMODES=["auto","light","dark"],
  TLAB={auto:"\u25D0 Auto",light:"\u2600 Light",dark:"\u263E Dark"},
  TNAME={auto:"following the device",light:"light",dark:"dark"};
function theme(){try{var t=localStorage.getItem(TKEY);return t==="dark"||t==="light"?t:"auto"}catch(e){return "auto"}}
function nextTheme(t){return TMODES[(TMODES.indexOf(t)+1)%TMODES.length]}
function applyTheme(t){if(t==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",t)}
function setTheme(t){try{if(t==="auto")localStorage.removeItem(TKEY);else localStorage.setItem(TKEY,t)}catch(e){}applyTheme(t)}
function themeLabel(t){return"Theme: "+TNAME[t]+". Press for "+TNAME[nextTheme(t)]+"."}
function themeHtml(){var t=theme();
  return'<button class="b o themeb" type="button" data-nav="theme" aria-label="'+themeLabel(t)+'" title="'+themeLabel(t)+'">'+TLAB[t]+"</button>"}
function cycleTheme(){var t=nextTheme(theme());setTheme(t);
  var b=main.querySelector('[data-nav="theme"]');
  if(b){b.textContent=TLAB[t];b.setAttribute("aria-label",themeLabel(t));b.title=themeLabel(t)}}
var FKEY="pharmcalc_favorites_v1";
function favs(){try{var a=JSON.parse(localStorage.getItem(FKEY));return Array.isArray(a)?a.filter(function(id){return CALCS.some(function(c){return c.id===id})}):[]}catch(e){return []}}
function setFavs(a){try{localStorage.setItem(FKEY,JSON.stringify(a))}catch(e){}}
function toggleFav(id){var a=favs(),i=a.indexOf(id);if(i<0)a.push(id);else a.splice(i,1);setFavs(a);return i<0}
function starHtml(id){var on=favs().indexOf(id)>=0,l=on?"Remove from favorites":"Add to favorites";
  return'<button class="star" type="button" data-fav="'+id+'" aria-pressed="'+on+'" aria-label="'+l+'" title="'+l+'">'+(on?"\u2605":"\u2606")+"</button>"}
function rowHtml(c){return'<div class="card item itemrow"><button class="pick" type="button" data-id="'+c.id+'"><b>'+esc(c.name)+"</b><span>"+esc(c.desc)+"</span></button>"+starHtml(c.id)+"</div>"}
function navHtml(){return'<nav class="nav" aria-label="Page navigation"><button class="b o" type="button" data-nav="home">Home</button><button class="b o" type="button" data-nav="prev">Previous page</button>'+themeHtml()+"</nav>"}
function bindNav(){main.querySelectorAll("[data-nav]").forEach(function(b){b.onclick=function(){
  var w=b.dataset.nav;if(w==="home")location.hash="";else if(w==="theme")cycleTheme();else goPrev()}})}
function goPrev(){location.hash=PREV||""}
function bindRows(){
  main.querySelectorAll(".pick").forEach(function(b){b.onclick=function(){location.hash=b.dataset.id}});
  main.querySelectorAll(".star").forEach(function(b){b.onclick=function(){
    var on=toggleFav(b.dataset.fav),l=on?"Remove from favorites":"Add to favorites";
    if(CUR==="favorites"&&!on)return favlist();
    b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",l);b.title=l;b.textContent=on?"\u2605":"\u2606"}});
  bindNav();
}
function favlist(){
  document.title="Favorites \u00b7 PharmCalc";main.removeAttribute("data-g");
  var ids=favs(),list=CALCS.filter(function(c){return ids.indexOf(c.id)>=0});
  main.innerHTML='<button class="back" id="bk">\u2190 Home</button><h1>Favorites</h1><p class="sub">'+
  (list.length?"The calculators you have starred.":"No favorites yet. Press the star beside any calculator to keep it here.")+
  '</p><div class="grid">'+list.map(rowHtml).join("")+"</div>"+navHtml()+foot();
  $("bk").onclick=function(){location.hash=""};
  bindRows();
}
function foot(){return '<div class="warn">For educational use by healthcare professionals. Not a substitute for clinical judgment. Verify all results.<br>Version 2.4 · formulas and dose tables last reviewed 18 December 2026 · <a href="privacy.html">Privacy and terms</a></div>'+
  '<div class="card"><h2>References</h2>'+refList(Object.keys(R))+"</div>"}
function tabsHtml(g){return'<div class="tabs" role="tablist">'+
  GRP.map(function(t){return'<button class="tab" role="tab" aria-selected="'+(t[0]===g)+'" data-t="'+t[2]+'" data-c="'+t[0]+'">'+t[1]+"</button>"}).join("")+"</div>"}
function landing(){
  document.title="PharmCalc";main.removeAttribute("data-g");
  var nf=favs().length;
  main.innerHTML='<h1>PharmCalc</h1><p class="sub">Clinical calculators for pharmacists and nurses. Choose a category to see its calculators.</p><div class="grid">'+
  '<button class="card item" data-t="favorites"><b>\u2605 Favorites</b><span>'+
  (nf?nf+" starred calculator"+(nf===1?"":"s"):"Star the calculators you reach for most")+"</span></button>"+
  GRP.map(function(t){var n=CALCS.filter(function(c){return c.g===t[0]}).length;
    return'<button class="card item" data-t="'+t[2]+'" style="--ga:var(--c-'+t[0]+');--gt:var(--t-'+t[0]+');--gl:var(--l-'+t[0]+')"><b>'+esc(t[1])+"</b><span>"+esc(GD[t[0]])+" · "+n+" calculator"+(n===1?"":"s")+"</span></button>"}).join("")+
  "</div>"+navHtml()+foot();
  main.querySelectorAll(".item").forEach(function(b){b.onclick=function(){location.hash=b.dataset.t}});
  bindNav();
}
function home(g){
  document.title=GN[g]+" · PharmCalc";main.setAttribute("data-g",g);
  main.innerHTML='<button class="back" id="bk">← All categories</button><h1>'+esc(GN[g])+'</h1><p class="sub">'+esc(GD[g])+"</p>"+tabsHtml(g)+'<div class="grid">'+
  CALCS.filter(function(c){return c.g===g}).map(rowHtml).join("")+
  "</div>"+navHtml()+foot();
  $("bk").onclick=function(){location.hash=""};
  bindRows();
  main.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){location.hash=b.dataset.t}});
}

function show(c){
  document.title=c.name+" · PharmCalc";main.setAttribute("data-g",c.g);
  var h='<button class="back" id="bk">← '+esc(GN[c.g])+'</button><span class="pill">'+esc(GN[c.g])+'</span><div class="card cc"><div class="itemrow"><h2 style="flex:1">'+esc(c.name)+"</h2>"+starHtml(c.id)+'</div><p class="sub" style="margin:0">'+esc(c.desc)+"</p>";
  c.fields.forEach(function(f){
    h+='<div id="w_'+f.k+'"><label for="f_'+f.k+'">'+esc(f.l)+'</label><div class="row">';
    if(f.sel||f.opts)h+='<select id="f_'+f.k+'">'+optHtml(f.sel||f.opts(function(k){return gv(c,k)}))+"</select>";
    else{h+='<input id="f_'+f.k+'" type="number" inputmode="decimal" min="0" step="'+(f.step||"any")+'">';
      if(f.units)h+='<select id="u_'+f.k+'" aria-label="Unit">'+f.units.map(function(o){return"<option>"+o+"</option>"}).join("")+"</select>"}
    h+="</div></div>"});
  h+='<div class="acts"><button class="b" id="calc">Calculate</button><button class="b o" id="rst">Reset</button></div><div id="err" class="err" role="alert"></div></div><div id="out"></div>'+
  '<div class="warn"><b>Disclaimer:</b> Educational and informational use only. Not a substitute for professional clinical judgment.</div><div class="card"><h2>References</h2>'+refList(c.refs)+"</div>"+navHtml();
  main.innerHTML=h;
  c.fields.forEach(function(f){if(f.def!==undefined){var e=$("f_"+f.k);if(e)e.value=f.def}});
  var sync=function(){var g=function(k){return gv(c,k)};c.fields.forEach(function(f){if(!f.opts)return;var e=$("f_"+f.k),p=e.value;e.innerHTML=optHtml(f.opts(g));for(var i=0;i<e.options.length;i++)if(e.options[i].value===p){e.value=p;break}});c.fields.forEach(function(f){if(f.show)$("w_"+f.k).style.display=f.show(g)?"":"none"})};
  c.fields.forEach(function(f){if(f.sel||f.opts){$("f_"+f.k).addEventListener("change",sync)}});
  sync();
  $("bk").onclick=function(){location.hash=(GRP.filter(function(t){return t[0]===c.g})[0]||["","",""])[2]};
  bindRows();
  $("rst").onclick=function(){show(c)};
  $("calc").onclick=function(){
    var v={},err=$("err");err.textContent="";$("out").innerHTML="";
    for(var i=0;i<c.fields.length;i++){var f=c.fields[i],el=$("f_"+f.k);
      if(f.show&&!f.show(function(k){return gv(c,k)}))continue;
      if(f.sel||f.opts){v[f.k]=el.value;continue}
      var n=parseFloat(el.value);
      if(f.opt&&el.value.trim()==="")n=0;
      if(isNaN(n)||((f.z||f.opt)?n<0:n<=0)){err.textContent="Please enter valid positive numbers for all fields.";return}
      v[f.k]={n:n,u:f.units?$("u_"+f.k).value:null};
      if(f.chk&&!(f.opt&&n===0)){var cm=f.chk(v[f.k]);if(cm){err.textContent=cm;return}}}
    var raw={};c.fields.forEach(function(f){raw[f.k]=v[f.k]});
    var o;try{o=c.run(raw)}catch(e){err.textContent=e.message;return}
    var x='<div class="card res"><h2>Results</h2>'+o.rows.map(function(r){return'<div class="kv"><span>'+esc(r[0])+"</span><b>"+(o.html&&r[1].indexOf("<span")===0?r[1]:esc(r[1]))+"</b></div>"}).join("")+"</div>";
    if(o.cards)x+=o.cards.map(function(k){return'<div class="card ddi s'+k.sev+'"><span class="sev">'+esc(k.lab)+"</span><b>"+esc(k.t)+'</b><p class="dp">'+esc(k.p)+"</p><p>"+esc(k.x)+"</p></div>"}).join("");
    if(o.warn)x+='<div class="warn"><b>Caution:</b> '+esc(o.warn)+"</div>";
    if(o.note)x+='<p class="refs">'+esc(o.note)+"</p>";
    $("out").innerHTML=x;$("out").scrollIntoView({behavior:"smooth",block:"nearest"})};
}

function route(){
  var id=location.hash.replace("#",""),c=CALCS.filter(function(x){return x.id===id})[0];
  if(id!==CUR){PREV=CUR;CUR=id}
  if(c)show(c);else if(GHASH[id])home(GHASH[id]);else if(id==="favorites")favlist();else{CUR="";landing()}
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",function(){if(!document.body.classList.contains("locked"))route()});
applyTheme(theme());
lock();
if(acked()){unlock()}
