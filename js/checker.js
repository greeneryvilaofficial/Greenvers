/* Cek Keaslian Villa: membandingkan tawaran yang diterima calon tamu dengan data/villa-resmi.json */
(function(){
var $=function(id){return document.getElementById(id)};
var resmi=null;
function normPhone(p){var d=String(p||'').replace(/\D/g,'');if(!d)return'';if(d.indexOf('62')===0)return d;if(d.charAt(0)==='0')return'62'+d.slice(1);if(d.charAt(0)==='8')return'62'+d;return d}
function normIg(s){return String(s||'').toLowerCase().replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/^@/,'').replace(/[\/?].*$/,'').trim()}
function host(u){u=String(u||'').trim();if(!u)return'';try{if(!/^[a-z]+:\/\//i.test(u))u='https://'+u;return new URL(u).hostname.toLowerCase().replace(/^www\./,'')}catch(e){return''}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rp(n){return'Rp '+Math.round(n).toLocaleString('id-ID')}
function mirip(h){return /gree?ne?ry|greenvers/.test(h)}
function isPhone(k){return /^\+?[\d\s.\-()]+$/.test(k)}

function jalankan(){
  var out=[],level=0;
  function add(l,t){out.push({l:l,t:t});if(l>level)level=l}
  var link=$('ck-link').value,harga=parseInt(String($('ck-harga').value).replace(/\D/g,'')||'0',10),kontak=$('ck-kontak').value.trim(),villaId=$('ck-villa').value;
  if(!link&&!harga&&!kontak){return tampil(1,'Belum ada data',[{l:1,t:'Isi minimal satu: link, harga, atau kontak.'}])}
  if(link){var h=host(link);
    if(!h)add(1,'Link tidak terbaca. Salin ulang link lengkapnya.');
    else if(resmi.domain_resmi.indexOf(h)>-1||(h==='wa.me'&&link.indexOf(resmi.wa_resmi)>-1)||(h==='instagram.com'&&normIg(link)===normIg(resmi.instagram_resmi)))add(0,'Link <b>'+esc(h)+'</b> adalah kanal resmi Greenery Villa.');
    else if(mirip(h))add(2,'Domain <b>'+esc(h)+'</b> memakai nama mirip Greenery Villa tapi <b>bukan domain resmi</b>. Kemungkinan besar palsu.');
    else add(1,'Domain <b>'+esc(h)+'</b> bukan kanal resmi kami. Booking hanya lewat situs resmi, WhatsApp, atau Instagram resmi.');}
  if(harga){var v=resmi.villa.filter(function(x){return x.id===villaId})[0];
    var acuan=v?v.harga_weekday:Math.min.apply(null,resmi.villa.map(function(x){return x.harga_weekday}));
    var nama=v?v.nama:'villa termurah kami';
    var batas=acuan*resmi.batas_harga_curiga_persen/100;
    if(harga<batas)add(2,'Harga '+rp(harga)+' per malam jauh di bawah harga normal '+nama+' ('+rp(acuan)+'). Harga tidak wajar.');
    else if(harga<acuan)add(1,'Harga '+rp(harga)+' di bawah harga normal '+nama+' ('+rp(acuan)+'). Tanyakan alasannya.');
    else add(0,'Harga '+rp(harga)+' wajar untuk '+nama+'.');}
  if(kontak){
    if(isPhone(kontak)){var n=normPhone(kontak);if(n===resmi.wa_resmi)add(0,'Nomor WhatsApp ini adalah nomor resmi.');else add(2,'Nomor <b>'+esc(kontak)+'</b> berbeda dari WhatsApp resmi (0'+resmi.wa_resmi.slice(2)+').')}
    else{var i=normIg(kontak);if(i===normIg(resmi.instagram_resmi))add(0,'Instagram '+esc(resmi.instagram_resmi)+' adalah akun resmi.');else add(2,'Akun Instagram <b>@'+esc(i)+'</b> berbeda dari akun resmi '+esc(resmi.instagram_resmi)+'.')}}
  tampil(level,level===2?'Bahaya: kemungkinan besar palsu':level===1?'Mencurigakan, verifikasi dulu':'Tidak ditemukan tanda penipuan',out);
}
function tampil(level,judul,items){
  var el=$('ck-hasil');el.className='ck-hasil ck-l'+level+' ck-on';
  el.innerHTML='<h3>'+judul+'</h3><ul>'+items.map(function(x){return'<li>'+x.t+'</li>'}).join('')+'</ul>'+
   (level>0&&resmi?'<p class="ck-note">Jangan transfer sebelum dikonfirmasi lewat WhatsApp resmi: <a href="https://wa.me/'+resmi.wa_resmi+'" target="_blank" rel="noopener">0'+resmi.wa_resmi.slice(2)+'</a>.</p>':'');
}
function init(){
  var b=$('ck-btn');if(!b)return;
  fetch('data/villa-resmi.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
    resmi=d;
    $('ck-villa').innerHTML='<option value="">Tidak tahu / semua villa</option>'+d.villa.map(function(v){return'<option value="'+v.id+'">'+esc(v.nama)+'</option>'}).join('');
    b.disabled=false;b.addEventListener('click',jalankan);
  }).catch(function(){tampil(1,'Data resmi belum termuat',[{l:1,t:'Buka lewat situs resmi (bukan file lokal) agar data/villa-resmi.json bisa dibaca.'}])});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
