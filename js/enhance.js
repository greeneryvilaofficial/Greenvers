/* Interaksi: reveal kata, kunang-kunang, tilt, magnet, cahaya kursor, suasana Lembang. */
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
  setTimeout(function(){if(window.__gxRgb)window.__gxRgb()},950)}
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

/* Kunang-kunang di hero */
var hero=d.querySelector('.hero');
if(hero&&!rm){
  var mist=d.createElement('div');mist.className='gx-mist';mist.setAttribute('aria-hidden','true');hero.insertBefore(mist,hero.firstChild);
  var c=d.createElement('canvas');c.className='gx-fly';c.setAttribute('aria-hidden','true');hero.insertBefore(c,hero.firstChild);
  var x=c.getContext('2d'),W,H,P=[],mx=-999,my=-999,run=false,dpr=Math.min(devicePixelRatio||1,2),col='126,217,138';
  window.__gxRgb=function(){var h=getComputedStyle(root).getPropertyValue('--accent').trim(),m=/^#([0-9a-f]{6})$/i.exec(h);if(m){var n=parseInt(m[1],16);col=(n>>16)+','+((n>>8)&255)+','+(n&255)}};
  function size(){W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(46,W*H/26000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.7,a:Math.random()*6.28,s:Math.random()*.4+.15,t:Math.random()*6.28})}
  function frame(){if(!run)return;x.clearRect(0,0,W,H);
    P.forEach(function(p){p.a+=(Math.random()-.5)*.08;p.x+=Math.cos(p.a)*p.s;p.y+=Math.sin(p.a)*p.s-.08;
      var dx=p.x-mx,dy=p.y-my,q=dx*dx+dy*dy;if(q<22500){var f=(1-q/22500)*.06;p.x+=dx*f;p.y+=dy*f}
      if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10;
      p.t+=.03;var al=.3+.7*Math.abs(Math.sin(p.t)),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*9);
      g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*9,0,6.28);x.fill()});
    requestAnimationFrame(frame)}
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  hero.addEventListener('pointerleave',function(){mx=my=-999});
  new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame)}else if(!v)run=false}).observe(hero);
  addEventListener('resize',size);size();window.__gxRgb();
}

/* Tilt, magnet, cahaya kursor (perangkat dengan mouse) */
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
  var gl=d.createElement('div');gl.className='gx-glow';gl.setAttribute('aria-hidden','true');d.body.appendChild(gl);
  var gx=0,gy=0,tx=0,ty=0,on=false;
  addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;if(!on){on=true;gl.classList.add('on');gx=tx;gy=ty;loop()}},{passive:true});
  d.addEventListener('pointerleave',function(){gl.classList.remove('on')});
  function loop(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;gl.style.transform='translate3d('+gx+'px,'+gy+'px,0)';requestAnimationFrame(loop)}
}
})();
