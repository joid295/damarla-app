/* Ayuda · Novedades · Guías paso a paso */
const NOVEDADES=[
 {n:8,v:'2.36',a:1,t:'Crear personas y reiniciar PIN',d:'En Menú → Personas puedes crear a alguien nuevo (se genera un PIN temporal), reiniciar el PIN de quien lo olvidó y desactivar a quien ya no trabaja con ustedes. Ahí mismo están sus permisos.',g:'permisos'},
 {n:10,v:'2.39',a:1,t:'Gastos por categoría',d:'Nueva pantalla Menú → Dinero → Gastos: eliges un mes y una categoría (por ejemplo combustible) y ves cuántas veces se gastó, el total, el promedio y cada gasto con su fecha. También se abre tocando una categoría en Informes.'},
 {n:15.6,v:'2.76',a:0,t:'Dinero por depositar en el banco',d:'En Caja y dinero aparece lo que ya se entregó para Ahorros pero todavía no se confirma que llegó al banco. Quien depositó toca "Ya lo deposité" y sube la foto del comprobante; sin foto no se puede marcar.'},
 {n:15.5,v:'2.75',a:0,t:'Cobrar más claro',d:'En las notas sin cobrar ahora dice "Falta cobrar", el total de la nota y cuánto ya pagó el cliente. En cada mes dice cuánto se vendió y cuánto ya se cobró.'},
 {n:15.4,v:'2.74',a:1,t:'Efectivo de cada persona',d:'En Caja y dinero, los administradores ven ahora cuánto efectivo tiene en mano cada persona: lo que debe entregar, su base, lo que está sin confirmar, si va atrasado y cuándo fue su última entrega.'},
 {n:15.3,v:'2.73',a:0,t:'Pulido visual',d:'Los números y precios quedan alineados en columna, los títulos se reparten mejor en dos líneas, los botones no se parten en dos líneas y se hunden un poco al tocarlos. '},
 {n:15.2,v:'2.72',a:0,t:'Al vender, hay que elegir cómo se cobra',d:'En Vender, la venta ya no sale marcada como "Cobrar todo". Hasta que toques Cobrar todo, Una parte o A crédito, lo de abajo queda apagado y no se puede registrar. Así no se cobra todo por olvido. Además, ya no se selecciona el texto al tocar o dejar presionado en las listas.'},
 {n:15.1,v:'2.71',a:1,t:'Avisos de cobros a los 7 días',d:'Si una venta a crédito pasa 7 días sin cobrarse, David y Belén reciben un aviso (cada mañana, solo con las nuevas). En Cobrar, esas notas salen en rojo con la etiqueta vencida y arriba ves cuántas son y cuánto suman.'},
 {n:15,v:'2.70',a:1,t:'Foto diaria del stock',d:'Cada madrugada el sistema guarda cuánto había en Planta, Casa y camioneta. En Stock → Stock al empezar un día eliges la fecha y lo ves. Los días anteriores se reconstruyeron con los movimientos.'},
 {n:14.9,v:'2.69',t:'Deshacer y anular piden doble confirmación',d:'Al deshacer o anular una venta, la app muestra qué vas a deshacer y luego pregunta una segunda vez antes de hacerlo.'},
 {n:14.8,v:'2.68',t:'Cobrar con desglose por mes',d:'Al cobrar, las notas sin pagar salen agrupadas por mes. Cada mes muestra cuántas botellas (pequeñas y de litro), lo vendido y lo que falta por cobrar, y cada nota dice sus botellas.'},
 {n:14.7,v:'2.67',t:'Funciona sin señal',d:'Sin internet puedes ver tu stock, vender y cobrar. Lo que registres queda como pendiente de enviar y se manda solo cuando vuelva la señal. Si pides más botellas de las que te quedan según tu último dato, no te deja guardar la venta. Cargar sigue necesitando internet. Arriba sale una franja con la hora de los datos.'},
 {n:14.6,v:'2.65',t:'La app avisa si no carga',d:'Si el internet está muy lento o se corta, la app ahora lo dice en vez de quedarse en blanco, y trae un botón Recargar la app.'},
 {n:14.5,v:'2.64',t:'Toca para ver la foto',d:'En Gastos, Notas por descartar, Movimientos del cliente e Historial, toca un registro para ver su comprobante. Los que tienen foto muestran una marca Foto. Desde ahí también puedes agregar otra foto.'},
 {n:14.4,v:'2.63',t:'Gastos más rápidos',d:'Al registrar un gasto con factura basta con los últimos 4 números. Si marcas No hay factura, el motivo es opcional.'},
 {n:14.3,v:'2.62',t:'Tus clientes ven el estado de su pedido',d:'En la página de pedidos, el cliente ve ahora Enviado, Recibido, Visto y Confirmado, como en WhatsApp. Aparece Visto con tu nombre y la hora cuando abres Pedidos en la app. Responder el pedido sigue igual. Si el cliente cambia su pedido, vuelve a quedar sin ver.'},
 {n:14.2,v:'2.61',t:'Notas por descartar',d:'En Menú, Clientes, Notas por descartar: las notas de venta a crédito ya pagadas por completo, con quién vendió y quién cobró. Belén marca cada una como rota, devuelta al cliente o no encontrada. Administradores y socios las ven.'},
 {n:14.1,v:'2.60',t:'Que los avisos suenen siempre',d:'En Menú, Avisos, el botón Que suenen siempre te guía paso a paso (Android o iPhone) para poner los avisos en prioridad alta, con sonido y como excepción de No molestar.'},
 {n:14,v:'2.59',t:'Avisos con un botón',d:'Si el teléfono no tiene los avisos activados, en Hoy sale un recuadro con un botón: Activar avisos. Así pedidos, bloqueos y recordatorios llegan con la app cerrada. El efectivo ahora se entrega cada martes.'},
 {n:13.9,v:'2.58',t:'Registro por tipo',d:'En Registro, Por día, ahora puedes filtrar por Ventas, Cobros, Cargas, Producción, Dinero o Ajustes, con el número de cada uno.'},
 {n:13.7,v:'2.57',t:'El pase ahora puede ser de varias ventas',d:'Al dar un pase (Acciones, Dar pase) eliges cuántas ventas puede registrar la persona hoy. El sistema también impide ya que cualquier lugar o carro quede en negativo.'},
 {n:13.5,v:'2.56',t:'Al cerrar el día, cuentas el lugar al que vuelve el producto',d:'Si el producto del carro vuelve a Casa, cuentas todo lo que hay en Casa. Si vuelve a Planta, cuentas Planta. Solo uno de los dos, el que elijas.'},
 {n:13,v:'2.54',t:'Avisos que no se pueden ignorar, pase de una venta y Casa cada día',d:'Los avisos importantes salen en pantalla completa, con sonido y vibración, y quedan registrados con la hora cuando se toca «Entendido». Si alguien se bloquea y necesita vender de urgencia, el otro administrador puede darle un pase para una sola venta (Acciones, Dar pase). Y al cerrar el día, cada administrador cuenta también todo lo que hay en Casa.'},
 {n:12.9,v:'2.53',t:'El efectivo también se cierra cada día',d:'Lo que se cobra hoy se entrega hoy. Si al día siguiente queda efectivo de días anteriores sin entregar, no se puede vender ni cargar hasta entregarlo (la base de cambio no cuenta). Al cerrar el día, la app te recuerda entregar. Entregar y que la otra persona lo confirme sigue igual que siempre.'},
 {n:12.7,v:'2.52',t:'El carro solo vende lo que se cargó',d:'Desde hoy no se puede vender ni dar muestras desde el carro más botellas de las que tiene anotadas. Si salió producto, anota primero la carga en Cargar. Así el stock nunca queda en negativo y Planta y Casa dejan de quedar inflados. Si la venta sale de Planta o de Casa, se elige en "Sale de".'},
 {n:12.5,v:'2.51',t:'Cerrar el día, cada día',d:'Al terminar el día, cada persona cierra el suyo en Acciones, Cerrar el día: cuenta lo que quedó en el carro, elige si vuelve a Casa o a Planta y cuenta el efectivo que tiene. Son dos minutos y así todo queda anotado el mismo día, cuando todavía se recuerda. Mientras un día esté sin cerrar no se puede vender ni cargar, igual para todos. También hay una segunda firma en los ajustes de inventario, y la app avisa si se produjo y no se anotó la carga al carro.'},
 {n:12,v:'2.50',t:'Nuevo: conteo semanal de Planta y Casa',d:'Para cuidar el trabajo de todos y que el sistema siempre diga lo que de verdad hay, desde ahora Planta y Casa se cuentan una vez por semana, el día antes de producir. Lo hacen David y Belén, cada uno por su lado, y toma unos minutos. La app lo recuerda desde la mañana de ese día. Si a las 2:00 p. m. todavía no se contó, se pausan las ventas y la carga del carro hasta terminar, igual para los dos. Los cobros y los pedidos de clientes nunca se pausan. Así, si algún día algo no cuadra, se encuentra rápido y sin buscar culpables.'},
 {n:11.8,v:'2.48',t:'Corregir el vuelto',d:'Si te equivocaste en un vuelto (el valor, si fue en efectivo o por transferencia, o de qué cuenta salió), ahora lo corriges sin anular: abres la venta o el cobro desde Editar y cambias solo el vuelto. Lo cobrado no cambia. Solo administradores.',a:1},
 {n:11.5,v:'2.47',t:'Vuelto también al vender',d:'Si el cliente paga en efectivo con más billete del que costaba, en Vender escribes cuánto te dio y eliges si das el vuelto en efectivo o por transferencia (y de qué cuenta sale), igual que en Cobrar. Una venta con vuelto no se edita: si te equivocas, se anula y se vuelve a registrar.'},
 {n:11,v:'2.46',t:'Pedidos vencidos ya no traban al cliente',d:'Si un pedido ya pasó de fecha y no se entregó, el cliente puede hacer uno nuevo desde su página (el viejo se cancela solo). En Pedidos, ese pedido sale marcado como vencido para que lo canceles o reprogrames.',a:1},
 {n:10.5,v:'2.42',t:'Pedidos sin responder no se olvidan',d:'Si un cliente hizo un pedido y nadie lo ha respondido, al abrir la app (o al tocar el aviso) sale el cartel con alarma. Si lo silencias, vuelve a sonar a los 10 minutos hasta que lo atiendan.'},
 {n:9.5,v:'2.38',t:'Pedidos con prioridad',d:'Solo los pedidos suenan fuerte, vibran largo y se quedan en pantalla. Lo demás (ventas, cobros, cambios de Belén) llega como un aviso normal, suave y corto.'},
 {n:9,v:'2.37',t:'Los pedidos ya no se pasan por alto',d:'Cuando llega un pedido, el aviso vibra fuerte y se queda en la pantalla hasta que lo toques. Con la app abierta suena una alarma y sale un cartel grande. Pruébalo en Menú → Avisos → Probar alarma.'},
 {n:8.1,v:'2.36',t:'Transferencias solo a Caja chica o Caja grande',d:'Al vender o cobrar por transferencia solo puedes elegir Caja chica o Caja grande. El vuelto por transferencia puede salir de Caja chica, Caja grande o Ahorros.'},
 {n:7,v:'2.32',t:'Ayuda y novedades',d:'Ahora hay un botón ? en toda la app. Ahí encuentras guías paso a paso, distintas según lo que puedes hacer tú, y las novedades de cada versión.',g:'cobrar'},
 {n:7.1,v:'2.32',a:1,t:'Permisos por persona',d:'En Menú → Personas decides qué puede hacer cada vendedor: vender, cobrar, cargar la camioneta, producir, crear clientes, ver el dinero, ver Datos, editar. También cuánto tiempo tiene para deshacer.'},
 {n:6,v:'2.31',t:'Vuelto en los cobros',d:'Si te dan más de lo que deben (por ejemplo $20 por una deuda de $13), la app te pregunta cómo das el vuelto: en efectivo o por transferencia, y de qué cuenta sale.',g:'cobrar'},
 {n:5,v:'2.29',t:'Muestras y regalos sin cliente',d:'En Vender → Muestra o Regalo ya puedes seguir sin cliente registrado, con un nombre suelto si quieres, o elegir un cliente.',g:'regalo'},
 {n:4,v:'2.28',a:1,t:'Editar en lugar de anular',d:'En Registro (por día o en tablas), toca un movimiento y elige Editar. Queda marcado como “Editado” y “Ver cambios” muestra cómo era antes.',g:'editar'},
 {n:3,v:'2.27',t:'Cobrar más simple',d:'Elige las notas que paga el cliente y el monto se llena solo. Escoges Efectivo, Transferencia o Dividir, y si pagó menos, bajas el monto y lo que falta queda como deuda.',g:'cobrar'},
 {n:2,v:'2.24',t:'Respuesta a los pedidos de clientes',d:'Al responder un pedido eliges día, hora y si lo apruebas o rechazas. La app arma el mensaje de WhatsApp y tú lo envías con un toque.'},
 {n:1,v:'2.24',t:'Lotes de producción',d:'Al producir, la app sugiere el siguiente número de lote. Si olvidaste anotar botellas de un lote, puedes sumarlas después.',g:'produccion'}
];
const GUIAS={
 vender:{ok:()=>can('vender'),t:'Vender',i:'bag',d:'Cómo registrar una venta',p:[
  {r:'vender',x:'Vender es la pantalla donde registras una venta. Primero eliges a quién.'},
  {s:'#vq',x:'Escribe el nombre y toca al cliente. Si es nuevo, créalo antes en Clientes.'},
  {x:'Después pones cuántas botellas de 475 y de 1000 ml le vendes. El precio sale solo de su ficha.'},
  {x:'Eliges si pagó todo, una parte o nada, y si fue en efectivo o transferencia. Lo que falte queda como deuda.'},
  {x:'Si te dieron más billete del que costaba (por ejemplo $20 por $13), escribe cuánto te dio en “El cliente te dio” y elige cómo das el vuelto: en efectivo o por transferencia.'},
  {x:'Al final tocas “Registrar venta”. Si te equivocas, en 30 minutos puedes deshacerla desde Hoy.'}]},
 cobrar:{ok:()=>can('cobrar'),t:'Cobrar',i:'card',d:'Cómo cobrar una deuda, con vuelto',p:[
  {r:'cobrar',x:'Cobrar sirve para registrar lo que un cliente te paga de lo que debe.'},
  {s:'#cq',x:'Busca y toca al cliente que te paga.'},
  {x:'Verás sus notas sin cobrar. Toca las que paga: el monto se llena solo.'},
  {x:'Elige Efectivo, Transferencia o Dividir. Si pagó menos, baja el monto: lo que falta sigue como deuda.'},
  {x:'Si te dan más de lo que debe, aparece “Te sobran…”. Ahí eliges si das el vuelto en efectivo o por transferencia, y de qué cuenta sale.'},
  {x:'Toca “Registrar cobro”. El cobro queda por lo que de verdad debía.'}]},
 produccion:{ok:()=>isAdmin(),t:'Registrar producción',i:'leaf',d:'Cómo anotar un lote nuevo',p:[
  {r:'stock',x:'La producción se registra desde Stock (solo administradores).'},
  {s:'[onclick="abrirAccion(\'produccion\')"]',x:'Toca “Producir”.'},
  {x:'La app sugiere el siguiente número de lote. Pon la fecha, las botellas buenas, las rotas y las tapas dañadas.'},
  {x:'Si olvidaste anotar botellas de un lote anterior, dentro del mismo formulario hay un botón para sumarlas a ese lote.'}]},
 regalo:{ok:()=>can('vender'),t:'Muestra o regalo',i:'gift',d:'Entregar sin cobrar, con o sin cliente',p:[
  {r:'vender',pa:{modo:'Regalo'},x:'Un regalo o una muestra se registra en Vender, eligiendo ese modo arriba.'},
  {s:'.seg',x:'Aquí cambias entre Venta, Cambio, Muestra y Regalo.'},
  {s:'#vocn',x:'Si es para alguien que no está registrado, escribe su nombre (opcional) y toca “Seguir sin cliente registrado”.'},
  {x:'O también puedes elegir un cliente registrado más abajo. Luego pones las botellas y de dónde salen.'}]},
 editar:{ok:()=>isAdmin(),t:'Editar o anular',i:'edit',d:'Corregir un movimiento ya registrado',p:[
  {r:'historial',x:'Todo lo que se registra aparece en Registro, ordenado por día.'},
  {s:'.line',x:'Toca un movimiento para ver sus opciones.'},
  {x:'Los administradores pueden Editar: se corrige y queda marcado como “Editado”, con “Ver cambios” para ver el antes y el después.'},
  {x:'Anular es para cuando el movimiento no debió existir. Los vendedores solo pueden deshacer lo suyo, dentro del tiempo que les den.'}]},
 camioneta:{ok:()=>can('camioneta'),t:'Cargar la camioneta',i:'truck',d:'Cargar, devolver, contar y cerrar la ruta',p:[
  {r:'stock',x:'Todo lo de la camioneta se hace desde Stock, en el bloque Acciones.'},
  {s:'[onclick="abrirAccion(\'ruta\')"]',x:'“Cargar” sirve para cargar botellas desde Planta o Casa, o para devolver las que sobraron.'},
  {s:'[onclick="abrirAccion(\'conteo\')"]',x:'“Conteo” es para contar lo que tienes físicamente, sin mirar el sistema. Si no coincide, le llega un aviso al administrador. Hay un conteo semanal obligatorio de Planta y Casa.'},
  {s:'[onclick="abrirAccion(\'perdida\')"]',x:'Si se rompe o se daña una botella, anótala en “Pérdida” para que el stock cuadre.'}]},
 deshacer:{ok:()=>!isAdmin()&&can('vender'),t:'Deshacer un error',i:'back',d:'Qué hacer si te equivocas al registrar',p:[
  {r:'hoy',x:'Si registras algo mal, no pasa nada: puedes deshacerlo tú mismo durante un tiempo corto.'},
  {s:'#undo',x:'Aquí aparece “Lo último que registraste”, con un botón Deshacer. Pasado el tiempo, hay que pedirle a un administrador que lo corrija.'}]},
 datos:{ok:()=>can('datos')&&(isAdmin()||(S.user&&S.user.rol==='Socio')),t:'Registro: por día y tablas',i:'book',d:'Dónde ver todo lo que se registró',p:[
  {r:'historial',x:'Registro muestra cada movimiento por día: ventas, cobros, cajas, producción y más, con la cuenta a donde fue el dinero.'},
  {s:'.seg',x:'Con este interruptor cambias entre “Por día” y “Tablas”.'},
  {r:'datos',x:'En Tablas ves los datos completos, como en la hoja. Sirve para revisar y buscar.'},
  {x:'Lo que se editó lleva la marca “Editado”, y “Ver cambios” muestra cómo era antes y cómo quedó.'}]},
 permisos:{ok:()=>isAdmin(),t:'Personas y permisos',i:'users',d:'Crear personas, reiniciar PIN y decidir qué puede hacer cada una',p:[
  {r:'personas',x:'Aquí ves a todas las personas de la app. Con el botón + creas una nueva, y se le genera un PIN temporal.'},
  {x:'En cada persona puedes reiniciar su PIN si lo olvidó, o desactivarla si ya no trabaja con ustedes.'},
  {s:'details',x:'Toca “Permisos” para abrirlos. Hay perfiles de un toque: de confianza, o externo (sin dinero, producción ni datos).'},
  {x:'Debajo hay un interruptor por cada cosa: apágalo para que esa persona ya no pueda hacerla. El servidor lo hace cumplir.'},
  {x:'Al final eliges cuánto tiempo tiene para deshacer lo que registró. Los cambios se guardan solos.'}]}
};
const guiasVisibles=()=>Object.entries(GUIAS).filter(([k,g])=>!g.ok||g.ok());
let TR=null;
function tourStop(){const t=document.getElementById('tour');if(t)t.remove();TR=null}
async function tourStart(id,i){closeSheet();tourStop();const g=GUIAS[id];if(!g)return;TR={id,i:i||0};await tourStep()}
async function tourStep(){const g=GUIAS[TR.id],p=g.p[TR.i];
 if(p.r&&curRoute()!==p.r){S.params=p.pa||{};location.hash='#/'+p.r;await new Promise(r=>setTimeout(r,650))}
 else if(p.r){S.params=p.pa||{};await render();await new Promise(r=>setTimeout(r,300))}
 let el=null;if(p.s){try{el=document.querySelector(p.s)}catch(_){}}
 if(el)el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,el?250:0));
 let t=document.getElementById('tour');if(t)t.remove();t=document.createElement('div');t.id='tour';t.style.cssText='position:fixed;inset:0;z-index:40;pointer-events:none';
 let box='';if(el){const b=el.getBoundingClientRect();box=`<div style="position:absolute;left:${b.left-6}px;top:${b.top-6}px;width:${b.width+12}px;height:${b.height+12}px;border-radius:16px;box-shadow:0 0 0 9999px rgba(20,6,12,.62),0 0 0 3px var(--oro);transition:all .25s"></div>`}else box='<div style="position:absolute;inset:0;background:rgba(20,6,12,.62)"></div>';
 const top=el&&el.getBoundingClientRect().top>window.innerHeight*.5,n=g.p.length,last=TR.i===n-1;
 t.innerHTML=box+`<div style="pointer-events:auto;position:absolute;left:14px;right:14px;max-width:492px;margin:auto;${top?'top:14px':'bottom:96px'};background:var(--bg2);border-radius:22px;padding:16px;box-shadow:0 18px 40px rgba(0,0,0,.35)" class="col"><div class="row sp"><span class="k">${esc(g.t)} · paso ${TR.i+1} de ${n}</span><a style="font-weight:800;color:var(--mu)" onclick="tourStop()">Salir</a></div><div style="font-size:16px;line-height:1.45">${esc(p.x)}</div><div class="bar">${TR.i>0?'<button class="btn sec" onclick="TR.i--;tourStep()">Atrás</button>':''}<button class="btn w" onclick="${last?'tourStop()':'TR.i++;tourStep()'}">${last?'Listo':'Siguiente'}</button></div></div>`;
 document.body.append(t)}
R.ayuda=async()=>`${head('Ayuda')}<div class="mu">Elige qué quieres aprender. La guía te lleva por la pantalla real y te marca dónde tocar; no guarda nada.</div>
 <div class="col" style="gap:8px">${guiasVisibles().map(([k,g])=>`<a class="item" onclick="tourStart('${k}')"><span class="av s inf">${ico(g.i,22)}</span><div class="f1"><b>${g.t}</b><div class="mu">${g.d}</div></div></a>`).join('')}</div>
 <h3 style="margin-top:8px">Novedades</h3><div class="col" style="gap:8px">${novLista(NOVEDADES.filter(x=>!x.a||isAdmin())).map(novTarjeta).join('')}</div>`;
const novLista=l=>l.slice().sort((a,b)=>b.n-a.n);
const novTarjeta=x=>`<div class="card col"><div class="row sp"><b>${esc(x.t)}</b><span class="mu">v${x.v}</span></div><div class="mu" style="color:var(--tx)">${esc(x.d)}</div>${x.g&&GUIAS[x.g]&&(!GUIAS[x.g].ok||GUIAS[x.g].ok())?`<button class="btn sec sm" onclick="tourStart('${x.g}')">Mostrarme cómo</button>`:''}</div>`;
function novAbrir(forzar){const vis=Number(LS.dmNov||0),l=novLista(NOVEDADES.filter(x=>(!x.a||isAdmin())&&(forzar||x.n>vis)));if(!l.length)return;
 closeSheet();const d=document.createElement('div');d.className='sheet-bg';d.style.cssText='position:fixed;inset:0;background:rgba(20,6,12,.55);z-index:25;display:flex;align-items:flex-end;justify-content:center';
 d.innerHTML=`<div style="background:var(--bg2);width:100%;max-width:520px;max-height:86vh;overflow:auto;border-radius:28px 28px 0 0;padding:18px 16px 24px" class="col"><h2>Novedades</h2><div class="mu">Esto cambió en la app desde la última vez que entraste.</div>${l.slice(0,6).map(novTarjeta).join('')}<button class="btn" id="nvok">Entendido</button></div>`;
 document.body.append(d);d.querySelector('#nvok').onclick=()=>{try{LS.dmNov=String(Math.max(...NOVEDADES.map(x=>x.n)))}catch(_){}d.remove()};d.onclick=e=>{if(e.target===d)d.querySelector('#nvok').click()}}
setTimeout(()=>{if(S.token&&curRoute()!=='login'&&curRoute()!=='pin')novAbrir()},1500);
