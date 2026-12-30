/* Damarla · núcleo: API, estado, utilidades, navegación */
const VERSION='2.75';
const API='https://xvxzxbgquvvkkrfnkmnc.supabase.co/functions/v1/api';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jq=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;');
const money=n=>(n<0?'−':'')+'$'+Math.abs(Number(n||0)).toFixed(2);
const LS=localStorage, tryJ=(k,d)=>{try{return JSON.parse(LS[k]||'')??d}catch{return d}};
const S={token:LS.dmToken||'',user:tryJ('dmUser',null),cola:tryJ('dmCola',[]),clientes:null,params:{}};
const isAdmin=()=>S.user&&S.user.rol==='Admin';
const CUENTAS=['Efectivo','Caja chica','Caja grande','Ahorros'],CUENTAS3=['Caja chica','Caja grande','Ahorros'],CUENTAS_TR=['Caja chica','Caja grande'];
async function personas(){if(!S.pers){try{S.pers=(await llamar('personas')).items}catch(_){S.pers=[]}}return S.pers.length?S.pers:['David','Belén','Vendedor']}
const can=p=>isAdmin()||!(((S.perm||{}).deny)||[]).includes(p);
const ini=n=>String(n||'?').replace(/[^\p{L}\s]/gu,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';
const fdate=d=>{if(!d)return'';const[y,m,dd]=String(d).slice(0,10).split('-');return `${dd} ${['','ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][+m]}`};
const hoyISO=()=>new Date(Date.now()-5*3600e3).toISOString().slice(0,10);
const tone=e=>/VENC|MORA/i.test(e||'')?'mal':/L[ÍI]MITE|DEUDA/i.test(e||'')?'war':e==='OK'?'ok':'';
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 bag:'<path d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 card:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
 inbox:'<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
 box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/>',
 truck:'<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.2 2.8 3.5 6"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
 chart:'<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',leaf:'<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14zM5 19l7-7"/>',
 wa:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-.8-.4-1.6-1.2-2-2l.7-1-1-2z"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 check:'<path d="M5 12l5 5 9-10"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',book:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h12"/>'
};
const ico=(n,s)=>`<svg class="ic" ${s?`style="width:${s}px;height:${s}px"`:''} viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
function bottle(ml,fill=.7,w){const big=ml===1000,id='b'+Math.random().toString(36).slice(2,7);
 const top=big?56:24,h=big?120:96,ww=w||(big?48:56);const y=big?top+(1-fill)*60:top+(1-fill)*60;
 return big?`<svg width="${ww}" height="${ww*2.5}" viewBox="0 0 48 120" aria-hidden="true"><defs><clipPath id="${id}"><path d="M19 8h10v24c0 4 11 6 11 18v58a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V50c0-12 11-14 11-18z"/></clipPath><linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE3158"/><stop offset="1" stop-color="#8E0F2F"/></linearGradient></defs><rect x="17" y="1" width="14" height="8" rx="2.5" fill="#2A1118"/><path d="M19 8h10v24c0 4 11 6 11 18v58a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V50c0-12 11-14 11-18z" fill="#F5E6E4"/><g clip-path="url(#${id})"><rect x="6" y="${100-fill*70}" width="36" height="90" fill="url(#${id}l)"/></g><rect x="12" y="68" width="24" height="26" rx="4" fill="#FFF7F2" fill-opacity=".94"/><text x="24" y="85" text-anchor="middle" font-size="8" font-weight="800" fill="#7B0F2E" font-family="Fraunces">1000</text></svg>`
 :`<svg width="${ww}" height="${ww*1.71}" viewBox="0 0 56 96" aria-hidden="true"><defs><clipPath id="${id}"><path d="M22 7h12v10c0 4 14 6 14 20v47a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V37c0-14 14-16 14-20z"/></clipPath><linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE3158"/><stop offset="1" stop-color="#8E0F2F"/></linearGradient></defs><rect x="21" y="1" width="14" height="7" rx="2.5" fill="#2A1118"/><path d="M22 7h12v10c0 4 14 6 14 20v47a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V37c0-14 14-16 14-20z" fill="#F5E6E4"/><g clip-path="url(#${id})"><rect x="6" y="${90-fill*66}" width="44" height="90" fill="url(#${id}l)"/></g><rect x="13" y="50" width="30" height="26" rx="4" fill="#FFF7F2" fill-opacity=".94"/><text x="28" y="67" text-anchor="middle" font-size="10" font-weight="800" fill="#7B0F2E" font-family="Fraunces">475</text></svg>`}
const petal='<svg class="petal" width="260" height="260" viewBox="-100 -100 200 200" aria-hidden="true"><g fill="#fff">'+[0,72,144,216,288].map(r=>`<path d="M0 0C-32-30-36-80 0-94C36-80 32-30 0 0z" transform="rotate(${r})"/>`).join('')+'</g></svg>';

/* ---- red ---- */
async function post(b){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),b&&b.accion==='foto_subir'?60000:(S.sinRed&&Date.now()-S.sinRed<90000?7000:25000));let r;try{r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b),signal:ac.signal});S.sinRed=0}catch(e){S.sinRed=Date.now();const er=new Error(e&&e.name==='AbortError'?'El internet está muy lento. Revisa tu señal e intenta de nuevo.':'No hay internet. Revisa tu señal e intenta de nuevo.');er.red=true;throw er}finally{clearTimeout(tm)}let d;try{d=await r.json()}catch(e){throw new Error('Estamos mejorando el sistema. Intenta de nuevo en unos minutos.')}return d}
async function llamarRed(fn,args={}){const d=await post({accion:'llamar',token:S.token,fn,args});
 if(d&&d.ok===false&&/sesi[oó]n|token/i.test(d.error||'')){salir(true);throw new Error('Tu sesión venció. Entra de nuevo.')}
 if(d&&d.ok===false&&/(CONTEO|CIERRE)_PENDIENTE/.test(d.error||''))setTimeout(()=>cntRefrescar(1),50);
 if(!d||d.ok===false)throw new Error(((d&&d.error)||'Error del servidor').replace(/^(CONTEO|CIERRE|CARGA)_PENDIENTE:\s*/,''));if(fn==='registrar_venta'&&S.pase){if(Number(S.pase.quedan||1)>1)S.pase.quedan=Number(S.pase.quedan)-1;else S.pase=null;setTimeout(()=>cntRefrescar(1),600)}return d}

/* ===== Modo sin señal: lecturas guardadas, stock estimado, cola ===== */
const CACHEABLE=new Set(['inicio','stock','clientes','estado_cuenta','mis_permisos','personas']);
const ckey=(fn,a)=>'dmC:'+fn+':'+JSON.stringify(a||{});
function colaGasto(){let a=0,b=0;for(const q of S.cola){if((q.fn==='registrar_venta'||q.fn==='registrar_especial')&&!q.args.origen){a+=q.args.c475||0;b+=q.args.c1000||0}}return{a,b}}
function estimar(fn,d){const g=colaGasto();if(!g.a&&!g.b)return d;
 if(fn==='inicio'&&d.camioneta)return{...d,camioneta:{...d.camioneta,c475:d.camioneta.c475-g.a,c1000:d.camioneta.c1000-g.b}};
 if(fn==='stock'&&d.camionetas&&S.user)return{...d,camionetas:d.camionetas.map(v=>v.vendedor===S.user.nombre?{...v,c475:v.c475-g.a,c1000:v.c1000-g.b}:v)};
 return d}
function viejo(fn,args){if(fn==='cliente'){const p=tryJ('dmPaq',null);const c=p&&p.clientes&&p.clientes[args.cliente];return c?{t:p.t,d:c}:null}
 if(!CACHEABLE.has(fn))return null;const h=tryJ(ckey(fn,args),null);return h?{t:h.t,d:estimar(fn,h.d)}:null}
async function llamar(fn,args={}){try{const d=await llamarRed(fn,args);if(CACHEABLE.has(fn)){try{LS[ckey(fn,args)]=JSON.stringify({t:Date.now(),d})}catch(_){}}if(S.offT){S.offT=0;offBar()}return d}
 catch(e){if(!esRed(e))throw e;const h=viejo(fn,args);if(h){S.offT=h.t;offBar();return h.d}offBar();throw e}}
function sinStock(fn,a){if(!(fn==='registrar_venta'||fn==='registrar_especial')||a.origen)return'';const h=tryJ(ckey('inicio',{}),null);if(!h||!h.d||!h.d.camioneta)return'';
 const g=colaGasto(),t1=h.d.camioneta.c475-g.a,t2=h.d.camioneta.c1000-g.b;
 if((a.c475||0)>t1||(a.c1000||0)>t2)return`Sin señal: según tu último dato solo te quedan ${Math.max(0,t1)} de 475 y ${Math.max(0,t2)} de 1000 en la camioneta. Baja la cantidad o espera a tener internet.`;return''}
function offBar(){let b=document.getElementById('offbar');const off=navigator.onLine===false||!!S.offT,n=S.cola.length;
 if(!S.token||(!off&&!n)){if(b){b.remove();document.body.style.paddingTop=''}return}
 if(!b){b=document.createElement('div');b.id='offbar';b.style.cssText='position:fixed;top:0;left:0;right:0;z-index:60;padding:6px 12px;font:700 12.5px system-ui,sans-serif;text-align:center;color:#fff;background:#8a4b00';b.onclick=()=>vaciarCola();document.body.appendChild(b);document.body.style.paddingTop='30px'}
 const hh=S.offT?new Date(S.offT).toLocaleTimeString('es-EC',{hour:'2-digit',minute:'2-digit'}):'';
 b.textContent=(off?'Sin señal'+(hh?' · datos de las '+hh:''):'')+(off&&n?' · ':'')+(n?n+(n===1?' registro pendiente':' registros pendientes')+' de enviar':'')}
let PRE=0;
async function precargar(){if(!S.token||PRE||navigator.onLine===false||(S.sinRed&&Date.now()-S.sinRed<90000))return;const p=tryJ('dmPaq',null);if(p&&Date.now()-p.t<30*60000)return;PRE=1;
 try{const d=await llamarRed('offline_paquete');LS.dmPaq=JSON.stringify({t:Date.now(),clientes:d.clientes});await llamar('stock');await llamar('inicio');const cl=await llamar('clientes');
  for(const c of (cl.items||[]).filter(x=>x.deuda>0))await llamar('estado_cuenta',{cliente:c.cliente})}catch(_){}finally{PRE=0}}
const esRed=e=>!!(e&&e.red)||e instanceof TypeError||/fetch|network|load failed/i.test(e.message||'');
function guardarCola(){LS.dmCola=JSON.stringify(S.cola)}
let VCL=0;
async function vaciarCola(){if(VCL||!S.token||!S.cola.length)return;VCL=1;const cola=S.cola.slice(),resto=[];let ok=0;
 try{for(let i=0;i<cola.length;i++){const q=cola[i];try{await llamar(q.fn,q.args);ok++}catch(e){
  if(esRed(e)){resto.push(...cola.slice(i));break}
  if(/Antes de vender|cuenten Planta y Casa|cierra tu día|Anota primero la carga/.test(e.message))resto.push(q);
  else{const rj=tryJ('dmRech',[]);rj.push({fn:q.fn,cliente:q.args.cliente||'',c475:q.args.c475||0,c1000:q.args.c1000||0,msg:e.message,t:Date.now()});LS.dmRech=JSON.stringify(rj);toast('Un registro pendiente no se pudo enviar: '+e.message,'err')}}}
 }finally{S.cola=resto.concat(S.cola.filter(x=>!cola.includes(x)));guardarCola();VCL=0;offBar()}
 if(ok)toast(ok+' registro(s) pendiente(s) enviados')}
async function enviar(fn,args){try{return await llamar(fn,args)}catch(e){if(esRed(e)&&args.uid){const m=sinStock(fn,args);if(m)throw new Error(m);S.cola.push({fn,args});guardarCola();offBar();toast('Sin señal: guardado, se enviará solo');return{ok:true,offline:true}}throw e}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

/* ---------- CONSTANCIA: deja claro qué se hizo ---------- */
function hecho(titulo,filas,id,nota){
 const d=document.createElement('div');d.className='hecho-bg';const can=id&&typeof ANUL!=='undefined'&&ANUL.test(id);
 d.innerHTML=`<div class="hecho"><svg class="hk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="var(--ok)" stroke-width="6" stroke-linecap="round" transform="rotate(-90 50 50)"/><path d="M30 52l14 14 27-30" fill="none" stroke="var(--ok)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <h2>${esc(titulo)}</h2>${id?`<div class="hid">${esc(id)}</div>`:''}<div class="hrows">${(filas||[]).filter(f=>f&&f[1]!==''&&f[1]!=null&&f[1]!==false).map(([k,v])=>`<div class="hr"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
 ${nota?`<div class="mu" style="margin-top:10px;text-align:center">${esc(nota)}</div>`:''}<div class="col" style="margin-top:16px"><button class="btn" id="hok">Listo</button>${can?`<button class="btn sec" id="hun" style="color:var(--mal)">Deshacer esto</button>`:''}</div></div>`;
 document.body.append(d);const close=()=>d.remove();$('#hok').onclick=close;const u=$('#hun');if(u)u.onclick=()=>{close();anular(id,true,(filas.filter(r=>r&&r[1]!==''&&r[1]!=null).slice(0,2).map(r=>r[1]).join(' · ')))};d.onclick=e=>{if(e.target===d)close()}}
function toast(m,t){const e=document.createElement('div');e.className='toast '+(t||'');e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),t==='err'?6000:3200)}
async function clientes(force){if(!S.clientes||force)S.clientes=(await llamar('clientes')).items;return S.clientes}
function salir(silent){S.cnt=null;S.cierre=null;S.pase=null;S.carga=null;try{cntGate();cierreGate()}catch(_){}S.perm=null;S.permT=0;if(typeof V!=='undefined')V=null;if(typeof C!=='undefined')C=null;['dmToken','dmUser','dmPaq'].forEach(k=>LS.removeItem(k));Object.keys(LS).filter(k=>k.indexOf('dmC:')===0).forEach(k=>LS.removeItem(k));offBar();S.token='';S.user=null;S.clientes=null;if(!silent)toast('Sesión cerrada');go('login')}

/* ---- navegación ---- */
const R={};
function go(r,p){S.params=p||{};const h='#/'+r;if(location.hash===h)render();else location.hash=h}
const back=()=>history.length>1?history.back():go('hoy');
function curRoute(){return(location.hash.replace('#/','')||'hoy').split('?')[0]}
function nav(r){const it=[['hoy','Hoy','home'],['vender','Vender','bag'],['cobrar','Cobrar','card'],['bandeja','Bandeja','inbox'],['stock','Stock','box']].filter(x=>(x[0]!=='vender'||can('vender'))&&(x[0]!=='cobrar'||can('cobrar')));
 return `<div class="nav">${it.map(([k,t,i])=>`<a href="#/${k}" onclick="S.params={}" class="${r===k?'on':''}"><span>${ico(i)}${k==='bandeja'&&S.band>0?`<b>${S.band}</b>`:''}</span>${t}</a>`).join('')}</div>`}
const head=(t,sub)=>`<div class="row"><button class="back" onclick="back()" aria-label="Volver">${ico('back')}</button><h2 class="f1">${esc(t)}</h2>${sub||''}${t==='Ayuda'?'':ayudaBtn()}</div>`;
const ayudaBtn=()=>`<button class="back" aria-label="Ayuda" style="font-weight:800;font-size:18px" onclick="go('ayuda')">?</button>`;
async function render(){const app=$('#app');let r=curRoute();
 if(!S.token&&r!=='login'){location.hash='#/login';return}
 if(S.token&&r==='login'){location.hash='#/hoy';return}
 if(S.user&&S.user.cambiar&&r!=='pin'){location.hash='#/pin';return}
 if(S.token&&(!S.permT||Date.now()-S.permT>120000)){S.permT=Date.now();llamar('mis_permisos').then(p=>{const a=JSON.stringify((S.perm||{}).deny||[]),b=JSON.stringify((p||{}).deny||[]);S.perm=p;if(a!==b)render()}).catch(()=>{})}
 const f=R[r]||R.hoy;app.innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div>';
 try{const html=await f(S.params||{});if(curRoute()!==r)return;app.innerHTML=html;window.scrollTo(0,0);if(R[r+'_after'])R[r+'_after']();fotoMarcas()}
 catch(e){app.innerHTML=`<div class="card"><b>No se pudo cargar</b><p class="mu">${esc(e.message)}</p><button class="btn" onclick="render()">Reintentar</button></div>`}
 const n=$('#nav');n.innerHTML=S.token&&r!=='login'&&r!=='pin'?nav(['hoy','vender','cobrar','bandeja','stock'].includes(r)?r:''):'';
 if(S.token&&r!=='login'&&r!=='pin')cntRefrescar()}
/* ---- ventana emergente de formularios ---- */
function closeSheet(){document.querySelectorAll('.sheet-bg').forEach(x=>x.remove())}
function sheet(title,body,onOk,okText='Guardar'){closeSheet();const d=document.createElement('div');d.className='sheet-bg';
 d.style.cssText='position:fixed;inset:0;background:rgba(20,6,12,.55);z-index:20;display:flex;align-items:flex-end;justify-content:center';
 d.innerHTML=`<div style="background:var(--bg2);width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:28px 28px 0 0;padding:18px 16px 24px" class="col"><div class="row sp"><h2>${esc(title)}</h2><button class="back" id="sx">✕</button></div><div class="col" id="sb">${body}</div>${okText==='Cerrar'?'<div id="sbar"></div>':`<div class="bar" style="position:sticky;bottom:-24px;background:var(--bg2);padding:10px 0 24px;margin-bottom:-24px"><button class="btn sec" id="sc">Cancelar</button><button class="btn w" id="so">${okText}</button></div>`}</div>`;
 document.body.append(d);const close=()=>d.remove(),q=s=>d.querySelector(s);q('#sx').onclick=close;if(q('#sc'))q('#sc').onclick=close;d.onclick=e=>{if(e.target===d)close()};
 if(q('#so'))q('#so').onclick=async()=>{const b=q('#so');b.disabled=true;try{const v={};d.querySelectorAll('[data-k]').forEach(el=>{v[el.dataset.k]=el.type==='checkbox'?el.checked:el.value});const r=await onOk(v);if(r===false){b.disabled=false;return}close()}catch(e){toast(e.message,'err');let x=d.querySelector('#serr');if(!x){x=document.createElement('div');x.id='serr';x.className='err';x.style.cssText='margin:0 0 8px;padding:10px 14px;border-radius:14px;color:#fff;font-weight:700;font-size:14px';(d.querySelector('.bar')||d.querySelector('#sb')).before(x)}x.textContent='⚠️ '+e.message;b.disabled=false}}}
function fld(k,l,o={}){const t=o.t||'text',v=o.v??'';
 if(t==='sel')return `<div><label>${l}</label><select data-k="${k}">${o.opts.map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return `<option value="${esc(a)}" ${a==v?'selected':''}>${esc(b)}</option>`}).join('')}</select></div>`;
 if(t==='chk')return `<label style="display:flex;gap:10px;align-items:center;text-transform:none;letter-spacing:0;font-size:15px;color:var(--tx)"><input type="checkbox" data-k="${k}" ${v?'checked':''} style="width:24px;height:24px">${l}</label>`;
 if(t==='area')return `<div><label>${l}</label><textarea data-k="${k}" placeholder="${esc(o.ph||'')}">${esc(v)}</textarea></div>`;
 return `<div><label>${l}</label><input data-k="${k}" type="${t==='num'?'text':t}" ${t==='num'?'inputmode="decimal" autocomplete="off" enterkeyhint="done"':''} value="${esc(v)}" placeholder="${esc(o.ph||'')}"></div>`}
const num=v=>(v===''||v==null)?0:Number(String(v).replace(',','.'))||0;
function wa(tel,msg){let t=String(tel||'').replace(/\D/g,'');if(!t)return null;if(t.startsWith('0'))t='593'+t.slice(1);else if(t.length===9)t='593'+t;return `https://wa.me/${t}?text=${encodeURIComponent(msg||'')}`}
window.addEventListener('hashchange',render);window.addEventListener('online',()=>{vaciarCola();setTimeout(precargar,3000)});window.addEventListener('offline',offBar);setInterval(()=>{vaciarCola();precargar()},60000);setTimeout(()=>{offBar();precargar()},4000);
if('serviceWorker'in navigator){const hadSW=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{try{r.update()}catch(_){}window.swReg=r}).catch(()=>{});let rl=false;
 const chk=async()=>{if(document.hidden||rl)return;try{const t=await(await fetch('core.js?_='+Date.now(),{cache:'no-store'})).text(),m=t.match(/const VERSION='([^']+)'/);if(m&&m[1]!==VERSION){try{await window.swReg.update()}catch(_){}if(!rl&&!document.querySelector('#sb,.hecho')){rl=true;location.reload()}}else if(window.swReg)window.swReg.update().catch(()=>{})}catch(_){}};
 document.addEventListener('visibilitychange',chk);window.addEventListener('focus',chk);window.addEventListener('online',chk);setInterval(chk,120000);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadSW||rl)return;rl=true;if(!document.querySelector('#sb,.hecho'))location.reload()})}

/* texto de cantidades: siempre con unidad, nunca "82 475 35 1000" */
const fq=(a,b)=>{const p=[];if(a)p.push(`${a} de 475 ml`);if(b)p.push(`${b} de 1000 ml`);return p.join(' · ')||'—'};
const fqs=s=>String(s||'').replace(/(\d+)\s*[×x]\s*(475|1000)/g,'$1 de $2 ml').replace(/\+\s*0 de (475|1000) ml/g,'').replace(/(^|\s)0 de (475|1000) ml\s*\+\s*/g,'$1').replace(/\s*\+\s*/g,' · ');

/* si el servidor pide autorización (límite de notas, stock de camioneta…), un administrador puede confirmarla */
async function conAut(f,fn,args){try{return await f(fn,args)}catch(e){
 if(/autoriz/i.test(e.message)&&isAdmin()&&confirm(e.message.replace(/\s*Si es de Planta.*$/,'')+'\n\n¿Registrar de todos modos con tu autorización?'))return await f(fn,{...args,autorizado:true});
 throw e}}

/* ---------- AVISOS (notificaciones push) ---------- */
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=(s+p).replace(/-/g,'+').replace(/_/g,'/'),r=atob(b);return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
const avisosOk=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
const esIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent),instalada=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
async function avisosEstado(){if(!avisosOk())return esIOS()&&!instalada()?'ios':'no';if(Notification.permission==='denied')return 'bloq';
 try{const r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();return s?'on':'off'}catch(_){return 'off'}}
async function avisosActivar(){try{if(!avisosOk())throw new Error('Este navegador no permite avisos.');
 const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('No diste permiso para los avisos.');
 const k=(await llamar('clave_push')).clave,r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
 if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(k)});
 await llamar('guardar_push',{...JSON.parse(JSON.stringify(s)),dispositivo:navigator.userAgent.slice(0,100)});AVE='on';toast('Avisos activados en este teléfono');render()}catch(e){toast(e.message,'err')}}
async function avisosQuitar(){try{const r=await navigator.serviceWorker.ready,s=await r.pushManager.getSubscription();if(s){await llamar('quitar_push',{endpoint:s.endpoint});await s.unsubscribe()}toast('Avisos desactivados');render()}catch(e){toast(e.message,'err')}}



/* ---------- CONTEO SEMANAL: aviso fuerte y bloqueo ---------- */
let CNTT=0,CNTI=null;
const cntDia=x=>x?new Date(x+'T12:00').toLocaleDateString('es-EC',{weekday:'long',day:'numeric',month:'long'}):'';
const cntPide=()=>S.token&&S.user&&S.user.rol!=='Productor';
async function cntRefrescar(f){if(!cntPide())return;if(!f&&Date.now()-CNTT<60000){cntGate();cierreGate();avisoFuerte();return}CNTT=Date.now();
 try{const d=await llamar('conteo_estado');S.cnt=d;S.cierre=d.cierre||null;S.pase=d.pase||null;S.carga=d.carga||S.carga||null;cntGate();cierreGate();avisoFuerte()}catch(e){}}
function cntMasTarde(){try{sessionStorage.cntMas=String(Date.now())}catch(_){}avisoVisto('conteo','Aviso de conteo: más tarde');cntGate()}
function cntReabrir(){try{sessionStorage.removeItem('cntMas')}catch(_){}cntGate()}
function cntGate(){const c=S.cnt,old=document.getElementById('cntov');let mas=0;try{mas=Number(sessionStorage.cntMas||0)}catch(_){}
 const blq=!!c&&c.estado==='bloqueo',avi=!!c&&c.estado==='aviso'&&Date.now()-mas>30*60000;
 const mostrar=cntPide()&&c&&!c.yo_hecho&&!S.pase&&(blq||avi);
 if(!mostrar){if(old)old.remove();clearInterval(CNTI);CNTI=null;return}
 const adm=S.user.rol==='Admin',llave=c.estado+'|'+(c.me_faltan||[]).join(',')+'|'+(c.faltan||[]).join(',');
 if(old&&old.dataset.k===llave)return;
 if(old)old.remove();clearInterval(CNTI);
 const falta=(c.faltan||[]).join(' y ');
 const cuerpo=adm?(c.me_faltan||[]).map(u=>`<div class="cntf"><b>${u}</b><div class="row" style="gap:8px"><input id="cn_${u}_a" inputmode="numeric" autocomplete="off" placeholder="475 ml"><input id="cn_${u}_b" inputmode="numeric" autocomplete="off" placeholder="1000 ml"></div><button class="btn" onclick="cntEnviar('${u}')">Enviar conteo de ${u}</button></div>`).join(''):`<p>Falta que cuente${(c.faltan||[]).length>1?'n':''}: <b>${esc(falta)}</b>.</p><button class="btn" onclick="cntRefrescar(1)">Revisar de nuevo</button>`;
 const e=document.createElement('div');e.id='cntov';e.dataset.k=llave;e.className=blq?'blq':'avi';e.setAttribute('role','alertdialog');
 e.innerHTML=`<div class="alm"><div class="almi">${ico('warn',44)}</div><h1>${blq?'Conteo pendiente: todo bloqueado':'Hoy toca contar'}</h1>
 <p>${blq?(adm?'No se puede vender ni cargar el carro hasta que cuentes Planta y Casa.':'No se puede vender ni cargar el carro hasta que los administradores cuenten Planta y Casa.'):'Cuenten Planta y Casa antes de las 2:00 p. m. A esa hora se bloquean las ventas y la carga del carro.'}</p>
 ${adm?'<p class="sm">Cuenta lo que hay físicamente, sin mirar el sistema. Cada administrador cuenta por separado. Escribe 0 si no hay.</p>':''}
 ${cuerpo}
 ${avi?'<button class="btn sec" onclick="cntMasTarde()">Más tarde (vuelve a sonar en 30 min)</button>':''}
 ${blq?'<button class="btn sec" onclick="cntRefrescar(1)">¿Te dieron un pase de venta? Toca aquí</button>':''}
 ${blq&&!adm?'<button class="btn sec" onclick="salir()">Salir</button>':''}</div>`;
 document.body.append(e);
 const t=()=>{try{sonar()}catch(_){}try{navigator.vibrate&&navigator.vibrate([500,150,500,150,800])}catch(_){}};t();
 if(avi){let n=0;CNTI=setInterval(()=>{if(++n>=30)return clearInterval(CNTI);t()},4000)}}
async function cntEnviar(u){const a=($('#cn_'+u+'_a')||{}).value||'',b=($('#cn_'+u+'_b')||{}).value||'';
 if(a.trim()===''||b.trim()===''||isNaN(a)||isNaN(b)||Number(a)<0||Number(b)<0)return toast('Escribe cuántas botellas contaste de cada una (0 si no hay).','err');
 try{const r=await llamar('registrar_conteo',{ubicacion:u,quien:S.user.nombre,c475:Math.round(Number(a)),c1000:Math.round(Number(b))});
  if(r.conteo)S.cnt=Object.assign({ok:true},r.conteo);toast('Conteo de '+u+' enviado');const o=document.getElementById('cntov');if(o)o.remove();cntGate();render()}catch(e){toast(e.message,'err')}}
function cntBanner(c){if(!c||!cntPide())return '';const adm=S.user.rol==='Admin';let h='';
 if(adm&&(c.difieren||[]).length)h+=`<div class="alert" style="margin-top:12px;background:var(--malb);border:2px solid var(--mal)">${ico('warn')}<div><b>Los conteos no coinciden.</b> ${(c.difieren||[]).map(x=>esc(x.ubicacion)+': '+x.conteos.map(k=>esc(k.usuario)+' '+k.c475+' y '+k.c1000).join(' · ')).join(' — ')}. Recuenten juntos antes de ajustar.</div></div>`;
 if((c.estado==='aviso'||c.estado==='bloqueo')&&!c.yo_hecho)h+=`<div class="cntb ${c.estado}" style="margin-top:12px">${ico('warn')}<div><b>${c.estado==='bloqueo'?'Conteo pendiente: ventas y carga bloqueadas.':'Hoy toca contar Planta y Casa.'}</b> ${adm?'Te falta contar: '+esc((c.me_faltan||[]).join(' y '))+'.':'Esperando a: '+esc((c.faltan||[]).join(' y '))+'.'}${adm?` <a href="#/hoy" onclick="cntReabrir();return false" style="color:#fff;font-weight:800;text-decoration:underline">Contar ahora</a>`:''}</div></div>`;
 else if((c.estado==='aviso'||c.estado==='bloqueo')&&adm&&(c.faltan||[]).length)h+=`<div class="alert" style="margin-top:12px">${ico('check')}<div>Tú ya contaste. Falta: <b>${esc(c.faltan.join(' y '))}</b>. Hasta que cuente no podrá vender ni cargar el carro.</div></div>`;
 else if(adm&&c.estado==='ventana')h+=`<div class="alert" style="margin-top:12px">${ico('check')}<div>Ya pueden contar. El conteo obligatorio es el <b>${esc(cntDia(c.vence))}</b>.</div></div>`;
 else if(adm&&c.estado==='ok'&&c.vence)h+=`<div class="mu" style="margin-top:12px;font-size:13px">Próximo conteo: <b>${esc(cntDia(c.vence))}</b> · producción prevista ${esc(cntDia(c.produccion_prevista))}${c.motivo&&/Adelantado/.test(c.motivo)?' ('+esc(c.motivo.replace(/^Adelantado:\s*/,'adelantado: '))+')':''}</div>`;
 return h}
let AVE=null;
async function avisosVigilar(){try{const e=await avisosEstado();if(e!==AVE){AVE=e;if(e!=='on'&&S&&S.user&&location.hash.replace('#','').startsWith('/hoy'))render()}}catch(_){}}
setTimeout(avisosVigilar,2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)avisosVigilar()});
function avisoPushBanner(){if(!AVE||AVE==='on'||AVE==='no')return '';
 const m={off:['Activa los avisos para no perderte nada.','Pedidos, bloqueos y recordatorios te llegan como notificación aunque la app esté cerrada.','<button class="btn ok" style="margin-top:8px;width:100%" onclick="avisosActivar()">Activar avisos</button>'],
  bloq:['Los avisos están bloqueados en este teléfono.','Ajustes del teléfono, Notificaciones, Damarla: permítelas. Luego abre la app otra vez.',''],
  ios:['Para recibir avisos, instala la app.','En Safari: Compartir, Añadir a pantalla de inicio. Ábrela desde ese icono y activa los avisos.','']}[AVE];
 return `<div class="alert" style="margin-top:12px;background:var(--malb);border:2px solid var(--mal)">${ico('warn')}<div><b>${m[0]}</b> ${m[1]}${m[2]}</div></div>`}
function hoyAvisos(d){const pb=avisoPushBanner();if(!cntPide())return pb;const adm=S.user.rol==='Admin',ci=d.cierre||{},ca=d.carga||{},h=new Date().getHours();let x='';
 if(d.pase)x+=`<div class="cntb avi" style="margin-top:12px;background:#8A4F00">${ico('key')}<div><b>Tienes un pase para ${Number(d.pase.quedan||1)} ${Number(d.pase.quedan||1)===1?'venta':'ventas'}.</b> ${esc(d.pase.por)} te lo dio: «${esc(d.pase.motivo)}». Vale solo hoy y no sirve para cargar.</div></div>`;
 if(ca.sin_carga_lote)x+=`<div class="cntb avi" style="margin-top:12px;background:#8A4F00">${ico('truck')}<div><b>Se registró la producción pero no hay ninguna carga al carro.</b> Si ya salió producto, anota la carga en Cargar.${adm?` <a href="#/hoy" onclick="sinCarga();return false" style="color:#fff;font-weight:800;text-decoration:underline">No hubo carga</a>`:''}</div></div>`;
 (ca.negativos||[]).forEach(n=>{x+=`<div class="alert" style="margin-top:12px;background:var(--malb);border:2px solid var(--mal)">${ico('warn')}<div><b>El carro de ${esc(n.vendedor)} vendió más de lo que se cargó.</b> Faltan ${fq(Math.max(0,-n.c475),Math.max(0,-n.c1000))} por anotar como carga. Anótalo en Cargar.</div></div>`});
 if(ci.pendiente)x+=`<div class="cntb" style="margin-top:12px">${ico('warn')}<div><b>Falta cerrar tu día del ${esc(cntDia(ci.pendiente))}.</b> Hasta cerrarlo no se vende ni se carga. <a href="#/hoy" onclick="abrirAccion('cierre');return false" style="color:#fff;font-weight:800;text-decoration:underline">Cerrar el día</a></div></div>`;
 else if(Number(ci.efectivo_por_entregar||0)>0.005&&h>=17)x+=`<div class="alert" style="margin-top:12px">${ico('cash')}<div><b>Tienes ${money(ci.efectivo_por_entregar)} por entregar.</b> El efectivo se entrega cada martes: si llega el martes sin entregar, no podrás vender ni cargar. <a href="#/hoy" onclick="entrega();return false" style="font-weight:800;text-decoration:underline">Entregar efectivo</a></div></div>`;
 else if(ci.hoy_sin_cerrar&&h>=17)x+=`<div class="alert" style="margin-top:12px">${ico('truck')}<div><b>Ya casi termina el día.</b> Cierra el carro y el efectivo antes de irte. <a href="#/hoy" onclick="abrirAccion('cierre');return false" style="font-weight:800;text-decoration:underline">Cerrar el día</a></div></div>`;
 if(adm&&(ci.otros||[]).length)x+=`<div class="alert" style="margin-top:12px;background:var(--malb);border:2px solid var(--mal)">${ico('warn')}<div><b>Cierres pendientes:</b> ${(ci.otros||[]).map(o=>esc(o.vendedor)+' ('+[o.fecha?'día '+esc(cntDia(o.fecha)):'',Number(o.efectivo)>0?money(o.efectivo)+' sin entregar':''].filter(Boolean).join(', ')+')').join(' · ')}. No podrán vender ni cargar hasta hacerlo.</div></div>`;
 return pb+x}
async function sinCarga(){try{await llamar('sin_carga');toast('Anotado: no hubo carga');render()}catch(e){toast(e.message,'err')}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)cntRefrescar()});
setInterval(()=>cntRefrescar(1),300000);


/* ---------- CIERRE DEL DÍA: carro y efectivo, obligatorio ---------- */
function cierreCampos(o){o=o||{};const adm=S.user.rol==='Admin',otro=o.vendedor&&o.vendedor!==S.user.nombre;
 return `<div class="cntf"><b>Lo que quedó en el carro${o.vendedor?' de '+esc(o.vendedor):''}</b><div class="row" style="gap:8px"><input id="ci_a" inputmode="numeric" autocomplete="off" placeholder="475 ml"><input id="ci_b" inputmode="numeric" autocomplete="off" placeholder="1000 ml"></div>
 <label style="font-size:13px;font-weight:700">¿A dónde vuelven? <span class="mu" style="font-weight:500">(si no quedó nada, da igual)</span></label><select id="ci_d" onchange="cierreDest()"><option value="Casa">A Casa</option><option value="Planta">A Planta</option></select></div>
 ${otro?'':`<div class="cntf"><b>Efectivo que tienes en la mano</b><input id="ci_c" inputmode="decimal" autocomplete="off" placeholder="$ (0 si no tienes)"></div>`}
 ${(adm&&!otro)?`<div class="cntf"><b id="ci_tit">Todo lo que hay en Casa</b><div class="row" style="gap:8px"><input id="ci_ca" inputmode="numeric" autocomplete="off" placeholder="475 ml"><input id="ci_cb" inputmode="numeric" autocomplete="off" placeholder="1000 ml"></div><div class="mu" style="font-size:13px">Cuenta solo el lugar al que vuelve el producto, físicamente y sin mirar el sistema. 0 si no hay.</div></div>`:''}
 <input id="ci_n" placeholder="Notas (opcional)">`}
function cierreDest(){const t=$('#ci_tit'),d=$('#ci_d');if(t&&d)t.textContent='Todo lo que hay en '+(d.value==='Planta'?'Planta':'Casa')}
async function cierreEnviar(vend){const a=($('#ci_a')||{}).value||'',b=($('#ci_b')||{}).value||'',c=$('#ci_c')?$('#ci_c').value:undefined;
 if(a.trim()===''||b.trim()===''||isNaN(a)||isNaN(b))return toast('Escribe cuántas botellas quedaron en el carro de cada una (0 si no hay).','err');
 if($('#ci_c')&&(String(c).trim()===''||isNaN(String(c).replace(',','.'))))return toast('Escribe cuánto efectivo tienes en la mano (0 si no tienes).','err');
 const ca=$('#ci_ca')?$('#ci_ca').value:undefined,cb=$('#ci_cb')?$('#ci_cb').value:undefined;
 if($('#ci_ca')&&(String(ca).trim()===''||String(cb).trim()===''||isNaN(ca)||isNaN(cb)||Number(ca)<0||Number(cb)<0))return toast('Cuenta todo lo que hay en '+((($('#ci_d')||{}).value)==='Planta'?'Planta':'Casa')+', de cada presentación (0 si no hay).','err');
 try{const r=await llamar('cerrar_dia',{vendedor:vend||undefined,cuenta475:ca===undefined?undefined:Math.round(Number(ca)),cuenta1000:cb===undefined?undefined:Math.round(Number(cb)),c475:Math.round(Number(a)),c1000:Math.round(Number(b)),devolver_a:($('#ci_d')||{}).value,contado:c===undefined?undefined:String(c).replace(',','.'),notas:($('#ci_n')||{}).value||''});
  const cm=r.camioneta||{},dv=r.devuelto||{},cj=r.caja;const partes=[];
  partes.push(cm.cuadra?'El carro cuadra':'Hay diferencia en el carro: faltan o sobran '+fq(Math.abs(cm.d475||0),Math.abs(cm.d1000||0)));
  if(dv.ruta)partes.push('Volvieron a '+dv.a+': '+fq(dv.c475,dv.c1000));
  if(r.conteo)partes.push('Conteo de '+(r.conteo.lugar||'ese lugar')+' registrado: se compara cuando los dos administradores cuenten');
  if(cj)partes.push(cj.cuadra?'El efectivo cuadra':'Diferencia de efectivo: '+money(Math.abs(cj.dif)));
  if(cj&&Number(c)>0)partes.push('Entrega hoy el efectivo (Acciones, Entregar efectivo): mañana no se vende ni se carga si queda de días anteriores');
  const o=document.getElementById('cieov');if(o)o.remove();closeSheet();S.cierre=Object.assign(S.cierre||{},{pendiente:null,hoy_sin_cerrar:false});
  hecho('Día cerrado',partes.map(x=>['',x]),(r.camioneta||{}).id);cierreGate();render()}catch(e){toast(e.message,'err')}}
async function efectivoEntregar(){const m=Number(String(($('#ce_m')||{}).value||'').replace(',','.'));if(!(m>0))return toast('Escribe cuánto efectivo entregas.','err');
 try{const r=await llamar('entregar_efectivo',{monto:m,notas:($('#ce_n')||{}).value||''});toast('Entregado. Falta que la otra persona lo confirme.');await cntRefrescar(1);render()}catch(e){toast(e.message,'err')}}
function cierreGate(){const c=S.cierre,old=document.getElementById('cieov');const ea=c?Number(c.efectivo_atrasado||0):0,mostrar=cntPide()&&c&&(c.pendiente||ea>0.005)&&!S.pase&&!document.getElementById('cntov');
 if(!mostrar){if(old)old.remove();return}
 const k=(c.pendiente||'')+'|'+ea.toFixed(2);if(old&&old.dataset.k===k)return;if(old)old.remove();
 const e=document.createElement('div');e.id='cieov';e.dataset.k=k;e.className='blq';e.setAttribute('role','alertdialog');
 e.innerHTML=c.pendiente
  ?`<div class="alm"><div class="almi">${ico('warn',44)}</div><h1>Falta cerrar tu día</h1><p>No se puede vender ni cargar hasta que lo cierres. Quedó pendiente el ${esc(cntDia(c.pendiente))}.</p><p class="sm">Cuenta lo que hay, sin mirar el sistema. Toma un par de minutos.</p>${cierreCampos()}<button class="btn" onclick="cierreEnviar()">Cerrar el día</button><button class="btn sec" onclick="cntRefrescar(1)">¿Te dieron un pase de venta? Toca aquí</button><button class="btn sec" onclick="salir()">Salir</button></div>`
  :`<div class="alm"><div class="almi">${ico('warn',44)}</div><h1>Falta entregar tu efectivo</h1><p>Tienes ${money(ea)} de días anteriores sin entregar. No se puede vender ni cargar hasta entregarlo.</p><p class="sm">Lo que cobras hoy se entrega hoy. Entrega el dinero a la otra persona administradora y anótalo aquí.</p><div class="cntf"><b>Monto que entregas</b><input id="ce_m" inputmode="decimal" autocomplete="off" value="${ea.toFixed(2)}"></div><input id="ce_n" placeholder="Notas (opcional)"><button class="btn" onclick="efectivoEntregar()">Entregar efectivo</button><button class="btn sec" onclick="cntRefrescar(1)">¿Te dieron un pase de venta? Toca aquí</button><button class="btn sec" onclick="salir()">Salir</button></div>`;
 document.body.append(e);try{sonar()}catch(_){}try{navigator.vibrate&&navigator.vibrate([400,150,400])}catch(_){}}


/* ---------- AVISOS FUERTES CON ACUSE ---------- */
function avisoVisto(tipo,detalle){try{llamar('aviso_visto',{tipo,detalle:detalle||''}).catch(()=>{})}catch(_){}}
function avisosActivos(){const c=S.cierre||{},ca=S.carga||{},h=new Date().getHours(),me=S.user.nombre,L=[];
 if(S.pase)L.push({k:'pase',t:`Tienes un pase para ${Number(S.pase.quedan||1)} ${Number(S.pase.quedan||1)===1?'venta':'ventas'}`,x:`${S.pase.por} te lo dio: «${S.pase.motivo}». Úsalo ahora; vale solo hoy y solo para vender.`,b:'Ir a Vender',f:"location.hash='#/vender'"});
 if((ca.negativos||[]).some(n=>n.vendedor===me))L.push({k:'carga',t:'Falta anotar la carga del carro',x:'Vendiste más de lo que tienes anotado como cargado. Anota la carga en Cargar antes de seguir.',b:'Ir a Cargar',f:"abrirAccion('ruta')"});
 if(Number(c.efectivo_por_entregar||0)>0.005&&h>=17)L.push({k:'efectivo',t:'Entrega tu efectivo hoy',x:`Tienes ${money(c.efectivo_por_entregar)} por entregar. Si queda para mañana, no podrás vender ni cargar.`,b:'Entregar efectivo',f:'entrega()'});
 if(c.hoy_sin_cerrar&&h>=17)L.push({k:'cierre',t:'Cierra tu día antes de irte',x:'Cuenta lo que quedó en el carro y el efectivo. Si no lo cierras, mañana no podrás vender ni cargar.',b:'Cerrar el día',f:"abrirAccion('cierre')"});
 return L}
function avisoFuerte(){const old=document.getElementById('avov');
 if(!cntPide()||!S.user||document.getElementById('cntov')||document.getElementById('cieov')){if(old)old.remove();return}
 const L=avisosActivos().filter(a=>{try{return Date.now()-Number(localStorage['dmAv_'+a.k]||0)>30*60000}catch(_){return true}});
 if(!L.length){if(old)old.remove();return}
 const a=L[0];if(old&&old.dataset.k===a.k)return;if(old)old.remove();
 const e=document.createElement('div');e.id='avov';e.dataset.k=a.k;e.setAttribute('role','alertdialog');
 e.innerHTML=`<div class="alm"><div class="almi">${ico('warn',44)}</div><h1>${esc(a.t)}</h1><p>${esc(a.x)}</p><button class="btn" onclick="avisoAcuse('${a.k}',true)">${esc(a.b)}</button><button class="btn sec" onclick="avisoAcuse('${a.k}',false)">Entendido</button><p class="sm">Este aviso queda registrado con tu nombre y la hora.</p></div>`;
 document.body.append(e);try{sonar()}catch(_){}try{navigator.vibrate&&navigator.vibrate([500,150,500,150,800])}catch(_){}}
function avisoAcuse(k,ir){const a=avisosActivos().find(x=>x.k===k);try{localStorage['dmAv_'+k]=String(Date.now())}catch(_){}
 avisoVisto(k,(a?a.t:k)+(ir?' · fue a la acción':' · entendido'));const e=document.getElementById('avov');if(e)e.remove();if(ir&&a)try{new Function(a.f)()}catch(_){}}

/* ---------- ALARMA DE PEDIDOS (dentro de la app) ---------- */
let AC=null,ALM=null;
const audioOn=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(ALM&&!AC._sono){AC._sono=1;sonar()}}catch(_){}};
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,audioOn,{passive:true}));
function sonar(){if(!AC)return;try{const t0=AC.currentTime;[[880,0],[1175,.22],[880,.44],[1175,.66],[1568,.9]].forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.9,t0+d+.02);g.gain.setValueAtTime(.9,t0+d+.17);g.gain.linearRampToValueAtTime(0,t0+d+.2);o.start(t0+d);o.stop(t0+d+.22)})}catch(_){}}
function alarmaQuitar(sil){clearInterval(ALM);ALM=null;if(sil)try{sessionStorage.dmSil=Date.now()}catch(_){}if(AC)AC._sono=0;const e=document.getElementById('alarma');if(e)e.remove();try{navigator.vibrate&&navigator.vibrate(0)}catch(_){}}
function alarmaPedido(d){alarmaQuitar();const e=document.createElement('div');e.id='alarma';e.setAttribute('role','alertdialog');
 e.innerHTML=`<div class="alm"><div class="almi">${ico('inbox',40)}</div><h1>${esc(d.t||'Pedido nuevo')}</h1><p>${esc(d.b||'')}</p><button class="btn" onclick="alarmaQuitar(1);go('pedidos')">Ver pedido</button><button class="btn sec" onclick="alarmaQuitar(1)">Silenciar</button></div>`;document.body.append(e);
 const t=()=>{sonar();try{navigator.vibrate&&navigator.vibrate([500,150,500,150,800])}catch(_){}};t();let n=0;ALM=setInterval(()=>{if(++n>=20)return clearInterval(ALM);t()},5000)}

/* Pedidos de clientes sin responder: la alarma vuelve al abrir la app y cada 10 min hasta que se atiendan */
async function pedidosPend(){if(!S.token||document.hidden||document.getElementById('alarma'))return;
 let sil=0;try{sil=+sessionStorage.dmSil||0}catch(_){}if(Date.now()-sil<600000)return;
 try{const r=await llamar('pedidos_sin_atender');if(!r.n)return;const x=r.items[0],q=(x.c475?x.c475+' de 475 ml':'')+(x.c475&&x.c1000?' y ':'')+(x.c1000?x.c1000+' de 1000 ml':'');
  alarmaPedido({t:r.n===1?'Pedido sin responder':r.n+' pedidos sin responder',b:r.n===1?(x.cliente+(q?' pidió '+q:'')):'El último es de '+x.cliente+'. Respóndeles.'})}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(pedidosPend,800)});setInterval(pedidosPend,60000);setTimeout(pedidosPend,2500);
if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',ev=>{const d=ev.data&&ev.data.push;if(d&&d.k==='pedido'&&!document.hidden)alarmaPedido(d)});

/* ---------- FOTOS DE COMPROBANTES ---------- */
const FT={};
const fotoCampo=k=>FT[k]?`<div class="row sp" style="padding:10px 14px;border:1.5px solid var(--ok);border-radius:16px"><b style="color:var(--ok)">✓ Foto lista</b><button class="btn sec sm" style="width:auto;flex:none;padding:0 14px" onclick="FT['${k}']=null;fotoRefrescar('${k}')">Quitar</button></div>`
 :`<div class="col" style="gap:8px"><div class="k" style="margin:0">Foto del comprobante (opcional)</div><div class="g2"><label class="btn sec" style="cursor:pointer;text-transform:none;letter-spacing:0;font-size:15px;margin:0;color:var(--tx)">Tomar foto<input type="file" accept="image/*" capture="environment" hidden onchange="fotoElegida('${k}',this)"></label><label class="btn sec" style="cursor:pointer;text-transform:none;letter-spacing:0;font-size:15px;margin:0;color:var(--tx)">Elegir de galería<input type="file" accept="image/*" hidden onchange="fotoElegida('${k}',this)"></label></div></div>`;
const fotoBox=k=>`<div id="ft_${k}">${fotoCampo(k)}</div>`;
function fotoRefrescar(k){const el=document.getElementById('ft_'+k);if(el)el.innerHTML=fotoCampo(k)}
function fotoElegida(k,inp){FT[k]=inp.files&&inp.files[0]||null;fotoRefrescar(k)}
async function fotoComprimida(f){const bm=await createImageBitmap(f),s=Math.min(1,1400/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*s);c.height=Math.round(bm.height*s);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
 const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.72));return new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(String(fr.result).split(',')[1]);fr.readAsDataURL(bl)})}
async function subirFoto(ref,k,estricto){const f=FT[k];if(!f||!ref)return;try{const datos=await fotoComprimida(f),d=await post({accion:'foto_subir',token:S.token,ref,datos});if(!d||!d.ok)throw new Error((d&&d.error)||'No se pudo subir');FT[k]=null;toast('Foto guardada')}
 catch(e){FT[k]=null;if(estricto)throw e;toast('Quedó registrado, pero la foto no se subió ('+e.message+'). Agrégala desde Historial.','err')}}
async function verFotos(ref){try{const d=await post({accion:'foto_ver',token:S.token,ref});if(!d||!d.ok)throw new Error((d&&d.error)||'No se pudo abrir');
 sheet('Comprobantes · '+ref,d.urls.length?d.urls.map(u=>`<img src="${u}" alt="Comprobante" style="width:100%;border-radius:14px">`).join(''):'<div class="mu">Aún no tiene fotos.</div>',async()=>{},'Cerrar')}catch(e){toast(e.message,'err')}}

/* ---------- fotos: marca y vista rapida ---------- */
async function fotoMarcas(){const els=[...document.querySelectorAll('[data-fref]:not([data-fm])')];if(!els.length)return;els.forEach(e=>e.dataset.fm='1');
 try{const refs=[...new Set(els.map(e=>e.dataset.fref))].slice(0,300),r=await llamar('con_foto',{refs}),ok=new Set(r.refs||[]);
  els.forEach(e=>{if(ok.has(e.dataset.fref)){e.dataset.cf='1';const t=e.querySelector('.fmk');if(t)t.innerHTML='<span class="pill inf" style="font-size:11px;padding:2px 8px">Foto</span>'}})}catch(_){}}
async function verRegistro(id,el){let urls=[],err='';try{const d=await post({accion:'foto_ver',token:S.token,ref:id});if(!d||!d.ok)throw new Error((d&&d.error)||'No se pudo abrir');urls=d.urls||[]}catch(e){err=e.message}
 const cab=el?`<div class="line" style="border:0">${el.innerHTML.replace(/<span class="fmk">.*?<\/span>/,'')}</div>`:'';
 const fo=urls.length?urls.map(u=>`<img src="${u}" alt="Comprobante" style="width:100%;border-radius:14px;margin-top:8px">`).join(''):err?`<div class="mu">${esc(err)}</div>`:'<div class="mu" style="margin-top:8px">Este registro no tiene foto.</div>';
 sheet(id,cab+fo+`<div class="col" style="margin-top:12px"><button class="btn sec" onclick="document.querySelector('[id=sx]').click();agregarFoto('${id}')">${urls.length?'Agregar otra foto':'Agregar foto'}</button>${/^(VTA|COB|LIB|CAJ|ESP)-/.test(id)&&typeof movAcc==='function'&&(isAdmin()||(S.user&&S.user.rol==='Socio'))?`<button class="btn sec" onclick="document.querySelector('[id=sx]').click();movAcc('${id}')">Más opciones</button>`:''}</div>`,async()=>{},'Cerrar')}
function agregarFoto(ref){const k='h_'+ref;FT[k]=null;sheet('Agregar foto · '+ref,fotoBox(k),async()=>{if(!FT[k])throw new Error('Elige una foto primero.');await subirFoto(ref,k,true)},'Subir foto')}
