export const BRAND = 'Dentora';
export const SAMPLE_EMAIL = 'admin@dentora.com';
export const SAMPLE_PASSWORD = 'Admin#9999';
export const teeth = Object.freeze([18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28,48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38].map(String));
export const SAMPLE_DATE='2027-01-04';
export const statuses=['Scheduled','Checked in','In chair','Completed','Cancelled','No show'];
export const progress=['Planned','In progress','Complete'];
export const findings=['Not recorded','Observation','Existing restoration','Missing','Follow-up noted'];
const safeId=s=>typeof s==='string'&&/^[A-Za-z0-9-]{1,36}$/.test(s);
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
export const dateOK=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00Z'))&&new Date(s+'T00:00Z').toISOString().slice(0,10)===s;
const minute=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)?Number(s.slice(0,2))*60+Number(s.slice(3)):-1;
const enumCheck=(v,list,name)=>check(list.includes(v),'Select a valid '+name+'.');
const text=(v,name,max=60)=>{check(typeof v==='string'&&v.trim()&&v.trim().length<=max&&!/[\u0000-\u001f\u007f]/.test(v),name+' must contain 1–'+max+' printable characters.');return v.trim()};
const amount=(v,name)=>{check(typeof v==='number'&&Number.isSafeInteger(v)&&v>=0&&v<=100000000,name+' must be a nonnegative whole number.');return v};
const existing=(s,k,id)=>{const v=s[k].find(x=>x.id===id);check(v,'Choose an existing '+k.replace(/s$/,'')+'.');return v};
export function seed(){return {
 patients:[{id:'P-101',label:'Sample Patient 01',recall:'2027-01-12'},{id:'P-102',label:'Sample Patient 02',recall:'2027-01-09'},{id:'P-103',label:'Sample Patient 03',recall:'2027-01-25'},{id:'P-104',label:'Sample Patient 04',recall:'2027-02-01'}],
 dentists:[{id:'D-01',label:'Dentist A',specialty:'General dentistry'},{id:'D-02',label:'Dentist B',specialty:'Orthodontics'}],
 chairs:[{id:'C-01',label:'Chair 1',status:'Available'},{id:'C-02',label:'Chair 2',status:'Available'},{id:'C-03',label:'Chair 3',status:'Maintenance'}],
 appointments:[{id:'A-01',patient:'P-101',dentist:'D-01',chair:'C-01',date:SAMPLE_DATE,start:'09:00',end:'09:45',visit:'Check-up',status:'Completed'},{id:'A-02',patient:'P-102',dentist:'D-01',chair:'C-01',date:SAMPLE_DATE,start:'10:00',end:'10:45',visit:'Consultation',status:'In chair'},{id:'A-03',patient:'P-103',dentist:'D-02',chair:'C-02',date:SAMPLE_DATE,start:'10:30',end:'11:00',visit:'Follow-up',status:'Scheduled'},{id:'A-04',patient:'P-104',dentist:'D-02',chair:'C-02',date:SAMPLE_DATE,start:'11:15',end:'12:00',visit:'Consultation',status:'Scheduled'}],
 chart:[{id:'P-101-16',patient:'P-101',tooth:'16',finding:'Existing restoration'},{id:'P-102-24',patient:'P-102',tooth:'24',finding:'Follow-up noted'}],
 plans:[{id:'T-01',patient:'P-101',tooth:'16',procedure:'Restoration review',estimate:120000,status:'Planned'},{id:'T-02',patient:'P-103',tooth:'24',procedure:'Consultation review',estimate:80000,status:'In progress'}],
 invoices:[{id:'I-01',patient:'P-101',description:'Consultation',total:80000,paid:80000},{id:'I-02',patient:'P-102',description:'Visit estimate',total:120000,paid:50000}],
 inventory:[{id:'S-01',label:'Disposable gloves (box)',stock:24,reorder:10},{id:'S-02',label:'Masks (box)',stock:8,reorder:10},{id:'S-03',label:'Instrument pouches',stock:38,reorder:20}],
 sterilization:[{id:'B-001',label:'Instrument batch 01',date:SAMPLE_DATE,status:'Awaiting review'},{id:'B-002',label:'Instrument batch 02',date:'2027-01-03',status:'Review recorded'}],
 followups:[{id:'F-01',patient:'P-102',date:'2027-01-09',reason:'Recall reminder',status:'Due'},{id:'F-02',patient:'P-103',date:'2027-01-25',reason:'Plan review',status:'Due'}]
}}
export const kinds=Object.keys(seed());
const active=s=>!['Cancelled','No show'].includes(s);
export const transitions={'Scheduled':['Checked in','Cancelled','No show'],'Checked in':['In chair','Cancelled'],'In chair':['Completed'],'Completed':[],'Cancelled':[],'No show':[]};
export function overlaps(a,b){return a.date===b.date&&minute(a.start)<minute(b.end)&&minute(b.start)<minute(a.end)}
export function visitChange(s,id,status){const a=existing(s,'appointments',id);enumCheck(status,transitions[a.status]||[],'visit transition');return upsert(s,'appointments',{...a,status},true)}
export function upsert(s,k,v,transition=false){
 check(kinds.includes(k),'Unknown record type.');check(safeId(v.id),'Use a valid record identifier.'); let r={id:v.id};const prior=s[k].find(x=>x.id===v.id);
 const patient=()=>{existing(s,'patients',v.patient);r.patient=v.patient};
 const d=()=>{check(dateOK(v.date),'Choose a valid date.');r.date=v.date};
 const choice=(name,list)=>{enumCheck(v[name],list,name);r[name]=v[name]};
 switch(k){
 case 'patients':r.label=text(v.label,'Sample label');check(dateOK(v.recall),'Choose a valid recall date.');r.recall=v.recall;break;
 case 'dentists':r.label=text(v.label,'Dentist label');r.specialty=text(v.specialty,'Specialty');break;
 case 'chairs':r.label=text(v.label,'Chair label');choice('status',['Available','Maintenance']);if(r.status==='Maintenance')check(!s.appointments.some(a=>a.chair===r.id&&['Scheduled','Checked in','In chair'].includes(a.status)),'Resolve active appointments before marking this chair for maintenance.');break;
 case 'appointments':patient();d();existing(s,'dentists',v.dentist);const chair=existing(s,'chairs',v.chair);r.dentist=v.dentist;r.chair=v.chair;check(minute(v.start)>=0&&minute(v.end)>minute(v.start),'Choose same-day times with end after start.');r.start=v.start;r.end=v.end;r.visit=text(v.visit,'Visit type');choice('status',statuses);check(prior?v.status===prior.status||transition:v.status==='Scheduled','Use the visit workflow to change status.');if(active(r.status)){check(chair.status==='Available'||r.status==='Completed','Choose a chair available for scheduling.');check(!s.appointments.some(a=>a.id!==r.id&&active(a.status)&&overlaps(a,r)&&(a.patient===r.patient||a.chair===r.chair||a.dentist===r.dentist)),'That patient, dentist or chair already has an overlapping visit.')}break;
 case 'chart':patient();choice('tooth',teeth);choice('finding',findings);check(r.id===r.patient+'-'+r.tooth,'Chart entry ID must match patient and tooth.');break;
 case 'plans':patient();choice('tooth',teeth);r.procedure=text(v.procedure,'Sample procedure label');r.estimate=amount(v.estimate,'Estimate in paise');choice('status',progress);break;
 case 'invoices':patient();r.description=text(v.description,'Invoice description');r.total=amount(v.total,'Total paise');r.paid=amount(v.paid,'Paid paise');check(r.paid<=r.total,'Paid amount cannot exceed total.');break;
 case 'inventory':r.label=text(v.label,'Supply label');r.stock=amount(v.stock,'Stock');r.reorder=amount(v.reorder,'Reorder level');break;
 case 'sterilization':r.label=text(v.label,'Batch label');d();choice('status',['Awaiting review','Review recorded','Recheck required']);break;
 case 'followups':patient();d();r.reason=text(v.reason,'Sample follow-up label');choice('status',['Due','Contact recorded','Closed']);break;
 }
 return {...s,[k]:prior?s[k].map(x=>x.id===r.id?r:x):[...s[k],r]};
}
export function remove(s,k,id){existing(s,k,id);check(kinds.includes(k),'Unknown record type.');const linked={patients:['appointments','chart','plans','invoices','followups'],dentists:['appointments'],chairs:['appointments']};for(const n of linked[k]||[]){check(!s[n].some(r=>r[{patients:'patient',dentists:'dentist',chairs:'chair'}[k]]===id),'Remove linked records first.')}return {...s,[k]:s[k].filter(x=>x.id!==id)}}
export function dashboard(s,date=SAMPLE_DATE){const today=s.appointments.filter(a=>a.date===date),live=today.filter(a=>['Scheduled','Checked in','In chair'].includes(a.status));return {appointments:today.length,completed:today.filter(a=>a.status==='Completed').length,chairCount:s.chairs.filter(c=>c.status==='Available').length,inChair:live.filter(a=>a.status==='In chair').length,outstanding:s.invoices.reduce((n,i)=>n+i.total-i.paid,0),paid:s.invoices.reduce((n,i)=>n+i.paid,0),low:s.inventory.filter(i=>i.stock<=i.reorder).length,followups:s.followups.filter(f=>f.status==='Due').length}}
export function csv(s,k,{labelCurrency=false}={}){check(kinds.includes(k),'Unknown export.');const rows=s[k],cols=Object.keys(seed()[k][0]||{});const quote=v=>{let t=String(v??'');if(/^[=+@-]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};const headers=cols.map(c=>labelCurrency&&['plans','invoices'].includes(k)&&['estimate','total','paid'].includes(c)?c+'_inr_paise':c);return [headers.map(quote).join(','),...rows.map(r=>cols.map(c=>quote(r[c])).join(','))].join('\r\n')}
export function login(email,password){return String(email).trim().toLowerCase()===SAMPLE_EMAIL&&password===SAMPLE_PASSWORD}
