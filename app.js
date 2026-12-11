'use strict';
const S = {
  en:{sell:'Sell',items:'Products',report:'Reports',total:'Total',received:'Money received',change:'Change',charge:'Complete sale',clear:'Clear All',clearAmt:'Clear amount',exact:'Exact',
    short:'Missing',noItems:'No products yet. Go to Products and add some.',add:'+ Add product',name:'Name',price:'Price',emoji:'Emoji',save:'Save',cancel:'Cancel',
    edit:'Edit',del:'Delete',delQ:'Delete this product? Old sales stay in reports.',today:'Day',sales:'Sales',units:'Units',money:'Money',byProd:'By product',
    sold:'Sale saved!',tapAdd:'Tap products to add them',history:'Sales of the day',undo:'Remove',noSales:'No sales this day.',lang:'Español',best:'Best seller',
    delSale:'Remove this sale?',cart:'Sale'},
  es:{sell:'Vender',items:'Productos',report:'Reportes',total:'Total',received:'Dinero recibido',change:'Vuelto',charge:'Cobrar',clear:'Limpiar todo',clearAmt:'Borrar monto',exact:'Exacto',
    short:'Falta',noItems:'Aún no hay productos. Ve a Productos y agrega.',add:'+ Agregar producto',name:'Nombre',price:'Precio',emoji:'Emoji',save:'Guardar',cancel:'Cancelar',
    edit:'Editar',del:'Borrar',delQ:'¿Borrar este producto? Las ventas viejas se quedan en reportes.',today:'Día',sales:'Ventas',units:'Unidades',money:'Dinero',byProd:'Por producto',
    sold:'¡Venta guardada!',tapAdd:'Toca los productos para sumar',history:'Ventas del día',undo:'Quitar',noSales:'Sin ventas este día.',lang:'English',best:'Más vendido',
    delSale:'¿Quitar esta venta?',cart:'Venta'}
};
const CUR='₡';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let items=load('pos.items',[
  {id:1,name:'Hot chocolate',price:1000,emoji:'☕'},
  {id:2,name:'Candy',price:300,emoji:'🍬'}]);
let sales=load('pos.sales',[]);
let lang=load('pos.lang','en');
let tab='sell', cart={}, received='', repDay=dayKey(new Date());
const t=k=>S[lang][k];
const $=s=>document.querySelector(s);
const money=n=>CUR+Math.round(n).toLocaleString('en-US');
function dayKey(d){const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cartTotal=()=>items.reduce((a,i)=>a+(cart[i.id]||0)*i.price,0);

function render(){
  document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.textContent=({sell:'🛒 ',items:'📦 ',report:'📊 '})[b.dataset.t]+t(b.dataset.t)});
  $('#lang').textContent=lang==='en'?'ES 🇨🇷':'EN 🇺🇸';$('#day').textContent=new Date().toLocaleDateString(lang==='es'?'es-CR':'en-US',{weekday:'short',day:'numeric',month:'short'});
  ({sell:rSell,items:rItems,report:rReport})[tab]();
}

function rSell(){
  const m=$('#main');
  if(!items.length){m.innerHTML=`<div class="empty">${t('noItems')}</div>`;return}
  const total=cartTotal(), rec=parseInt(received||'0',10), diff=rec-total;
  const lines=items.filter(i=>cart[i.id]).map(i=>`<div class="line"><span class="n">${esc(i.emoji)} ${esc(i.name)}</span>
    <button data-a="dec" data-id="${i.id}">−</button><b>${cart[i.id]}</b><button data-a="inc" data-id="${i.id}">+</button>
    <span style="width:80px;text-align:right">${money(cart[i.id]*i.price)}</span></div>`).join('');
  m.innerHTML=`<div class="grid">${items.map(i=>`<button class="prod" data-a="inc" data-id="${i.id}">
    ${cart[i.id]?`<span class="badge">${cart[i.id]}</span>`:''}<span class="e">${esc(i.emoji)}</span>${esc(i.name)}<div class="p">${money(i.price)}</div></button>`).join('')}</div>
  <div class="cart">${lines||`<div class="empty" style="padding:8px">${t('tapAdd')}</div>`}
    <div class="total"><span>${t('total')}</span><span>${money(total)}</span></div>
    <label>${t('received')}</label>
    <div style="display:flex;gap:6px"><input id="rec" inputmode="numeric" pattern="[0-9]*" value="${received}" placeholder="${CUR}0"><button class="chip" style="flex:0 0 64px;border-color:var(--red);color:var(--red);font-size:20px" data-a="clramt" aria-label="${t('clearAmt')}">✕</button></div>
    <div class="row">${[500,1000,2000,5000,10000,20000].map(v=>`<button class="chip" data-a="cash" data-add="1" data-v="${v}">${v>=1000?v/1000+'k':v}</button>`).join('')}
      <button class="chip" data-a="cash" data-v="${total}">${t('exact')}</button></div>
    ${total>0&&received!==''?`<div class="change ${diff<0?'bad':''}">${diff<0?t('short')+': '+money(-diff):t('change')+': '+money(diff)}</div>`:''}
    <button class="big" data-a="charge" ${total>0&&(received===''||diff>=0)?'':'disabled'}>${t('charge')}</button>
    <button class="big gray" data-a="clear">${t('clear')}</button></div>`;
  const inp=$('#rec');
  inp.oninput=()=>{received=inp.value.replace(/\D/g,'');updateChange()};
}
function updateChange(){ // re-render but keep focus
  const inp=$('#rec'),pos=inp&&inp.selectionStart;rSell();const n=$('#rec');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch{}}
}

function rItems(){
  $('#main').innerHTML=`<button class="big" data-a="new">${t('add')}</button><div style="height:8px"></div>`+
  items.map(i=>`<div class="item"><span style="font-size:28px">${esc(i.emoji)}</span><span class="n">${esc(i.name)}<br><small>${money(i.price)}</small></span>
    <button data-a="edit" data-id="${i.id}">${t('edit')}</button><button style="background:#fde8e8;color:var(--red)" data-a="del" data-id="${i.id}">${t('del')}</button></div>`).join('');
}

function rReport(){
  const ds=sales.filter(s=>dayKey(new Date(s.ts))===repDay);
  const by={};let units=0,tot=0;
  ds.forEach(s=>{tot+=s.total;s.lines.forEach(l=>{const b=by[l.name]??={name:l.name,emoji:l.emoji||'',q:0,m:0};b.q+=l.qty;b.m+=l.qty*l.price;units+=l.qty})});
  const rows=Object.values(by).sort((a,b)=>b.m-a.m), max=rows[0]?.m||1;
  $('#main').innerHTML=`<label>${t('today')}</label><input type="date" id="rd" value="${repDay}">
  <div class="kpi" style="margin-top:8px"><div>${t('sales')}<b>${ds.length}</b></div><div>${t('units')}<b>${units}</b></div><div>${t('money')}<b>${money(tot)}</b></div></div>
  <h3>${t('byProd')}</h3>${rows.length?rows.map((r,i)=>`<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between"><span>${i==0?'🏆 ':''}${esc(r.emoji)} ${esc(r.name)} × ${r.q}</span><b>${money(r.m)}</b></div>
    <div class="bar" style="width:${Math.max(4,r.m/max*100)}%"></div></div>`).join(''):`<div class="empty">${t('noSales')}</div>`}
  <h3>${t('history')}</h3>${ds.slice().reverse().map(s=>`<div class="item"><span class="n">${new Date(s.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} — ${s.lines.map(l=>l.qty+'× '+esc(l.name)).join(', ')}</span>
    <b>${money(s.total)}</b><button data-a="rmsale" data-id="${s.id}">${t('undo')}</button></div>`).join('')}
`;
  $('#rd').onchange=e=>{repDay=e.target.value||dayKey(new Date());rReport()};
}

function modal(html){$('#mbody').innerHTML=html;$('#modal').classList.add('show')}
const closeModal=()=>$('#modal').classList.remove('show');
function form(it){
  modal(`<h3 style="margin-top:0">${it?t('edit'):t('add')}</h3>
  <input id="fe" placeholder="${t('emoji')}" value="${it?esc(it.emoji):'🍬'}" style="width:90px">
  <input id="fn" placeholder="${t('name')}" value="${it?esc(it.name):''}">
  <input id="fp" inputmode="numeric" placeholder="${t('price')} ${CUR}" value="${it?it.price:''}">
  <button class="big" data-a="fsave" data-id="${it?it.id:''}">${t('save')}</button><button class="big gray" data-a="mclose">${t('cancel')}</button>`);
}

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-t],[data-a]');if(!b)return;
  if(b.dataset.t){tab=b.dataset.t;render();return}
  const a=b.dataset.a,id=+b.dataset.id;
  if(a==='inc'){cart[id]=(cart[id]||0)+1;rSell()}
  else if(a==='dec'){cart[id]=(cart[id]||0)-1;if(cart[id]<=0)delete cart[id];rSell()}
  else if(a==='cash'){received=String(b.dataset.add?(parseInt(received||'0',10)+ +b.dataset.v):b.dataset.v);rSell()}
  else if(a==='clramt'){received='';rSell()}
  else if(a==='clear'){cart={};received='';rSell()}
  else if(a==='charge'){
    const total=cartTotal(),rec=parseInt(received||'0',10);
    const lines=items.filter(i=>cart[i.id]).map(i=>({id:i.id,name:i.name,emoji:i.emoji,price:i.price,qty:cart[i.id]}));
    sales.push({id:Date.now(),ts:Date.now(),lines,total,received:rec,change:rec-total});save('pos.sales',sales);
    modal(`<div class="ok">✅ ${t('sold')}<br><br>${t('change')}: ${money(rec-total)}</div>`);
    cart={};received='';setTimeout(()=>{closeModal();render()},2200);
  }
  else if(a==='new')form(null);
  else if(a==='edit')form(items.find(i=>i.id===id));
  else if(a==='del'){if(confirm(t('delQ'))){items=items.filter(i=>i.id!==id);delete cart[id];save('pos.items',items);rItems()}}
  else if(a==='mclose')closeModal();
  else if(a==='fsave'){
    const name=$('#fn').value.trim(),price=parseInt($('#fp').value.replace(/\D/g,''),10),emoji=$('#fe').value.trim()||'🍬';
    if(!name||!(price>=0))return;
    if(id){Object.assign(items.find(i=>i.id===id),{name,price,emoji})}else items.push({id:Date.now(),name,price,emoji});
    save('pos.items',items);closeModal();rItems();
  }
  else if(a==='rmsale'){if(confirm(t('delSale'))){sales=sales.filter(s=>s.id!==id);save('pos.sales',sales);rReport()}}
  else if(a==='lang'){lang=lang==='en'?'es':'en';save('pos.lang',lang);render()}
});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
render();
