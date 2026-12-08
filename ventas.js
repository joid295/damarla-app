/* Entrar · Hoy · Vender · Cobrar */
let pinBuf='',selU=LS.dmLastUser||'David';
R.login=async()=>`<div style="padding-top:34px" class="col"><div class="row"><div class="av" style="width:56px;height:56px;font-size:22px">D</div><div><h1 style="font-size:34px">Damarla</h1><div class="mu">Té de flor de Jamaica</div></div></div>
<div class="card col"><div><label>Usuario</label><select id="lu" onchange="selU=this.value">${['David','Belén','Vendedor','Socio'].map(n=>`<option ${n===selU?'selected':''}>${n}</option>`).join('')}</select></div>
<div class="dots" id="dots">&nbsp;</div><div class="pin">${[1,2,3,4,5,6,7,8,9,'←',0,'OK'].map(k=>`<button onclick="tecla('${k}')">${k}</button>`).join('')}</div></div></div>`;
function tecla(k){if(k==='←')pinBuf=pinBuf.slice(0,-1);else if(k==='OK')return entrar();else if(pinBuf.length<8)pinBuf+=k;$('#dots').innerHTML=pinBuf?'•'.repeat(pinBuf.length):'&nbsp;'}
async function entrar(){if(!pinBuf)return;try{const d=await post({accion:'login',usuario:selU,pin:pinBuf,dispositivo:navigator.userAgent.slice(0,100)});pinBuf='';
 if(!d.ok){$('#dots').innerHTML='&nbsp;';return toast(d.error||'No se pudo entrar','err')}
 S.token=d.token;S.user={nombre:d.usuario,rol:d.rol,cambiar:!!d.debe_cambiar_pin};LS.dmToken=d.token;LS.dmUser=JSON.stringify(S.user);LS.dmLastUser=selU;vaciarCola();go(S.user.cambiar?'pin':'hoy')}catch(e){toast('Sin conexión','err')}}
R.pin=async()=>`<div class="col" style="padding-top:20px"><h1>Cambia tu PIN</h1>${S.user.cambiar?'<div class="alert">'+ico('warn')+'<div>Tu PIN es temporal. Elige uno solo tuyo para seguir.</div></div>':''}<div class="card col"><div><label>PIN actual</label><input id="pa" type="password" inputmode="numeric"></div><div><label>PIN nuevo (6 a 8 dígitos)</label><input id="pn" type="password" inputmode="numeric"></div><button class="btn" onclick="cambiarPin()">Guardar PIN</button></div>${S.user.cambiar?'':'<button class="btn sec" onclick="back()">Cancelar</button>'}</div>`;
async function cambiarPin(){const d=await post({accion:'cambiar_pin',token:S.token,pin_actual:$('#pa').value,pin_nuevo:$('#pn').value});
 if(!d.ok)return toast(d.error||'No se pudo cambiar','err');S.user.cambiar=false;LS.dmUser=JSON.stringify(S.user);toast('PIN cambiado');go('hoy')}

/* ---------- HOY ---------- */
R.hoy=async()=>{const d=await llamar('inicio');S.band=d.bandeja||0;const h=new Date().getHours(),sal=h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches';
 const sem=d.semana||[],mp={};sem.forEach(x=>mp[x.d]=x.mio);const hy=hoyISO(),ay=mp[new Date(Date.parse(hy+'T12:00')-864e5).toISOString().slice(0,10)]||0,dif=d.hoy.mio-ay;
 const t0=new Date(hy+'T12:00'),lun=new Date(t0-((t0.getDay()+6)%7)*864e5),sw=[...Array(7)].map((_,i)=>{const dd=new Date(+lun+i*864e5).toISOString().slice(0,10);return{d:dd,m:mp[dd]||0,fut:dd>hy,hoy:dd===hy}}),mx=Math.max(1,...sw.map(x=>x.m));
 const bars=sw.map((x,i)=>`<div class="${x.hoy?'hoy':''}" style="${x.fut?'opacity:.4':''}"><i style="height:${Math.max(6,x.m/mx*52)}px"></i>${'LMXJVSD'[i]}</div>`).join('');
 const c=d.camioneta||{},p0=(d.paradas||[])[0];
 return `<div class="row"><a href="#/mas" class="av" aria-label="Menú">${ini(d.usuario.nombre)}</a><div class="f1"><div class="mu">${sal}</div><h2>${esc(d.usuario.nombre)}</h2></div>${S.cola.length?`<span class="pill war">${S.cola.length} sin enviar</span>`:'<span class="pill ok">● Todo enviado</span>'}</div>
 <div class="hero">${petal}<div style="position:relative"><div class="k" style="color:#fff;opacity:.8">Cobrado hoy</div><div class="big">$${Math.floor(d.hoy.mio)}<span style="font-size:26px;opacity:.7">.${(d.hoy.mio%1).toFixed(2).slice(2)}</span></div>
 ${(d.hoy.mio||ay)?`<div style="display:inline-block;margin-top:6px;font-size:12.5px;font-weight:700;color:#FFD98E;background:rgba(240,178,74,.16);padding:5px 10px;border-radius:12px">${dif>=0?'▲':'▼'} ${money(Math.abs(dif))} ${dif>=0?'más':'menos'} que ayer</div>`:`<div style="margin-top:6px;font-size:12.5px;opacity:.8">Aún no hay cobros hoy</div>`}
 ${isAdmin()?`<div style="font-size:12.5px;opacity:.8;margin-top:8px">Equipo hoy · ${money(d.hoy.equipo)}</div>`:''}<div class="bars">${bars}</div></div></div>
 <div class="g4"><a class="tile" href="#/vender"><span style="background:var(--malb);color:var(--mal)">${ico('bag')}</span>Vender</a><a class="tile" href="#/cobrar"><span style="background:var(--okb);color:var(--ok)">${ico('card')}</span>Cobrar</a><a class="tile" href="#/vender" onclick="S.params={modo:'Muestra'}"><span style="background:var(--warb);color:var(--war)">${ico('gift')}</span>Muestra</a><a class="tile" href="#/stock" onclick="S.params={abrir:'ruta'}"><span style="background:var(--infb);color:var(--inf)">${ico('truck')}</span>Cargar</a></div>
 <div class="card"><div class="row sp"><h3>Tu camioneta</h3><a href="#/stock" style="font-size:12.5px;font-weight:800;color:var(--hib)">Ver stock</a></div>
 <div class="row" style="align-items:flex-end;gap:18px;margin-top:10px"><div class="row" style="align-items:flex-end;gap:8px">${bottle(475,Math.min(1,(c.c475||0)/60),49)}<div><div class="fr" style="font-size:34px;font-weight:700;line-height:1">${c.c475??0}</div><div class="mu">de 475 ml</div></div></div><div class="row" style="align-items:flex-end;gap:8px">${bottle(1000,Math.min(1,(c.c1000||0)/20),44)}<div><div class="fr" style="font-size:34px;font-weight:700;line-height:1">${c.c1000??0}</div><div class="mu">de 1000 ml</div></div></div></div>
 ${(d.lotes_alerta||[]).map(l=>`<div class="alert" style="margin-top:12px">${ico('warn')}<div>El lote ${esc(l.lote)} ${l.estado==='VENCIDO'?'está vencido':'lleva '+l.dias+' días'}: véndelo primero (quedan ${fq(l.quedan_475,l.quedan_1000)})</div></div>`).join('')}</div>
 ${p0?`<div class="card col"><div class="k">Siguiente parada · 1 de ${d.paradas.length}</div><div class="row"><div class="av">${ini(p0.cliente)}</div><div class="f1"><h3 style="font-size:18px">${esc(p0.cliente)}</h3><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><span class="pill ${tone(p0.estado)}">${esc(p0.estado||'—')}</span><span class="pill">Pidió ${fq(p0.c475,p0.c1000)}</span></div></div><div style="text-align:right"><div class="k" style="font-size:11px">Debe</div><div class="fr mal" style="font-size:20px;font-weight:700;color:var(--mal)">${money(p0.deuda)}</div></div></div>
 <div class="row"><button class="btn" onclick="atender(0)">Atender · vender y cobrar</button><button class="btn sec" style="width:52px;flex:none;padding:0;color:var(--ok)" aria-label="Recordatorio por WhatsApp" onclick="recordar('${jq(p0.cliente)}')">${ico('wa')}</button></div></div>`:'<div class="card empty">No hay pedidos pendientes. Buen momento para visitar clientes.</div>'}
 ${(d.paradas||[]).length>1?`<h3>Después</h3>${d.paradas.slice(1).map((p,i)=>`<div class="item" onclick="atender(${i+1})"><div class="av s ${p.estado==='OK'?'inf':tone(p.estado)==='mal'?'':'war'}">${ini(p.cliente)}</div><div class="f1"><b>${esc(p.cliente)}</b><div class="mu">${fq(p.c475,p.c1000)}${p.para_el_dia?' · para '+fdate(p.para_el_dia):''}</div></div><div class="fr" style="font-weight:700">${money(p.deuda)}</div></div>`).join('')}`:''}
<div id="undo"></div>
 ${isAdmin()?`<div class="card row sp" onclick="go('cartera')"><div><div class="k">Cartera por cobrar</div><div class="fr" style="font-size:26px;font-weight:700">${money(d.cartera.debe_total)}</div></div><div style="text-align:right"><span class="pill mal">${d.cartera.vencidas} vencidas</span> <span class="pill war">${d.cartera.al_limite} al límite</span></div></div>`:''}`};
async function atender(i){const d=await llamar('inicio');const p=d.paradas[i];if(!p)return;go('vender',{cliente:p.cliente,c475:p.c475||0,c1000:p.c1000||0,pedido:p.id})}
async function recordar(n){try{const e=await llamar('estado_cuenta',{cliente:n});const u=wa(e.telefono,e.mensaje);if(!u)return toast('Este cliente no tiene teléfono registrado.','err');window.open(u,'_blank')}catch(x){toast(x.message,'err')}}

/* ---------- selector de cliente (compartido) ---------- */
function pickHtml(id,orden){return `<div class="col"><input id="${id}" placeholder="Buscar cliente…" oninput="pickFilter('${id}')" autocomplete="off"><div id="${id}_l" class="col" style="gap:8px"></div></div>`}
let pickFn=null,pickSort='';
async function pickInit(id,fn,sort){await clientes();pickFn=fn;pickSort=sort||'';pickFilter(id)}
function pickFilter(id){const q=($('#'+id).value||'').toLowerCase();let l=(S.clientes||[]).filter(c=>!q||c.cliente.toLowerCase().includes(q));
 if(pickSort==='deuda')l=l.filter(c=>c.deuda>0.004||q).sort((a,b)=>b.deuda-a.deuda);else l=l.sort((a,b)=>String(b.ultima_compra||'').localeCompare(String(a.ultima_compra||'')));
 $('#'+id+'_l').innerHTML=l.slice(0,25).map(c=>`<div class="item" onclick="pickFn('${jq(c.cliente)}')"><div class="av s ${tone(c.estado)==='mal'?'':tone(c.estado)==='war'?'war':'inf'}">${ini(c.cliente)}</div><div class="f1"><b>${esc(c.cliente)}</b><div class="mu">${c.ultima_compra?'Última compra '+fdate(c.ultima_compra):'Sin compras'}</div></div><div style="text-align:right">${c.deuda>0.004?`<div class="fr" style="font-weight:700;color:var(--mal)">${money(c.deuda)}</div>`:''}<span class="pill ${tone(c.estado)}">${esc(c.estado)}</span></div></div>`).join('')||'<div class="empty">Sin resultados</div>'}

/* ---------- VENDER ---------- */
let V=null;
R.vender=async p=>{if(p.cliente&&(!V||V.cliente!==p.cliente||p.modo))V=await nuevaVenta(p.cliente,p);
 if(!p.cliente&&p.modo&&!V)V={modo:p.modo,cliente:null};
 if(!V||!V.cliente)return `${head('Nueva venta')}${V&&V.modo&&V.modo!=='Venta'?`<div class="pill war" style="align-self:flex-start">Modo: ${V.modo}</div>`:''}<div class="card col"><div class="k">¿A quién?</div>${pickHtml('vq')}</div>`;
 return vVenta()};
R.vender_after=()=>{if(!V||!V.cliente){if($('#vq'))pickInit('vq',async n=>{V=await nuevaVenta(n,{modo:V&&V.modo});$('#app').innerHTML=vVenta()})}};
async function nuevaVenta(n,p={}){const c=await llamar('cliente',{cliente:n});return{cliente:n,info:c,modo:p.modo||'Venta',c475:p.c475||0,c1000:p.c1000||0,d475:0,d1000:0,dan475:0,dan1000:0,pago:'todo',metodo:'Efectivo',parte:0,origen:'',notas:'',fac:'',uid:uid(),pedido:p.pedido,prefill:!!(p.c475||p.c1000)}}
function vTotal(){const pr=V.info.precios||{},ac=V.info.acumula_descuento;if(V.modo!=='Venta')return 0;const t=V.c475*(pr.p475||0)+V.c1000*(pr.p1000||0)-(ac?0:V.d475*(pr.d475||0)+V.d1000*(pr.d1000||0));return Math.max(0,Math.round(t*100)/100)}
const vRet=()=>V.modo==='Venta'&&V.info.con_factura?Math.max(0,Math.round((V.ret||0)*100)/100):0;
const vCob=()=>{const t=vTotal();return V.pago==='todo'?Math.max(0,Math.round((t-vRet())*100)/100):V.pago==='nada'?0:V.parte};
function vDesglose(){const pr=V.info.precios||{},ac=V.info.acumula_descuento,L=[];
 if(V.c475)L.push([`475 ml · ${V.c475} × ${money(pr.p475)}`,V.c475*(pr.p475||0)]);if(V.c1000)L.push([`1000 ml · ${V.c1000} × ${money(pr.p1000)}`,V.c1000*(pr.p1000||0)]);
 if(!ac){if(V.d475)L.push([`Envases 475 ml devueltos · ${V.d475} × ${money(pr.d475)}`,-V.d475*(pr.d475||0)]);if(V.d1000)L.push([`Envases 1000 ml devueltos · ${V.d1000} × ${money(pr.d1000)}`,-V.d1000*(pr.d1000||0)])}
 else if(V.d475||V.d1000)L.push(['Envases devueltos: se suman a su saldo, no descuentan hoy',0]);
 return L.length?`<div style="margin:6px 0 10px;font-size:13px">${L.map(([t,m])=>`<div style="display:flex;justify-content:space-between;gap:10px;opacity:.92"><span>${t}</span><b>${m<0?'−':''}${m===0&&t.startsWith('Envases')?'':money(Math.abs(m))}</b></div>`).join('')}</div>`:''}
function vVenta(){const i=V.info,pr=i.precios||{},tot=vTotal(),sp=V.modo!=='Venta';const ret=vRet(),cob=vCob();
 const stp=(ml,k,precio)=>`<div class="step"><div style="width:58px;display:flex;justify-content:center">${bottle(ml,.8,ml===1000?40:50)}</div><div class="f1"><div class="fr" style="font-size:19px;font-weight:700">${ml} ml</div><div class="mu">${sp?'':money(precio)+' c/u'}</div></div><div class="q"><button class="rb" onclick="vs('${k}',-1)">−</button><b>${V[k]}</b><button class="rb p" onclick="vs('${k}',1)">+</button></div></div>`;
 const mini=(k,l)=>`<div class="step" style="padding:10px 14px"><div class="f1"><b>${l}</b></div><div class="q"><button class="rb" onclick="vs('${k}',-1)">−</button><b style="font:700 24px Fraunces">${V[k]}</b><button class="rb p" onclick="vs('${k}',1)">+</button></div></div>`;
 return `${head(sp?V.modo:'Nueva venta')}
 <div class="item" style="padding:12px 14px"><div class="av">${ini(V.cliente)}</div><div class="f1"><h3>${esc(V.cliente)}</h3><div class="mu">${i.con_factura?'Con factura':'Sin factura'} · debe ${money(i.deuda)}</div></div><a style="font-weight:800;color:var(--hib)" onclick="V=null;render()">Cambiar</a></div>
 ${V.prefill?`<div class="mu" style="margin:-4px 4px">Prellenado con su pedido · <a style="color:var(--hib);font-weight:800" onclick="V.c475=V.c1000=0;V.prefill=false;render()">Limpiar</a></div>`:''}
 <div class="seg">${['Venta','Cambio','Muestra','Regalo'].map(m=>`<button class="${V.modo===m?'on':''}" onclick="V.modo='${m}';$('#app').innerHTML=vVenta()">${m}</button>`).join('')}</div>
 ${stp(475,'c475',pr.p475)}${stp(1000,'c1000',pr.p1000)}
 ${V.modo==='Venta'?`<div class="card col"><div class="row sp"><b>Envases devueltos</b><span class="mu">${i.acumula_descuento?'Se acumula como saldo':'Descuenta del total'}</span></div>${mini('d475','475 ml')}${mini('d1000','1000 ml')}</div>`:''}
 ${V.modo==='Cambio'?`<div class="card col"><b>Dañadas que devuelve</b>${mini('dan475','475 ml')}${mini('dan1000','1000 ml')}</div>`:''}
 ${isAdmin()?`<div><label>Sale de</label><select onchange="V.origen=this.value"><option value="" ${!V.origen?'selected':''}>Camioneta</option><option ${V.origen==='Planta'?'selected':''}>Planta</option><option ${V.origen==='Casa'?'selected':''}>Casa</option></select></div>`:''}
 ${V.modo==='Venta'?`<div class="hero" style="padding:18px"><div class="k" style="color:#fff;opacity:.8">Total de la venta</div>${vDesglose()}<div class="big" style="font-size:42px" id="vt">${money(tot)}</div><div style="display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:10px;font-size:13px;font-weight:700"><span>Cobras ahora: ${money(cob)}</span>${ret>0?`<span>Retención: ${money(ret)}</span>`:''}<span style="color:#FFD98E">Queda debiendo: ${money(Math.max(0,tot-cob-ret))}</span></div></div>
 <div class="seg">${[['todo','Cobrar todo'],['parte','Una parte'],['nada','A crédito']].map(([k,l])=>`<button class="${V.pago===k?'on':''}" onclick="V.pago='${k}';$('#app').innerHTML=vVenta()">${l}</button>`).join('')}</div>
 ${V.pago!=='nada'?`<div class="g2"><div><label>Método</label><select onchange="V.metodo=this.value"><option ${V.metodo==='Efectivo'?'selected':''}>Efectivo</option><option ${V.metodo==='Transferencia'?'selected':''}>Transferencia</option></select></div>${V.pago==='parte'?`<div><label>Cobrado</label><input type="number" inputmode="decimal" step="0.01" value="${V.parte||''}" oninput="V.parte=num(this.value)"></div>`:`<div><label>Cobrado</label><input value="${money(cob)}" disabled></div>`}</div>`:''}
 ${i.con_factura?`<div><label>N° de factura (opcional)</label><input inputmode="numeric" value="${esc(V.fac)}" oninput="V.fac=this.value" placeholder="Completo o últimos 4 dígitos"><div class="mu" style="margin:4px 2px 0">Si aún no la tienes, déjalo vacío: queda como factura pendiente.</div></div><div><label>Retención (si el cliente la retiene)</label><input type="number" inputmode="decimal" step="0.01" min="0" value="${V.ret||''}" onchange="V.ret=num(this.value);$('#app').innerHTML=vVenta()" placeholder="$0.00"><div class="mu" style="margin:4px 2px 0">Se descuenta de lo que debe; no entra como dinero.</div></div>`:''}`:''}
 ${(i.notas_pendientes||[]).length>=3?`<div class="alert">${ico('warn')}<div>Tiene ${(i.notas_pendientes||[]).length} notas pendientes. Cobra antes de seguir vendiendo si puedes.</div></div>`:''}
 ${V.modo==='Venta'?fotoBox('vta'):''}
 <div><label>Notas (opcional)</label><input value="${esc(V.notas)}" oninput="V.notas=this.value"></div>
 <button class="btn" id="vb" onclick="vGuardar()">${V.modo==='Venta'?'Registrar venta':'Registrar '+V.modo.toLowerCase()}</button>`}
function vs(k,d){V[k]=Math.max(0,V[k]+d);$('#app').innerHTML=vVenta()}
async function vGuardar(){const b=$('#vb');b.disabled=true;try{let r;const tot=vTotal(),cob=vCob();
 if(V.modo==='Venta'){const dg=String(V.fac||'').replace(/\D/g,''),fa=V.info.con_factura&&dg.length>4?dg:'',f4=V.info.con_factura&&dg.length===4?dg:'';
  r=await conAut(enviar,'registrar_venta',{cliente:V.cliente,c475:V.c475,c1000:V.c1000,d475:V.d475,d1000:V.d1000,cobrado:cob,metodo:V.metodo,origen:V.origen,notas:V.notas,factura:fa,factura_ult4:f4,retencion:vRet(),uid:V.uid})}
 else r=await conAut(enviar,'registrar_especial',{tipo:V.modo,cliente:V.cliente,c475:V.c475,c1000:V.c1000,dan475:V.dan475,dan1000:V.dan1000,origen:V.origen,notas:V.notas,uid:V.uid});
 if(V.modo==='Venta'&&r.id&&!r.offline)await subirFoto(r.id,'vta');toast(r.offline?'Guardada sin señal':`${V.modo==='Venta'?'Venta':V.modo} ${r.id||''} registrada${r.total!=null&&V.modo==='Venta'?' · '+money(r.total):''}`);S.clientes=null;V=null;go('hoy')}catch(e){toast(e.message,'err');b.disabled=false}}

/* ---------- COBRAR ---------- */
let C=null;
R.cobrar=async p=>{if(p.cliente)C=await nuevoCobro(p.cliente);
 if(!C)return `${head('Cobrar')}<div class="card col"><div class="k">¿A quién le cobras?</div>${pickHtml('cq')}</div>`;return vCobro()};
R.cobrar_after=()=>{if(!C&&$('#cq'))pickInit('cq',async n=>{C=await nuevoCobro(n);$('#app').innerHTML=vCobro()},'deuda')};
async function nuevoCobro(n){const e=await llamar('estado_cuenta',{cliente:n});return{cliente:n,e,ef:0,tr:0,rt:0,sel:{},nt:'',ant:false}}
function vCobro(){const e=C.e,tot=C.ef+C.tr+C.rt,sel=Object.keys(C.sel).filter(k=>C.sel[k]);
 return `${head('Cobrar')}<div class="card col"><div class="row"><div class="av">${ini(C.cliente)}</div><div class="f1"><h3>${esc(C.cliente)}</h3><a style="font-weight:800;color:var(--hib);font-size:12.5px" onclick="C=null;render()">Cambiar</a></div><div style="text-align:right"><div class="k" style="font-size:11px">Debe</div><div class="fr" style="font-size:26px;font-weight:700;color:var(--mal)">${money(e.deuda)}</div></div></div>
 ${e.telefono?`<button class="btn sec sm" style="color:var(--ok)" onclick="recordar('${jq(C.cliente)}')">${ico('wa',20)} Enviar recordatorio por WhatsApp</button>`:''}</div>
 ${(e.items||[]).length?`<div class="card"><h3>Notas de venta sin cobrar</h3><div class="mu" style="margin-bottom:4px">Toca las que quieres pagar con este cobro (si no eliges, se aplica a la deuda general)</div>${e.items.map(it=>`<div class="line" onclick="C.sel['${it.id}']=!C.sel['${it.id}'];$('#app').innerHTML=vCobro()"><span class="chk ${C.sel[it.id]?'on':''}">${C.sel[it.id]?ico('check',16):''}</span><div class="f1"><b>${esc(it.id)}</b><div class="mu">${fdate(it.fecha)} · hace ${it.dias} días</div></div><b class="fr">${money(it.saldo)}</b></div>`).join('')}</div>`:''}
 ${e.anterior>0.004?`<div class="card row sp"><div><b>Deuda anterior al sistema</b><div class="mu">${money(e.anterior)}</div></div><span class="chk ${C.ant?'on':''}" onclick="C.ant=!C.ant;$('#app').innerHTML=vCobro()">${C.ant?ico('check',16):''}</span></div>`:''}
 <div class="g2"><div><label>Efectivo</label><input type="number" inputmode="decimal" step="0.01" value="${C.ef||''}" oninput="C.ef=num(this.value);cobTot()"></div><div><label>Transferencia</label><input type="number" inputmode="decimal" step="0.01" value="${C.tr||''}" oninput="C.tr=num(this.value);cobTot()"></div></div>
 <div class="g2"><div><label>Retención</label><input type="number" inputmode="decimal" step="0.01" value="${C.rt||''}" oninput="C.rt=num(this.value);cobTot()"></div><div style="display:flex;align-items:flex-end"><button class="btn sec" style="height:50px" onclick="C.ef=${Math.max(0,e.deuda).toFixed(2)};C.tr=C.rt=0;$('#app').innerHTML=vCobro()">Todo en efectivo</button></div></div>
 ${fotoBox('cob')}
 <div><label>Notas</label><input value="${esc(C.nt)}" oninput="C.nt=this.value"></div>
 <div class="hero" style="padding:16px"><div class="k" style="color:#fff;opacity:.8">Vas a registrar</div><div class="fr" id="ctot" style="font-size:34px;font-weight:700">${money(tot)}</div><div id="cres" style="font-size:12.5px;opacity:.85">Quedaría debiendo ${money(Math.max(0,e.deuda-tot))}</div></div>
 <button class="btn" id="cb" onclick="cGuardar()">Registrar cobro</button>`}
function cobTot(){const t=C.ef+C.tr+C.rt;$('#ctot').textContent=money(t);$('#cres').textContent='Quedaría debiendo '+money(Math.max(0,C.e.deuda-t))}
async function cGuardar(){const b=$('#cb');b.disabled=true;try{const sel=Object.keys(C.sel).filter(k=>C.sel[k]);
 const r=await llamar('registrar_cobro',{cliente:C.cliente,efectivo:C.ef,transferencia:C.tr,retencion:C.rt,ventas:sel,anterior:C.ant,notas:C.nt});
 await subirFoto(r.id,'cob');toast(`Cobro ${r.id} registrado`);S.clientes=null;C=null;go('hoy')}catch(e){toast(e.message,'err');b.disabled=false}}

R.hoy_after=async()=>{const el=document.getElementById('undo');if(!el)return;try{const u=await llamar('ultimos_mios');if(!u.items.length)return;
 el.innerHTML=`<div class="card"><h3>Lo último que registraste</h3><div class="mu" style="margin:-4px 0 6px">Puedes deshacerlo durante 30 min</div>${u.items.map(i=>`<div class="line"><div class="f1"><b>${esc(i.tipo)} ${esc(i.id)}</b><div class="mu">${esc(fqs(i.desc))} · hace ${i.hace_min} min</div></div><button class="btn sec sm" onclick="anular('${i.id}')">Deshacer</button></div>`).join('')}</div>`}catch(e){}};
