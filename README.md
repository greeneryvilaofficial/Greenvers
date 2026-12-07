# Greenvers: Website Greenery Villa Lembang

Situs statis (GitHub Pages) untuk Greenery Villa: Villa Palem, Saffron, dan Areca.
Live: https://greeneryvilaofficial.github.io/Greenvers/

Proyek ini juga dibuat karena banyak penawaran booking villa palsu yang mengatasnamakan Greenery Villa. Karena itu situs punya dua alat: cek keaslian untuk calon tamu, dan cek tamu untuk pengelola.

## Sistem desain (rasio emas φ = 1,618)
- **Warna:** 61,8% hijau hutan (latar), 23,6% hijau permukaan (kartu), 14,6% emas champagne (aksen: #C9A96E, terang #F5D49A, tua #C08840). Pemilih suasana (Hutan/Pagi/Senja/Malam) mengganti seluruh palet.
- **Tata letak:** hero memakai kolom 1,618 : 1 (kartu villa sengaja dibuat sama besar); jarak antar-bagian memakai deret Fibonacci (8, 13, 21, 34, 55, 89, 144 px).
- **Tipografi:** judul Fraunces (serif lembut), isi Inter, line-height φ (1,618), ukuran judul fluid mengikuti lebar layar.
- **Ornamen:** spiral emas pelan berputar di latar hero, garis emas tipis pemisah bagian.

## Struktur repo
```
Greenvers/
├── index.html            <- Situs utama + bagian Cek Keaslian + Cek Tamu
├── data/
│   ├── villa-resmi.json  <- Data resmi villa (domain, WA, IG, harga, kapasitas)
│   └── laporan-palsu.json <- Domain penipuan terverifikasi (diisi pengelola)
├── css/
│   └── enhance.css       <- Tipografi, animasi, suasana (Hutan/Pagi/Senja/Malam)
├── js/
│   ├── enhance.js        <- Interaksi: reveal kata, tilt, magnet
│   ├── checker.js        <- Otak Cek Keaslian (3 cek: domain, harga, kontak)
│   └── cek-tamu.js       <- Cek Tamu untuk pengelola (catatan tamu bermasalah)
├── README.md
├── scripts/validate.py   <- Validasi sebelum deploy (JSON, rujukan file, sitemap, data publik)
├── .github/workflows/deploy.yml <- Validasi + deploy GitHub Pages (satu workflow)
├── robots.txt, sitemap.xml
├── images/               <- Semua foto dan logo (.webp, .jpg, .png)
├── favicon.ico, bird.mp3 <- Tetap di root
└── google8fdb....html    <- Verifikasi Google Search Console
```

## Deploy otomatis
Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`: validasi (sintaks JS, JSON, semua rujukan gambar/file ada, sitemap tidak kosong, folder `data/` hanya berisi data publik), lalu merakit folder `_site` berisi file situs saja (README, `scripts/`, dan `.github/` tidak ikut terbit), memperbarui tanggal sitemap, dan deploy. Pull request hanya divalidasi, tidak dideploy. Di Settings > Pages, sumber harus "GitHub Actions".

## 1. Cek Keaslian Villa (publik)
Ada di bagian "Cek keaslian villa" pada halaman utama. Membandingkan yang diterima calon tamu dengan `data/villa-resmi.json`:
- **Cek domain:** domain bukan resmi tapi namanya mirip Greenery Villa: bahaya, kemungkinan besar palsu.
- **Cek harga per villa:** harga dibandingkan dengan tarif resmi villa yang dipilih (weekday sampai weekend/libur). Di dalam rentang: sesuai. Di bawah tarif: waspada. Di bawah 50% tarif: tidak wajar. Tanpa memilih villa, harga dicocokkan ke semua villa. Tarifnya diambil langsung dari data `VILLAS` di `index.html`, jadi ikut berubah kalau harga di situs diubah.
- **Cek kontak:** nomor WhatsApp atau Instagram beda dari yang resmi: palsu.

`data/villa-resmi.json` berisi data resmi dan **boleh publik**. Perbarui kalau harga, nomor, atau akun berubah.

### Skor, lapor, bagikan
- **Skor 0-100 + alasan:** tiap cek mengurangi skor (domain mirip -60, domain asing -30, harga jauh di bawah -40, kontak beda -55). 80+ AMAN, 50-79 WASPADA, di bawah 50 BAHAYA. Setiap alasan ditampilkan dengan tanda ✅ ⚠️ ❌.
- **Laporkan link palsu:** mengirim laporan ke WhatsApp resmi atau membuka GitHub Issue berisi detail. Pengelola memverifikasi dulu, lalu menambah domainnya ke `data/laporan-palsu.json` supaya semua pengunjung otomatis diperingatkan. Isi daftar itu hanya domain situs, bukan data pribadi orang.
- **Bagikan hasil:** tombol WhatsApp dan salin pesan. Pesan berisi tautan yang langsung menjalankan cek yang sama.

## 2. Cek Tamu (khusus pengelola)
Buka `https://greeneryvilaofficial.github.io/Greenvers/#cek-tamu`. Tidak ada di menu.
- Cek pemesan lewat nomor WA, email, atau IG terhadap catatan lama; nama mirip hanya ditandai.
- Tanda bahaya: format nomor tidak lazim, email sekali pakai, tamu melebihi kapasitas, nama satu kata.
- Catat kejadian dengan kronologi faktual; unduh dan muat cadangan JSON.

### Aturan pakai Cek Tamu
1. Data tersimpan hanya di browser pengelola (localStorage). **Jangan menaruh daftar nama di repo ini**; GitHub Pages bersifat publik.
2. Unduh cadangan berkala dan simpan di tempat pribadi.
3. Tulis fakta dan simpan bukti (chat, foto, bukti transfer). Hindari opini.
4. Hasil cek adalah bahan pertimbangan; konfirmasi ke orangnya sebelum menolak booking.
5. Bila orang yang tercatat keberatan, tinjau dan hapus catatan yang tidak terbukti.
6. Jangan membagikan daftar ke pihak luar (risiko UU ITE dan UU PDP).
