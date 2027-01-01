/* Datos compartidos entre las calculadoras.
   Se guardan solo en este navegador (localStorage) cuando la persona cambia algo.
   Las claves son las mismas del enlace «Copiar enlace con mis datos»: hm, hp, ht, hs, hf, ht2, a1…a5, ao, ap, modo, m6, ti, sal… */
const Datos=(()=>{
  const CLAVE='hipotecaRD.datos';
  const leer=()=>{try{const d=JSON.parse(localStorage.getItem(CLAVE));return d&&typeof d==='object'?d:null;}catch(e){return null;}};
  const hayEnlace=()=>location.hash.includes('=');
  let barra=null;
  function pintarBarra(){
    const hay=!!leer();
    if(!barra){
      if(!hay)return;
      barra=document.createElement('div');barra.id='datos-barra';barra.setAttribute('role','status');
      barra.style.cssText='display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin:0 0 1.25rem;font-size:13px;color:var(--mu)';
      const t=document.createElement('span'),b=document.createElement('button');
      t.textContent='Tus datos se guardan en este navegador y se usan en las demás calculadoras.';
      b.type='button';b.textContent='Volver a los valores por defecto';
      b.style.cssText='background:none;border:0;padding:6px 0;font:inherit;color:var(--bl);text-decoration:underline;cursor:pointer';
      b.addEventListener('click',()=>{try{localStorage.removeItem(CLAVE);}catch(e){}location.replace(location.pathname);});
      barra.append(t,b);
      document.querySelector('.hdr').insertAdjacentElement('afterend',barra);
    }
    barra.style.display=hay?'flex':'none';
  }
  /* tomar(): objeto con los campos de la página · poner(q): los aplica y recalcula */
  function conectar({tomar,poner}){
    const guardar=()=>{
      const antes=leer()||{},d=Object.assign({},antes,tomar());
      if(!('m6' in tomar())&&antes.modo!==d.modo)d.m6=d.modo;
      try{localStorage.setItem(CLAVE,JSON.stringify(d));}catch(e){}
      pintarBarra();
    };
    const luego=e=>{if(e.target.closest&&e.target.closest('#datos-barra'))return;setTimeout(guardar,0);};
    document.addEventListener('input',luego,true);
    document.addEventListener('change',luego,true);
    document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.modo-btn,.tasa-btn'))luego(e);},true);
    const cargar=()=>{const d=leer();if(d&&!hayEnlace())poner(new URLSearchParams(d));pintarBarra();};
    window.addEventListener('storage',e=>{if(e.key===CLAVE)cargar();});
    window.addEventListener('pageshow',e=>{if(e.persisted)cargar();});
    cargar();
  }
  return {conectar,hayEnlace};
})();
