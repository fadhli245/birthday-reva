# Rencana — A Little Universe for Reva

## Temuan awal
Workspace berisi situs statis HTML, CSS, dan JavaScript, bukan proyek React. Fondasi dan interaksi dasarnya dipertahankan agar tidak menghilangkan bagian yang sudah bekerja. Foto, video, dan MP3 dari lampiran tersedia.

## Stack dan file
- HTML/CSS/JavaScript statis, canvas, HTML5 Audio/Video; deploy langsung tanpa proses build.
- `index.html`: section, navigasi, dialog, dan aksesibilitas.
- `css/styles.css`, `css/media.css`: token, responsif, galeri, movie, dan reduced motion.
- `js/content.js`: satu sumber copy, tanggal, foto, caption, surat, alasan, secret, audio/video.
- `js/main.js`: interaksi, galeri, penghitung, media player, finale.
- `js/calendar.js`, `js/cake.js`: utilitas kalender dan pembuat lilin yang diuji.
- `tests/`: verifikasi kalender dan 20 lilin.

## Design token
Midnight `#0b0820`, nebula `#3a2373`, rose `#ff9ec4`, gold `#ffd9a8`, lilac `#b79cff`, kertas `#fbf6ee`; Cormorant Garamond dan Jost. Layout scrapbook/editorial dengan panjang baris baca singkat dan motion yang menghormati reduced motion.

## Bagian dan urutan kerja
Opening, Journey, galeri, cerita, Movie, Agreement, 20 Reasons, Letter, Secret, musik, Birthday finale. Urutannya: cek fondasi, masukkan media/config, implementasi section dan interaksi, lalu test kalender/lilin, syntax check, serta catat QA browser yang belum tersedia.
