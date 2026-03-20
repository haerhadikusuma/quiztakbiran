// ===== PSYCHOLOGY QUESTIONS (104 SOAL) =====
const questions = [
  {
    q: "apa kepanjangan roko mk?",
    options: [
      "maja kuranten",
      "momok kanjut",
      "mawar kuning",
      "semua benar",
    ],
    answer: 0,
    explanation: "maja kuranten.",
  },
  {
    q: "lapak di bangun berapa hari?",
    options: ["1 bulan", "1 malam", "1 minggu", "semuanya benar"],
    answer: 0,
    explanation: "lapak di bangun dalam 1 bulan.",
  },
  {
    q: "sebelah lapak ada apa,?",
    options: [
      " hotel horison",
      "danus",
      "kandang dino ",
      "semua jawaban sama",
    ],
    answer: 0,
    explanation: "karna di sebelah lapak ada hotel horison .",
  },
  {
    q: "studi kasus! ada seseorang di lapak sejarah main mobile legend 3000 mecth tami masih badak kalimantan siapakah itu?",
    options: [
      "apan ",
      "haer",
      "aldi",
      "fahri",
    ],
    answer: 3,
    explanation:
      "ya jawabannya adalah apan tiguling.",
  },
  {
    q: "Apa ibu kota Indonesia?",
    options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
    answer: 0,
    explanation: "Ibu kota Indonesia adalah Jakarta."
  },
  {
    q: "Negara mana yang memiliki Menara Eiffel?",
    options: ["Italia", "Prancis", "Jerman", "Spanyol"],
    answer: 1,
    explanation: "Menara Eiffel berada di Prancis."
  },
  {
    q: "Apa ibu kota Jepang?",
    options: ["Osaka", "Tokyo", "Kyoto", "Nagoya"],
    answer: 1,
    explanation: "Ibu kota Jepang adalah Tokyo."
  },
  {
    q: "Negara terbesar di dunia berdasarkan luas wilayah?",
    options: ["China", "Amerika Serikat", "Rusia", "Kanada"],
    answer: 2,
    explanation: "Rusia adalah negara terbesar di dunia."
  },
  {
    q: "Apa ibu kota Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    answer: 2,
    explanation: "Ibu kota Australia adalah Canberra."
  },
  {
    q: "Negara yang terkenal dengan piramida adalah?",
    options: ["India", "Mesir", "Meksiko", "Peru"],
    answer: 1,
    explanation: "Piramida terkenal berada di Mesir."
  },
  {
    q: "Apa ibu kota Inggris?",
    options: ["London", "Manchester", "Liverpool", "Birmingham"],
    answer: 0,
    explanation: "Ibu kota Inggris adalah London."
  },
  {
    q: "Negara mana yang memiliki Patung Liberty?",
    options: ["Amerika Serikat", "Kanada", "Brasil", "Argentina"],
    answer: 0,
    explanation: "Patung Liberty berada di Amerika Serikat."
  },
  {
    q: "Apa ibu kota Korea Selatan?",
    options: ["Busan", "Seoul", "Incheon", "Daegu"],
    answer: 1,
    explanation: "Ibu kota Korea Selatan adalah Seoul."
  },
  {
    q: "Negara mana yang terkenal dengan pizza?",
    options: ["Italia", "Prancis", "Jerman", "Spanyol"],
    answer: 0,
    explanation: "Pizza berasal dari Italia."
  },
  {
    q: "Apa ibu kota Thailand?",
    options: ["Phuket", "Bangkok", "Chiang Mai", "Pattaya"],
    answer: 1,
    explanation: "Ibu kota Thailand adalah Bangkok."
  },
  {
    q: "Negara mana yang memiliki Tembok Besar?",
    options: ["Jepang", "China", "Korea", "Vietnam"],
    answer: 1,
    explanation: "Tembok Besar ada di China."
  },
  {
    q: "Apa ibu kota Jerman?",
    options: ["Munich", "Berlin", "Hamburg", "Frankfurt"],
    answer: 1,
    explanation: "Ibu kota Jerman adalah Berlin."
  },
  {
    q: "Negara mana yang terkenal dengan samba?",
    options: ["Spanyol", "Brasil", "Portugal", "Argentina"],
    answer: 1,
    explanation: "Samba berasal dari Brasil."
  },
  {
    q: "Apa ibu kota Kanada?",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: 2,
    explanation: "Ibu kota Kanada adalah Ottawa."
  },
  {
    q: "Negara mana yang terkenal dengan menara Pisa?",
    options: ["Italia", "Prancis", "Spanyol", "Yunani"],
    answer: 0,
    explanation: "Menara Pisa berada di Italia."
  },
  {
    q: "Apa ibu kota Arab Saudi?",
    options: ["Jeddah", "Mekkah", "Riyadh", "Madinah"],
    answer: 2,
    explanation: "Ibu kota Arab Saudi adalah Riyadh."
  },
  {
    q: "Negara mana yang memiliki Gunung Fuji?",
    options: ["China", "Jepang", "Korea", "Thailand"],
    answer: 1,
    explanation: "Gunung Fuji ada di Jepang."
  },
  {
    q: "Apa ibu kota India?",
    options: ["Mumbai", "Delhi", "New Delhi", "Kolkata"],
    answer: 2,
    explanation: "Ibu kota India adalah New Delhi."
  },
  {
    q: "Negara mana yang terkenal dengan tulip?",
    options: ["Belanda", "Belgia", "Swiss", "Austria"],
    answer: 0,
    explanation: "Belanda terkenal dengan bunga tulip."
  },

  {
    q: "Apa itu bulan Ramadan?",
    options: ["Bulan liburan", "Bulan puasa bagi umat Islam", "Bulan panen", "Bulan biasa"],
    answer: 1,
    explanation: "Ramadan adalah bulan puasa bagi umat Islam."
  },
  {
    q: "Puasa Ramadan dimulai dari waktu?",
    options: ["Subuh", "Maghrib", "Dzuhur", "Isya"],
    answer: 0,
    explanation: "Puasa dimulai dari terbit fajar (Subuh)."
  },
  {
    q: "Puasa Ramadan berakhir saat?",
    options: ["Ashar", "Maghrib", "Isya", "Subuh"],
    answer: 1,
    explanation: "Puasa berakhir saat waktu Maghrib."
  },
  {
    q: "Apa nama makan sebelum puasa?",
    options: ["Buka", "Sahur", "Makan siang", "Ngemil"],
    answer: 1,
    explanation: "Sahur adalah makan sebelum puasa."
  },
  {
    q: "Apa nama makan saat berbuka puasa?",
    options: ["Sahur", "Buka puasa", "Sarapan", "Makan malam"],
    answer: 1,
    explanation: "Disebut buka puasa."
  },
  {
    q: "Sholat malam di bulan Ramadan disebut?",
    options: ["Tahajud", "Tarawih", "Dhuha", "Witir"],
    answer: 1,
    explanation: "Sholat khusus Ramadan adalah Tarawih."
  },
  {
    q: "Berapa hari umat Islam berpuasa di bulan Ramadan?",
    options: ["20 hari", "25 hari", "29-30 hari", "40 hari"],
    answer: 2,
    explanation: "Ramadan berlangsung 29 atau 30 hari."
  },
  {
    q: "Apa nama malam yang lebih baik dari 1000 bulan?",
    options: ["Malam Jumat", "Lailatul Qadar", "Malam Minggu", "Malam Takbiran"],
    answer: 1,
    explanation: "Lailatul Qadar adalah malam istimewa di Ramadan."
  },
  {
    q: "Apa yang membatalkan puasa?",
    options: ["Tidur", "Makan dan minum", "Belajar", "Olahraga"],
    answer: 1,
    explanation: "Makan dan minum membatalkan puasa."
  },
  {
    q: "Apa hukum puasa Ramadan bagi umat Islam?",
    options: ["Sunnah", "Wajib", "Makruh", "Haram"],
    answer: 1,
    explanation: "Puasa Ramadan hukumnya wajib."
  },
  {
    q: "Apa nama hari raya setelah Ramadan?",
    options: ["Idul Adha", "Idul Fitri", "Maulid", "Isra Mi'raj"],
    answer: 1,
    explanation: "Hari raya setelah Ramadan adalah Idul Fitri."
  },
  {
    q: "Apa yang dianjurkan saat berbuka?",
    options: ["Langsung makan banyak", "Berdoa", "Tidur", "Main game"],
    answer: 1,
    explanation: "Dianjurkan berdoa saat berbuka."
  },
  {
    q: "Apa nama zakat yang dibayar saat Ramadan?",
    options: ["Zakat mal", "Zakat fitrah", "Sedekah", "Infaq"],
    answer: 1,
    explanation: "Zakat fitrah wajib dibayar sebelum Idul Fitri."
  },
  {
    q: "Siapa yang wajib berpuasa?",
    options: ["Anak kecil", "Orang sakit", "Muslim dewasa dan mampu", "Turis"],
    answer: 2,
    explanation: "Puasa wajib bagi Muslim yang sudah baligh dan mampu."
  },
  {
    q: "Apa yang tidak membatalkan puasa?",
    options: ["Makan", "Minum", "Tidur", "Merokok"],
    answer: 2,
    explanation: "Tidur tidak membatalkan puasa."
  },
  {
    q: "Apa tujuan utama puasa Ramadan?",
    options: ["Menahan lapar saja", "Menjadi kaya", "Meningkatkan ketakwaan", "Liburan"],
    answer: 2,
    explanation: "Tujuan puasa adalah meningkatkan ketakwaan."
  },
  {
    q: "Apa yang dilakukan sebelum sahur selesai?",
    options: ["Imsak", "Maghrib", "Isya", "Ashar"],
    answer: 0,
    explanation: "Imsak adalah tanda mendekati waktu Subuh."
  },
  {
    q: "Apa yang dianjurkan saat sahur?",
    options: ["Tidak makan", "Makan dan minum secukupnya", "Tidur", "Main HP"],
    answer: 1,
    explanation: "Sahur dianjurkan makan secukupnya."
  },
  {
    q: "Apa yang sering dilakukan di masjid saat Ramadan?",
    options: ["Tarawih", "Tidur", "Main game", "Belanja"],
    answer: 0,
    explanation: "Sholat Tarawih dilakukan di masjid."
  },
  {
    q: "Apa yang dianjurkan selama Ramadan?",
    options: ["Bermalas-malasan", "Banyak ibadah", "Tidur terus", "Main game"],
    answer: 1,
    explanation: "Ramadan dianjurkan memperbanyak ibadah."
  },
  {
    q: "Kenapa ayam nyebrang jalan?",
    options: ["Mau olahraga", "Mau ke seberang", "Lagi galau", "Lagi dikejar"],
    answer: 1,
    explanation: "Ya karena mau ke seberang 😄"
  },
  {
    q: "Kenapa matematika sedih?",
    options: ["Banyak soal", "Kurang tidur", "Dimarahin guru", "Kehilangan angka"],
    answer: 0,
    explanation: "Karena banyak soal 😂"
  },
  {
    q: "Kenapa kopi pahit?",
    options: ["Kurang gula", "Belum move on", "Kena hujan", "Salah racik"],
    answer: 1,
    explanation: "Karena belum move on 😆"
  },
  {
    q: "Ikan apa yang bisa terbang?",
    options: ["Lele", "Tuna", "Ikan pesawat", "Ikan goreng"],
    answer: 2,
    explanation: "Ikan pesawat dong ✈️😂"
  },
  {
    q: "Kenapa komputer dingin?",
    options: ["Kena AC", "Banyak kipas", "Kurang kerja", "Masuk kulkas"],
    answer: 1,
    explanation: "Karena banyak kipas 😄"
  },
  {
    q: "Kenapa buku takut?",
    options: ["Tipis", "Banyak cerita", "Ada hantu", "Dibaca terus"],
    answer: 1,
    explanation: "Karena banyak cerita 😆"
  },
  {
    q: "Kenapa nasi goreng bikin kangen?",
    options: ["Enak", "Murah", "Ada kenangan", "Pedas"],
    answer: 2,
    explanation: "Karena ada kenangan 😄"
  },
  {
    q: "Kenapa sepeda capek?",
    options: ["Kurang bensin", "Dikayuh terus", "Panas", "Rusak"],
    answer: 1,
    explanation: "Karena dikayuh terus 😂"
  },
  {
    q: "Kenapa hujan turun?",
    options: ["Capek di atas", "Kedinginan", "Disuruh", "Takut"],
    answer: 0,
    explanation: "Karena capek di atas 😆"
  },
  {
    q: "Kenapa kucing suka tidur?",
    options: ["Malas", "Ngantuk", "Banyak pikiran", "Lapar"],
    answer: 2,
    explanation: "Karena banyak pikiran 😄"
  },
  {
    q: "Kenapa gitar dipetik?",
    options: ["Murah", "Biar bunyi", "Lagi sedih", "Biar keren"],
    answer: 1,
    explanation: "Ya biar bunyi 😆"
  },
  {
    q: "Kenapa jam dinding diem?",
    options: ["Rusak", "Capek", "Lupa jalan", "Ngambek"],
    answer: 1,
    explanation: "Karena capek berdiri 😄"
  },
  {
    q: "Kenapa sapi pakai sepatu?",
    options: ["Gaya", "Biar ga kepanasan", "Takut kotor", "Biar keren"],
    answer: 1,
    explanation: "Biar ga kepanasan 😆"
  },
  {
    q: "Kenapa burung nggak sekolah?",
    options: ["Malas", "Udah pintar", "Bisa terbang", "Takut guru"],
    answer: 2,
    explanation: "Karena bisa terbang 😄"
  },
  {
    q: "Kenapa mie instan cepat?",
    options: ["Enak", "Praktis", "Instan", "Murah"],
    answer: 2,
    explanation: "Namanya juga instan 😂"
  },
  {
    q: "Kenapa kursi diam?",
    options: ["Malas", "Ga bisa jalan", "Capek", "Takut"],
    answer: 1,
    explanation: "Karena ga bisa jalan 😆"
  },
  {
    q: "Kenapa es batu dingin?",
    options: ["Beku", "Dari kulkas", "Sifatnya", "Takut"],
    answer: 2,
    explanation: "Ya sifatnya dingin 😄"
  },
  {
    q: "Kenapa mobil jalan?",
    options: ["Didorong", "Ada mesin", "Lagi semangat", "Takut"],
    answer: 1,
    explanation: "Karena ada mesin 😆"
  },
  {
    q: "Kenapa pensil pendek?",
    options: ["Dipakai terus", "Dimakan", "Hilang", "Dipotong"],
    answer: 0,
    explanation: "Karena dipakai terus 😄"
  },
  {
    q: "Kenapa lampu terang?",
    options: ["Listrik", "Nyala", "Panas", "Kuat"],
    answer: 1,
    explanation: "Karena nyala 😆"
  },
  {
    q: "Pandeglang berada di provinsi mana?",
    options: ["Jawa Barat", "Banten", "DKI Jakarta", "Jawa Tengah"],
    answer: 1,
    explanation: "Pandeglang berada di Provinsi Banten."
  },
  {
    q: "Apa ibu kota Kabupaten Pandeglang?",
    options: ["Serang", "Pandeglang", "Cilegon", "Rangkasbitung"],
    answer: 1,
    explanation: "Ibu kota Kabupaten Pandeglang adalah Pandeglang."
  },
  {
    q: "Taman Nasional Ujung Kulon berada di wilayah?",
    options: ["Pandeglang", "Serang", "Lebak", "Tangerang"],
    answer: 0,
    explanation: "Taman Nasional Ujung Kulon berada di Pandeglang."
  },
  {
    q: "Hewan langka yang dilindungi di Ujung Kulon adalah?",
    options: ["Harimau", "Badak Jawa", "Gajah", "Singa"],
    answer: 1,
    explanation: "Badak Jawa adalah hewan langka di Ujung Kulon."
  },
  {
    q: "Pantai terkenal di Pandeglang adalah?",
    options: ["Kuta", "Anyer", "Carita", "Parangtritis"],
    answer: 2,
    explanation: "Pantai Carita berada di Pandeglang."
  },
  {
    q: "Gunung Karang berada di daerah?",
    options: ["Pandeglang", "Bogor", "Bandung", "Garut"],
    answer: 0,
    explanation: "Gunung Karang berada di Pandeglang."
  },
  {
    q: "Bahasa daerah yang digunakan di Pandeglang adalah?",
    options: ["Jawa", "Sunda", "Betawi", "Madura"],
    answer: 1,
    explanation: "Bahasa Sunda banyak digunakan di Pandeglang."
  },
  {
    q: "Pandeglang dikenal sebagai daerah?",
    options: ["Industri", "Pertanian", "Tambang", "Perkotaan"],
    answer: 1,
    explanation: "Pandeglang dikenal sebagai daerah pertanian."
  },
  {
    q: "Laut yang berbatasan dengan Pandeglang adalah?",
    options: ["Laut Jawa", "Samudra Hindia", "Selat Malaka", "Laut Banda"],
    answer: 1,
    explanation: "Pandeglang berbatasan dengan Samudra Hindia."
  },
  {
    q: "Salah satu hasil pertanian Pandeglang adalah?",
    options: ["Padi", "Kopi", "Teh", "Kakao"],
    answer: 0,
    explanation: "Padi merupakan hasil pertanian utama."
  },
  {
    q: "Objek wisata religi di Pandeglang adalah?",
    options: ["Masjid Agung Pandeglang", "Candi Borobudur", "Pura Besakih", "Gereja Katedral"],
    answer: 0,
    explanation: "Masjid Agung Pandeglang adalah wisata religi."
  },
  {
    q: "Pandeglang berbatasan dengan Kabupaten Lebak di sebelah?",
    options: ["Utara", "Selatan", "Timur", "Barat"],
    answer: 2,
    explanation: "Lebak berada di sebelah timur Pandeglang."
  },
  {
    q: "Kecamatan di Pandeglang yang terkenal wisata pantai adalah?",
    options: ["Carita", "Cadasari", "Majasari", "Koroncong"],
    answer: 0,
    explanation: "Carita terkenal dengan wisata pantainya."
  },
  {
    q: "Salah satu budaya di Pandeglang adalah?",
    options: ["Reog", "Debus", "Kecak", "Saman"],
    answer: 1,
    explanation: "Debus adalah budaya khas Banten."
  },
  {
    q: "Pandeglang termasuk wilayah Pulau?",
    options: ["Sumatra", "Jawa", "Kalimantan", "Sulawesi"],
    answer: 1,
    explanation: "Pandeglang berada di Pulau Jawa."
  },
  {
    q: "Mata pencaharian utama masyarakat Pandeglang adalah?",
    options: ["Nelayan", "Petani", "Programmer", "Pilot"],
    answer: 1,
    explanation: "Mayoritas masyarakat bekerja sebagai petani."
  },
  {
    q: "Iklim di Pandeglang adalah?",
    options: ["Dingin", "Subtropis", "Tropis", "Kutub"],
    answer: 2,
    explanation: "Pandeglang memiliki iklim tropis."
  },
  {
    q: "Hari jadi Kabupaten Pandeglang diperingati setiap tanggal?",
    options: ["1 Januari", "1 April", "1 Mei", "1 Juli"],
    answer: 1,
    explanation: "Hari jadi Pandeglang diperingati setiap 1 April."
  },
  {
    q: "Pandeglang terkenal dengan julukan?",
    options: ["Kota Kembang", "Kota Santri", "Kota Hujan", "Kota Pahlawan"],
    answer: 1,
    explanation: "Pandeglang dikenal sebagai Kota Santri."
  },
  {
    q: "Salah satu wisata alam di Pandeglang adalah?",
    options: ["Ujung Kulon", "Bromo", "Rinjani", "Semeru"],
    answer: 0,
    explanation: "Ujung Kulon adalah wisata alam terkenal."
  },
  {
    q: "Nabi pertama adalah?",
    options: ["Nabi Nuh", "Nabi Adam", "Nabi Ibrahim", "Nabi Musa"],
    answer: 1,
    explanation: "Nabi pertama adalah Nabi Adam AS."
  },
  {
    q: "Nabi yang membuat kapal besar adalah?",
    options: ["Nabi Musa", "Nabi Nuh", "Nabi Yusuf", "Nabi Isa"],
    answer: 1,
    explanation: "Nabi Nuh membuat kapal untuk menyelamatkan umatnya."
  },
  {
    q: "Nabi yang dibakar tetapi tidak terbakar adalah?",
    options: ["Nabi Musa", "Nabi Ibrahim", "Nabi Ismail", "Nabi Yunus"],
    answer: 1,
    explanation: "Nabi Ibrahim selamat dari api."
  },
  {
    q: "Nabi yang terkenal dengan kesabaran luar biasa adalah?",
    options: ["Nabi Ayub", "Nabi Yusuf", "Nabi Daud", "Nabi Sulaiman"],
    answer: 0,
    explanation: "Nabi Ayub dikenal sangat sabar."
  },
  {
    q: "Nabi yang ditelan ikan adalah?",
    options: ["Nabi Yunus", "Nabi Musa", "Nabi Isa", "Nabi Nuh"],
    answer: 0,
    explanation: "Nabi Yunus ditelan ikan besar."
  },
  {
    q: "Nabi yang memiliki mukjizat membelah laut adalah?",
    options: ["Nabi Ibrahim", "Nabi Musa", "Nabi Isa", "Nabi Nuh"],
    answer: 1,
    explanation: "Nabi Musa membelah laut Merah."
  },
  {
    q: "Nabi yang bisa menafsirkan mimpi adalah?",
    options: ["Nabi Yusuf", "Nabi Daud", "Nabi Sulaiman", "Nabi Isa"],
    answer: 0,
    explanation: "Nabi Yusuf ahli menafsirkan mimpi."
  },
  {
    q: "Nabi terakhir adalah?",
    options: ["Nabi Isa", "Nabi Muhammad", "Nabi Musa", "Nabi Ibrahim"],
    answer: 1,
    explanation: "Nabi terakhir adalah Nabi Muhammad SAW."
  },
  {
    q: "Nabi yang bisa berbicara dengan hewan adalah?",
    options: ["Nabi Daud", "Nabi Sulaiman", "Nabi Musa", "Nabi Isa"],
    answer: 1,
    explanation: "Nabi Sulaiman bisa berbicara dengan hewan."
  },
  {
    q: "Nabi yang diberi kitab Taurat adalah?",
    options: ["Nabi Musa", "Nabi Isa", "Nabi Daud", "Nabi Ibrahim"],
    answer: 0,
    explanation: "Kitab Taurat diturunkan kepada Nabi Musa."
  },
  {
    q: "Nabi yang diberi kitab Zabur adalah?",
    options: ["Nabi Daud", "Nabi Musa", "Nabi Isa", "Nabi Nuh"],
    answer: 0,
    explanation: "Kitab Zabur diberikan kepada Nabi Daud."
  },
  {
    q: "Nabi yang diberi kitab Injil adalah?",
    options: ["Nabi Musa", "Nabi Isa", "Nabi Ibrahim", "Nabi Yusuf"],
    answer: 1,
    explanation: "Kitab Injil diberikan kepada Nabi Isa."
  },
  {
    q: "Nabi yang membangun Ka'bah bersama anaknya adalah?",
    options: ["Nabi Nuh", "Nabi Ibrahim", "Nabi Musa", "Nabi Isa"],
    answer: 1,
    explanation: "Nabi Ibrahim bersama Nabi Ismail membangun Ka'bah."
  },
  {
    q: "Nabi yang terkenal tampan adalah?",
    options: ["Nabi Yusuf", "Nabi Musa", "Nabi Isa", "Nabi Daud"],
    answer: 0,
    explanation: "Nabi Yusuf dikenal sangat tampan."
  },
  {
    q: "Nabi yang diuji dengan penyakit adalah?",
    options: ["Nabi Ayub", "Nabi Musa", "Nabi Daud", "Nabi Nuh"],
    answer: 0,
    explanation: "Nabi Ayub diuji dengan penyakit."
  },
  {
    q: "Nabi yang membuat baju besi adalah?",
    options: ["Nabi Daud", "Nabi Sulaiman", "Nabi Musa", "Nabi Yusuf"],
    answer: 0,
    explanation: "Nabi Daud membuat baju besi."
  },
  {
    q: "Nabi yang diangkat ke langit adalah?",
    options: ["Nabi Isa", "Nabi Musa", "Nabi Nuh", "Nabi Ibrahim"],
    answer: 0,
    explanation: "Nabi Isa diangkat ke langit."
  },
  {
    q: "Nabi yang berdakwah 950 tahun adalah?",
    options: ["Nabi Nuh", "Nabi Musa", "Nabi Ibrahim", "Nabi Yusuf"],
    answer: 0,
    explanation: "Nabi Nuh berdakwah sangat lama."
  },
  {
    q: "Nabi yang diberi mukjizat Al-Qur'an adalah?",
    options: ["Nabi Musa", "Nabi Isa", "Nabi Muhammad", "Nabi Ibrahim"],
    answer: 2,
    explanation: "Al-Qur'an diturunkan kepada Nabi Muhammad."
  },
  {
    q: "Nabi yang diuji dengan perintah menyembelih anaknya adalah?",
    options: ["Nabi Musa", "Nabi Ibrahim", "Nabi Yusuf", "Nabi Daud"],
    answer: 1,
    explanation: "Nabi Ibrahim diuji dengan perintah menyembelih Nabi Ismail."
  }

];

// ===== SOUND ENGINE (Web Audio API) =====
class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.tickInterval = null;
    this.heartbeatInterval = null;
    this.droneOsc = null;
    this.droneGain = null;
    this.isPlaying = false;
  }

  init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  // Clock tick sound - plays every second
  playTick(timeLeft) {
    const tickSound = new Audio("audio.mp3");

tickSound.volume = 0.4;
tickSound.currentTime = 0;
tickSound.play();


    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    // Higher pitch and louder as time decreases
    const urgency = 1 - timeLeft / 45;
    const freq = 800 + urgency * 600; // 800Hz -> 1400Hz
    const volume = 0.08 + urgency * 0.60; // soft -> louder

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Heartbeat sound - plays when time <= 5
  playHeartbeat() {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    // First beat (louder)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(60, now);
    gain1.gain.setValueAtTime(0.35, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc1.start(now);
    osc1.stop(now + 0.15);

    // Second beat (softer, slightly delayed)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(50, now + 0.18);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.2, now + 0.18);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
    osc2.start(now + 0.18);
    osc2.stop(now + 0.33);
  }

  // Tension drone - continuous low hum that increases in intensity
  startDrone() {
    if (!this.audioCtx || this.droneOsc) return;
    const ctx = this.audioCtx;

    this.droneOsc = ctx.createOscillator();
    this.droneGain = ctx.createGain();

    // Add slight tremolo for tension
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(4, ctx.currentTime); // 4Hz tremolo
    lfoGain.gain.setValueAtTime(0.02, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(this.droneGain.gain);
    lfo.start();
    this._lfo = lfo;
    this._lfoGain = lfoGain;

    this.droneOsc.connect(this.droneGain);
    this.droneGain.connect(ctx.destination);

    this.droneOsc.type = "sawtooth";
    this.droneOsc.frequency.setValueAtTime(55, ctx.currentTime); // Low A
    this.droneGain.gain.setValueAtTime(0.0, ctx.currentTime);

    this.droneOsc.start();
  }

  updateDrone(timeLeft) {
    if (!this.droneGain || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const urgency = 1 - timeLeft / 13;

    // Drone gets louder as time runs out
    const volume = urgency * 0.06;
    this.droneGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.1);

    // Pitch rises slightly with urgency
    if (this.droneOsc) {
      const freq = 55 + urgency * 40;
      this.droneOsc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.1);
    }

    // Tremolo speeds up
    if (this._lfo) {
      const lfoFreq = 4 + urgency * 8;
      this._lfo.frequency.setTargetAtTime(lfoFreq, ctx.currentTime, 0.1);
    }
  }

  stopDrone() {
    try {
      if (this.droneOsc) {
        this.droneOsc.stop();
        this.droneOsc.disconnect();
        this.droneOsc = null;
      }
      if (this.droneGain) {
        this.droneGain.disconnect();
        this.droneGain = null;
      }
      if (this._lfo) {
        this._lfo.stop();
        this._lfo.disconnect();
        this._lfo = null;
      }
      if (this._lfoGain) {
        this._lfoGain.disconnect();
        this._lfoGain = null;
      }
    } catch (e) {
      // Ignore cleanup errors
    }
  }

  // Play correct answer sound
  playCorrect() {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    [523, 659, 784].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.12);
      gain.gain.setValueAtTime(0, now);
      gain.gain.setValueAtTime(0.2, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.3);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.3);
    });
  }

  // Play wrong answer sound
  playWrong() {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "square";
    osc.frequency.setValueAtTime(200, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.4);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  // Play timeout buzzer
  playTimeout() {
    if (!this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, now);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.setValueAtTime(0.18, now + 0.15);
    gain.gain.setValueAtTime(0.001, now + 0.2);
    gain.gain.setValueAtTime(0.18, now + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  // Start tension sequence for a question
  startTension() {
    this.init();
    this.stopTension();
    this.isPlaying = true;
    this.startDrone();
  }

  // Called every second by the timer
  tickTension(timeLeft) {
    if (!this.isPlaying) return;
    this.playTick(timeLeft);
    this.updateDrone(timeLeft);

    // Heartbeat when time is critical (<=5 seconds)
    if (timeLeft <= 5 && timeLeft > 0) {
      this.playHeartbeat();
    }
  }

  // Stop all tension sounds
  stopTension() {
    this.isPlaying = false;
    this.stopDrone();
  }
}

const soundEngine = new SoundEngine();

// ===== GAME STATE =====
let gameState = {
  player1Name: "",
  player2Name: "",
  player1Score: 0,
  player2Score: 0,
  player1Correct: 0,
  player2Correct: 0,
  player1Wrong: 0,
  player2Wrong: 0,
  currentQuestion: 0,
  currentPlayer: 1,
  timer: null,
  timeLeft: 15,
  isAnswered: false,
  player1History: [],
  player2History: [],
  questionOrder: [],
};

// ===== SCREEN MANAGEMENT =====
function showScreen(screenId) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    target.style.animation = "none";
    target.offsetHeight; // trigger reflow
    target.style.animation = "fadeIn 0.4s ease";
  }
  if (screenId === "screen-leaderboard") {
    renderLeaderboard();
  }
}

// ===== START GAME =====
function startGame() {
  const p1 = document.getElementById("player1-name").value.trim();
  const p2 = document.getElementById("player2-name").value.trim();

  if (!p1 || !p2) {
    shakeElement(document.querySelector(".player-inputs"));
    return;
  }

  if (p1.toLowerCase() === p2.toLowerCase()) {
    shakeElement(document.querySelector(".player-inputs"));
    return;
  }

  // Reset game state
  gameState = {
    player1Name: p1,
    player2Name: p2,
    player1Score: 0,
    player2Score: 0,
    player1Correct: 0,
    player2Correct: 0,
    player1Wrong: 0,
    player2Wrong: 0,
    currentQuestion: 0,
    currentPlayer: 1,
    timer: null,
    timeLeft: 15,
    isAnswered: false,
    player1History: [],
    player2History: [],
    questionOrder: shuffleArray([...Array(questions.length).keys()]),
  };

  // Update UI labels
  document.getElementById("p1-label").textContent = p1;
  document.getElementById("p2-label").textContent = p2;
  document.getElementById("p1-score").textContent = "0";
  document.getElementById("p2-score").textContent = "0";

  showScreen("screen-quiz");
  loadQuestion();
}

function restartGame() {
  document.getElementById("player1-name").value = "";
  document.getElementById("player2-name").value = "";
  showScreen("screen-players");
}

// ===== LOAD QUESTION =====
function loadQuestion() {
  if (gameState.currentQuestion >= 104) {
    endGame();
    return;
  }

  gameState.isAnswered = false;
  const qIndex = gameState.questionOrder[gameState.currentQuestion];
  const q = questions[qIndex];

  // Update counter
  document.getElementById("question-counter").textContent = `Soal ${
    gameState.currentQuestion + 1
  }/104`;
  document.getElementById("q-number").textContent = `Soal ${
    gameState.currentQuestion + 1
  }`;
  document.getElementById("question-text").textContent = q.q;

  // Update turn indicator
  const turnEl = document.getElementById("current-turn");
  const currentName =
    gameState.currentPlayer === 1
      ? gameState.player1Name
      : gameState.player2Name;
  turnEl.textContent = `Giliran: ${currentName}`;
  turnEl.className =
    gameState.currentPlayer === 1
      ? "current-turn"
      : "current-turn player2-turn";

  // Highlight active player
  document
    .querySelector(".player1-box")
    .classList.toggle("active-turn", gameState.currentPlayer === 1);
  document
    .querySelector(".player2-box")
    .classList.toggle("active-turn", gameState.currentPlayer === 2);

  // Generate options
  const letters = ["A", "B", "C", "D"];
  const classes = ["opt-a", "opt-b", "opt-c", "opt-d"];
  const grid = document.getElementById("options-grid");
  grid.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = `option-btn ${classes[i]}`;
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span class="opt-text">${opt}</span>`;
    btn.addEventListener("click", () => selectAnswer(i));
    grid.appendChild(btn);
  });

  // Animate question area
  const qa = document.getElementById("question-area");
  qa.style.animation = "none";
  qa.offsetHeight;
  qa.style.animation = "slideUp 0.4s ease";

  // Start timer
  startTimer();
}

// ===== TIMER =====
function startTimer() {
  clearInterval(gameState.timer);
  gameState.timeLeft = 13;
  updateTimerDisplay();


  // Start tension sound
  soundEngine.startTension();
  soundEngine.tickTension(gameState.timeLeft);

  gameState.timer = setInterval(() => {
    gameState.timeLeft--;
    updateTimerDisplay();

    // Play tension tick sound each second
    soundEngine.tickTension(gameState.timeLeft);

    if (gameState.timeLeft <= 0) {
      clearInterval(gameState.timer);
      soundEngine.startTension();
      if (!gameState.isAnswered) {
        handleTimeout();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const text = document.getElementById("timer-text");
  const progress = document.getElementById("timer-progress");

  text.textContent = gameState.timeLeft;

  const circumference = 2 * Math.PI * 45;
  const offset = circumference * (1 - gameState.timeLeft / 15);
  progress.style.strokeDasharray = circumference;
  progress.style.strokeDashoffset = offset;

  progress.classList.remove("warning", "danger");
  if (gameState.timeLeft <= 5) {
    progress.classList.add("danger");
  } else if (gameState.timeLeft <= 8) {
    progress.classList.add("warning");
  }
}

// ===== ANSWER HANDLING =====
function selectAnswer(selectedIndex) {
  if (gameState.isAnswered) return;
  gameState.isAnswered = true;
  clearInterval(gameState.timer);
  soundEngine.stopTension();

  const qIndex = gameState.questionOrder[gameState.currentQuestion];
  const q = questions[qIndex];
  const isCorrect = selectedIndex === q.answer;
  const buttons = document.querySelectorAll(".option-btn");

  // Play answer sound
  if (isCorrect) {
    soundEngine.playCorrect();
  } else {
    soundEngine.playWrong();
  }

  // Disable all buttons
  buttons.forEach((btn) => btn.classList.add("disabled"));

  // Highlight correct/wrong
  buttons[selectedIndex].classList.add(isCorrect ? "correct" : "wrong");
  if (!isCorrect) {
    buttons[q.answer].classList.add("correct");
  }

  // Update score
  const points = isCorrect
    ? gameState.timeLeft >= 10
      ? 100
      : gameState.timeLeft >= 5
      ? 75
      : 50
    : 0;

  if (gameState.currentPlayer === 1) {
    gameState.player1Score += points;
    if (isCorrect) gameState.player1Correct++;
    else gameState.player1Wrong++;
    gameState.player1History.push(gameState.player1Score);
    document.getElementById("p1-score").textContent = gameState.player1Score;
  } else {
    gameState.player2Score += points;
    if (isCorrect) gameState.player2Correct++;
    else gameState.player2Wrong++;
    gameState.player2History.push(gameState.player2Score);
    document.getElementById("p2-score").textContent = gameState.player2Score;
  }

  // Show feedback
  showFeedback(isCorrect, q.explanation, points);
}

function handleTimeout() {
  gameState.isAnswered = true;
  soundEngine.stopTension();
  soundEngine.playTimeout();

  const qIndex = gameState.questionOrder[gameState.currentQuestion];
  const q = questions[qIndex];
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach((btn) => btn.classList.add("disabled"));
  buttons[q.answer].classList.add("correct");

  if (gameState.currentPlayer === 1) {
    gameState.player1Wrong++;
    gameState.player1History.push(gameState.player1Score);
  } else {
    gameState.player2Wrong++;
    gameState.player2History.push(gameState.player2Score);
  }

  showFeedback("timeout", q.explanation, 0);
}

function showFeedback(result, explanation, points) {
  const overlay = document.getElementById("feedback-overlay");
  const icon = document.getElementById("feedback-icon");
  const text = document.getElementById("feedback-text");
  const exp = document.getElementById("feedback-explanation");

  if (result === true) {
    icon.textContent = "✅";
    text.textContent = `Benar! +${points} poin`;
    text.className = "feedback-text correct-text";
  } else if (result === "timeout") {
    icon.textContent = "⏰";
    text.textContent = "Waktu Habis!";
    text.className = "feedback-text timeout-text";
  } else {
    icon.textContent = "❌";
    text.textContent = "Salah!";
    text.className = "feedback-text wrong-text";
  }

  exp.textContent = explanation;
  overlay.classList.add("show");

  setTimeout(() => {
    overlay.classList.remove("show");
    nextQuestion();
  }, 2200);
}

function nextQuestion() {
  gameState.currentQuestion++;
  gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
  loadQuestion();
}

// ===== END GAME =====
function endGame() {
  clearInterval(gameState.timer);
  soundEngine.stopTension();

  // Determine winner
  const p1 = gameState.player1Score;
  const p2 = gameState.player2Score;
  const winnerText = document.getElementById("winner-text");

  if (p1 > p2) {
    winnerText.textContent = `🏆 ${gameState.player1Name} Menang!`;
  } else if (p2 > p1) {
    winnerText.textContent = `🏆 ${gameState.player2Name} Menang!`;
  } else {
    winnerText.textContent = "🤝 Seri!";
  }

  // Update result cards
  document.getElementById("p1-result-name").textContent = gameState.player1Name;
  document.getElementById("p2-result-name").textContent = gameState.player2Name;
  document.getElementById("p1-result-score").textContent =
    gameState.player1Score;
  document.getElementById("p2-result-score").textContent =
    gameState.player2Score;
  document.getElementById(
    "p1-correct"
  ).textContent = `✅ ${gameState.player1Correct} benar`;
  document.getElementById(
    "p1-wrong"
  ).textContent = `❌ ${gameState.player1Wrong} salah`;
  document.getElementById(
    "p2-correct"
  ).textContent = `✅ ${gameState.player2Correct} benar`;
  document.getElementById(
    "p2-wrong"
  ).textContent = `❌ ${gameState.player2Wrong} salah`;

  // Ranks
  if (p1 >= p2) {
    document.getElementById("p1-rank").textContent = "🥇";
    document.getElementById("p2-rank").textContent = "🥈";
  } else {
    document.getElementById("p1-rank").textContent = "🥈";
    document.getElementById("p2-rank").textContent = "🥇";
  }

  // Save to leaderboard
  saveToLeaderboard(
    gameState.player1Name,
    gameState.player1Score,
    gameState.player1Correct
  );
  saveToLeaderboard(
    gameState.player2Name,
    gameState.player2Score,
    gameState.player2Correct
  );

  showScreen("screen-results");

  // Draw chart after screen is visible
  setTimeout(() => drawChart(), 300);
}

// ===== CHART DRAWING (Canvas) =====
function drawChart() {
  const canvas = document.getElementById("score-chart");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;

  canvas.width = 700 * dpr;
  canvas.height = 350 * dpr;
  canvas.style.width = "700px";
  canvas.style.height = "350px";
  ctx.scale(dpr, dpr);

  const w = 700;
  const h = 350;
  const padding = { top: 40, right: 30, bottom: 60, left: 60 };
  const chartW = w - padding.left - padding.right;
  const chartH = h - padding.top - padding.bottom;

  // Clear
  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "#FAFAFA";
  ctx.fillRect(0, 0, w, h);

  // Data
  const p1Data = gameState.player1History;
  const p2Data = gameState.player2History;
  const maxLen = Math.max(p1Data.length, p2Data.length, 1);
  const maxScore = Math.max(...p1Data, ...p2Data, 100);

  // Grid lines
  ctx.strokeStyle = "#E8E8E8";
  ctx.lineWidth = 1;
  const gridLines = 5;
  for (let i = 0; i <= gridLines; i++) {
    const y = padding.top + (chartH / gridLines) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(w - padding.right, y);
    ctx.stroke();

    // Y labels
    const val = Math.round(maxScore - (maxScore / gridLines) * i);
    ctx.fillStyle = "#999";
    ctx.font = "12px Nunito";
    ctx.textAlign = "right";
    ctx.fillText(val, padding.left - 10, y + 4);
  }

  // X labels
  ctx.fillStyle = "#999";
  ctx.font = "12px Nunito";
  ctx.textAlign = "center";
  for (let i = 0; i < maxLen; i++) {
    const x = padding.left + (chartW / (maxLen - 1 || 1)) * i;
    if (i % Math.ceil(maxLen / 10) === 0 || maxLen <= 15) {
      ctx.fillText(`Q${i + 1}`, x, h - padding.bottom + 20);
    }
  }

  // Draw line function
  function drawLine(data, color, label) {
    if (data.length < 1) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();

    data.forEach((val, i) => {
      const x = padding.left + (chartW / (maxLen - 1 || 1)) * i;
      const y = padding.top + chartH - (val / maxScore) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw dots
    data.forEach((val, i) => {
      const x = padding.left + (chartW / (maxLen - 1 || 1)) * i;
      const y = padding.top + chartH - (val / maxScore) * chartH;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    });
  }

  drawLine(p1Data, "#0984E3", gameState.player1Name);
  drawLine(p2Data, "#E84393", gameState.player2Name);

  // Legend
  const legendY = h - 15;
  ctx.font = "bold 13px Nunito";

  ctx.fillStyle = "#0984E3";
  ctx.fillRect(w / 2 - 140, legendY - 10, 14, 14);
  ctx.fillStyle = "#333";
  ctx.textAlign = "left";
  ctx.fillText(gameState.player1Name, w / 2 - 120, legendY + 2);

  ctx.fillStyle = "#E84393";
  ctx.fillRect(w / 2 + 20, legendY - 10, 14, 14);
  ctx.fillStyle = "#333";
  ctx.fillText(gameState.player2Name, w / 2 + 40, legendY + 2);

  // Title
  ctx.font = "bold 16px Fredoka One, Nunito";
  ctx.fillStyle = "#2D3436";
  ctx.textAlign = "center";
  ctx.fillText("Perkembangan Skor Per Soal", w / 2, 24);
}

// ===== LEADERBOARD =====
function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem("psikoquiz_leaderboard")) || [];
  } catch {
    return [];
  }
}

function saveToLeaderboard(name, score, correct) {
  const lb = getLeaderboard();
  lb.push({
    name,
    score,
    correct,
    total: 15,
    date: new Date().toLocaleDateString("id-ID"),
  });
  lb.sort((a, b) => b.score - a.score);
  // Keep top 50
  localStorage.setItem(
    "psikoquiz_leaderboard",
    JSON.stringify(lb.slice(0, 50))
  );
}

function renderLeaderboard() {
  const lb = getLeaderboard();
  const tbody = document.getElementById("leaderboard-body");
  const emptyMsg = document.getElementById("leaderboard-empty");
  const tableWrapper = document.querySelector(".leaderboard-table-wrapper");

  if (lb.length === 0) {
    emptyMsg.style.display = "block";
    tableWrapper.style.display = "none";
    return;
  }

  emptyMsg.style.display = "none";
  tableWrapper.style.display = "block";

  const rankIcons = ["🥇", "🥈", "🥉"];
  tbody.innerHTML = lb
    .map(
      (entry, i) => `
        <tr>
            <td><span class="rank-badge">${
              i < 3 ? rankIcons[i] : i + 1
            }</span></td>
            <td><strong>${escapeHtml(entry.name)}</strong></td>
            <td><strong style="color: var(--primary)">${
              entry.score
            }</strong></td>
            <td>${entry.correct}/${entry.total}</td>
            <td>${entry.date}</td>
        </tr>
    `
    )
    .join("");
}

function clearLeaderboard() {
  if (confirm("Hapus semua data leaderboard?")) {
    localStorage.removeItem("psikoquiz_leaderboard");
    renderLeaderboard();
  }
}

// ===== UTILITIES =====
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shakeElement(el) {
  el.style.animation = "none";
  el.offsetHeight;
  el.style.animation = "shake 0.5s";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ===== SOUND TOGGLE =====
let soundEnabled = true;

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("sound-toggle");
  if (soundEnabled) {
    btn.textContent = "🔊";
    btn.classList.remove("muted");
  } else {
    btn.textContent = "🔇";
    btn.classList.add("muted");
    soundEngine.stopTension();
  }
}

// Override sound engine methods to respect mute
const originalTickTension = soundEngine.tickTension.bind(soundEngine);
soundEngine.tickTension = function (timeLeft) {
  if (!soundEnabled) return;
  originalTickTension(timeLeft);
};

const originalStartTension = soundEngine.startTension.bind(soundEngine);
soundEngine.startTension = function () {
  if (!soundEnabled) return;
  originalStartTension();
};

const originalPlayCorrect = soundEngine.playCorrect.bind(soundEngine);
soundEngine.playCorrect = function () {
  if (!soundEnabled) return;
  originalPlayCorrect();
};

const originalPlayWrong = soundEngine.playWrong.bind(soundEngine);
soundEngine.playWrong = function () {
  if (!soundEnabled) return;
  originalPlayWrong();
};

const originalPlayTimeout = soundEngine.playTimeout.bind(soundEngine);
soundEngine.playTimeout = function () {
  if (!soundEnabled) return;
  originalPlayTimeout();
};

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  showScreen("screen-home");
});
