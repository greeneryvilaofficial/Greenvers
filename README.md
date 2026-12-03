# Greenvers: Website Greenery Villa Lembang

Situs statis (GitHub Pages) untuk Greenery Villa: Villa Palem, Saffron, dan Areca.
Live: https://greeneryvilaofficial.github.io/Greenvers/

Proyek ini juga dibuat karena banyak penawaran booking villa palsu yang mengatasnamakan Greenery Villa. Karena itu situs punya dua alat: cek keaslian untuk calon tamu, dan cek tamu untuk pengelola.

## Struktur repo
```
Greenvers/
├── index.html            <- Situs utama + bagian Cek Keaslian + Cek Tamu
├── data/
│   └── villa-resmi.json  <- Data resmi villa (domain, WA, IG, harga, kapasitas)
├── js/
│   ├── checker.js        <- Otak Cek Keaslian (3 cek: domain, harga, kontak)
│   └── cek-tamu.js       <- Cek Tamu untuk pengelola (catatan tamu bermasalah)
├── README.md
├── .github/workflows/    <- Deploy GitHub Pages
├── robots.txt, sitemap.xml
└── gambar, logo, bird.mp3 <- Aset situs
```

## 1. Cek Keaslian Villa (publik)
Ada di bagian "Cek keaslian villa" pada halaman utama. Membandingkan yang diterima calon tamu dengan `data/villa-resmi.json`:
- **Cek domain:** domain bukan resmi tapi namanya mirip Greenery Villa: bahaya, kemungkinan besar palsu.
- **Cek harga:** di bawah 50% harga normal: harga tidak wajar. Di bawah harga normal: tanyakan alasannya.
- **Cek kontak:** nomor WhatsApp atau Instagram beda dari yang resmi: palsu.

`data/villa-resmi.json` berisi data resmi dan **boleh publik**. Perbarui kalau harga, nomor, atau akun berubah.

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
