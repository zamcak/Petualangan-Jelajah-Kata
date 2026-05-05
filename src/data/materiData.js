export const materiList = [
  {
    id: 1,
    judul: "Materi",
    gambar: "",
    gambarSoal: "",
    deskripsi: "",
    rumus: "",
    rumusGambar: "",
    contoh: [
      { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">📝</span>
            <h3>Pengertian Kalimat Sederhana</h3>
          </div>
          <div class="grammar-content">
            <div class="ciri-item">
              <div class="ciri-text">
                <p> Kalimat sederhana adalah kalimat yang biasa didengarkan dan digunakan anak dalam berkomunikasi dengan memenuhi kaidah berbahasa yang benar. Kaidah berbahasa yang benar biasanya menggunakan subjek, predikat, objek, dan keterangan. </p>
                <div class="contoh-box"><span class="contoh">"Kalimat sederhana ini juga harus efektif dalam penggunaanya."</span></div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
       { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">📝</span>
            <h3>Pengertian Kalimat Efektif</h3>
          </div>
          <div class="grammar-content">
            <div class="ciri-item">
              <div class="ciri-text">
                <p> Kalimat efektif adalah kalimat yang disusun dengan tepat sehingga mudah dipahami dan tidak menimbulkan salah arti. Kalimat efektif memiliki ciri – ciri :</p>
                <p>
                  <ul style="padding-left:25px">
                    <li><p>Menggunakan huruf kapital/huruf besar di awal kalimat</p></li>
                    <li><p>Tersusun atas subjek-predikat-objek-keterangan</p></li>
                    <li><p>Diakhiri menggunakan tanda baca final yaitu bisa menggunakan tanda tanya (?), tanda seru(!), serta titik(.)</p></li>
                  </ul>
                </p>
                <p>Contoh kalimat tidak efektif : </p>
                <div class="contoh-box"><span class="contoh">Ani pergi ke pasar untuk membeli sayur-sayuran yang akan dimasak oleh ibunya nanti di rumah.</span></div>
                <p>Contoh kalimat efektif :</p>
                <div class="contoh-box"><span class="contoh">Ani pergi ke pasar membeli sayur untuk ibunya.</span></div>
                <div class="contoh-box"><span class="contoh">Mengapa Ibu memasak nasi goreng sore ini?</span></div>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },

       { 
        text: `<div class="grammar-card">
          <div class="grammar-header">
            <span class="grammar-icon">📝</span>
            <h3>Penjelasan SPOK</h3>
          </div>
          <div class="grammar-content">
            <div class="ciri-item">
              <div class="ciri-text">
                <p> Subjek sebagai siapa yaitu orang atau sesuatu yang melakukan kegiatan. </p>
                <p>Contoh : </p>
                <p>
                  <ul style="padding-left:25px" class="contoh-box">
                    <li><p>Saya</p></li>
                    <li><p>Ibu</p></li>
                    <li><p>Ayah</p></li>
                  </ul>
                </p>
              </div>
            </div>
            <div class="ciri-item">
              <div class="ciri-text">
                <p>Predikat sebagai kata kerja atau kegiatan yang sedang dilakukan. </p>
                <p>Contoh : </p>
                <p>
                  <ul style="padding-left:25px" class="contoh-box">
                    <li><p>Saya <b>Makan</b></p></li>
                    <li><p>Ibu <b>Memasak</b></p></li>
                    <li><p>Ayah <b>Mencuci</b></p></li>
                  </ul>
                </p>
              </div>
            </div>
            <div class="ciri-item">
             <div class="ciri-text">
                <p> Objek sebagai sesuatu yang dikenai pekerjaan. </p>
                <p>Contoh : </p>
                <p>
                  <ul style="padding-left:25px" class="contoh-box">
                    <li><p>Saya makan <b>nasi</b> </p></li>
                    <li><p>Ibu memasak <b>sayur </b> </p></li>
                    <li><p>Ayah mencuci <b>motor</b> </p></li>
                  </ul>
                </p>
              </div>
            </div>
            
            <div class="ciri-item">
             <div class="ciri-text">
                <p> Keterangan sebagai tambahan informasi seperti menjelaskan tempat, waktu, atau cara. </p>
                <p>Contoh : </p>
                <p>
                  <ul style="padding-left:25px" class="contoh-box">
                    <li><p>Saya makan nasi <b>di piring</b> </p></li>
                    <li><p>Ibu memasak sayur <b>di dapur </b> </p></li>
                    <li><p>Ayah mencuci motor saa <b>siang hari</b> </p></li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
        </div>`,
        gambar: "" 
      },
     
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