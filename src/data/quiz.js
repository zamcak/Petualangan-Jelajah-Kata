// Data karakter
export const characters = [
  { id: 'boy', name: 'Boy', image: '/assets/images/characters/boy.png', color: '#4A90D9' },
  { id: 'girl', name: 'Girl', image: '/assets/images/characters/girl.png', color: '#FF6B9D' }
];


// Data level - BAHASA INDONESIA SPOK
export const levels = [
  { 
    id: 'level1', 
    name: 'Level 1', 
    icon: '⭐', 
    world: 'Kenali SPOK',
    bg: '/assets/images/bg/bggame.png',
    color: '#4CAF50',
    description: 'Kenali Subjek, Predikat, dan Objek dalam kalimat!',
    type: 'multiple-choice',
    questions: [
      { id: 1, soal: "Saya makan nasi. Mana yang merupakan SUBJEK?", gambar: null, jawaban: "Saya", pilihan: ["Saya", "makan", "nasi"], petunjuk: "Subjek adalah orang yang melakukan kegiatan" },
      { id: 2, soal: "Ibu memasak sayur. Mana yang merupakan PREDIKAT?", gambar: null, jawaban: "memasak", pilihan: ["Ibu", "memasak", "sayur"], petunjuk: "Predikat adalah kata kerja/kegiatan" },
      { id: 3, soal: "Kakak membaca buku. Mana yang merupakan OBJEK?", gambar: null, jawaban: "buku", pilihan: ["Kakak", "membaca", "buku"], petunjuk: "Objek adalah sesuatu yang dikenai pekerjaan" },
      { id: 4, soal: "Adik minum susu. Mana yang merupakan SUBJEK?", gambar: null, jawaban: "Adik", pilihan: ["Adik", "minum", "susu"], petunjuk: "Subjek adalah pelaku kegiatan" },
      { id: 5, soal: "Ayah berangkat kerja. Mana yang merupakan PREDIKAT?", gambar: null, jawaban: "berangkat", pilihan: ["Ayah", "berangkat", "kerja"], petunjuk: "Predikat adalah kata kerja" }
    ]
  },
  { 
    id: 'level2', 
    name: 'Level 2', 
    icon: '🌟', 
    world: 'Susun Kalimat',
    bg: '/assets/images/bg/bggame.png',
    color: '#2196F3',
    description: 'Susun kata acak menjadi kalimat yang benar!',
    type: 'multiple-choice',
    questions: [
      { id: 1, soal: "Susunlah kata: makan - Saya - nasi", gambar: null, jawaban: "Saya makan nasi", pilihan: ["Saya makan nasi", "Makan saya nasi", "Nasi saya makan"], petunjuk: "SPOK: Subjek-Predikat-Objek" },
      { id: 2, soal: "Susunlah kata: bola - bermain - Saya", gambar: null, jawaban: "Saya bermain bola", pilihan: ["Bola bermain saya", "Saya bermain bola", "Bermain saya bola"], petunjuk: "SPOK: Subjek-Predikat-Objek" },
      { id: 3, soal: "Susunlah kata: buku - membaca - Kakak", gambar: null, jawaban: "Kakak membaca buku", pilihan: ["Buku membaca Kakak", "Kakak membaca buku", "Membaca kakak buku"], petunjuk: "SPOK: Subjek-Predikat-Objek" },
      { id: 4, soal: "Susunlah kata: sekolah - Budi - ke - pergi", gambar: null, jawaban: "Budi pergi ke sekolah", pilihan: ["Sekolah pergi Budi ke", "Budi pergi ke sekolah", "Ke sekolah pergi Budi"], petunjuk: "SPOK: Subjek-Predikat-Keterangan" },
      { id: 5, soal: "Susunlah kata: Putri - di - belajar - kamar", gambar: null, jawaban: "Putri belajar di kamar", pilihan: ["Putri di belajar kamar", "Putri belajar di kamar", "Belajar putri di kamar"], petunjuk: "SPOK: Subjek-Predikat-Keterangan" }
    ]
  },
  { 
    id: 'level3', 
    name: 'Level 3', 
    icon: '🔥', 
    world: 'Tentukan SPOK',
    bg: '/assets/images/bg/bggame.png',
    color: '#FF9800',
    description: 'Tentukan Subjek, Predikat, Objek, dan Keterangan!',
    type: 'multiple-choice',
    questions: [
    { 
      id: 1, 
      soal: "Ibu memasak nasi di dapur.\n\nPilihlah susunan SPOK yang BENAR dari kalimat di atas!", 
      gambar: null, 
      jawaban: "(S) Ibu (P) memasak (O) nasi (K) di dapur", 
      pilihan: [
        "(P) Ibu (O) memasak (S) nasi (K) di dapur",
        "(O) Ibu (P) memasak (S) nasi (K) di dapur",
        "(S) Ibu (P) memasak (O) nasi (K) di dapur",
        "(K) Ibu (P) memasak (O) nasi (S) di dapur"
      ], 
      petunjuk: "Subjek (S) = pelaku (Ibu), Predikat (P) = kata kerja (memasak), Objek (O) = sasaran (nasi), Keterangan (K) = tempat (di dapur)" 
    },
    { 
      id: 2, 
      soal: "Kakak membaca buku di kamar.\n\nPilihlah susunan SPOK yang BENAR dari kalimat di atas!", 
      gambar: null, 
      jawaban: "(S) Kakak (P) membaca (O) buku (K) di kamar", 
      pilihan: [
        "(P) Kakak (O) membaca (S) buku (K) di kamar",
        "(S) Kakak (P) membaca (O) buku (K) di kamar",
        "(O) Kakak (P) membaca (S) buku (K) di kamar",
        "(K) Kakak (P) membaca (O) buku (S) di kamar"
      ], 
      petunjuk: "Subjek (S) = pelaku (Kakak), Predikat (P) = kata kerja (membaca), Objek (O) = sasaran (buku), Keterangan (K) = tempat (di kamar)" 
    },
    { 
      id: 3, 
      soal: "Ayah mencuci motor di halaman.\n\nPilihlah susunan SPOK yang BENAR dari kalimat di atas!", 
      gambar: null, 
      jawaban: "(S) Ayah (P) mencuci (O) motor (K) di halaman", 
      pilihan: [
        "(P) Ayah (O) mencuci (S) motor (K) di halaman",
        "(O) Ayah (P) mencuci (S) motor (K) di halaman",
        "(S) Ayah (P) mencuci (O) motor (K) di halaman",
        "(K) Ayah (P) mencuci (O) motor (S) di halaman"
      ], 
      petunjuk: "Subjek (S) = pelaku (Ayah), Predikat (P) = kata kerja (mencuci), Objek (O) = sasaran (motor), Keterangan (K) = tempat (di halaman)" 
    },
    { 
      id: 4, 
      soal: "Adik minum susu di pagi hari.\n\nPilihlah susunan SPOK yang BENAR dari kalimat di atas!", 
      gambar: null, 
      jawaban: "(S) Adik (P) minum (O) susu (K) di pagi hari", 
      pilihan: [
        "(S) Adik (P) minum (O) susu (K) di pagi hari",
        "(O) Adik (P) minum (S) susu (K) di pagi hari",
        "(P) Adik (O) minum (S) susu (K) di pagi hari",
        "(K) Adik (P) minum (O) susu (S) di pagi hari"
      ], 
      petunjuk: "Subjek (S) = pelaku (Adik), Predikat (P) = kata kerja (minum), Objek (O) = sasaran (susu), Keterangan (K) = waktu (di pagi hari)" 
    },
    { 
      id: 5, 
      soal: "Nenek memasak ikan di dapur.\n\nPilihlah susunan SPOK yang BENAR dari kalimat di atas!", 
      gambar: null, 
      jawaban: "(S) Nenek (P) memasak (O) ikan (K) di dapur", 
      pilihan: [
        "(O) Nenek (P) memasak (S) ikan (K) di dapur",
        "(P) Nenek (O) memasak (S) ikan (K) di dapur",
        "(S) Nenek (P) memasak (O) ikan (K) di dapur",
        "(K) Nenek (P) memasak (O) ikan (S) di dapur"
      ], 
      petunjuk: "Subjek (S) = pelaku (Nenek), Predikat (P) = kata kerja (memasak), Objek (O) = sasaran (ikan), Keterangan (K) = tempat (di dapur)" 
    }
  ]
  },
  { 
    id: 'level4', 
    name: 'Level 4', 
    icon: '🏆', 
    world: 'Menulis Kalimat',
    bg: '/assets/images/bg/bggame.png',
    color: '#9C27B0',
    description: 'Buat kalimat sederhana berdasarkan gambar!',
    type: 'essay',  // TIPE ESSAY untuk menulis kalimat
    questions: [
      { 
        id: 1, 
        soal: "Buatlah sebuah kalimat yang benar berdasarkan gambar!", 
        gambar: "/assets/images/quiz/orang_makan.png",
        jawaban: "Saya makan nasi",
        petunjuk: "Gambar menunjukkan seseorang sedang makan",
        expectedKeywords: ["makan", "nasi"]
      },
      { 
        id: 2, 
        soal: "Buatlah sebuah kalimat yang benar berdasarkan gambar!", 
        gambar: "/assets/images/quiz/anak_bermain_bola.png",
        jawaban: "Saya bermain bola",
        petunjuk: "Gambar menunjukkan anak sedang bermain bola",
        expectedKeywords: ["bermain", "bola"]
      },
      { 
        id: 3, 
        soal: "Buatlah sebuah kalimat yang benar berdasarkan gambar!", 
        gambar: "/assets/images/quiz/ibu_memasak.png",
        jawaban: "Ibu memasak sayur",
        petunjuk: "Gambar menunjukkan ibu sedang memasak",
        expectedKeywords: ["ibu", "memasak"]
      },
      { 
        id: 4, 
        soal: "Buatlah sebuah kalimat yang benar berdasarkan gambar!", 
        gambar: "/assets/images/quiz/ayah_membaca.png",
        jawaban: "Ayah minum kopi",
        petunjuk: "Gambar menunjukkan ayah sedang minum kopi",
        expectedKeywords: ["ayah", "minum", "kopi"]
      },
      { 
        id: 5, 
        soal: "Buatlah sebuah kalimat yang benar berdasarkan gambar!", 
        gambar: "/assets/images/quiz/adik_minum_susu.png",
        jawaban: "Adik minum susu",
        petunjuk: "Gambar menunjukkan adik sedang minum susu",
        expectedKeywords: ["adik", "minum", "susu"]
      }
    ]
  }
];