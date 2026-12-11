'use strict';
const S = {
  en:{sell:'Sell',items:'Products',report:'Reports',total:'Total',received:'Money received',change:'Change',charge:'Complete sale',clear:'Clear All',clearAmt:'Clear amount',exact:'Exact',
    short:'Missing',noItems:'No products yet. Go to Products and add some.',add:'+ Add product',name:'Name',price:'Price',emoji:'Emoji',save:'Save',cancel:'Cancel',
    edit:'Edit',del:'Delete',delQ:'Delete this product? Old sales stay in reports.',today:'Day',sales:'Sales',units:'Units',money:'Money',byProd:'By product',
    sold:'Sale saved!',tapAdd:'Tap products to add them',history:'Sales of the day',undo:'Remove',noSales:'No sales this day.',lang:'Español',countCash:'Count cash',counted:'Counted',expected:'Expected',over:'Over',shortBy:'Short',matches:'Matches ✅',countHint:'Cash you counted in the till now',bkBanner:'new sale(s) not backed up',bkLast:'Last backup',later:'Later',exportNow:'Export now',pickPay:'Pick Cash or SINPE to continue',payCash:'Cash',paySinpe:'SINPE',payType:'Payment',sinpeNote:'SINPE transfer for the exact total. No change.',exactAmt:'Exact amount',cashSales:'Cash sales',sinpeSales:'SINPE sales (in bank)',byPay:'By payment',startBal:'Starting balance',setStart:'Set starting balance for today',inTill:'Cash in till',startHint:'Money in the till before the first sale',dayShown:'Sales of all users',backup:'Backup',exportB:'Export backup',importB:'Import backup',lastExp:'Last export',never:'never',merge:'Merge (keep what I have, add what is missing)',replaceAll:'Replace everything with the backup',badFile:'This file is not a valid NovarePoS backup',imported:'Backup imported',replQ:'Replace ALL data on this phone with the backup?',restore:'Restore from a backup file',noAdmin:'Backup has no admin user',allUsers:'All users',users:'Users',userId:'User ID',code:'Code',login:'Sign in',logout:'Sign out',createFirst:'Create the first user (admin)',confirm:'Repeat code',create:'Create user',bad:'Wrong ID or code',locked:'Too many tries. Wait',codesDiff:'Codes do not match',codeShort:'Code needs 4+ characters',idShort:'ID needs 3+ characters',exists:'That ID already exists',admin:'Admin',newUser:'+ New user',resetCode:'Change code',newCode:'New code',myAccount:'My account',delUserQ:'Delete this user and ALL their products and sales?',ok:'Done',asAdmin:'Make admin',lastAdmin:'Cannot remove the last admin',best:'Best seller',
    delSale:'Remove this sale?',cart:'Sale'},
  es:{sell:'Vender',items:'Productos',report:'Reportes',total:'Total',received:'Dinero recibido',change:'Vuelto',charge:'Cobrar',clear:'Limpiar todo',clearAmt:'Borrar monto',exact:'Exacto',
    short:'Falta',noItems:'Aún no hay productos. Ve a Productos y agrega.',add:'+ Agregar producto',name:'Nombre',price:'Precio',emoji:'Emoji',save:'Guardar',cancel:'Cancelar',
    edit:'Editar',del:'Borrar',delQ:'¿Borrar este producto? Las ventas viejas se quedan en reportes.',today:'Día',sales:'Ventas',units:'Unidades',money:'Dinero',byProd:'Por producto',
    sold:'¡Venta guardada!',tapAdd:'Toca los productos para sumar',history:'Ventas del día',undo:'Quitar',noSales:'Sin ventas este día.',lang:'English',countCash:'Contar efectivo',counted:'Contado',expected:'Esperado',over:'Sobra',shortBy:'Falta',matches:'Cuadra ✅',countHint:'Efectivo que contaste ahora en la caja',bkBanner:'venta(s) nueva(s) sin respaldo',bkLast:'Última copia',later:'Luego',exportNow:'Exportar ahora',pickPay:'Elige Efectivo o SINPE para continuar',payCash:'Efectivo',paySinpe:'SINPE',payType:'Pago',sinpeNote:'Transferencia SINPE por el total exacto. Sin vuelto.',exactAmt:'Monto exacto',cashSales:'Ventas en efectivo',sinpeSales:'Ventas SINPE (en banco)',byPay:'Por tipo de pago',startBal:'Saldo inicial',setStart:'Pon el saldo inicial de hoy',inTill:'Efectivo en caja',startHint:'Dinero en la caja antes de la primera venta',dayShown:'Ventas de todos los usuarios',backup:'Copia de seguridad',exportB:'Exportar copia',importB:'Importar copia',lastExp:'Última copia',never:'nunca',merge:'Combinar (mantener lo mío, agregar lo que falta)',replaceAll:'Reemplazar todo con la copia',badFile:'Este archivo no es una copia válida de NovarePoS',imported:'Copia importada',replQ:'¿Reemplazar TODOS los datos de este teléfono con la copia?',restore:'Restaurar desde un archivo de copia',noAdmin:'La copia no tiene un usuario admin',allUsers:'Todos los usuarios',users:'Usuarios',userId:'ID de usuario',code:'Código',login:'Entrar',logout:'Salir',createFirst:'Crea el primer usuario (admin)',confirm:'Repite el código',create:'Crear usuario',bad:'ID o código incorrecto',locked:'Muchos intentos. Espera',codesDiff:'Los códigos no coinciden',codeShort:'El código necesita 4+ caracteres',idShort:'El ID necesita 3+ caracteres',exists:'Ese ID ya existe',admin:'Admin',newUser:'+ Nuevo usuario',resetCode:'Cambiar código',newCode:'Código nuevo',myAccount:'Mi cuenta',delUserQ:'¿Borrar este usuario y TODOS sus productos y ventas?',ok:'Listo',asAdmin:'Hacer admin',lastAdmin:'No se puede quitar el último admin',best:'Más vendido',
    delSale:'¿Quitar esta venta?',cart:'Venta'}
};
const CUR='₡';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const DEFAULT_ITEMS=[
  {id:1,name:'Hot chocolate',price:1000,emoji:'☕'},
  {id:2,name:'Candy',price:300,emoji:'🍬'}];
let users=load('pos.users',[]);
let user=null, items=[], sales=[];
const K=k=>'pos.u.'+user.id+'.'+k;
function enter(u){
  user=u;sessionStorage.setItem('pos.session',u.id);
  items=load('pos.items',DEFAULT_ITEMS.map(x=>({...x})));sales=load('pos.sales',[]);
  cart={};received='';payType='';tab='sell';
}
function migrateItems(){ // one time: merge per-user product lists into one shared list
  if(!users.length||localStorage.getItem('pos.itemsShared'))return;
  const all=load('pos.items',null)||DEFAULT_ITEMS.map(x=>({...x}));let n=0;
  const has=name=>all.some(i=>i.name.trim().toLowerCase()===name.trim().toLowerCase());
  users.forEach(u=>{const k='pos.u.'+u.id+'.items';load(k,[]).forEach(i=>{if(!has(i.name))all.push({...i,id:Date.now()+(n++)});});localStorage.removeItem(k)});
  save('pos.items',all);localStorage.setItem('pos.itemsShared','1');
}
function migrateSales(){ // one time: merge per-user sales into one shared list
  if(!users.length||localStorage.getItem('pos.salesShared'))return;
  const all=load('pos.sales',[]),seen=new Set(all.map(x=>x.id));
  all.forEach(x=>{x.by=x.by||users[0].id});
  users.forEach(u=>{const k='pos.u.'+u.id+'.sales';load(k,[]).forEach(x=>{if(!seen.has(x.id)){x.by=x.by||u.id;all.push(x);seen.add(x.id)}});localStorage.removeItem(k)});
  all.sort((a,b)=>a.ts-b.ts);save('pos.sales',all);localStorage.setItem('pos.salesShared','1');
}
migrateItems();migrateSales();
function leave(){user=null;items=[];sales=[];sessionStorage.removeItem('pos.session');cart={};received=''}
async function hashCode(code,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:150000},k,256);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
const newSalt=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function makeUser(id,code,admin){const salt=newSalt();return{id,salt,hash:await hashCode(code,salt),admin}}
const normId=v=>v.trim().toLowerCase().replace(/[^a-z0-9._-]/g,'');
let lang=load('pos.lang','en');
let payType='', repUser='', tab='sell', cart={}, received='', repDay=dayKey(new Date());
const t=k=>S[lang][k];
const $=s=>document.querySelector(s);
const money=n=>CUR+Math.round(n).toLocaleString('en-US');
function dayKey(d){const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const starts=()=>load('pos.starts',{});
const startOf=d=>starts()[d];
function startForm(day){
  const cur=startOf(day);
  modal(`<h3 style="margin-top:0">${t('startBal')} — ${day}</h3><small>${t('startHint')}</small>
  <input id="sb" inputmode="numeric" placeholder="${CUR}0" value="${cur??''}" style="margin-top:8px">
  <div class="row">${[500,1000,2000,5000,10000,20000].map(v=>`<button class="chip" data-a="sbset" data-add="1" data-v="${v}">${v>=1000?v/1000+'k':v}</button>`).join('')}
    <button class="chip" data-a="sbexact">${t('exactAmt')}</button><button class="chip" data-a="sbclear" style="border-color:var(--red);color:var(--red)">✕</button></div>
  <button class="big" data-a="sbsave" data-day="${day}">${t('save')}</button><button class="big gray" data-a="mclose">${t('cancel')}</button>`);
}
const counts=()=>load('pos.counts',{});
function countForm(day){
  const cur=counts()[day];
  modal(`<h3 style="margin-top:0">${t('countCash')} — ${day}</h3><small>${t('countHint')}</small>
  <input id="cc" inputmode="numeric" placeholder="${CUR}0" value="${cur?cur.amount:''}" style="margin-top:8px">
  <div class="row">${[500,1000,2000,5000,10000,20000].map(v=>`<button class="chip" data-a="ccadd" data-v="${v}">${v>=1000?v/1000+'k':v}</button>`).join('')}
    <button class="chip" data-a="ccclear" style="border-color:var(--red);color:var(--red)">✕</button></div>
  <button class="big" data-a="ccsave" data-day="${day}">${t('save')}</button><button class="big gray" data-a="mclose">${t('cancel')}</button>`);
}
const cartTotal=()=>items.reduce((a,i)=>a+(cart[i.id]||0)*i.price,0);

function renderBackupBanner(){
  const el=$('#bk');if(!el)return;
  const last=load('pos.lastExport',0),snooze=+sessionStorage.getItem('pos.bkSnooze')||0;
  const pend=user&&user.admin?load('pos.sales',[]).filter(x=>x.ts>last).length:0;
  const old=!last||Date.now()-last>864e5;
  if(!pend||!old||Date.now()<snooze){el.style.display='none';el.innerHTML='';return}
  el.style.display='flex';
  el.innerHTML=`<span style="flex:1">💾 <b>${pend}</b> ${t('bkBanner')}<br><small>${t('bkLast')}: ${last?new Date(last).toLocaleDateString():t('never')}</small></span>
   <button data-a="export" style="background:#2e9e5b;color:#fff">${t('exportNow')}</button><button data-a="bklater">${t('later')}</button>`;
}
function render(){
  renderBackupBanner();
  $('nav').style.display=user?'flex':'none';
  $('#who').textContent=user?'👤 '+user.id:'';$('#out').style.display=user?'':'none';$('#out').textContent=t('logout');
  if(!user){$('#lang').textContent=lang==='en'?'ES 🇨🇷':'EN 🇺🇸';return rAuth()}
  document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.innerHTML='<span class="ic">'+({sell:'🛒',items:'📦',report:'📊',users:'👤'})[b.dataset.t]+'</span>'+t(b.dataset.t)});
  $('#lang').textContent=lang==='en'?'ES 🇨🇷':'EN 🇺🇸';$('#day').textContent=new Date().toLocaleDateString(lang==='es'?'es-CR':'en-US',{weekday:'short',day:'numeric',month:'short'});
  ({sell:rSell,items:rItems,report:rReport,users:rUsers})[tab]();
}

function rSell(){
  const m=$('#main');
  if(!items.length){m.innerHTML=`<div class="empty">${t('noItems')}</div>`;return}
  const total=cartTotal(), rec=parseInt(received||'0',10), diff=rec-total;
  const lines=items.filter(i=>cart[i.id]).map(i=>`<div class="line"><span class="n">${esc(i.emoji)} ${esc(i.name)}</span>
    <button data-a="dec" data-id="${i.id}">−</button><b>${cart[i.id]}</b><button data-a="inc" data-id="${i.id}">+</button>
    <span style="width:80px;text-align:right">${money(cart[i.id]*i.price)}</span></div>`).join('');
  const today=dayKey(new Date()),sb=startOf(today);
  const banner=`<button class="chip ${sb===undefined?'warn':''}" data-a="sbopen" data-day="${today}" style="width:100%;margin:0 0 12px">${sb===undefined?'💰 '+t('setStart'):'💰 '+t('startBal')+': '+money(sb)+' ✎'}</button>`;
  m.innerHTML=banner+`<div class="grid">${items.map(i=>`<button class="prod c${Math.abs(i.id)%8}" data-a="inc" data-id="${i.id}">
    ${cart[i.id]?`<span class="badge">${cart[i.id]}</span>`:''}<span class="e">${esc(i.emoji)}</span>${esc(i.name)}<div class="p">${money(i.price)}</div></button>`).join('')}</div>
  <div class="cart">${lines||`<div class="empty" style="padding:8px">${t('tapAdd')}</div>`}
    <div class="total"><span>${t('total')}</span><span>${money(total)}</span></div>
    <div class="row"><button class="chip" data-a="pay" data-v="cash" style="${payType==='cash'?'background:var(--brown);color:#fff':''}">💵 ${t('payCash')}</button><button class="chip" data-a="pay" data-v="sinpe" style="${payType==='sinpe'?'background:var(--brown);color:#fff':''}">📲 ${t('paySinpe')}</button></div>
    ${!payType?`<div class="change bad" style="font-size:16px">${t('pickPay')}</div>
    <button class="big" disabled>${t('charge')}</button><button class="big gray" data-a="clear">${t('clear')}</button></div>`:payType==='sinpe'?`<div class="change info">${t('sinpeNote')}</div>
    <button class="big" data-a="charge" ${total>0?'':'disabled'}>${t('charge')}</button><button class="big gray" data-a="clear">${t('clear')}</button></div>`:`
    <label>${t('received')}</label>
    <div style="display:flex;gap:6px"><input id="rec" inputmode="numeric" pattern="[0-9]*" value="${received}" placeholder="${CUR}0"><button class="chip" style="flex:0 0 64px;border-color:var(--red);color:var(--red);font-size:20px" data-a="clramt" aria-label="${t('clearAmt')}">✕</button></div>
    <div class="row">${[500,1000,2000,5000,10000,20000].map(v=>`<button class="chip" data-a="cash" data-add="1" data-v="${v}">${v>=1000?v/1000+'k':v}</button>`).join('')}
      <button class="chip" data-a="cash" data-v="${total}">${t('exact')}</button></div>
    ${total>0&&received!==''?`<div class="change ${diff<0?'bad':''}">${diff<0?t('short')+': '+money(-diff):t('change')+': '+money(diff)}</div>`:''}
    <button class="big" data-a="charge" ${total>0&&received!==''&&rec>0&&diff>=0?'':'disabled'}>${t('charge')}</button>
    <button class="big gray" data-a="clear">${t('clear')}</button></div>`}`;
  const inp=$('#rec');if(inp)inp.oninput=()=>{received=inp.value.replace(/\D/g,'');updateChange()};
}
function updateChange(){ // re-render but keep focus
  const inp=$('#rec'),pos=inp&&inp.selectionStart;rSell();const n=$('#rec');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch{}}
}

function rItems(){
  $('#main').innerHTML=`<button class="big" data-a="new">${t('add')}</button><div style="height:8px"></div>`+
  items.map(i=>`<div class="item"><span style="font-size:28px">${esc(i.emoji)}</span><span class="n">${esc(i.name)}<br><small>${money(i.price)}</small></span>
    <button data-a="edit" data-id="${i.id}">${t('edit')}</button><button class="danger" data-a="del" data-id="${i.id}">${t('del')}</button></div>`).join('');
}

function rReport(){
  sales=load('pos.sales',[]);
  const ds=sales.filter(s=>dayKey(new Date(s.ts))===repDay&&(!repUser||s.by===repUser));
  const by={};let units=0,tot=0;
  ds.forEach(s=>{tot+=s.total;s.lines.forEach(l=>{const b=by[l.name]??={name:l.name,emoji:l.emoji||'',q:0,m:0};b.q+=l.qty;b.m+=l.qty*l.price;units+=l.qty})});
  const rows=Object.values(by).sort((a,b)=>b.m-a.m), max=rows[0]?.m||1;
  $('#main').innerHTML=`<label>${t('today')}</label><div style="display:flex;gap:6px"><input type="date" id="rd" value="${repDay}" style="flex:1;min-width:0"><select id="ru" style="font-size:18px;width:40%;flex:0 0 40%;min-width:0"><option value="">${t('allUsers')}</option>${users.map(u=>`<option value="${esc(u.id)}" ${u.id===repUser?'selected':''}>${esc(u.id)}</option>`).join('')}</select></div>
  <div class="kpi" style="margin-top:8px"><div>${t('sales')}<b>${ds.length}</b></div><div>${t('units')}<b>${units}</b></div><div>${t('money')}<b>${money(tot)}</b></div></div>
  ${(()=>{const all=sales.filter(s=>dayKey(new Date(s.ts))===repDay),sum=all.filter(s=>s.pay!=='sinpe').reduce((a,s)=>a+s.total,0),sinpe=all.filter(s=>s.pay==='sinpe').reduce((a,s)=>a+s.total,0),sb=startOf(repDay);
    return`<div class="cart" style="margin-top:8px"><div class="line"><span class="n">${t('startBal')}</span><b>${sb===undefined?'—':money(sb)}</b><button data-a="sbopen" data-day="${repDay}" style="width:auto;border-radius:8px;padding:0 10px">✎</button></div>
    <div class="line"><span class="n">+ 💵 ${t('cashSales')} <small>(${t('dayShown')})</small></span><b>${money(sum)}</b></div>
    <div class="line" style="border-top:2px solid var(--line);font-size:18px"><span class="n"><b>${t('inTill')}</b></span><b>${money((sb||0)+sum)}</b></div>
${(()=>{const c=counts()[repDay];if(!c)return`<button class="chip" data-a="ccopen" data-day="${repDay}" style="width:100%;margin:6px 0">🧮 ${t('countCash')}</button>`;
      const exp=(sb||0)+sum,df=c.amount-exp;
      return`<div class="line"><span class="n">🧮 ${t('counted')} <small>(${esc(c.by||'')})</small></span><b>${money(c.amount)}</b><button data-a="ccopen" data-day="${repDay}" style="width:auto;border-radius:8px;padding:0 10px">✎</button></div>
      <div class="change ${df<0?'bad':''}" style="font-size:18px;${df>0?'background:#fff3cd;color:#5c4400':''}">${df===0?t('matches'):df>0?t('over')+': '+money(df):t('shortBy')+': '+money(-df)}</div>`})()}
    <div class="line" style="color:#4d86e8"><span class="n">📲 ${t('sinpeSales')}</span><b>${money(sinpe)}</b></div></div>`})()}
  <h3>${t('byProd')}</h3>${rows.length?rows.map((r,i)=>`<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between"><span>${i==0?'🏆 ':''}${esc(r.emoji)} ${esc(r.name)} × ${r.q}</span><b>${money(r.m)}</b></div>
    <div class="bar" style="width:${Math.max(4,r.m/max*100)}%"></div></div>`).join(''):`<div class="empty">${t('noSales')}</div>`}
  <h3>${t('history')}</h3>${ds.slice().reverse().map(s=>`<div class="item"><span class="n">${new Date(s.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} — ${s.lines.map(l=>l.qty+'× '+esc(l.name)).join(', ')}<br><small>👤 ${esc(s.by||'?')} · ${s.pay==='sinpe'?'📲 SINPE':'💵 '+t('payCash')}</small></span>
    <b>${money(s.total)}</b>${user.admin||s.by===user.id?`<button data-a="rmsale" data-id="${s.id}">${t('undo')}</button>`:''}</div>`).join('')}
`;
  $('#ru').onchange=e=>{repUser=e.target.value;rReport()};
  $('#rd').onchange=e=>{repDay=e.target.value||dayKey(new Date());rReport()};
}

let msg='';
function rAuth(){
  const first=!users.length;
  $('#main').innerHTML=`<div class="cart" style="max-width:380px;margin:30px auto"><h3 style="margin-top:0">🍫 NovarePoS</h3>
  ${first?`<p>${t('createFirst')}</p>`:''}
  <label>${t('userId')}</label><input id="au" autocomplete="username" autocapitalize="none">
  <label>${t('code')}</label><input id="ac" type="password" autocomplete="${first?'new-password':'current-password'}">
  ${first?`<label>${t('confirm')}</label><input id="ac2" type="password" autocomplete="new-password">`:''}
  <div style="color:var(--red);min-height:22px;margin:6px 0" id="amsg">${msg}</div>
  <button class="big" data-a="${first?'firstuser':'login'}">${first?t('create'):t('login')}</button>
  ${first?`<button class="big gray" data-a="importpick">${t('restore')}</button>`:''}</div>`;
  $('#main').onkeydown=e=>{if(e.key==='Enter'){const b=$('#main .big');b&&b.click()}};
  msg='';
}
function rUsers(){
  setTimeout(()=>{const m=$('#main');if(m&&tab==='users')m.insertAdjacentHTML('beforeend',`<p style="text-align:center;color:var(--muted);font-size:12px;margin-top:20px">NovarePoS ${VERSION}</p>`)},0);
  const admin=user.admin;
  $('#main').innerHTML=`<h3 style="margin-top:0">${t('myAccount')}: ${esc(user.id)} ${admin?'<small>('+t('admin')+')</small>':''}</h3>
  <button class="big gray" data-a="chcode" data-id="${esc(user.id)}" style="margin-top:0">${t('resetCode')}</button>
  ${admin?`<h3>${t('backup')}</h3><div class="row"><button class="chip" data-a="export">⬇️ ${t('exportB')}</button><button class="chip" data-a="importpick">⬆️ ${t('importB')}</button></div>
  <small>${t('lastExp')}: ${load('pos.lastExport',0)?new Date(load('pos.lastExport',0)).toLocaleString():t('never')}</small>
  `:''}
  ${admin?`<h3>${t('users')}</h3><button class="big" data-a="newuser" style="margin-top:0">${t('newUser')}</button><div style="height:8px"></div>`+
  users.map(u=>`<div class="item"><span class="n">👤 ${esc(u.id)} ${u.admin?'<small>('+t('admin')+')</small>':''}</span>
    <button data-a="chcode" data-id="${esc(u.id)}">${t('resetCode')}</button>${u.id!==user.id?`<button class="danger" data-a="deluser" data-id="${esc(u.id)}">${t('del')}</button>`:''}</div>`).join(''):''}`;
}
function codeForm(title,withId,withAdmin){
  modal(`<h3 style="margin-top:0">${title}</h3>
  ${withId?`<input id="mu" placeholder="${t('userId')}" autocapitalize="none">`:''}
  <input id="mc" type="password" placeholder="${t('code')}"><input id="mc2" type="password" placeholder="${t('confirm')}">
  ${withAdmin?`<label><input type="checkbox" id="ma" style="width:auto"> ${t('asAdmin')}</label>`:''}
  <div id="mmsg" style="color:var(--red);min-height:22px"></div>
  <button class="big" data-a="${withId?'usave':'csave'}" data-id="${esc(title)}">${t('save')}</button><button class="big gray" data-a="mclose">${t('cancel')}</button>`);
}
let codeTarget=null, pendingBackup=null;
function exportBackup(){
  const data={app:'NovarePoS',version:1,exportedAt:new Date().toISOString(),users,items:load('pos.items',[]),sales:load('pos.sales',[]),starts:starts(),counts:counts()};
  const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='novarepos-backup-'+dayKey(new Date())+'.json';
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  save('pos.lastExport',Date.now());render();
}
function cleanBackup(d){
  if(!d||d.app!=='NovarePoS'||!Array.isArray(d.users)||!Array.isArray(d.items)||!Array.isArray(d.sales))return null;
  const str=v=>typeof v==='string',num=v=>typeof v==='number'&&isFinite(v);
  const us=d.users.filter(u=>u&&str(u.id)&&str(u.salt)&&str(u.hash)).map(u=>({id:normId(u.id),salt:u.salt,hash:u.hash,admin:!!u.admin})).filter(u=>u.id.length>=3);
  const it=d.items.filter(i=>i&&str(i.name)&&num(i.price)&&i.price>=0).map((i,n)=>({id:num(i.id)?i.id:Date.now()+n,name:i.name.slice(0,60),price:Math.round(i.price),emoji:str(i.emoji)?i.emoji.slice(0,8):'🍬'}));
  const sl=d.sales.filter(x=>x&&num(x.id)&&num(x.ts)&&num(x.total)&&Array.isArray(x.lines)).map(x=>({id:x.id,ts:x.ts,by:str(x.by)?x.by:'',pay:x.pay==='sinpe'?'sinpe':'cash',total:x.total,received:num(x.received)?x.received:x.total,change:num(x.change)?x.change:0,
    lines:x.lines.filter(l=>l&&str(l.name)&&num(l.price)&&num(l.qty)).map(l=>({id:l.id,name:l.name.slice(0,60),emoji:str(l.emoji)?l.emoji.slice(0,8):'',price:l.price,qty:l.qty}))}));
  const st={};if(d.starts&&typeof d.starts==='object')for(const k in d.starts){if(/^\d{4}-\d\d-\d\d$/.test(k)&&num(d.starts[k])&&d.starts[k]>=0)st[k]=Math.round(d.starts[k])}
  const ct={};if(d.counts&&typeof d.counts==='object')for(const k in d.counts){const c=d.counts[k];if(/^\d{4}-\d\d-\d\d$/.test(k)&&c&&num(c.amount)&&c.amount>=0)ct[k]={amount:Math.round(c.amount),by:str(c.by)?c.by:'',ts:num(c.ts)?c.ts:0}}
  return{users:us,items:it,sales:sl,starts:st,counts:ct};
}
function applyBackup(mode){
  const b=pendingBackup;pendingBackup=null;if(!b)return;
  if(mode==='replace'){
    if(!b.users.some(u=>u.admin)){alert(t('noAdmin'));return}
    users=b.users;save('pos.users',users);save('pos.items',b.items);save('pos.sales',b.sales);save('pos.starts',b.starts);save('pos.counts',b.counts);
  }else{
    const sales0=load('pos.sales',[]),ids=new Set(sales0.map(x=>x.id));b.sales.forEach(x=>{if(!ids.has(x.id))sales0.push(x)});sales0.sort((a,c)=>a.ts-c.ts);save('pos.sales',sales0);
    const items0=load('pos.items',[]);b.items.forEach(i=>{if(!items0.some(x=>x.name.toLowerCase()===i.name.toLowerCase()))items0.push({...i,id:Date.now()+items0.length+Math.floor(Math.random()*1e6)})});save('pos.items',items0);
    {const o=counts();for(const k in b.counts)if(!(k in o))o[k]=b.counts[k];save('pos.counts',o)}
    {const o=starts();for(const k in b.starts)if(!(k in o))o[k]=b.starts[k];save('pos.starts',o)}
    b.users.forEach(u=>{if(!users.some(x=>x.id===u.id))users.push(u)});save('pos.users',users);
  }
  localStorage.setItem('pos.itemsShared','1');localStorage.setItem('pos.salesShared','1');
  const keep=user&&users.find(u=>u.id===user.id);
  if(keep)enter(keep);else leave();
  closeModal();render();alert(t('imported'));
}
function checkCode(c,c2){if(c.length<4)return t('codeShort');if(c!==c2)return t('codesDiff');return''}
function modal(html){$('#mbody').innerHTML=html;$('#modal').classList.add('show')}
const closeModal=()=>$('#modal').classList.remove('show');
function form(it){
  modal(`<h3 style="margin-top:0">${it?t('edit'):t('add')}</h3>
  <input id="fe" placeholder="${t('emoji')}" value="${it?esc(it.emoji):'🍬'}" style="width:90px">
  <input id="fn" placeholder="${t('name')}" value="${it?esc(it.name):''}">
  <input id="fp" inputmode="numeric" placeholder="${t('price')} ${CUR}" value="${it?it.price:''}">
  <button class="big" data-a="fsave" data-id="${it?it.id:''}">${t('save')}</button><button class="big gray" data-a="mclose">${t('cancel')}</button>`);
}

document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-t],[data-a]');if(!b)return;
  if(b.dataset.t){tab=b.dataset.t;render();return}
  const a=b.dataset.a,id=+b.dataset.id,sid=b.dataset.id;
  if(a==='firstuser'||a==='login'){
    const uid=normId($('#au').value),c=$('#ac').value;
    if(a==='firstuser'){
      const err=uid.length<3?t('idShort'):checkCode(c,$('#ac2').value);
      if(err){$('#amsg').textContent=err;return}
      const u=await makeUser(uid,c,true);users=[u];save('pos.users',users);
      // move any data saved before the user module existed to this user
      localStorage.setItem('pos.itemsShared','1');
      {const all=load('pos.sales',[]);all.forEach(x=>{x.by=x.by||uid});save('pos.sales',all);localStorage.setItem('pos.salesShared','1')}
      enter(u);render();return;
    }
    const lock=load('pos.lock',{n:0,until:0});
    if(Date.now()<lock.until){$('#amsg').textContent=t('locked')+' '+Math.ceil((lock.until-Date.now())/1000)+'s';return}
    const u=users.find(x=>x.id===uid);
    if(u&&await hashCode(c,u.salt)===u.hash){save('pos.lock',{n:0,until:0});enter(u);render();return}
    lock.n++;if(lock.n>=5){lock.until=Date.now()+30000;lock.n=0}save('pos.lock',lock);
    $('#amsg').textContent=t('bad');return;
  }
  if(a==='ccopen'){countForm(b.dataset.day);return}
  if(a==='ccadd'){$('#cc').value=(parseInt($('#cc').value.replace(/\D/g,'')||'0',10)+ +b.dataset.v);return}
  if(a==='ccclear'){$('#cc').value='';$('#cc').focus();return}
  if(a==='ccsave'){const raw=$('#cc').value.replace(/\D/g,'');if(raw==='')return;const o=counts();o[b.dataset.day]={amount:parseInt(raw,10),by:user.id,ts:Date.now()};save('pos.counts',o);closeModal();render();return}
  if(a==='sbopen'){startForm(b.dataset.day);return}
  if(a==='sbset'){$('#sb').value=(parseInt($('#sb').value.replace(/\D/g,'')||'0',10)+ +b.dataset.v);return}
  if(a==='sbclear'){$('#sb').value='';$('#sb').focus();return}
  if(a==='sbexact'){$('#sb').value='';$('#sb').focus();return}
  if(a==='sbsave'){const v=parseInt($('#sb').value.replace(/\D/g,''),10);if(!(v>=0))return;const o=starts();o[b.dataset.day]=v;save('pos.starts',o);closeModal();render();return}
  if(a==='bklater'){sessionStorage.setItem('pos.bkSnooze',Date.now()+4*36e5);renderBackupBanner();return}
  if(a==='export'){exportBackup();return}
  if(a==='importpick'){$('#file').value='';$('#file').click();return}
  if(a==='doimport'){applyBackup(b.dataset.mode);return}
  if(a==='logout'){leave();render();return}
  if(a==='newuser'){codeForm(t('newUser'),true,true);return}
  if(a==='chcode'){codeTarget=sid;codeForm(t('resetCode')+': '+sid,false,false);return}
  if(a==='usave'){
    const uid=normId($('#mu').value),c=$('#mc').value;
    const err=uid.length<3?t('idShort'):users.some(x=>x.id===uid)?t('exists'):checkCode(c,$('#mc2').value);
    if(err){$('#mmsg').textContent=err;return}
    users.push(await makeUser(uid,c,$('#ma').checked));save('pos.users',users);closeModal();rUsers();return;
  }
  if(a==='csave'){
    const c=$('#mc').value,err=checkCode(c,$('#mc2').value);if(err){$('#mmsg').textContent=err;return}
    const u=users.find(x=>x.id===codeTarget);if(!u||!(user.admin||u.id===user.id))return;
    u.salt=newSalt();u.hash=await hashCode(c,u.salt);save('pos.users',users);closeModal();rUsers();return;
  }
  if(a==='deluser'){
    if(!user.admin||sid===user.id)return;
    if(confirm(t('delUserQ'))){users=users.filter(x=>x.id!==sid);save('pos.users',users);
      rUsers()}
    return;
  }
  if(a==='inc'){cart[id]=(cart[id]||0)+1;if(navigator.vibrate)navigator.vibrate(12);rSell()}
  else if(a==='dec'){cart[id]=(cart[id]||0)-1;if(cart[id]<=0)delete cart[id];rSell()}
  else if(a==='cash'){received=String(b.dataset.add?(parseInt(received||'0',10)+ +b.dataset.v):b.dataset.v);rSell()}
  else if(a==='clramt'){received='';rSell()}
  else if(a==='clear'){cart={};received='';payType='';rSell()}
  else if(a==='pay'){payType=b.dataset.v;rSell()}
  else if(a==='charge'){
    if(!payType||cartTotal()<=0)return;
    if(payType==='cash'){const r0=parseInt(received||'0',10);if(!(r0>0)||r0<cartTotal())return}
    const total=cartTotal(),sinpe=payType==='sinpe',rec=sinpe?total:parseInt(received||'0',10);
    const lines=items.filter(i=>cart[i.id]).map(i=>({id:i.id,name:i.name,emoji:i.emoji,price:i.price,qty:cart[i.id]}));
    sales=load('pos.sales',[]);sales.push({id:Date.now(),ts:Date.now(),by:user.id,pay:payType,lines,total,received:rec,change:rec-total});save('pos.sales',sales);
    if(navigator.vibrate)navigator.vibrate([30,40,30]);
    modal(`<div class="ok"><span class="check">✅</span>${t('sold')}<br><br>${sinpe?'📲 '+t('paySinpe'):t('change')+': '+money(rec-total)}</div>`);
    cart={};received='';payType='';setTimeout(()=>{closeModal();render()},2200);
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
  else if(a==='rmsale'){if(confirm(t('delSale'))){sales=load('pos.sales',[]).filter(s=>s.id!==id);save('pos.sales',sales);rReport()}}
  else if(a==='lang'){lang=lang==='en'?'es':'en';save('pos.lang',lang);render()}
});
$('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    if(f.size>5e6)throw 0;
    const b=cleanBackup(JSON.parse(await f.text()));if(!b)throw 0;
    pendingBackup=b;
    if(!users.length){applyBackup('replace');return}
    modal(`<h3 style="margin-top:0">${t('importB')}</h3><p>👤 ${b.users.length} · 📦 ${b.items.length} · 🧾 ${b.sales.length}</p>
      <button class="big" data-a="doimport" data-mode="merge">${t('merge')}</button>
      <button class="big" style="background:var(--red)" data-a="doimport" data-mode="replace" onclick="if(!confirm(S[lang].replQ)){event.stopPropagation()}">${t('replaceAll')}</button>
      <button class="big gray" data-a="mclose">${t('cancel')}</button>`);
  }catch{alert(t('badFile'))}
};
const VERSION='v13';
if('serviceWorker' in navigator){
  const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
  navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});
}
{const sid=sessionStorage.getItem('pos.session'),u=users.find(x=>x.id===sid);if(u)enter(u)}
render();
