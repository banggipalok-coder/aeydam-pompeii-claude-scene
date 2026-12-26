# Pompeii & Vesuvius — stickman 2D di dunia 3D (three.js)

1080x1920, 30 fps, 2340 frame = 78 detik (VO 75,35 dtk + ekor 2,65 dtk untuk spanduk penutup).

## Jalankan
- GitHub Actions: jalankan workflow `render-pompeii` (20 pekerjaan paralel x 117 frame, lalu digabung). Hasil: artifact `pompeii-mp4`.
- Lokal: `npm install`, `export CHROME=/usr/bin/google-chrome`, `node render.mjs frames 0-2339`, `bash gabung.sh`.
- Pratinjau di browser: `python3 -m http.server` dari folder `web/`, atau `node buat-satu-file.mjs` lalu klik dua kali `pompeii-satu-file.html`.
- Still: `VW=540 node render.mjs uji 33,659,800,1112,1662,1990`. Tambah `CEPAT=1` untuk draf. `RESUME=1` melanjutkan render terputus.
- Uji tanpa render: `node periksa.mjs`.

## Suara
- `campuran.wav` = narator + efek suara, langsung dipakai `gabung.sh`. `suara.wav` = narator asli saja.
- `node buat-suara.mjs` membuat ulang `campuran.wav` dan `sfx.wav` (efek saja). Semua efek disintesis di berkas itu, tanpa sampel.
- Volume efek: ubah `BATAS` di baris atas `buat-suara.mjs` (dB terhadap narator, saat bicara / saat jeda).
- Tanpa efek: `SUARA=suara.wav bash gabung.sh`. Tambah musik sendiri: `SUARA=mix.wav bash gabung.sh`.

## Isi `web/`
| Berkas | Isi |
|---|---|
| main.js | merakit scene dan suasana (siang, langit abu, gelap, keemasan) |
| animasi.js | pose, ekspresi, warga, anjing, letusan, abu: semua fungsi waktu VO |
| kamera.js | 36 shot |
| bangunan.js | perakit arsitektur Romawi: toko, kedai, rumah, kuil, pemandian, gapura, kolom, genteng |
| dunia.js | jalan utama, forum, kedai panas, kota dari udara, kebun di kaki gunung |
| letusan.js | Vesuvius (sebelum, sesudah, kini) dan awan letusan volumetrik |
| properti.js | jam matahari, prasasti, hujan batu apung, atap runtuh, rumah persembunyian, irisan 3 m & 6 m, spanduk |
| galian.js | reruntuhan, penggalian, oven roti, grafiti, rongga & plester, ruang cetakan |
| cetakan.js | patung plester: pria menutup wajah, sosok terbaring, anjing berantai |
| karakter.js | hero, warga Romawi (6), wanita Romawi (6), cendekia, arkeolog, anjing (+ tokoh video lama) |
| langit, bahan, tekstur, efek, pasca, util | dasar yang sama seperti video sebelumnya |

## Pustaka & aset
three.js r160 (sudah disertakan), font Anton, dua foto tekstur yang sama dengan video sebelumnya. Tidak ada pustaka, model, atau sampel suara baru.

## Catatan isi
Korban ditampilkan sebagai patung plester polos, tanpa luka atau darah. Tulisan di dinding (LVCIVM AEDILEM OVF, MARCVS FOETET) adalah contoh buatan sendiri bergaya grafiti Pompeii, bukan salinan prasasti tertentu.
