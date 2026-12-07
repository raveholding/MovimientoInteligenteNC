/* ===== V29.8 · Movimiento Inteligente: un solo usuario, con cuenta propia (sin nube) =====
   La primera vez que Nahuel abre el sistema crea su cuenta: nombre, correo de Gmail y su PIN (4 a 6 números).
   Se guarda en este equipo (no hay servidor ni Supabase). Como no hay nube que mande correos, el PIN se recupera
   con el correo y un CÓDIGO DE RECUPERACIÓN que se muestra una sola vez al crear la cuenta (y cada vez que se usa). */
(function(){
if(!(window.RAVE_BUILD&&window.RAVE_BUILD.profile==='nc'))return;
const okMail=m=>/^[a-z0-9._%+-]+@gmail\.com$/i.test(String(m||'').trim());
const okPin=p=>/^\d{4,6}$/.test(String(p||''));
const mkCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';try{crypto.getRandomValues(new Uint8Array(10)).forEach(x=>{s+=a[x%a.length];});}catch(e){for(let i=0;i<10;i++)s+=a[Math.floor(Math.random()*a.length)];}return s.slice(0,5)+'-'+s.slice(5);};
const norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const acct=()=>(S&&S.cfg&&S.cfg.ncCuenta)||null;
const box=(h)=>{const L=$('#login');L.hidden=false;L.innerHTML=`<div class="lbox"><div style="text-align:center"><img src="${LOGO_MENU}" alt="Movimiento Inteligente" style="width:120px;border-radius:14px"></div>${h}${typeof vbFooter==='function'?vbFooter(true):''}</div>`;};
const err=m=>{const e=$('#ncerr');if(e)e.textContent=m||'';return false;};
function crear(){box(`<h1 style="text-align:center">Creá tu cuenta</h1>
 <p class="mut sm" style="text-align:center">Sos el único usuario de este sistema. Elegí tu PIN: lo vas a usar cada vez que entres.</p>
 <label for="nc-n">Tu nombre</label><input id="nc-n" autocomplete="name" value="Nahuel Cornu">
 <label for="nc-m">Correo de Gmail</label><input id="nc-m" type="email" autocomplete="email" placeholder="tunombre@gmail.com">
 <label for="nc-p">PIN (4 a 6 números)</label><input id="nc-p" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password">
 <label for="nc-p2">Repetí el PIN</label><input id="nc-p2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password">
 <div class="merr" id="ncerr" role="alert"></div>
 <div class="row" style="margin-top:.8rem"><button class="btn gold sp" data-act="ncCrear">Crear mi cuenta</button></div>
 <p class="sm mut" style="margin-top:.6rem">Los datos quedan guardados en este equipo. Al terminar te damos un código para recuperar el PIN si lo olvidás.</p>`);
 $('#nc-p2').addEventListener('keydown',e=>{if(e.key==='Enter')A.ncCrear();});}
A.ncCrear=()=>{const n=val('nc-n').trim(),m=val('nc-m').trim().toLowerCase(),p=val('nc-p'),p2=val('nc-p2');
 if(n.length<2)return err('Escribí tu nombre.');if(!okMail(m))return err('Ingresá un correo de Gmail válido (termina en @gmail.com).');
 if(!okPin(p))return err('El PIN tiene que tener de 4 a 6 números.');if(p!==p2)return err('Los dos PIN no coinciden.');
 const code=mkCode();S.users=[{id:'u-adm',name:n,role:'admin',pin:p,email:m}];S.cfg=S.cfg||{};S.cfg.ncCuenta={email:m,rec:code,at:Date.now()};
 try{if(S.puestos&&S.puestos[0])S.puestos[0].holders=n;}catch(e){}
 try{audit('CUENTA_CREADA','Cuenta única creada con '+m);}catch(e){}save();mostrarCodigo(code,'¡Cuenta creada!');};
function mostrarCodigo(code,t){box(`<h1 style="text-align:center">${esc(t)}</h1>
 <p class="mut sm" style="text-align:center">Guardá este código de recuperación (sacale una captura o anotalo). Sirve para volver a entrar si olvidás el PIN y <b>no se vuelve a mostrar</b>.</p>
 <div class="card" style="text-align:center;font-size:1.7rem;font-weight:700;letter-spacing:.12em;padding:1rem">${esc(code)}</div>
 <div class="row" style="margin-top:.8rem"><button class="btn gold sp" data-act="ncEntrar">Ya lo guardé · Entrar</button></div>`);}
A.ncEntrar=()=>{const u=S.users[0];if(!u)return;try{_sl.call(window);}catch(e){}const lu=$('#lu'),lp=$('#lp');if(lu&&lp){lu.value=u.id;lp.value=u.pin;A.login();}else{user=u;location.hash='#panel/ginicio';}};
function olvide(){box(`<h1 style="text-align:center">Recuperar mi PIN</h1>
 <p class="mut sm" style="text-align:center">Ingresá tu correo de Gmail y el código de recuperación que te dimos al crear la cuenta.</p>
 <label for="nc-m">Correo de Gmail</label><input id="nc-m" type="email" autocomplete="email">
 <label for="nc-c">Código de recuperación</label><input id="nc-c" autocomplete="off" placeholder="XXXXX-XXXXX">
 <label for="nc-p">PIN nuevo (4 a 6 números)</label><input id="nc-p" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password">
 <div class="merr" id="ncerr" role="alert"></div>
 <div class="row" style="margin-top:.8rem"><button class="btn gold sp" data-act="ncReset">Cambiar mi PIN</button><a class="btn" href="#acceso" data-act="ncVolver">Volver</a></div>`);}
let fails=0;
A.ncReset=()=>{const a=acct();if(!a)return err('No hay cuenta creada.');if(fails>=5)return err('Demasiados intentos. Recargá la página y probá de nuevo.');
 const m=val('nc-m').trim().toLowerCase(),c=norm(val('nc-c')),p=val('nc-p');
 if(m!==a.email||c!==norm(a.rec)){fails++;return err('El correo o el código no coinciden.');}
 if(!okPin(p))return err('El PIN nuevo tiene que tener de 4 a 6 números.');
 const u=S.users[0];if(u)u.pin=p;const code=mkCode();a.rec=code;try{audit('PIN_RECUPERADO','PIN cambiado con el código de recuperación');}catch(e){}save();mostrarCodigo(code,'PIN cambiado');};
A.ncVolver=()=>{showLogin();};
A.ncOlvide=()=>olvide();
const _sl=showLogin;
showLogin=function(){if(!acct()){crear();return;}
 const r=_sl.apply(this,arguments);
 try{const L=$('#login');
  const ps=[...L.querySelectorAll('p')];
  const dem=ps.find(p=>/Usuarios (de prueba|iniciales)|Demo de evaluaci|ADMIN\s*·\s*1234/i.test(p.textContent));if(dem)dem.textContent='Ingresá con tu PIN.';
  const ol=ps.find(p=>/Olvidaste tu PIN/i.test(p.textContent));if(ol)ol.innerHTML='<a href="#acceso" data-act="ncOlvide">Olvidé mi PIN</a>';
  if(S.users.length===1){const s=$('#lu');if(s){s.style.display='none';const lb=L.querySelector('label[for=lu]');if(lb)lb.style.display='none';}}
 }catch(e){}
 return r;};
})();
