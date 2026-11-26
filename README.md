# A Little Universe for Reva

Hadiah ulang tahun ke-20 dari Fadhli untuk Reva. Website ini dibuat dengan React, Vite, Tailwind CSS, Framer Motion, dan Three.js.

## Menjalankan

```sh
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Untuk membuat versi siap deploy, jalankan `npm run build`; hasilnya berada di `dist/`. Jalankan pemeriksaan proyek dengan `npm test`.

## Mengedit konten dan media

- Teks, caption, alasan, surat, dan pesan ada di `src/data/content.js`.
- Foto asli ada di `public/images/memories/reva-01.jpg` sampai `reva-09.jpg`. Galeri memakai seluruh foto dan mempertahankan rasio aslinya.
- Video kenangan ada di `public/videos/our-memories.mp4`.
- Lagu ada di `public/audio/our-song.mp3`. Lagu tidak diputar otomatis; pengunjung mengaktifkannya dari pemutar musik.
- Komponen tiap bagian berada di `src/components/`. Gaya umum dan detail scrapbook berada di `src/index.css`.

## Fitur

Intro sinematik, navigasi desktop dan mobile, kalender hubungan, galeri scrapbook dengan lightbox, cerita, video, empat pasal, 20 kartu alasan (tujuh sudah terisi), surat cinta, kuis pesan rahasia, pemutar musik, kue dengan 20 lilin, dan finale ulang tahun. Lagu mulai diputar setelah tombol masuk ditekan.
