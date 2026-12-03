(function(){
var KEY='gv_catatan_tamu_v1';
var $=function(id){return document.getElementById(id)};
var data=[];
try{data=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){data=[]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){$('gt-addMsg').textContent='Browser menolak penyimpanan. Unduh cadangan setelah menambah catatan.'}}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function normPhone(p){var d=String(p||'').replace(/\D/g,'');if(!d)return'';if(d.indexOf('62')===0)return d;if(d.charAt(0)==='0')return'62'+d.slice(1);if(d.charAt(0)==='8')return'62'+d;return d}
function phoneValid(n){return /^628\d{8,11}$/.test(n)}
function normName(s){return String(s||'').toLowerCase().replace(/[^a-z\s]/g,' ').replace(/\s+/g,' ').trim()}
function normIg(s){return String(s||'').toLowerCase().replace(/^@/,'').trim()}
function nameClose(a,b){a=normName(a);b=normName(b);if(!a||!b)return false;if(a===b)return true;var ta=a.split(' '),tb=b.split(' ');if(ta.length<2||tb.length<2)return false;var hit=ta.filter(function(t){return t.length>2&&tb.indexOf(t)>-1}).length;return hit>=2}
var DISPOSABLE=['mailinator.com','tempmail.com','10minutemail.com','guerrillamail.com','yopmail.com','trashmail.com','sharklasers.com'];

function check(){
  var q={name:$('gt-cName').value,phone:normPhone($('gt-cPhone').value),email:$('gt-cEmail').value.trim().toLowerCase(),ig:normIg($('gt-cIg').value)};
  var cap=parseInt($('gt-cVilla').value||'0',10),guests=parseInt($('gt-cGuests').value||'0',10);
  var exact=[],similar=[],flags=[];
  data.forEach(function(r){
    var m=(q.phone&&normPhone(r.phone)===q.phone)||(q.email&&r.email&&r.email.toLowerCase()===q.email)||(q.ig&&r.ig&&normIg(r.ig)===q.ig);
    if(m)exact.push(r);else if(nameClose(q.name,r.name))similar.push(r);
  });
  if(!q.phone&&!q.name&&!q.email&&!q.ig){return render('warn','Belum ada data','<p>Isi minimal nama atau nomor WhatsApp.</p>')}
  if(q.phone&&!phoneValid(q.phone))flags.push('Format nomor WhatsApp tidak lazim untuk nomor seluler Indonesia. Pastikan nomornya aktif.');
  if(q.email){var dom=q.email.split('@')[1]||'';if(DISPOSABLE.indexOf(dom)>-1)flags.push('Email memakai layanan sekali pakai ('+esc(dom)+').')}
  if(cap&&guests&&guests>cap)flags.push('Jumlah tamu ('+guests+') melebihi kapasitas villa yang dipilih ('+cap+').');
  if(q.name&&normName(q.name).split(' ').length<2)flags.push('Nama hanya satu kata. Minta nama lengkap sesuai KTP.');
  var worst=exact.some(function(r){return r.level==='blacklist'})?'bad':(exact.length||similar.length||flags.length)?'warn':'ok';
  var title=worst==='bad'?'Ada catatan: tidak diterima booking':worst==='warn'?'Perlu verifikasi tambahan':'Tidak ada catatan masalah';
  var html='';
  if(exact.length){html+='<p><b>Cocok dengan catatan lama (nomor, email, atau Instagram sama):</b></p>'+exact.map(recHtml).join('')}
  if(similar.length){html+='<p style="margin-top:10px"><b>Nama mirip, tapi kontak berbeda. Belum tentu orang yang sama:</b></p>'+similar.map(recHtml).join('')}
  if(flags.length){html+='<p style="margin-top:10px"><b>Tanda bahaya:</b></p><ul>'+flags.map(function(f){return'<li>'+f+'</li>'}).join('')+'</ul>'}
  if(worst==='ok'){html='<p>Tidak ditemukan catatan dan tidak ada tanda bahaya dari data yang dimasukkan. Tetap terapkan prosedur DP seperti biasa.</p>'}
  if(worst==='warn'&&!exact.length){html+='<p class="note" style="margin-top:10px">Saran: minta foto KTP pemesan dan DP sebelum mengunci tanggal.</p>'}
  render(worst,title,html);
}
function render(kind,title,html){var v=$('gt-verdict');v.className='verdict gt-show v-'+kind;v.innerHTML='<h3>'+title+'</h3>'+html}
function recHtml(r){return'<div class="rec"><b>'+esc(r.name)+'</b><span class="tag '+(r.level==='blacklist'?'bl':'pw')+'">'+(r.level==='blacklist'?'Tidak diterima':'Peringatan')+'</span><br><span class="note">'+esc(r.kat)+' · '+esc(r.date||'tanggal tidak dicatat')+'</span><p style="margin:6px 0 0">'+esc(r.note)+'</p></div>'}

function renderList(){
  $('gt-count').textContent='('+data.length+')';
  if(!data.length){$('gt-list').innerHTML='<p class="gt-empty">Belum ada catatan.</p>';return}
  $('gt-list').innerHTML=data.map(function(r,i){return'<div class="rec"><b>'+esc(r.name)+'</b><span class="tag '+(r.level==='blacklist'?'bl':'pw')+'">'+(r.level==='blacklist'?'Tidak diterima':'Peringatan')+'</span><br><span class="note">'+esc(r.phone)+(r.email?' · '+esc(r.email):'')+(r.ig?' · '+esc(r.ig):'')+'</span><br><span class="note">'+esc(r.kat)+' · '+esc(r.date||'tanggal tidak dicatat')+'</span><p style="margin:6px 0 8px">'+esc(r.note)+'</p><button class="danger" data-del="'+i+'">Hapus catatan</button></div>'}).join('');
}
$('gt-list').addEventListener('click',function(e){var i=e.target.getAttribute&&e.target.getAttribute('data-del');if(i===null||i===undefined)return;if(confirm('Hapus catatan ini? Tindakan ini tidak bisa dibatalkan.')){data.splice(parseInt(i,10),1);save();renderList()}});

$('gt-btnCek').addEventListener('click',check);
$('gt-btnReset').addEventListener('click',function(){['gt-cName','gt-cPhone','gt-cEmail','gt-cIg','gt-cGuests'].forEach(function(id){$(id).value=''});$('gt-cVilla').value='';$('gt-verdict').className='gt-verdict'});
$('gt-btnAdd').addEventListener('click',function(){
  var r={name:$('gt-aName').value.trim(),phone:$('gt-aPhone').value.trim(),email:$('gt-aEmail').value.trim(),ig:$('gt-aIg').value.trim(),kat:$('gt-aKat').value,level:$('gt-aLevel').value,date:$('gt-aDate').value,note:$('gt-aNote').value.trim()};
  if(!r.name||!normPhone(r.phone)){$('gt-addMsg').textContent='Nama dan nomor WhatsApp wajib diisi.';return}
  if(r.note.length<15){$('gt-addMsg').textContent='Tulis kronologi minimal satu kalimat faktual supaya catatan bisa dipertanggungjawabkan.';return}
  r.phone=normPhone(r.phone);data.unshift(r);save();renderList();
  ['gt-aName','gt-aPhone','gt-aEmail','gt-aIg','gt-aNote','gt-aDate'].forEach(function(id){$(id).value=''});
  $('gt-addMsg').textContent='Catatan disimpan.';
});
$('gt-btnExport').addEventListener('click',function(){
  var b=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});var a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download='cadangan-catatan-tamu-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();
});
$('gt-btnImport').addEventListener('click',function(){$('gt-fileIn').click()});
$('gt-fileIn').addEventListener('change',function(){
  var f=this.files[0];if(!f)return;var rd=new FileReader();
  rd.onload=function(){try{var arr=JSON.parse(rd.result);if(!Array.isArray(arr))throw 0;
    var seen={};data.forEach(function(r){seen[normPhone(r.phone)+'|'+r.date+'|'+r.kat]=1});
    arr.forEach(function(r){if(r&&r.name&&r.phone&&!seen[normPhone(r.phone)+'|'+r.date+'|'+r.kat])data.push(r)});
    save();renderList();alert('Cadangan dimuat.')}catch(e){alert('File tidak valid.')}};
  rd.readAsText(f);this.value='';
});
renderList();
var sec=$('cekTamu')||document.getElementById('cekTamu');
function sync(){var on=location.hash==='#cek-tamu';sec.hidden=!on;if(on){sec.scrollIntoView()}}
window.addEventListener('hashchange',sync);
$('gt-close').addEventListener('click',function(){history.replaceState(null,'',location.pathname+location.search);sec.hidden=true;window.scrollTo(0,0)});
sync();
})();
