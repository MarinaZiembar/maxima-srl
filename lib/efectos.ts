/**
 * Script mínimo (sin dependencias) que se inserta en el <head>:
 * - marca el documento con data-js (las animaciones solo se aplican si hay JS)
 * - agrega data-scrolled al bajar (el header muestra su línea divisoria)
 * - revela con una transición suave todo lo que tenga [data-revelar] al entrar en pantalla
 * - abre el visor de fotos (<dialog id="visor">) al hacer clic en [data-ampliar]
 */
export const SCRIPT_EFECTOS = `(function(){var d=document.documentElement;
var carr=function(){document.querySelectorAll('[data-carrusel]:not([data-listo])').forEach(function(c){c.setAttribute('data-listo','');
var pista=c.querySelector('[data-carrusel-pista]'),n=pista.children.length,act=c.querySelector('[data-carrusel-actual]'),pts=c.querySelectorAll('[data-carrusel-punto]'),pausa=false,t;
var idx=function(){return pista.clientWidth?Math.round(pista.scrollLeft/pista.clientWidth):0};
var marcar=function(){var i=idx();if(act)act.textContent=i+1;pts.forEach(function(p,k){k===i?p.setAttribute('data-activo',''):p.removeAttribute('data-activo')})};
var ir=function(i){if(pista.clientWidth)pista.scrollTo({left:((i+n)%n)*pista.clientWidth})};
var bp=c.querySelector('[data-carrusel-prev]'),bn=c.querySelector('[data-carrusel-next]');if(bp)bp.addEventListener('click',function(){ir(idx()-1)});if(bn)bn.addEventListener('click',function(){ir(idx()+1)});
pista.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(marcar,80)},{passive:true});
c.addEventListener('mouseenter',function(){pausa=true});c.addEventListener('touchstart',function(){pausa=true},{passive:true});c.addEventListener('touchend',function(){setTimeout(function(){pausa=false},4000)},{passive:true});c.addEventListener('mouseleave',function(){pausa=false});
c.addEventListener('focusin',function(){pausa=true});c.addEventListener('focusout',function(){pausa=false});
marcar();if(n>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){if(!pausa&&!document.hidden&&!document.querySelector('dialog[open]'))ir(idx()+1)},+c.getAttribute('data-intervalo')||6000)})};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',carr):carr();
document.addEventListener('click',function(e){var tb=e.target.closest&&e.target.closest('[data-tabs] [data-tab]');
if(tb){var g=tb.closest('[data-tabs]'),k=tb.getAttribute('data-tab');g.querySelectorAll('[data-tab]').forEach(function(b){b.setAttribute('aria-selected',b===tb?'true':'false')});g.querySelectorAll('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==k});return}
var mn=e.target.closest&&e.target.closest('details[data-menu] nav a');if(mn){mn.closest('details').removeAttribute('open')}
var t=e.target.closest&&e.target.closest('[data-ampliar]');var v=document.getElementById('visor');if(!v)return;
if(t){var i=v.querySelector('img');i.src=t.getAttribute('data-ampliar');i.alt=t.getAttribute('data-alt')||'';v.showModal();return}
if(e.target===v||e.target.closest('[data-cerrar]'))v.close()});
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
d.setAttribute('data-js','');
var s=function(){scrollY>8?d.setAttribute('data-scrolled',''):d.removeAttribute('data-scrolled')};s();addEventListener('scroll',s,{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0.06});
var scan=function(){document.querySelectorAll('[data-revelar]:not([data-obs])').forEach(function(el){el.setAttribute('data-obs','');io.observe(el)})};
var ini=function(){scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ini):ini();
setTimeout(function(){document.querySelectorAll('[data-revelar]').forEach(function(el){el.classList.add('visible')})},4000);})();`;
