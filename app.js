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
function lim(lo,hi,u,conv,name){return function(x){var b=conv?conv(x):x.n;return b<lo||b>hi?name+" of "+Math.round(b*100)/100+" "+u+" is outside the plausible range ("+lo+" to "+hi+" "+u+"). Check the value and the unit.":""}}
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
var ORD=["fluids","drip","gtts","crcl","vanc","ibw","ca","amino","gfr","anc","map","hba1c","apap","apapped","ibuped","neo","mgkg","bsa","schwartz"];
CALCS.sort(function(a,b){var x=ORD.indexOf(a.id),y=ORD.indexOf(b.id);return(x<0?99:x)-(y<0?99:y)});


var main=$("main");
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function optHtml(a){return a.map(function(o){var v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return'<option value="'+esc(v)+'">'+esc(l)+"</option>"}).join("")}
function gv(c,k){var e=$("f_"+k);if(e)return e.value;var f=c.fields.filter(function(x){return x.k===k})[0];if(f.def!==undefined)return f.def;var a=f.sel;return Array.isArray(a[0])?a[0][0]:a[0]}
function refList(ids){return '<ol class="refs">'+ids.map(function(i){return"<li>"+esc(R[i])+"</li>"}).join("")+"</ol>"}

var GN={clin:"Clinical",flu:"IV Fluids & Conversions",conv:"Drug Conversions",ped:"Pediatrics",neon:"Neonatal"};
var GD={clin:"Renal function, vancomycin and aminoglycoside dosing, body weight, corrected calcium, ANC, blood pressure, HbA1c and acetaminophen overdose",
flu:"Maintenance fluid rates, bolus volumes, infusion drip rates and drops to mL/hr",
conv:"Equivalent doses within a drug class, and opioid morphine milligram equivalents",
ped:"Weight-based pediatric dosing, body surface area and pediatric eGFR",
neon:"Delivery-room and NICU doses by weight, including dextrose, vitamin K, antibiotics and surfactant"};
var GRP=[["clin","Clinical","clinical"],["flu","IV Fluids & Conversions","iv"],["conv","Drug Conversions","conversions"],["ped","Pediatrics","pediatrics"],["neon","Neonatal","neonatal"]];
var GHASH={clinical:"clin",iv:"flu",conversions:"conv",pediatrics:"ped",neonatal:"neon"};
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
function foot(){return '<div class="warn">For educational use by healthcare professionals. Not a substitute for clinical judgment. Verify all results.<br>Version 2.3 · formulas and dose tables last reviewed 17 December 2026 · <a href="privacy.html">Privacy and terms</a></div>'+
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
