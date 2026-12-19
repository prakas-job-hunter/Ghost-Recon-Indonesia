# Garis Senyap · Episode 00

Game taktis 3D single-player yang berlatar Jayakarta Raya, kawasan pelabuhan fiksi di pesisir utara Jakarta. Karakter, organisasi, dan misi adalah fiksi. Situs [Garis Senyap](https://ghost-recon-indonesia.vercel.app/) berjalan di browser desktop dengan WebGL 2.

## Prolog

Masuk dari dermaga selatan. Gunakan celah di kanan atau kiri jalan untuk mendekati pintu bertanda Gudang 07. Cari Ardi di sisi barat gudang. Dekati sampai muncul petunjuk interaksi. Ambil drive di dekat meja timur, lalu periksa gerbong 03 dari sisi barat rel. Di jalan utara, bidik truk jingga yang bergerak. Kembali ke bivak di sebelah barat untuk menerima hadiah. Setelah operasi, pemain bisa menjelajah, membeli optik dan pelindung, atau mengulangi misi.

## Kendali awal

| Tombol | Aksi |
| --- | --- |
| W A S D / Shift | Gerak dan lari |
| Mouse / panah | Pandangan |
| Klik kanan / kiri / tengah | Bidik, tembak, ganti bahu |
| 1 / 2 / 3 atau roda mouse | Senapan, DMR, pistol |
| Ctrl / Z / Spasi | Jongkok, tiarap, lompat |
| E | Interaksi, masuk atau keluar kendaraan, naik atau turun kuda, bantu rekan |
| G / R / F | Medkit, isi ulang, serangan jarak dekat |
| H / Q / X | Perintah Bayu, tandai lawan, drone pengintai |
| V | Penglihatan malam |
| M / I / Esc | Peta, perlengkapan, jeda |
| W S / A D / Spasi / C | Gas dan mundur, belok, rem, kamera kendaraan |

Jika pointer belum terkunci, klik sekali di dalam game. Saat mouse terkunci, Esc melepas pointer. Menu pengaturan menyediakan bahasa, suara radio lokal opsional, subtitle, kualitas, waktu, cuaca, sensitivitas dan pemetaan tombol. Auto menyesuaikan skala render. DLSS dan WebGPU belum diimplementasikan.

## Pengembangan

Gunakan Node.js 22 atau 24 dan npm. Jalankan `npm install`, `npm test`, lalu `npm run build`. Sajikan direktori hasil dengan `python -m http.server 8080 -d public`. Buka [localhost](http://localhost:8080). Membuka HTML secara langsung melalui file system tidak memuat modul ES dengan benar.

- `index.html` memuat antarmuka, ilustrasi WebP, registry lisensi dan modul ES. Bagian utama meliputi aturan misi, model, kendaraan, lingkungan, menu, simulasi dan kontrol.
- `build.mjs` menguji aturan dasar dan menyalin modul Three.js, font, serta lisensi dari npm. Hasil build menyajikan halaman di root dan /play/. Vercel menjalankan perintah build sesuai vercel.json.
- Gerak, AI dan peluru disimulasikan di browser. Tahap prolog, XP, uang, pembelian dan pengaturan disimpan di localStorage. Muat ulang memulihkan tahap dan menempatkan operator di dermaga dengan keadaan dunia baru. Sesi ini tidak mempunyai akun server atau sinkronisasi antarperangkat.

## Pengujian manual

1. Buka menu, ubah bahasa, buka pengaturan lalu uji tombol yang bentrok dan kontrol default.
2. Pastikan peta membedakan lokasi terbuka dan terkunci. Coba pindah ketika dalam kontak dengan musuh.
3. Periksa kamera SUV, motor dan kuda. Uji rem, mundur, bahan bakar, tabrakan dan interaksi keluar.
4. Uji tembakan yang terhalang peti, magasin kosong, dampak ke rekan, medkit dan perubahan cuaca.
5. Selesaikan enam sasaran, beli peningkatan, lalu muat ulang. Ulangi pada Ultra Low dan High untuk membandingkan kinerja.

## Ruang lingkup

Versi 0.1 berfokus pada satu sektor sekitar 112 × 126 meter, satu rekan AI, satu truk sasaran dan empat opsi transportasi. Peta kepulauan adalah orientasi geografis. Episode lanjutan, helikopter, kapal, co-op 1–4 pemain, server otoritatif, undangan daring, rekaman pengisi suara, dan sistem DLC belum tersedia.

## Aset

Model, material dan animasi dibuat secara prosedural. Ilustrasi sampul dibuat dengan AI untuk menu. Audio disintesis memakai Web Audio API dan dialog opsional memanfaatkan suara lokal perangkat. Tidak ada rekaman audio eksternal. Lihat [registri](https://ghost-recon-indonesia.vercel.app/licenses.json) dan [daftar lisensi](https://ghost-recon-indonesia.vercel.app/ASSET_LICENSES.md) untuk atribusi Three.js (MIT), Barlow Condensed dan IBM Plex Mono (OFL 1.1).
