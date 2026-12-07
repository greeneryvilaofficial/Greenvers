/* Interaksi: reveal kata, tilt, magnet, suasana Lembang. */
(function(){
var d=document,root=d.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var $$=function(s){return Array.prototype.slice.call(d.querySelectorAll(s))};
if(!('IntersectionObserver' in window))return;
root.classList.add('gx-js');

/* Suasana */
var KEY='gv_mood',moods=[['hutan','Hutan'],['pagi','Pagi'],['senja','Senja'],['malam','Malam']];
function setMood(m){if(m==='hutan')root.removeAttribute('data-mood');else root.setAttribute('data-mood',m);
  $$('.gx-mood button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.m===m))});
  var l=d.querySelector('.gx-lbl');if(l)l.textContent='Suasana: '+moods.filter(function(x){return x[0]===m})[0][1];
  try{localStorage.setItem(KEY,m)}catch(e){}
}
var box=d.createElement('div');box.className='gx-mood';box.setAttribute('role','group');box.setAttribute('aria-label','Suasana Lembang');
box.innerHTML='<span class="gx-lbl"></span>'+moods.map(function(x){return'<button type="button" data-m="'+x[0]+'" aria-label="Suasana '+x[1]+'" aria-pressed="false"></button>'}).join('');
box.addEventListener('click',function(e){var b=e.target.closest('button');if(b)setMood(b.dataset.m)});
d.body.appendChild(box);
var saved='hutan';try{saved=localStorage.getItem(KEY)||'hutan'}catch(e){}
setMood(moods.some(function(x){return x[0]===saved})?saved:'hutan');

/* Progress scroll + nav pintar */
var bar=d.createElement('div');bar.className='gx-progress';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);
var nav=d.querySelector('nav'),lastY=scrollY,tick=false;
function onScroll(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;
  var h=root.scrollHeight-innerHeight;bar.style.setProperty('--p',h>0?Math.min(1,scrollY/h):0);
  if(nav){var dy=scrollY-lastY;if(scrollY>320&&dy>6)nav.classList.add('gx-hide');else if(dy<-6||scrollY<200)nav.classList.remove('gx-hide')}
  lastY=scrollY})}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
function split(el){var t=el.textContent.replace(/\s+/g,' ').trim();el.setAttribute('aria-label',t);var w=d.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[],i=0;while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(function(n){var f=d.createDocumentFragment();n.nodeValue.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(p));return}
    var o=d.createElement('span');o.className='gx-w';o.setAttribute('aria-hidden','true');var s=d.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);o.appendChild(s);f.appendChild(o)});n.parentNode.replaceChild(f,n)});
  el.classList.add('gx-split')}
$$('.hero-title,.section-title,.gallery-title,.contact-title,#ck-judul').forEach(function(el){split(el);io.observe(el)});
$$('.hero-sub,.section-eyebrow,.contact-eyebrow,.gallery-sub,.contact-sub,.feature-card,.testimonial-card,.gallery-item,.villa-tab,.rv-form-wrap,.hero-right,.ck-grid').forEach(function(el){
  el.classList.add('gx-r');var i=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',(i%6)*80+'ms');io.observe(el)});

/* Kartu villa: perilaku sentuh seragam (satu kartu terbuka, ketuk luar untuk menutup, bisa lewat keyboard) */
var vc=['vpCard','vsCard','vaCard'].map(function(id){return d.getElementById(id)}).filter(Boolean);
vc.forEach(function(c){c.setAttribute('role','button');c.setAttribute('tabindex','0');c.setAttribute('aria-pressed','false');
  c.addEventListener('click',function(){vc.forEach(function(o){if(o!==c)o.classList.remove('flipped')})});
  c.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();c.click()}});
  new MutationObserver(function(){c.setAttribute('aria-pressed',String(c.classList.contains('flipped')))}).observe(c,{attributes:true,attributeFilter:['class']})});
d.addEventListener('click',function(e){if(!e.target.closest('.villa-flip'))vc.forEach(function(o){o.classList.remove('flipped')})});

/* Spiral emas di hero */
var hero=d.querySelector('.hero');
if(hero){var w=d.createElement('div');w.className='gx-spiral-wrap';w.setAttribute('aria-hidden','true');w.innerHTML='<div class="gx-spiral"></div>';hero.insertBefore(w,hero.firstChild)}

/* Tilt dan magnet (perangkat dengan mouse) */
if(fine&&!rm){
  $$('.feature-card,.testimonial-card').forEach(function(el){
    el.classList.add('gx-tilt');var g=d.createElement('span');g.className='gx-glare';g.setAttribute('aria-hidden','true');el.appendChild(g);
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      el.style.setProperty('--ry',((px-.5)*9)+'deg');el.style.setProperty('--rx',((.5-py)*9)+'deg');el.style.setProperty('--mx',px*100+'%');el.style.setProperty('--my',py*100+'%')});
    el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
  $$('.villa-book-btn,.bk-submit,.rv-submit-btn,.contact-card,#ck-btn').forEach(function(el){
    el.classList.add('gx-mag');
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.16)+'px');el.style.setProperty('--ty',((e.clientY-r.top-r.height/2)*.26)+'px')});
    el.addEventListener('pointerleave',function(){el.style.setProperty('--tx','0px');el.style.setProperty('--ty','0px')})});
}
})();
