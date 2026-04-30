export const materiList = [
  {
    id: 1,
    judul: "Apa itu menulis",
    gambar: "",
    gambarSoal: "",
    deskripsi: "Menulis adalah menyusun kata menjadi kalimat agar mudah dipahami dan sesuai dengan kaidah bahasa Indonesia.",
    rumus: "",
    rumusGambar: "",
    contoh: [
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">📝</span>
            <h3>Ciri-ciri Kalimat Efektif</h3>
          </div>
          <div class="grammar-content">
            <div class="ciri-item">
              <span class="ciri-icon">1️⃣</span>
              <div class="ciri-text">
                <strong>Menggunakan huruf kapital</strong>
                <p>Huruf pertama di awal kalimat harus menggunakan huruf besar/kapital.</p>
                <div class="contoh-box">Contoh: <span class="contoh">"Saya suka belajar."</span> (huruf S kapital)</div>
              </div>
            </div>
            <div class="ciri-item">
              <span class="ciri-icon">2️⃣</span>
              <div class="ciri-text">
                <strong>Memiliki unsur SPOK</strong>
                <p>Kalimat yang baik minimal memiliki Subjek (S) dan Predikat (P).</p>
                <div class="contoh-box">Contoh: <span class="contoh">"Adik bermain."</span> (S: Adik, P: bermain)</div>
              </div>
            </div>
            <div class="ciri-item">
              <span class="ciri-icon">3️⃣</span>
              <div class="ciri-text">
                <strong>Diakhiri tanda titik (.)</strong>
                <p>Setiap kalimat pernyataan harus diakhiri dengan tanda titik.</p>
                <div class="contoh-box">Contoh: <span class="contoh">"Ibu pergi ke pasar."</span> (diakhiri titik)</div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">👤</span>
            <h3>Subjek (S) - Pelaku Kegiatan</h3>
          </div>
          <div class="grammar-content">
            <p class="grammar-desc">Subjek adalah <strong>siapa</strong> atau <strong>apa</strong> yang melakukan kegiatan dalam kalimat.</p>
            <div class="contoh-list-vertical">
              <div class="contoh-item-vertical">
                <span class="contoh-icon">👤</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">Saya</span>
                  <span class="contoh-kalimat">→ "Saya sedang belajar"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">👩</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">Ibu</span>
                  <span class="contoh-kalimat">→ "Ibu memasak di dapur"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">👨</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">Ayah</span>
                  <span class="contoh-kalimat">→ "Ayah membaca koran"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🐱</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">Kucing</span>
                  <span class="contoh-kalimat">→ "Kucing itu tidur"</span>
                </div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">⚡</span>
            <h3>Predikat (P) - Kegiatan yang Dilakukan</h3>
          </div>
          <div class="grammar-content">
            <p class="grammar-desc">Predikat adalah <strong>kata kerja</strong> atau kegiatan yang sedang dilakukan oleh subjek.</p>
            <div class="contoh-list-vertical">
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🍽️</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">makan</span>
                  <span class="contoh-kalimat">→ "Saya <b>makan</b> nasi"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🍳</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">memasak</span>
                  <span class="contoh-kalimat">→ "Ibu <b>memasak</b> sayur"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🧼</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">mencuci</span>
                  <span class="contoh-kalimat">→ "Ayah <b>mencuci</b> motor"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">📖</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">membaca</span>
                  <span class="contoh-kalimat">→ "Kakak <b>membaca</b> buku"</span>
                </div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">🎯</span>
            <h3>Objek (O) - Sasaran Pekerjaan</h3>
          </div>
          <div class="grammar-content">
            <p class="grammar-desc">Objek adalah <strong>sesuatu yang dikenai pekerjaan</strong> atau yang menjadi sasaran dari predikat.</p>
            <div class="contoh-list-vertical">
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🍚</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">nasi</span>
                  <span class="contoh-kalimat">→ "Saya makan <b>nasi</b>"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🥬</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">sayur</span>
                  <span class="contoh-kalimat">→ "Ibu memasak <b>sayur</b>"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🏍️</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">motor</span>
                  <span class="contoh-kalimat">→ "Ayah mencuci <b>motor</b>"</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">📚</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">buku</span>
                  <span class="contoh-kalimat">→ "Kakak membaca <b>buku</b>"</span>
                </div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">📍</span>
            <h3>Keterangan - Informasi Tambahan</h3>
          </div>
          <div class="grammar-content">
            <p class="grammar-desc">Keterangan memberikan <strong>informasi tambahan</strong> seperti tempat, waktu, atau cara.</p>
            <div class="contoh-list-vertical">
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🍽️</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">di piring</span>
                  <span class="contoh-kalimat">→ "Saya makan nasi <b>di piring</b>" (tempat)</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">🍳</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">di dapur</span>
                  <span class="contoh-kalimat">→ "Ibu memasak sayur <b>di dapur</b>" (tempat)</span>
                </div>
              </div>
              <div class="contoh-item-vertical">
                <span class="contoh-icon">⏰</span>
                <div class="contoh-detail">
                  <span class="contoh-kata">saat siang hari</span>
                  <span class="contoh-kalimat">→ "Ayah mencuci motor <b>saat siang hari</b>" (waktu)</span>
                </div>
              </div>
            </div>
            <div class="kalimat-lengkap-box">
              <div class="kalimat-lengkap-title">✨ Contoh Kalimat Lengkap SPOK ✨</div>
              <div class="kalimat-lengkap">
                <span class="spok-s">Saya</span> 
                <span class="spok-p">makan</span> 
                <span class="spok-o">nasi</span> 
                <span class="spok-k">di piring</span>
              </div>
              <div class="kalimat-lengkap">
                <span class="spok-s">Ibu</span> 
                <span class="spok-p">memasak</span> 
                <span class="spok-o">sayur</span> 
                <span class="spok-k">di dapur</span>
              </div>
              <div class="kalimat-lengkap">
                <span class="spok-s">Ayah</span> 
                <span class="spok-p">mencuci</span> 
                <span class="spok-o">motor</span> 
                <span class="spok-k">saat siang hari</span>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      }
    ],
    latihan: [
      { 
        soal: "Manakah kalimat yang penulisan huruf kapitalnya BENAR?", 
        gambar: "",
        jawaban: 1,
        pilihan: [
          "saya suka belajar.",
          "Saya suka belajar.",
          "Saya Suka belajar.",
          "saya Suka Belajar."
        ]
      },
      { 
        soal: "Manakah kalimat yang memiliki unsur SUBJEK dan PREDIKAT?", 
        gambar: "",
        jawaban: 0,
        pilihan: [
          "Adik bermain bola",
          "Sedang bermain",
          "Di lapangan",
          "Bermain dengan gembira"
        ]
      },
      { 
        soal: "Manakah contoh KETERANGAN dalam kalimat?", 
        gambar: "",
        jawaban: 2,
        pilihan: [
          "Ibu memasak",
          "Sayur",
          "Di dapur",
          "Memasak"
        ]
      },
      { 
        soal: "Dalam kalimat 'Ayah mencuci motor', yang merupakan OBJEK adalah...", 
        gambar: "",
        jawaban: 2,
        pilihan: [
          "Ayah",
          "mencuci",
          "motor",
          "Ayah mencuci"
        ]
      }
    ]
  }
];

export const videoList = [
  {
    id: 1,
    judul: "Perkalian Dasar Kelas 2",
    thumbnail: "https://i3.ytimg.com/vi/duPKiXeK0SQ/hqdefault.jpg",
    url: "https://www.youtube.com/embed/duPKiXeK0SQ",
    durasi: "5:59",
    deskripsi: "Video ini menjelaskan konsep perkalian dasar dalam matematika"
  },

];

export const rangkumanData = {
  penjumlahan: "Penjumlahan: a + b = c",
  pengurangan: "Pengurangan: a - b = c",
  perkalian: "Perkalian: a × b = c",
  pembagian: "Pembagian: a ÷ b = c"
};