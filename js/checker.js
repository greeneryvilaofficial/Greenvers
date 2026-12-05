/* Cek Keaslian Villa: skor 0-100 + alasan, lapor link palsu, bagikan hasil.
   Data: data/villa-resmi.json (resmi) dan data/laporan-palsu.json (domain palsu terverifikasi). */
(function(){
var $=function(id){return document.getElementById(id)};
var resmi=null,palsu=[],last=null;
var PEN={domainAsing:30,domainMirip:60,hargaRendah:15,hargaJauh:40,kontakBeda:55};
function normPhone(p){var d=String(p||'').replace(/\D/g,'');if(!d)return'';if(d.indexOf('62')===0)return d;if(d.charAt(0)==='0')return'62'+d.slice(1);if(d.charAt(0)==='8')return'62'+d;return d}
function normIg(s){return String(s||'').toLowerCase().replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/^@/,'').replace(/[\/?].*$/,'').trim()}
function host(u){u=String(u||'').trim();if(!u)return'';try{if(!/^[a-z]+:\/\//i.test(u))u='https://'+u;return new URL(u).hostname.toLowerCase().replace(/^www\./,'')}catch(e){return''}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rp(n){return'Rp '+Math.round(n).toLocaleString('id-ID')}
function mirip(h){return /gree?ne?ry|greenvers/.test(h)}
function isPhone(k){return /^\+?[\d\s.\-()]+$/.test(k)}
function waResmi(){return'0'+resmi.wa_resmi.slice(2)}
function labelSkor(s){return s>=80?'AMAN':s>=50?'WASPADA':'BAHAYA'}

function jalankan(){
  var link=$('ck-link').value.trim(),harga=parseInt(String($('ck-harga').value).replace(/\D/g,'')||'0',10),kontak=$('ck-kontak').value.trim(),villaId=$('ck-villa').value;
  if(!link&&!harga&&!kontak){return pesan('Isi minimal satu: link, harga, atau kontak.')}
  var items=[],pen=0,n=0,hardFake=false;
  function add(ic,html,plain,p){items.push({ic:ic,html:html,plain:plain});pen+=p||0;n++}
  var h=host(link);
  if(link){
    if(!h)add('⚠️','Link tidak terbaca. Salin ulang link lengkapnya.','Link tidak terbaca.',PEN.domainAsing);
    else if(palsu.some(function(x){return h===x||h.slice(-x.length-1)==='.'+x})){hardFake=true;add('❌','Domain <b>'+esc(h)+'</b> sudah dilaporkan dan diverifikasi sebagai penipuan.','Domain '+h+' sudah terverifikasi sebagai penipuan.',100)}
    else if(resmi.domain_resmi.indexOf(h)>-1||(h==='wa.me'&&link.indexOf(resmi.wa_resmi)>-1)||(h==='instagram.com'&&normIg(link)===normIg(resmi.instagram_resmi)))add('✅','Link <b>'+esc(h)+'</b> adalah kanal resmi.','Link '+h+' adalah kanal resmi.',0);
    else if(mirip(h))add('❌','Domain <b>'+esc(h)+'</b> memakai nama mirip Greenery Villa tapi bukan domain resmi.','Domain '+h+' mirip nama villa tapi bukan domain resmi.',PEN.domainMirip);
    else add('❌','Domain <b>'+esc(h)+'</b> bukan kanal resmi kami.','Domain '+h+' bukan kanal resmi.',PEN.domainAsing)}
  if(harga){var v=resmi.villa.filter(function(x){return x.id===villaId})[0],acuan=v?v.harga_weekday:Math.min.apply(null,resmi.villa.map(function(x){return x.harga_weekday})),nama=v?v.nama:'villa termurah kami',batas=acuan*resmi.batas_harga_curiga_persen/100;
    if(harga<batas)add('❌','Harga '+rp(harga)+' jauh di bawah harga resmi '+nama+' ('+rp(acuan)+').','Harga '+rp(harga)+' jauh di bawah harga resmi '+rp(acuan)+'.',PEN.hargaJauh);
    else if(harga<acuan)add('⚠️','Harga '+rp(harga)+' di bawah harga resmi '+nama+' ('+rp(acuan)+'). Tanyakan alasannya.','Harga '+rp(harga)+' di bawah harga resmi '+rp(acuan)+'.',PEN.hargaRendah);
    else add('✅','Harga '+rp(harga)+' wajar untuk '+nama+'.','Harga '+rp(harga)+' wajar.',0)}
  if(kontak){
    if(isPhone(kontak)){if(normPhone(kontak)===resmi.wa_resmi)add('✅','Nomor WhatsApp sama dengan nomor resmi.','Nomor WA sesuai resmi.',0);else add('❌','Nomor <b>'+esc(kontak)+'</b> berbeda dari WhatsApp resmi ('+waResmi()+').','Nomor '+kontak+' beda dari WA resmi.',PEN.kontakBeda)}
    else{var ig=normIg(kontak);if(ig===normIg(resmi.instagram_resmi))add('✅','Instagram '+esc(resmi.instagram_resmi)+' adalah akun resmi.','IG sesuai resmi.',0);else add('❌','Instagram <b>@'+esc(ig)+'</b> beda dari akun resmi '+esc(resmi.instagram_resmi)+'.','IG @'+ig+' beda dari '+resmi.instagram_resmi+'.',PEN.kontakBeda)}}
  var skor=Math.max(0,100-pen),lab=labelSkor(skor);
  if(items.some(function(i){return i.ic==='❌'})&&skor>=80)skor=79,lab='WASPADA';
  last={link:link,host:h,harga:harga,villa:villaId,kontak:kontak,skor:skor,label:lab,items:items,n:n,hard:hardFake};
  tampil();
}
function pesan(t){var el=$('ck-hasil');el.className='ck-hasil ck-l1 ck-on';el.innerHTML='<p>'+esc(t)+'</p>'}
function shareUrl(){var p=new URLSearchParams();if(last.link)p.set('link',last.link);if(last.harga)p.set('harga',last.harga);if(last.villa)p.set('villa',last.villa);if(last.kontak)p.set('kontak',last.kontak);
  return location.origin+location.pathname+'?'+p.toString()+'#cek-keaslian'}
function shareText(){var ic=last.skor>=80?'✅':last.skor>=50?'⚠️':'🚨',nama=last.host||'penawaran ini';
  return ic+' Hasil cek Greenery Villa: '+nama+' skor '+last.skor+'/100 ('+last.label+').\n'+last.items.map(function(i){return i.ic+' '+i.plain}).join('\n')+
   (last.skor<80?'\n\nJangan transfer sebelum konfirmasi ke WhatsApp resmi '+waResmi()+'.':'')+'\n\nCek sendiri: '+shareUrl()}
function reportText(){return 'Laporan link/penawaran palsu atas nama Greenery Villa\nLink: '+(last.link||'-')+'\nHarga ditawarkan: '+(last.harga?rp(last.harga):'-')+'\nKontak penawar: '+(last.kontak||'-')+'\nSkor cek: '+last.skor+'/100 ('+last.label+')\nAlasan:\n'+last.items.map(function(i){return '- '+i.plain}).join('\n')}
function tampil(){
  var l=last,lv=l.skor>=80?0:l.skor>=50?1:2,el=$('ck-hasil');
  el.className='ck-hasil ck-l'+lv+' ck-on';
  el.innerHTML='<div class="ck-score"><span class="ck-num" id="ck-num">0</span><span class="ck-of">/ 100</span><strong class="ck-lab">'+l.label+'</strong></div>'+
   '<div class="ck-meter" aria-hidden="true"><i id="ck-bar" style="width:0"></i></div>'+
   '<ul class="ck-list">'+l.items.map(function(i){return'<li><span aria-hidden="true">'+i.ic+'</span> '+i.html+'</li>'}).join('')+'</ul>'+
   (l.n<3?'<p class="ck-note">Skor dihitung dari '+l.n+' dari 3 cek. Isi semua kolom untuk hasil lebih akurat.</p>':'')+
   (l.skor<80?'<p class="ck-note">Jangan transfer sebelum konfirmasi lewat WhatsApp resmi: <a href="https://wa.me/'+resmi.wa_resmi+'" target="_blank" rel="noopener">'+waResmi()+'</a>.</p>':'')+
   '<div class="ck-acts"><button type="button" class="ck-act" id="ck-wa">Bagikan ke WhatsApp</button><button type="button" class="ck-act" id="ck-copy">Salin pesan</button>'+
   (l.skor<80?'<button type="button" class="ck-act ck-rep" id="ck-rep">Laporkan link palsu</button>':'')+'</div>'+
   '<div class="ck-acts" id="ck-repbox" hidden><span class="ck-note">Laporan diverifikasi pengelola dulu sebelum domain masuk daftar peringatan.</span><button type="button" class="ck-act" id="ck-rwa">Lapor via WhatsApp</button><button type="button" class="ck-act" id="ck-rgh">Lapor via GitHub</button></div>'+
   '<p class="ck-note" id="ck-msg" role="status"></p>';
  var bar=$('ck-bar'),num=$('ck-num'),t0=null,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm){num.textContent=l.skor;bar.style.width=l.skor+'%'}else{requestAnimationFrame(function(){bar.style.width=l.skor+'%'});
    (function step(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/900);num.textContent=Math.round(l.skor*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(performance.now())}
  $('ck-wa').onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(shareText()),'_blank','noopener')};
  $('ck-copy').onclick=function(){salin(shareText())};
  var r=$('ck-rep');if(r)r.onclick=function(){$('ck-repbox').hidden=false;r.hidden=true};
  var rw=$('ck-rwa');if(rw)rw.onclick=function(){window.open('https://wa.me/'+resmi.wa_resmi+'?text='+encodeURIComponent(reportText()),'_blank','noopener')};
  var rg=$('ck-rgh');if(rg)rg.onclick=function(){window.open('https://github.com/'+resmi.github_repo+'/issues/new?title='+encodeURIComponent('Laporan link palsu: '+(l.host||l.kontak||'tanpa domain'))+'&body='+encodeURIComponent(reportText()),'_blank','noopener')};
}
function salin(t){var m=$('ck-msg');function ok(){m.textContent='Pesan tersalin. Tempel ke WhatsApp atau grup.'}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,function(){m.textContent='Gagal menyalin. Salin manual dari tombol WhatsApp.'});
  else{var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){m.textContent='Gagal menyalin.'}a.remove()}}

function init(){
  var b=$('ck-btn');if(!b)return;
  Promise.all([fetch('data/villa-resmi.json').then(function(r){if(!r.ok)throw 0;return r.json()}),fetch('data/laporan-palsu.json').then(function(r){return r.ok?r.json():{domain_palsu:[]}}).catch(function(){return{domain_palsu:[]}})]).then(function(a){
    resmi=a[0];palsu=(a[1].domain_palsu||[]).map(host);
    $('ck-villa').innerHTML='<option value="">Tidak tahu / semua villa</option>'+resmi.villa.map(function(v){return'<option value="'+v.id+'">'+esc(v.nama)+'</option>'}).join('');
    b.disabled=false;b.addEventListener('click',jalankan);
    var q=new URLSearchParams(location.search);
    if(q.get('link')||q.get('harga')||q.get('kontak')){$('ck-link').value=q.get('link')||'';$('ck-harga').value=q.get('harga')||'';$('ck-kontak').value=q.get('kontak')||'';$('ck-villa').value=q.get('villa')||'';jalankan();$('cek-keaslian').scrollIntoView()}
  }).catch(function(){pesan('Data resmi belum termuat. Buka lewat situs resmi (bukan file lokal) agar data/villa-resmi.json bisa dibaca.')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
