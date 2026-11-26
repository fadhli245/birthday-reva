/**
 * EDIT DI SINI:
 * Semua teks, caption foto, cerita, alasan, perjanjian, surat, pesan rahasia,
 * audio, dan video dikumpulkan di satu file ini agar mudah diubah kapan saja.
 */

export const SITE_CONTENT = {
  girl: 'Reva',
  nicknames: ['Sayangku', 'Bbeb'],
  creator: 'Fadhli',
  birthday: '2026-11-27',
  age: 20,
  relationshipStart: '2023-07-01T00:00:00',
  title: 'A Little Universe for Reva',
  subtitle: 'Semesta kecil yang aku buat sendiri, khusus buat kamu yang lagi ulang tahun ke-20.',

  opening: {
    quote: 'Di suatu tempat di semesta ini, ada seseorang yang selalu bikin duniaku terasa lebih indah...',
    badge: '27 November 2026 • Ulang Tahun ke-20',
    headline: 'SELAMAT ULANG TAHUN KE-20, REVA',
    subline: 'Sebuah semesta kecil yang aku buat khusus buat kamu.',
    cta: 'Masuk ke Semesta Kecilmu',
    soundHint: 'Nyalakan suaranya biar terasa lebih spesial, ya.',
  },

  hero: {
    badge: 'Ulang Tahun ke-20 • 27 November 2026',
    titleTop: 'A Little Universe',
    titleBottom: 'untuk Reva',
    cta: 'Lihat Perjalanan Kita',
  },

  journey: {
    eyebrow: 'PERJALANAN KITA • SEJAK 1 JULI 2023',
    title: 'Perjalanan Kita, yang Masih Terus Berjalan',
    subtitle:
      'Kalau dipikir-pikir, ternyata sudah cukup lama kita berjalan bersama. Banyak hal yang sudah kita lewati, dan aku masih mau terus berjalan sama kamu.',
    galleryEyebrow: 'ALBUM KENANGAN KITA',
    galleryTitle: 'Potongan Kenangan Kita',
    galleryHint: 'Ketuk foto untuk melihat lebih besar, atau geser untuk ganti foto.',
  },

  // 9 foto asli milik Reva & Fadhli (letakkan file di public/images/memories/)
  photos: [
    {
      id: 1,
      src: '/images/memories/reva-01.jpg',
      caption: 'Salah satu foto favorit aku.',
      alt: 'Foto berdua Fadhli dan Reva',
      size: 'large',
      tilt: -2,
    },
    {
      id: 2,
      src: '/images/memories/reva-02.jpg',
      caption: 'Momen kecil yang selalu aku ingat.',
      alt: 'Foto lucu di balik layar bersama Reva',
      size: 'small',
      tilt: 2.5,
    },
    {
      id: 3,
      src: '/images/memories/reva-03.jpg',
      caption: 'Kamu selalu punya tempat spesial di hati aku.',
      alt: 'Portrait Reva',
      size: 'medium',
      tilt: -1.5,
    },
    {
      id: 4,
      src: '/images/memories/reva-04.jpg',
      caption: 'Sederhana, tapi berarti.',
      alt: 'Kenangan saat jalan-jalan bersama Reva',
      size: 'medium',
      tilt: 1.8,
    },
    {
      id: 5,
      src: '/images/memories/reva-05.jpg',
      caption: 'Salah satu foto favorit aku.',
      alt: 'Portrait favorit Reva',
      size: 'large',
      tilt: -2.2,
    },
    {
      id: 6,
      src: '/images/memories/reva-06.jpg',
      caption: 'Salah satu kenangan yang nggak mau aku lupain.',
      alt: 'Kolase ekspresi lucu Reva',
      size: 'small',
      tilt: 2,
    },
    {
      id: 7,
      src: '/images/memories/reva-07.jpg',
      caption: 'Momen kecil yang selalu aku ingat.',
      alt: 'Foto Reva dengan ekspresi lucu',
      size: 'small',
      tilt: -1.8,
    },
    {
      id: 8,
      src: '/images/memories/reva-08.jpg',
      caption: 'Sederhana, tapi berarti.',
      alt: 'Foto berdua dengan filter lucu',
      size: 'medium',
      tilt: 2.4,
    },
    {
      id: 9,
      src: '/images/memories/reva-09.jpg',
      caption: 'Kamu selalu punya tempat spesial di hati aku.',
      alt: 'Foto Reva dengan filter lucu',
      size: 'small',
      tilt: -2.5,
    },
  ],

  about: {
    eyebrow: 'TENTANG KAMU',
    title: 'Hal-Hal Kecil yang Bikin Kamu Spesial',
    subtitle: 'Hal-hal sederhana tentang kamu yang diam-diam selalu bikin aku bersyukur.',
    stories: [
      {
        title: 'Tulus dan Nggak Pernah Setengah-Setengah',
        text: 'Kamu itu orangnya tulus, dan kalau sudah sayang sama seseorang, kamu nggak pernah setengah-setengah. Kehadiran kamu selalu terasa hangat dan nyata.',
        photo: '/images/memories/reva-05.jpg',
        photoAlt: 'Portrait favorit Reva',
      },
      {
        title: 'Selalu Ada Waktu, Walau Lagi Capek',
        text: 'Walaupun sudah capek dan ngantuk setelah seharian beraktivitas, kamu tetap menyempatkan waktu buat telepon, nemenin, dan bantu aku.',
        photo: '/images/memories/reva-03.jpg',
        photoAlt: 'Portrait Reva',
      },
      {
        title: 'Peka, Jujur, dan Nggak Mau Masalah Menggantung',
        text: 'Kamu cukup peka sama kata-kata, yang bikin aku selalu belajar menjaga ucapan. Kamu juga nggak pernah suka kalau ada masalah yang belum selesai sampai kita tertidur.',
        photo: '/images/memories/reva-09.jpg',
        photoAlt: 'Foto Reva tersenyum manis',
      },
      {
        title: 'Bangga Sama Kita & Serius Menatap Masa Depan',
        text: 'Kamu nggak pernah malu nunjukin rasa bangga kamu terhadap aku di depan teman-teman kamu, dan kamu serius menjalani hubungan ini buat sama-sama berjuang menuju masa depan yang lebih baik.',
        photo: '/images/memories/reva-01.jpg',
        photoAlt: 'Foto berdua Fadhli dan Reva',
      },
    ],
  },

  movie: {
    eyebrow: 'FILM KENANGAN KITA',
    title: 'Sedikit cerita tentang kita',
    subtitle: 'Beberapa momen mungkin sederhana, tapi semuanya punya cerita yang berarti buat aku.',
    src: '/videos/our-memories.mp4',
    poster: '/images/memories/reva-01.jpg',
    missingHint: 'Video belum ditemukan di /videos/our-memories.mp4. Taruh file MP4 kamu di folder public/videos/our-memories.mp4 untuk mengaktifkannya.',
  },

  agreement: {
    eyebrow: 'PERJANJIAN KECIL KITA',
    title: 'Perjanjian Kecil Kita',
    subtitle: 'Perjanjian Hubungan Reva & Fadli',
    hint: 'Ketuk tiap poin buat tanda setuju, ya.',
    clauses: [
      {
        num: '01',
        text: 'Kalau lagi ngambek, wajib dibujuk maksimal 30 menit. Nggak boleh lama-lama, ya!',
      },
      {
        num: '02',
        text: 'Nggak boleh kirim foto sekali lihat. Aku mau fotonya bisa dilihat berkali-kali.',
      },
      {
        num: '03',
        text: 'Wajib saling panggil sayang supaya nggak ada salah paham.',
      },
      {
        num: '04',
        text: 'Kalau ada masalah, jangan dibawa tidur sebelum semuanya selesai dibicarakan.',
      },
    ],
    footerNote: 'Dibuat dengan cinta, sabar, dan janji buat terus saling mengerti.',
    signature: 'Reva ❤️ Fadli',
  },

  reasons: {
    eyebrow: 'BUKA SATU PER SATU',
    title: 'Beberapa Alasan Kenapa Aku Sayang Kamu',
    subtitle: 'Sebenernya masih banyak, tapi beberapa hal ini adalah alasan yang selalu bikin aku bersyukur punya kamu.',
    items: [
      'Aku sayang kamu karena kamu selalu tulus dalam menyayangi aku, dan kamu nggak pernah setengah-setengah.',
      'Aku sayang kamu karena sesibuk dan secapek apa pun kamu, kamu masih berusaha meluangkan waktu buat telepon dan nemenin aku.',
      'Aku sayang kamu karena kamu selalu berusaha membantu aku, bahkan ketika kamu sendiri sebenarnya lagi capek.',
      'Aku sayang kamu karena kamu nggak suka membiarkan masalah kita menggantung. Kamu selalu ingin semuanya diselesaikan sebelum kita tidur.',
      'Aku sayang kamu karena kamu nggak pernah malu menunjukkan kalau kamu bangga sama aku, bahkan di depan teman-teman kamu.',
      'Aku sayang kamu karena kamu serius menjalani hubungan ini dan mau sama-sama berjuang buat masa depan kita.',
      'Aku sayang kamu karena kamu selalu punya cara tersendiri yang bikin aku merasa dihargai dan disayang.',
      ...Array.from({ length: 13 }, () => ''),
    ],
  },

  letter: {
    eyebrow: 'DARI HATI AKU BUAT KAMU',
    title: 'Surat Kecil dari Aku',
    subtitle: 'Ketuk tombol di bawah ini buat buka amplop suratnya.',
    openButton: 'Buka Surat',
    body: `Sayangku Reva,

Selamat ulang tahun yang ke-20, yaa.

Nggak terasa sekarang kamu sudah bertambah umur lagi. Aku cuma mau bilang kalau aku bersyukur banget bisa kenal dan punya kamu di hidup aku.

Makasih yaa sudah selalu tulus sama aku. Makasih karena di tengah kesibukan kamu, bahkan ketika kamu capek dan ngantuk, kamu masih mau meluangkan waktu buat telepon, nemenin, dan bantu aku.

Aku tahu kamu itu orangnya sensitif sama kata-kata. Aku juga tahu terkadang kita punya perbedaan pendapat dan ada hal-hal kecil yang bikin kita ngambek. Tapi aku senang karena kita selalu berusaha buat menyelesaikan semuanya dan nggak membiarkan masalah kita berlarut-larut.

Aku juga senang karena kamu nggak pernah malu menunjukkan kalau kamu bangga sama aku. Hal sederhana seperti itu mungkin kelihatannya biasa, tapi buat aku berarti banget.

Aku nggak mau hubungan kita cuma sampai di sini. Aku mau kita terus belajar, saling memahami, saling menguatkan, dan sama-sama berjuang buat masa depan yang kita inginkan.

Di umur kamu yang ke-20 ini, aku berharap semua hal baik selalu datang ke hidup kamu. Semoga kamu selalu sehat, bahagia, dimudahkan semua urusannya, dilancarkan rezekinya, dan semua impian kamu satu per satu bisa tercapai.

Kalau suatu saat kamu lagi capek, sedih, atau merasa semuanya berat, jangan lupa kalau ada aku yang selalu mau dengerin kamu.

Maaf kalau selama ini aku masih punya banyak kekurangan. Aku juga masih belajar buat jadi seseorang yang lebih baik buat kamu.

Sekali lagi, selamat ulang tahun, sayangku.

Terima kasih sudah hadir di hidup aku.

Aku sayang kamu, Reva.

Dari aku,
Fadhli ❤️`,
  },

  secret: {
    eyebrow: 'Ada satu pertanyaan kecil yang cuma kamu yang tahu...',
    title: 'Pesan Rahasia',
    question: 'Apa nama perjanjian hubungan kita?',
    validAnswers: ['reva & fadli', 'reva dan fadli', 'reva and fadli', 'reva fadli', 'reva&fadli', 'reva & fadhli'],
    successLead: 'Hehe, ternyata kamu masih ingat. Ada satu pesan lagi yang memang cuma buat kamu...',
    hiddenMessage:
      'Terima kasih sudah bertahan, sabar, dan tumbuh sejauh ini bareng aku. Apa pun yang kita hadapi nanti, aku selalu bangga punya kamu di samping aku, Sayangku. ❤️',
    hints: [
      'Hehe belum pas, Sayang. Coba ingat lagi nama perjanjian yang ada tanda tangannya itu loh~',
      'Petunjuk kecil: dua nama kita digabung pakai "&" 😉',
      'Namanya ada di bagian "Perjanjian Kecil Kita" di atas, coba intip sebentar~',
    ],
  },

  finale: {
    eyebrow: 'KEJUTAN ULANG TAHUN KE-20',
    title: 'Satu Kejutan Terakhir Buat Kamu...',
    buttonLabel: 'Buat Satu Permintaan',
    headline: 'SELAMAT ULANG TAHUN KE-20, SAYANGKUU!',
    wish: 'Semoga semua hal yang kamu impikan bisa tercapai. Semoga kamu selalu bahagia, selalu dikelilingi orang-orang baik, dan semoga perjalanan kita ke depannya dipenuhi banyak cerita indah.',
    fromLine: 'Dari seseorang yang selalu bersyukur karena punya kamu.',
    signature: 'FADHLI ❤️',
    closingExact: 'I Love You, Bbeb Forever and Always Sayangkuuu..',
  },

  audio: {
    src: '/audio/our-song.mp3',
    title: 'Lagu Favorit Kita',
    subtitle: 'Sebuah lagu untuk Reva & Fadli',
  },
};
