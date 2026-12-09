(function(){
var KEY='ev-cookies',doc=document,box=null;
function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
function loadAnalytics(){
if(window.__evVa)return;window.__evVa=1;
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};
var s=doc.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';doc.head.appendChild(s);}
function style(){
if(doc.getElementById('ev-ck-css'))return;
var c=doc.createElement('style');c.id='ev-ck-css';
c.textContent='#ev-ck{position:fixed;left:clamp(12px,2vw,24px);right:clamp(12px,2vw,24px);bottom:clamp(12px,2vw,24px);z-index:2147483000;max-width:760px;margin:0 auto;box-sizing:border-box;background:#03224C;color:#FFFFFF;border:2px solid #FFFFFF;border-radius:24px;padding:22px 24px;display:flex;flex-direction:column;gap:16px;font:500 14px/1.5 "Hanken Grotesk",Arial,sans-serif;box-shadow:0 10px 0 rgba(0,0,0,.35),0 24px 40px -12px rgba(0,0,0,.45)}'
+'#ev-ck p{margin:0}#ev-ck .t{font:800 13px/1.3 "Hanken Grotesk",Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase}'
+'#ev-ck a{color:#FFFFFF;text-decoration:underline;text-underline-offset:3px}'
+'#ev-ck .r{display:flex;flex-wrap:wrap;gap:12px}'
+'#ev-ck button{min-height:46px;padding:0 26px;border-radius:999px;border:2px solid #FFFFFF;font:700 12px/1.1 "Hanken Grotesk",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}'
+'#ev-ck .a{background:#FFFFFF;color:#03224C}#ev-ck .n{background:transparent;color:#FFFFFF}'
+'@media(max-width:600px){#ev-ck{left:8px;right:8px;bottom:8px;padding:12px 14px;gap:10px;border-width:1.5px;border-radius:16px;font-size:12px;line-height:1.4;box-shadow:0 4px 0 rgba(0,0,0,.35)}#ev-ck .t{display:none}#ev-ck .r{gap:8px}#ev-ck button{min-height:40px;padding:0 18px;font-size:11px;flex:1}}'
+'#ev-ck button:focus-visible,#ev-ck a:focus-visible{outline:3px solid #FFFFFF;outline-offset:3px}';
doc.head.appendChild(c);}
function close(){if(box&&box.parentNode)box.parentNode.removeChild(box);box=null;}
function choose(v){set(v);if(v==='accepted')loadAnalytics();close();}
function open(){
if(box)return;style();
box=doc.createElement('div');box.id='ev-ck';box.setAttribute('role','region');box.setAttribute('aria-label','Cookies et mesure d’audience');
box.innerHTML='<p class="t">Cookies</p>'
+'<p>Ce site ne dépose aucun cookie publicitaire ni de suivi. Avec votre accord, il mesure son audience de façon anonyme (Vercel Web Analytics, sans cookie). Refuser ne change rien à votre navigation. <a href="/mentions-legales#confidentialite">En savoir plus</a></p>'
+'<div class="r"><button type="button" class="n" data-ck="refused">Refuser</button><button type="button" class="a" data-ck="accepted">Accepter</button></div>';
box.addEventListener('click',function(e){var b=e.target.closest('[data-ck]');if(b)choose(b.getAttribute('data-ck'));});
doc.body.appendChild(box);}
window.evCookies={open:open};
doc.addEventListener('click',function(e){var t=e.target.closest('[data-cookies]');if(t){e.preventDefault();open();}});
var v=get();
if(v==='accepted')loadAnalytics();else if(v!=='refused'){if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',open);else open();}
})();
