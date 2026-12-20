'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=(id,c='')=>'<svg aria-hidden="true" class="icon '+c+'"><use href="#'+id+'"/></svg>';
const years=[...new Set(entries.map(r=>r.year))].sort().reverse();
const N=new Intl.NumberFormat('en-GB');
const num=v=>v==null?'—':N.format(v);
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function date(t){let [y,m,d]=t.split('-');return [d?+d:'',m?months[m-1]:'',y].filter(Boolean).join(' ')}
function ord(p){return p+(['th','st','nd','rd'][(p%100>10&&p%100<14)?0:p%10]||'th')}
const compact=window.matchMedia('(max-width: 700px)');
const names={call:['All callsigns','Callsign'],band:['All bands','Band'],year:['All years','Year']};
const opt=(k,v,t=v,parent=$(k))=>parent.add ? parent.add(new Option(t,v)) : parent.append(new Option(t,v));
for(const k of Object.keys(groups))opt('mobileType',k,groups[k]);
$('mobileType').addEventListener('change',e=>patch({type:e.target.value}));
for (const k of Object.keys(names)) opt(k,'',names[k][Number(compact.matches)]);
const compound=document.createElement('optgroup');compound.label='Include portable entries';
$('call').append(compound);
for(const v of ['G7FWE','M5MC'])opt('call',v+'*',v+' + /P',compound);
const exact=document.createElement('optgroup');exact.label='Exact callsign';$('call').append(exact);
calls.forEach(v=>opt('call',v,v,exact));
bands.forEach(v=>opt('band',v));
years.forEach(v=>opt('year',v));
compact.addEventListener('change',e=>{for(const k of Object.keys(names))$(k).options[0].text=names[k][Number(e.matches)]});
for(const [k,t] of Object.entries(sorts)){
 for(const d of [defaultOrder(k),defaultOrder(k)==='asc'?'desc':'asc']){
 let title=k==='date'?(d==='asc'?'Oldest first':'Newest first'):t+' '+(d==='asc'?'ascending':'descending');
 opt('sortBy',k+'-'+d,title)
 }}
const initial={call:'',band:'',year:'',q:'',type:'All',sort:'date',order:'desc',page:1};
let f={...initial}, displayed=[];
const perPage=20;
$('cats').innerHTML=Object.entries(groups).map(([key,label])=>'<button data-type="'+key+'"><span>'+label+'</span><span class="count"></span></button>').join('');
$('tHead').innerHTML='<tr>'+Object.entries(sorts).map(([k,t])=>'<th scope="col" class="col-'+k+'"><button data-sort="'+k+'">'+t+icon('sort')+'</button></th>').join('')+'<th scope="col" class="exp"><span class="sr">Details</span></th></tr>';
function writeLocation(){
 const p=new URLSearchParams();
 for(const key of Object.keys(initial))if(f[key]!==initial[key])p.set(key,f[key]);
 const next=new URL(location.href);next.hash=p.size?'#'+p.toString():'';
 try{history.replaceState(null,'',next)}catch{}
}
function readLocation(){
 const params=new URLSearchParams(location.hash.slice(1));f={...initial};
 for(const k of ['call','band','year','q']){
  $(k).value=params.get(k)||'';f[k]=$(k).value;
  if(!f[k])$(k).value='';
 }
 if(Object.hasOwn(groups,params.get('type')))f.type=params.get('type');
 if(Object.hasOwn(sorts,params.get('sort')))f.sort=params.get('sort');
 if(params.get('order')==='asc')f.order='asc';
 f.page=Math.max(1,parseInt(params.get('page'),10)||1);
 render();
}
function place(r){
 let p=r.position;
 if(!p)return '<span class="unranked">Unranked</span>';
 if(r.inferred)return '<span class="inferred">1st of 2 <small>Inferred</small></span>';
 const label=(r.tied?'= ':'')+ord(p), size=' <span class="field">of '+r.field+'</span>';
 return (p<=3?'<span class="medal m'+p+'">'+icon('cup')+label+'</span>':'<span class="place">'+label+'</span>')+size;
}
const opLabels={'Single operator':'Single op','Multi-operator':'Multi-op','Club aggregate':'Club','Unspecified':'Unstated'};
const opIcons={'Single operator':'person','Multi-operator':'people','Club aggregate':'people','Unspecified':'info'};
const cleanSection=s=>s.replace(/^6 hour open/,'6 Hour Open').replace(/^Single operator /,'Single op ').replace(/^6 hour single op fixed/,'6 hr single fixed');
function entryComments(r){
 const sourceLink=url=>'<a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">RSGB claimed scores '+icon('source')+'</a>';
 return (r.comments||[]).map(c=>{
  const label='Entry comment'+(c.band?' · '+esc(c.band):'');
  const earlier=c.claimed?'<details><summary>Comment from claimed scores</summary><blockquote>'+esc(c.claimed.text)+'</blockquote>'+sourceLink(c.claimed.source)+'</details>':'';
  return '<figure class="entry-comment"><figcaption>'+label+'</figcaption><blockquote>'+esc(c.text)+'</blockquote>'+
   (c.source?sourceLink(c.source):'')+earlier+'</figure>';
 }).join('');
}
function row(r){
 const detail='detail-'+r.id;
 const comments=entryComments(r);
 const indicator=comments?'<span class="comment-mark" title="Open for entry comment">&nbsp;'+icon('comment')+'</span>':'';
 const operator=opLabels[r.operation];
 const op=icon(opIcons[r.operation])+operator;
 const desc=[date(r.date),r.call,r.contest,r.band,groups[r.kind]].map(esc).join(', ');
 return '<tr class="result" data-id="'+r.id+'">'+
 '<td class="when">'+date(r.date)+'</td><td class="callsign">'+esc(r.call)+'</td>'+
 '<td class="contest">'+esc(r.contest)+indicator+(r.kind==='Other'?'<span class="minor">'+(r.inferred?'Inferred round':r.position?'Club result':'Check log')+'</span>':'')+'</td>'+
 '<td class="bandCell">'+esc(r.band)+'</td><td class="operator"><span>'+op+'</span><small>'+esc(cleanSection(r.section))+'</small></td>'+
 '<td class="placing">'+place(r)+'</td><td class="number qty">'+num(r.qsos)+'</td><td class="number points">'+num(r.score)+'</td>'+
 '<td class="exp"><button class="expand" aria-label="Details for '+desc+(comments?', includes entry comment':'')+'" aria-expanded="false" aria-controls="'+detail+'">'+icon('chev')+'</button></td></tr>'+
 '<tr hidden class="more" id="'+detail+'"><td colspan="9"><div class="inner"><div><dl>'+
 [['Result type',groups[r.kind]],['Section',r.section],['Operation',r.operation],['QSOs',num(r.qsos)],['Score',num(r.score)]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')+
 '</dl>'+(r.notes?'<p>'+esc(r.notes)+'</p>':'')+comments+'</div><a href="'+esc(r.url)+'" rel="noopener noreferrer" target="_blank">RSGB report '+icon('source')+'</a></div></td></tr>';
}
function expand(id){
 const tr=$('tBody').querySelector('tr[data-id="'+id+'"]');
 const more=$('detail-'+id);if(!more||!tr)return;
 more.hidden=!more.hidden;tr.classList.toggle('open',!more.hidden);
 tr.querySelector('button').setAttribute('aria-expanded',String(!more.hidden));
}
function controls(total,start,end,max){
 const pages=[];
 for(let i=1;i<=max;i++){
  if(max>5&&Math.abs(i-f.page)>1&&i!==1&&i!==max&&!(i===3&&f.page===1)&&!(i===max-2&&f.page===max)){
   if(pages.at(-1)!=='…')pages.push('…');
  } else pages.push(i);
 }
 const btn=(n,label,content)=>'<button aria-label="'+label+'" data-page="'+n+'" '+(n===f.page?'aria-current="page"':'')+(n<1||n>max?' disabled':'')+'>'+content+'</button>';
 $('pager').innerHTML='<span>'+((start===end)?end:start+'–'+end)+' of '+total+(total===1?' result':' results')+'</span>'+
 (max<=1?'':'<nav aria-label="Result pages">'+btn(f.page-1,'Previous page',icon('chev','prev'))+pages.map(i=>i==='…'?'<span>…</span>':btn(i,'Page '+i,i)).join('')+btn(f.page+1,'Next page',icon('chev','next'))+'</nav>');
 $('pager').hidden=total===0;
}
function render(){
 const all=matching(f);
 displayed=sorted(all.filter(r=>f.type==='All'||r.kind===f.type),f.sort,f.order);
 const total=displayed.length,max=Math.max(1,Math.ceil(total/perPage));f.page=Math.min(max,f.page);
 const start=(f.page-1)*perPage,end=Math.min(start+perPage,total);
 for(const el of $('cats').children){
  const key=el.dataset.type;
  el.setAttribute('aria-pressed',String(key===f.type));
  const count=key==='All'?all.length:all.filter(r=>r.kind===key).length;
  el.querySelector('.count').textContent=count;
  $('mobileType').options[Object.keys(groups).indexOf(key)].text=groups[key]+' ('+count+')';
 }
 for(const el of $('tHead').querySelectorAll('button')){
  const key=el.dataset.sort,active=key===f.sort;
  el.parentElement.setAttribute('aria-sort',active?(f.order==='asc'?'ascending':'descending'):'none');
  el.setAttribute('aria-label','Sort by '+sorts[key]+' '+((active?f.order==='desc':defaultOrder(key)==='asc')?'ascending':'descending'));
  el.querySelector('use').setAttribute('href',active?'#chev':'#sort');
 }
 $('sortBy').value=f.sort+'-'+f.order;
 $('mobileType').value=f.type;
 $('status').textContent=total+(total===1?' matching result. ':' matching results. ')+(total?'Page '+f.page+' of '+max+'.':'');
 $('empty').hidden=!!total;$('export').disabled=!total;
 $('tBody').innerHTML=displayed.slice(start,end).map(row).join('');
 $('reset').disabled=Object.keys(initial).every(k=>initial[k]===f[k]);
 for(const k of Object.keys(names))$(k).parentElement.classList.toggle('active',!!f[k]);
 controls(total,start+1,end,max);writeLocation();
}
function patch(change){f={...f,page:1,...change};render()}
for(const key of ['q','call','band','year'])$(key).addEventListener(key==='q'?'input':'change',e=>patch({[key]:e.target.value}));
$('cats').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;patch({type:b.dataset.type});revealTab(b)});
function revealTab(el){const nav=$('cats');const k=el.getBoundingClientRect(), a=nav.getBoundingClientRect();if(k.left<a.left+5||k.right>a.right-5)nav.scrollLeft+=k.left-a.left-a.width/2+k.width/2}
$('tHead').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.sort;if(k)patch({sort:k,order:k===f.sort?(f.order==='asc'?'desc':'asc'):defaultOrder(k)})});
$('sortBy').addEventListener('change',e=>{const [sort,order]=e.target.value.split('-');patch({sort,order})});
$('tBody').addEventListener('click',e=>{if(window.getSelection().toString()&&!e.target.closest('button'))return;const r=e.target.closest('tr.result');if(r)expand(r.dataset.id)});
$('pager').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;patch({page:+b.dataset.page});$('results').scrollIntoView({block:'start'});$('tBody').querySelector('button')?.focus({preventScroll:true})});
function reset(){for(const k of ['q','call','band','year'])$(k).value='';$('cats').scrollLeft=0;patch(initial)}
$('reset').onclick=reset;$('clear').onclick=()=>{reset();$('q').focus()};
$('export').onclick=()=>{
 const url=URL.createObjectURL(new Blob([csv(displayed)],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');
 a.href=url;a.download='VHF-results'+[f.call,f.band,f.year,f.type==='All'?'':f.type].filter(Boolean).map(t=>'-'+t.replace(/[^a-z0-9]+/gi,'-')).join('')+'.csv';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
};
$('help').onclick=()=>{$('guide').showModal();$('guide').scrollTop=0;};
$('dismiss').onclick=()=>$('guide').close();
$('guide').addEventListener('click',e=>{if(e.target===$('guide')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('guide').close()}});
window.addEventListener('hashchange',()=>{if(location.hash!=='#results')readLocation()});
readLocation();revealTab($('cats').querySelector('[aria-pressed=true]'));
