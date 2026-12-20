'use strict'
const groups = {All:'All results', Entry:'Entries', Team:'Operator credits', Series:'Series', Other:'Other'};
const bands = ['50 MHz','70 MHz','144 MHz','432 MHz','1.2 GHz','Combined'];
const calls = ['G7FWE','G7FWE/P','M5MC','M5MC/P','G0VVE','G3M','G5LK/P','M2F'];
const sorts = {date:'Date',call:'Callsign',contest:'Contest',band:'Band',operation:'Operator',position:'Position',qsos:'QSOs',score:'Score'};
const defaultOrder = k => ['date','score','qsos'].includes(k)?'desc':'asc';
const entries = records.map((r,i)=>({...r,id:i,year:r.date.slice(0,4),
    inferred:r.kind==='Other' && r.notes.startsWith('Inferred'),
    keywords:[r.contest,r.band,r.call,r.operation,r.section,r.date,groups[r.kind]].join(' ').toLowerCase().replace(/\s+/g,'')}));
function matching(f) {
 const query = f.q.toLowerCase().replace(/\s+/g,'');
 return entries.filter(r=>
   (!f.call || (f.call.endsWith('*') ? f.call.slice(0,-1)===r.call.split('/')[0] : r.call===f.call))
   && (!f.band || f.band===r.band)
   && (!f.year || f.year===r.year)
   && (!query || r.keywords.includes(query)));
}
function sorted(a,s,dir) {
 const asc=dir==='asc'?1:-1;
 return a.slice().sort((x,y)=>{
   const l=x[s], r=y[s];
   if (l===r) return x.id-y.id;
   if(l==null || r==null)return l==null?1:-1;
   if(s==='band') return asc*(bands.indexOf(l)-bands.indexOf(r));
   return asc*(typeof l==='number'?l-r:l.localeCompare(r,'en-GB'));
 });
}
function csv(data){
 const rows=[['Date','Callsign','Contest','Band','Type','Operators','Section','Position','Field','Tied','Inferred','QSOs','Score','Notes','RSGB report'],
  ...data.map(r=>[r.date,r.call,r.contest,r.band,groups[r.kind],r.operation,r.section,r.position,r.field,r.tied?'Yes':'No',r.inferred?'Yes':'No',r.qsos,r.score,r.notes,r.url])];
 return '\uFEFF'+rows.map(a=>a.map(t=>'"'+String(t??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
}
