/* Aviso amable de "estamos mejorando" (clientes y equipo).
   Se muestra solo en tres casos: estado.json con mantenimiento:true, la página no logra arrancar en 8 s,
   o lo pide el código con mantenimiento(). Reintentar limpia la copia guardada y recarga. */
(function(){
 var aud=(document.currentScript&&document.currentScript.getAttribute('data-aud'))||'equipo',visible=false;
 var T={cliente:['Estamos mejorando Damarla para ti','Lo sentimos, en este momento estamos haciendo mejoras. Tu pedido te espera: vuelve en unos minutos y lo hacemos en menos de un minuto.'],
        equipo:['Estamos actualizando el sistema','Un momento: estamos haciendo mejoras para que todo funcione mejor. Si tienes algo urgente, anótalo aparte y lo registras apenas vuelva.']}[aud==='cliente'?'cliente':'equipo'];
 var css='#mant{position:fixed;inset:0;z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px;color:#fff;background:radial-gradient(120% 90% at 80% 0,#B3173F 0,#6B0F2A 45%,#3A0A19 100%);font-family:Manrope,system-ui,sans-serif}'+
 '#mant img{width:84px;height:84px;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.35);margin-bottom:22px}'+
 '#mant h1{font-family:Fraunces,Georgia,serif;font-size:28px;line-height:1.15;margin:0 0 12px;font-weight:700}'+
 '#mant p{font-size:16px;line-height:1.5;max-width:340px;margin:0 0 26px;color:#F6DCE3}'+
 '#mant button{border:0;border-radius:999px;padding:15px 30px;font:800 16px Manrope,system-ui,sans-serif;background:#fff;color:#7A1130;cursor:pointer}'+
 '#mant small{margin-top:16px;color:#E9B7C4;font-size:13px}';
 function limpiar(){var p=[];try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister()}))}))}catch(e){}
  try{if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}))}catch(e){}
  return Promise.all(p).catch(function(){})}
 function mostrar(msg){if(visible)return;visible=true;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var d=document.createElement('div');d.id='mant';d.setAttribute('role','alert');
  d.innerHTML='<img src="icon-192.png" alt="Damarla"><h1></h1><p></p><button type="button">Reintentar</button><small>Tus datos están seguros 💛</small>';
  d.querySelector('h1').textContent=T[0];d.querySelector('p').textContent=msg||T[1];
  d.querySelector('button').onclick=function(){this.textContent='Actualizando…';this.disabled=true;limpiar().then(function(){location.reload()})};
  document.body.appendChild(d)}
 window.mantenimiento=mostrar;
 function revisar(){try{fetch('estado.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(e){
   if(e&&e.mantenimiento){mostrar(e.mensaje)}else if(visible&&e&&!e.mantenimiento){location.reload()}}).catch(function(){})}catch(e){}}
 window.addEventListener('load',function(){revisar();setInterval(revisar,45000)});
 setTimeout(function(){var a=document.getElementById('app');if(a&&!a.children.length&&!a.textContent.trim())mostrar()},8000);
})();
