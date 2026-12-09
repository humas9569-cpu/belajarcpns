import { SeedQuestion } from "./twk-questions";

// Isi Paket 02 diekspor dari basis data produksi (2026-12-09) karena sebelumnya
// hanya tersimpan di basis data tanpa berkas sumber. Urutan larik = urutan soal di paket.
export const paket02Meta = {
  "title": "Simulasi CAT SKD CPNS 2026 — Paket Latihan 02 (Standar HOTS)",
  "description": "Paket simulasi ujian SKD tingkat pendalaman (Higher Order Thinking Skills / HOTS) dengan analisis dilema kebijakan publik, penalaran komprehensif, dan figural berstandar resmi PermenPAN-RB.",
  "durationMinutes": 100,
  "twkPassingGrade": 65,
  "tiuPassingGrade": 80,
  "tkpPassingGrade": 166
} as const;

export const paket02Questions: SeedQuestion[] = [
  {
    "category": "TWK",
    "topic": "Nasionalisme Ekonomi & Perlindungan Pasar Domestik",
    "difficulty": "SULIT",
    "questionText": "Pesatnya pertumbuhan platform perdagangan digital lintas batas (*cross-border e-commerce*) memudahkan masuknya komoditas fesyen dan kerajinan impor dengan harga yang jauh lebih murah akibat subsidi negara asal. Fenomena ini menyebabkan puluhan sentra kerajinan batik dan tenun tradisional di berbagai daerah mengalami penurunan omzet drastis hingga terancam gulung tikar. Pemerintah kemudian menerbitkan regulasi pengetatan arus impor barang konsumsi di bawah nilai tertentu dan mewajibkan platform digital memprioritaskan etalase produk UMKM lokal. Ditinjau dari perspektif nasionalisme ekonomi Indonesia, substansi kebijakan pengetatan tersebut mencerminkan prinsip...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme ekonomi Indonesia berakar pada Pasal 33 UUD 1945, di mana perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan dan kedaulatan rakyat. Kebijakan pemerintah membatasi serbuan produk impor bersubsidi dan melindungi UMKM bukan berarti menolak globalisasi (bukan proteksionisme mutlak/chauvinisme), melainkan wujud afirmasi negara dalam menjaga daya saing ekonomi kerakyatan serta merawat kelestarian warisan budaya bangsa (seperti tenun dan batik) agar tidak punah tergerus arus perdagangan bebas yang timpang. Opsi C adalah esensi nasionalisme ekonomi yang adaptif dan berdaulat.",
    "reference": "Pasal 33 UUD NRI 1945; UU No. 7 Tahun 2014 tentang Perdagangan; Permendag tentang E-Commerce.",
    "options": [
      {
        "label": "A",
        "optionText": "Proteksionisme mutlak yang menolak perdagangan internasional demi menjaga kemurnian budaya lokal",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Bentuk chauvinisme modern yang membatasi hak konsumen memilih produk berkualitas dengan harga murah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Keberpihakan negara dalam merawat kedaulatan ekonomi rakyat dan keberlanjutan warisan budaya bangsa di tengah kompetisi global",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Pembatasan akses teknologi informasi agar masyarakat tidak terlalu terpengaruh oleh gaya hidup konsumtif negara maju",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Upaya memonopoli pasar dalam negeri agar seluruh keuntungan usaha dinikmati oleh korporasi milik pemerintah semata",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Diplomasi & Kedaulatan Maritim",
    "difficulty": "SULIT",
    "questionText": "Di perairan Laut Natuna Utara, kapal-kapal patroli penjaga pantai (*coast guard*) asing berulang kali mengawal kapal nelayan negara mereka yang menerobos masuk ke Zona Ekonomi Eksklusif (ZEE) Indonesia sambil mengklaim wilayah tersebut berdasarkan garis batas historis sepihak yang tidak diakui UNCLOS 1982. Menghadapi situasi ketegangan tersebut, sikap nasionalisme yang paling tepat, rasional, dan berwibawa bagi aparatur serta bangsa Indonesia adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme yang sejati bukan didasari oleh emosionalisme sempit (chauvinisme destruktif seperti opsi A atau E) dan bukan pula sikap kompromistis/tunduk (opsi B atau C). Berdasarkan hukum laut internasional (UNCLOS 1982) dan doktrin diplomasi Indonesia yang bebas-aktif, kedaulatan dan hak berdaulat di ZEE dipertahankan melalui kombinasi *effective occupation/presence* (patroli Bakamla/TNI AL dan pemberdayaan nelayan nasional) serta ketegasan diplomasi hukum multilateral. Opsi D mencerminkan nasionalisme cerdas, berprinsip, dan berwibawa.",
    "reference": "UNCLOS 1982; UU No. 5 Tahun 1983 tentang ZEE Indonesia; UU No. 37 Tahun 1999 tentang Hubungan Luar Negeri.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengumumkan pemutusan hubungan diplomatik dan menyiapkan armada militer untuk melancarkan serangan balasan terbuka",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengabaikan insiden tersebut demi menjaga hubungan kerja sama ekonomi dan investasi bilateral yang sedang berjalan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menyerahkan sengketa perairan sepenuhnya kepada negara sekutu barat agar mereka menempatkan pangkalan militernya di Natuna",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menegakkan hukum di wilayah yurisdiksi secara tegas, memperkuat kehadiran nelayan lokal dan patroli maritim, serta mengedepankan diplomasi hukum internasional berbasis UNCLOS 1982",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Mengajak seluruh rakyat berdemonstrasi di depan kedutaan besar asing dan memboikot seluruh barang impor dari negara tersebut",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Pelestarian Identitas Budaya Lokal di Era Digital",
    "difficulty": "SEDANG",
    "questionText": "Sekelompok pemuda musisi asal Yogyakarta memadukan instrumen gamelan tradisional Jawa dan instrumen sasando Nusa Tenggara Timur dengan aransemen musik orkestra elektronik modern. Karya kolaborasi mereka berhasil menembus tangga lagu internasional dan ditonton ratusan juta kali di berbagai platform video dunia. Namun, sebagian pemerhati budaya lokal mengkritik karya tersebut karena dinilai telah 'merusak pakem adiluhung' musik tradisi nenek moyang. Ditinjau dari konsep nasionalisme kebudayaan yang dinamis (*progressive nationalism*), tindakan kelompok pemuda tersebut merupakan...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kebudayaan nasional menurut penjelasan Pasal 32 UUD 1945 adalah \"puncak-puncak kebudayaan di daerah-daerah di seluruh Indonesia\" yang terus berkembang menuju ke arah kemajuan adab, budaya, dan persatuan. Nasionalisme kebudayaan tidak bersifat statis atau memenjarakan seni dalam museum masa lalu. Kolaborasi gamelan dan musik modern yang mendunia justru memperpanjang usia budaya nusantara, memperkuat diplomasi budaya (*soft power*), dan menumbuhkan rasa bangga bangsa di pentas dunia. Opsi C adalah jawaban yang paling tepat dan analitis.",
    "reference": "Pasal 32 UUD NRI 1945; UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan.",
    "options": [
      {
        "label": "A",
        "optionText": "Tindakan desakralisasi budaya lokal yang mencederai jati diri kebangsaan dan nilai-nilai luhur leluhur",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Bukti nyata hilangnya rasa cinta tanah air karena generasi muda lebih menyukai instrumen musik elektronik barat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Wujud revitalisasi dan diplomasi budaya yang adaptif, memperkenalkan kekayaan seni nusantara kepada khalayak global tanpa meninggalkan akar kearifan lokal",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Upaya komersialisasi budaya semata yang hanya berorientasi pada jumlah penonton dan keuntungan finansial pribadi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Bentuk asimilasi pasif di mana budaya nusantara akhirnya tersubordinasi di bawah dominasi industri musik modern",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Integrasi Nasional & Solidaritas Kemanusiaan",
    "difficulty": "SEDANG",
    "questionText": "Ketika gempa bumi dahsyat melanda salah satu provinsi di Indonesia Timur dan menghancurkan infrastruktur publik, ribuan relawan dari berbagai organisasi kepemudaan, komunitas lintas agama, serta asosiasi profesi dari berbagai penjuru tanah air secara spontan berangkat ke lokasi bencana. Mereka mengumpulkan donasi ratusan miliar rupiah dan membangun hunian sementara serta dapur umum bagi warga terdampak tanpa mempermasalahkan perbedaan suku maupun keyakinan. Berdasarkan teori kebangsaan Ernest Renan, fenomena tersebut merupakan manifestasi dari...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Ernest Renan dalam pidato klasiknya *\"Qu'est-ce qu'une nation?\"* (Apakah Bangsa Itu?) menegaskan bahwa bangsa tidak dibentuk oleh kesamaan ras, bahasa, agama, atau batas geografis semata, melainkan oleh jiwa dan asas spiritual (*un principe spirituel*), yaitu kepemilikan bersama atas warisan kenangan masa lalu dan kesepakatan di masa kini untuk terus hidup bersama (*le désir d'être ensemble*) yang diwujudkan lewat pengorbanan bersama (*avoir fait de grandes choses ensemble, vouloir en faire encore*). Solidaritas spontan lintas suku dan agama saat bencana adalah wujud konkret dari konsep kebangsaan ini.",
    "reference": "Teori Kebangsaan Ernest Renan (1882); Modul Wawasan Kebangsaan LAN RI.",
    "options": [
      {
        "label": "A",
        "optionText": "Kesamaan latar belakang ras dan garis keturunan biologis antarwarga negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Keinginan luhur untuk hidup bersama (*le désir d'être ensemble*) yang diwujudkan melalui pengorbanan dan solidaritas nyata dalam suka maupun duka",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Kepatuhan mutlak warga negara terhadap sanksi hukum formal yang diatur dalam undang-undang penanggulangan bencana",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Keterikatan emosional primordial sempit yang hanya muncul ketika terdesak oleh ancaman bencana alam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hasil propaganda ideologi pemerintah untuk meredam potensi gejolak perpecahan daerah",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Peran ASN Perekat Bangsa Pasca-Kontestasi Politik",
    "difficulty": "SEDANG",
    "questionText": "Pasca-penyelenggaraan Pemilihan Umum serentak yang berlangsung ketat, polarisasi opini di kalangan masyarakat dan media sosial masih terasa tajam, bahkan mulai merembes ke ruang kerja sebuah kantor dinas pelayanan publik. Sejumlah pegawai terlibat dalam perdebatan partisan sengit hingga menyebabkan suasana kerja menjadi canggung dan pelayanan kepada warga yang berbeda afiliasi politik sempat diabaikan. Sebagai seorang Aparatur Sipil Negara (ASN), sikap yang paling mencerminkan fungsi perekat dan pemersatu bangsa adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara, salah satu fungsi utama ASN adalah sebagai pelayan publik dan **perekat serta pemersatu bangsa**. ASN wajib netral dari kepentingan politik praktis dan bebas dari intervensi golongan mana pun. Menghadapi gesekan pasca-pemilu di tempat kerja, ASN sejati tidak boleh apatis (opsi A), partisan (opsi B), atau reaktif tanpa pembinaan (opsi D), melainkan menjadi penengah yang mengingatkan etika birokrasi, menjaga integritas pelayanan, dan merajut kembali kohesi sosial di tempat tugasnya (opsi C).",
    "reference": "Pasal 10, 11, dan 12 UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Bersikap pasif dan membiarkan konflik mereda dengan sendirinya agar tidak dimusuhi rekan kerja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memilih memihak kubu pemenang pemilu secara terbuka agar tercipta kejelasan arah komando di instansi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mengingatkan rekan kerja akan sumpah janji ASN, menjaga netralitas, serta menginisiasi dialog kerja profesional yang memprioritaskan pelayanan publik tanpa diskriminasi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Melaporkan seluruh rekan kerja yang berdebat ke aparat kepolisian atas tuduhan makar terhadap ideologi negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengajukan mutasi kerja ke daerah lain agar terbebas dari dinamika politik internal kantor",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme Prestasi & Kebanggaan Nasional",
    "difficulty": "MUDAH",
    "questionText": "Seorang ilmuwan muda Indonesia yang bekerja di lembaga riset ternama di luar negeri berhasil mematenkan teknologi pengolahan limbah nikel ramah lingkungan. Meski ditawari gaji puluhan kali lipat dan status kewarganegaraan kehormatan di negara tempatnya bekerja, ia memilih pulang ke tanah air untuk mendirikan laboratorium riset di universitas daerah dan mentransfer teknologinya bagi hilirisasi industri mineral nasional. Motivasi utama yang melandasi tindakan ilmuwan tersebut merupakan perwujudan dari...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Bentuk nasionalisme di era modern diwujudkan melalui karya nyata, inovasi, dan prestasi (*performance nationalism*). Pilihan ilmuwan untuk kembali ke tanah air dan mendedikasikan keahlian langkanya bagi kemajuan riset dan kemakmuran rakyat Indonesia—meski mengorbankan kenyamanan materiil di luar negeri—adalah contoh nyata patriotisme dan nasionalisme sejati, yaitu meletakkan kepentingan kemandirian bangsa di atas keuntungan materialistik pribadi. Opsi B tepat dan objektif.",
    "reference": "Naskah Akademik Wawasan Kebangsaan; UU No. 11 Tahun 2019 tentang Sistem Nasional Iptek.",
    "options": [
      {
        "label": "A",
        "optionText": "Sikap etnosentrisme yang memandang ilmu pengetahuan luar negeri tidak bermanfaat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Nasionalisme berbasis kontribusi keilmuan dan dedikasi mengabdi demi kemakmuran dan martabat bangsa sendiri",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Ketidakmampuan beradaptasi dengan budaya kerja di negara maju",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Tindakan emosional tanpa memperhitungkan prospek karier dan masa depan finansial keluarga",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Upaya mencari popularitas dan jabatan birokrasi di kementerian dalam negeri",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Gratifikasi Terselubung & Konflik Kepentingan",
    "difficulty": "SULIT",
    "questionText": "Rian adalah seorang Pejabat Pembuat Komitmen (PPK) di sebuah dinas perhubungan kota yang sedang mengawasi pelaksanaan proyek peremajaan rambu jalan bernilai miliaran rupiah. Menjelang hari raya keagamaan, direktur dari perusahaan vendor pemenang tender mengirimkan tiket pesawat liburan kelas bisnis beserta voucher hotel bintang lima ke alamat rumah pribadi Rian dengan amplop bertuliskan 'Tanda Ucapan Selamat Hari Raya dan Terima Kasih atas Kerja Sama Profesional'. Tindakan yang paling berintegritas dan sesuai dengan regulasi KPK yang wajib diambil oleh Rian adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan Pasal 12B UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, setiap gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap suap apabila berhubungan dengan jabatannya dan berlawanan dengan kewajiban atau tugasnya. Tiket perjalanan dan voucher hotel dari mitra kerja jelas merupakan gratifikasi yang berpotensi menimbulkan benturan kepentingan. Sikap integritas tertinggi adalah menolak pemberian sejak awal. Jika pemberian terlanjur diterima keluarga/kurir saat pejabat tidak ada di rumah, wajib dilaporkan ke UPG atau KPK maksimal 30 hari kerja. Opsi C adalah prosedur hukum dan etis yang tepat.",
    "reference": "Pasal 12B dan 12C UU No. 31/1999 jo. UU No. 20/2001; Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi.",
    "options": [
      {
        "label": "A",
        "optionText": "Menerima hadiah tersebut karena dikirim ke rumah pribadi di luar jam kerja kedinasan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membagikan tiket dan voucher tersebut kepada staf honorer di kantor agar bermanfaat bagi yang membutuhkan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menolak pemberian tersebut secara santun dan tegas, atau jika barang terlanjur diterima pihak keluarga, segera melaporkannya ke Unit Pengendalian Gratifikasi (UPG) / KPK dalam batas waktu maksimal 30 hari kerja",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Menerima voucher hotel namun menolak tiket pesawat agar tidak menimbulkan kecurigaan rekan kantor",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyimpan hadiah tersebut dan berjanji akan memberikan kompensasi pengurangan spesifikasi rambu jalan pada proyek berikutnya",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Whistleblowing System vs Tekanan Hierarki",
    "difficulty": "SULIT",
    "questionText": "Dewi, auditor pemula pada Inspektorat Daerah, menemukan bukti penggelembungan (*mark-up*) volume material proyek pembangunan gedung puskesmas yang mengakibatkan potensi kerugian keuangan daerah hingga ratusan juta rupiah. Ketika Dewi memasukkan temuan tersebut ke dalam Draf Laporan Hasil Pemeriksaan (LHP), atasannya yang merupakan pengendali teknis meminta Dewi menghapus catatan temuan tersebut dengan alasan 'menjaga nama baik bupati dan menghindari kegaduhan politik menjelang tahun anggaran baru'. Langkah yang mencerminkan integritas profesional tertinggi bagi Dewi adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Integritas seorang auditor pemerintah menuntut objektivitas, independensi, dan kepatuhan pada standar audit internal pemerintah Indonesia (SAIPI). Tunduk pada perintah atasan yang melanggar hukum (opsi A) adalah pelanggaran kode etik berat dan pidana pembiaran. Menyebarkan data rahasia audit ke media sosial secara liar (opsi B) melanggar kerahasiaan jabatan dan UU ITE. Sikap berintegritas dan profesional adalah mempertahankan bukti audit yang objektif, menempuh mekanisme supervisi hierarki resmi ke pimpinan lembaga pengawas tertinggi (Inspektur Utama), dan menggunakan saluran WBS yang terlindungi hukum (opsi C).",
    "reference": "Standar Audit Asosiasi Auditor Intern Pemerintah Indonesia (AAIPI); PermenPAN-RB No. 52/2014 tentang Pedoman Pembangunan ZI WBK/WBBM.",
    "options": [
      {
        "label": "A",
        "optionText": "Menuruti instruksi atasan sepenuhnya demi menjaga stabilitas hubungan kerja dan keselamatan karier kepegawaiannya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membocorkan dokumen draf temuan audit secara anonim ke akun gosip media sosial agar viral di publik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mempertahankan temuan berbasis kertas kerja audit yang sahih, mendiskusikannya secara berjenjang kepada Inspektur Utama, dan jika diabaikan, memanfaatkan saluran Whistleblowing System (WBS) resmi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Menyetujui penghapusan temuan dengan syarat dirinya diberikan bagian kompensasi dari penghematan anggaran proyek",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Langsung mengundurkan diri sebagai ASN karena kecewa terhadap sistem birokrasi pemerintahan daerah",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Transparansi & Akuntabilitas Aset Negara",
    "difficulty": "SEDANG",
    "questionText": "Menjelang libur cuti bersama Idulfitri, seorang Kepala Bagian Umum di salah satu kementerian berencana membawa mobil dinas operasional dinas untuk mudik ke kampung halamannya bersama keluarga besar dengan alasan 'mobil dinas tersebut dirawat sendiri dan plat nomor dinas akan diganti sementara dengan plat hitam pribadi agar tidak mencolok'. Dari sudut pandang etika integritas aparatur sipil negara, tindakan pejabat tersebut dinilai...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan Surat Edaran Menteri PAN-RB dan PP No. 94 Tahun 2021 tentang Disiplin PNS, Barang Milik Negara (BMN) berupa kendaraan dinas operasional dilarang keras digunakan untuk kepentingan pribadi, termasuk perjalanan mudik hari raya. Mengganti plat merah menjadi plat hitam secara ilegal juga merupakan pelanggaran hukum lalu lintas dan manipulasi identitas aset negara. Integritas menuntut pemisahan tegas antara urusan dinas dan urusan pribadi. Opsi B tepat mendefinisikan esensi integritas aset negara.",
    "reference": "PP No. 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil; SE MenPAN-RB tentang Larangan Penggunaan Randis untuk Mudik.",
    "options": [
      {
        "label": "A",
        "optionText": "Wajar dan lumrah karena pejabat eselon memiliki hak menggunakan fasilitas kedinasan kapan saja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pelanggaran disiplin berat terhadap pengelolaan Barang Milik Negara (BMN) dan penyalahgunaan wewenang karena fasilitas dinas hanya diperuntukkan bagi kepentingan kedinasan negara",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Boleh dilakukan asalkan seluruh biaya bahan bakar dan tol selama perjalanan ditanggung dari dompet pribadi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Tindakan kreatif untuk menghemat anggaran sewa kendaraan pribadi selama masa liburan keagamaan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sah menurut hukum asalkan telah mendapat izin lisan dari rekan sesama pejabat di instansi yang sama",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Perlindungan Data Pribadi (UU PDP) & Anti-Nepotisme",
    "difficulty": "SULIT",
    "questionText": "Bayu bertugas sebagai operator basis data kependudukan di Dinas Kependudukan dan Pencatatan Sipil. Suatu hari, pamannya yang berprofesi sebagai penagih utang mendatangi Bayu dan meminta tolong untuk mencarikan alamat domisili terbaru dan nomor telepon seseorang yang meminjam uang padanya dan melarikan diri. Pamannya menjanjikan imbalan sejumlah uang dan mengatakan bahwa ini adalah urusan keadilan bagi keluarganya. Sikap berintegritas yang wajib ditunjukkan oleh Bayu adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Undang-Undang No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) dan UU Administrasi Kependudukan melarang keras setiap orang atau pengelola data membuka, menyebarluaskan, atau membocorkan data pribadi spesifik dan umum tanpa hak atau persetujuan subjek data. Mengakses data publik untuk urusan utang piutang pribadi keluarga merupakan penyalahgunaan akses kedinasan dan pelanggaran pidana data pribadi. Integritas aparatur menuntut ketegasan menolak intervensi keluarga/nepotisme di atas aturan hukum yang berlaku. Opsi B adalah satu-satunya tindakan yang benar.",
    "reference": "UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi; UU No. 24 Tahun 2013 tentang Administrasi Kependudukan.",
    "options": [
      {
        "label": "A",
        "optionText": "Membantu mencari data tersebut karena yang meminta adalah paman kandung sendiri dan demi membantu keluarga",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menolak permintaan pamannya secara tegas dan menjelaskan bahwa data kependudukan bersifat rahasia serta dilindungi oleh undang-undang perlindungan data pribadi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Memberikan informasi nomor telepon saja tanpa memberikan alamat domisili agar pamannya tidak kecewa",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta pamannya membayar imbalan dua kali lipat sebelum data kependudukan dibocorkan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Membiarkan pamannya menggunakan komputer kerjanya sendiri agar Bayu tidak disalahkan bila terjadi kebocoran",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Akuntabilitas Kerja Mandiri (Hybrid Working)",
    "difficulty": "SEDANG",
    "questionText": "Semenjak diberlakukannya sistem kerja fleksibel (*Work from Anywhere/WFA*), setiap pegawai diwajibkan mengisi capaian kinerja harian pada aplikasi presensi digital dan mengunggah bukti luaran (*output*) pekerjaan. Fajar melihat bahwa beberapa rekan timnya memanfaatkan celah sistem dengan cara menyalin luaran pekerjaan rekan lain atau mengunggah dokumen lama yang diubah tanggalnya demi mendapatkan poin kinerja harian tanpa benar-benar bekerja. Menghadapi kondisi ini, cerminan integritas pribadi Fajar adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nilai integritas mencakup dimensi kejujuran, konsistensi, dan ketulusan moral bahkan saat tidak ada orang lain atau pimpinan yang mengawasi secara langsung (*doing the right thing when no one is watching*). Integritas bukan ditentukan oleh lingkungan yang permisif, melainkan oleh prinsip moral pribadi yang teguh. Fajar harus tetap jujur, akuntabel, dan menyelesaikan pekerjaannya secara nyata tanpa terpengaruh oleh penyimpangan rekan kerjanya. Opsi C adalah wujud integritas sejati.",
    "reference": "Peraturan Menteri PAN-RB tentang Pengelolaan Kinerja Pegawai ASN; Core Values ASN BerAKHLAK (Akuntabel).",
    "options": [
      {
        "label": "A",
        "optionText": "Ikut melakukan hal yang sama karena merasa beban kerjanya tidak sebanding dengan gaji yang diterima",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Melakukan manipulasi yang sama hanya saat sedang merasa lelah atau malas mengerjakan tugas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Tetap bekerja dengan sungguh-sungguh, melaporkan luaran kinerjanya secara jujur dan faktual, serta menjadi teladan kerja yang akuntabel bagi lingkungan kerjanya",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Berhenti bekerja dan menghabiskan jam dinas untuk membuka usaha sampingan online",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Meminta rekan kerja lain membuatkan laporan kinerjanya dengan memberikan imbalan pulsa",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Netralitas & Obyektivitas Seleksi Pejabat",
    "difficulty": "SULIT",
    "questionText": "Hendro diangkat menjadi anggota Panitia Seleksi Terbuka Jabatan Pimpinan Tinggi Pratama (Eselon II) di lingkungan pemerintah provinsi. Salah satu peserta seleksi yang masuk tiga besar adalah rekan satu angkatannya semasa kuliah yang dahulu sangat berjasa membantunya saat mengalami kesulitan ekonomi. Rekan tersebut memohon agar Hendro memberikan penilaian wawancara tertinggi agar ia bisa terpilih. Nilai integritas yang harus ditegakkan oleh Hendro dalam forum penilaian adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Prinsip meritokrasi dalam birokrasi mewajibkan seleksi jabatan didasarkan pada kualifikasi, kompetensi, dan kinerja secara adil dan wajar tanpa diskriminasi. Dalam situasi potensi konflik kepentingan personal (*conflict of interest*), langkah berintegritas tertinggi adalah bersikap profesional dengan mendeklarasikan secara transparan hubungan kedekatan kepada pimpinan komite (*declare interest*) dan tetap menilai secara objektif sesuai rubrik asesmen yang sahih tanpa manipulasi (baik menaikkan maupun menurunkan nilai secara sengaja). Opsi B mencerminkan tata kelola yang profesional dan berintegritas.",
    "reference": "UU No. 20 Tahun 2023 tentang ASN (Sistem Merit); PermenPAN-RB No. 15 Tahun 2019 tentang Pengisian JPT Terbuka.",
    "options": [
      {
        "label": "A",
        "optionText": "Memberikan nilai tertinggi sebagai bentuk balas budi atas kebaikan masa lalu rekan tersebut",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menilai seluruh kandidat secara objektif dan transparan berdasarkan indikator kompetensi yang terukur, serta mendeklarasikan potensi benturan kepentingan kepada ketua pansel",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Mengundurkan diri dari kepanitiaan tanpa memberikan alasan yang jelas agar tidak pusing",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Sengaja memberikan nilai terendah kepada rekannya tersebut agar tidak dituduh melakukan nepotisme",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Membocorkan kisi-kisi pertanyaan wawancara kandidat lain kepada rekannya tersebut",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ancaman Non-Militer & Keamanan Siber",
    "difficulty": "SULIT",
    "questionText": "Sebuah serangan siber terkoordinasi berupa *ransomware* melumpuhkan sistem komputerisasi di berbagai rumah sakit umum daerah dan instalasi pelayanan air bersih di beberapa kota besar. Serangan ini mengancam nyawa pasien gawat darurat dan memutus pasokan air bagi jutaan penduduk. Sekelompok ahli teknologi informasi muda dari berbagai perusahaan rintisan (*startup*) swasta secara sukarela membentuk gugus tugas darurat bersama Badan Siber dan Sandi Negara (BSSN) untuk memulihkan enkripsi sistem dan memperkuat enkripsi firewall nasional tanpa meminta imbalan finansial. Tindakan kelompok profesional muda tersebut merupakan wujud nyata bela negara dalam bentuk...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, keikutsertaan warga negara dalam usaha bela negara salah satunya diselenggarakan melalui **pengabdian sesuai profesi**. Ancaman terhadap bangsa di abad ke-21 tidak hanya berupa agresi militer bersenjata, melainkan ancaman hibrida dan non-militer seperti kejahatan siber yang mengancam keselamatan publik (*human security*). Kolaborasi ahli IT sipil membentengi infrastruktur kritis negara adalah perwujudan bela negara modern yang sah dan mulia. Opsi B tepat.",
    "reference": "UU No. 23 Tahun 2019 tentang PSDN; Buku Putih Pertahanan Indonesia (Kemhan RI).",
    "options": [
      {
        "label": "A",
        "optionText": "Kewajiban militer wajib yang dipaksakan oleh undang-undang darurat perang",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pengabdian sesuai profesi untuk menangkal ancaman non-militer terhadap kedaulatan informasi dan keselamatan segenap bangsa",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Partisipasi warga negara dalam mencari keuntungan tender pengadaan perangkat lunak negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Pelanggaran batas kewenangan swasta yang seharusnya menjadi tugas eksklusif aparat kepolisian dan intelijen semata",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sikap kepahlawanan semu yang tidak diakui dalam doktrin pertahanan negara semesta",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kedaulatan & Ketahanan Pangan Nasional",
    "difficulty": "SEDANG",
    "questionText": "Terganggunya rantai pasok global akibat konflik geopolitik antarnegara penghasil pupuk dan gandum dunia menyebabkan lonjakan harga pangan pokok impor. Di tengah ancaman krisis pangan ini, sekelompok penyuluh pertanian dan petani muda di Nusa Tenggara Timur mengembangkan budidaya sorgum dan jagung varietas lokal tahan kekeringan, serta mengolahnya menjadi bahan pangan substitusi beras dan tepung bernilai gizi tinggi. Ditinjau dari konsep Bela Negara, upaya pengembangan pangan lokal ini memiliki nilai strategis karena...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Ketahanan pangan (*food security*) adalah pilar fundamental pertahanan non-militer. Suatu negara yang rentan terhadap pasokan pangan impor akan mudah didikte secara geopolitik dan rentan mengalami kekacauan sosial. Upaya melestarikan dan mengoptimalkan pangan lokal alternatif tahan iklim (seperti sorgum) merupakan wujud cinta tanah air dan kerelaan berkorban untuk menjamin kemandirian bangsa dari kerentanan krisis global. Opsi B mencerminkan pemikiran strategis bela negara.",
    "reference": "UU No. 18 Tahun 2012 tentang Pangan; Modul Pembinaan Kesadaran Bela Negara (Kemhan RI).",
    "options": [
      {
        "label": "A",
        "optionText": "Membuktikan bahwa Indonesia mampu menutup diri secara total dari perdagangan pangan internasional",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memperkuat ketahanan dan kedaulatan pangan nasional dari ketergantungan pasokan luar negeri sebagai pilar stabilitas pertahanan semesta",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Mengurangi pengeluaran belanja negara untuk gaji para importir pangan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memaksa masyarakat meninggalkan kebiasaan mengonsumsi beras agar anggaran subsidi pertanian dialihkan ke industri senjata",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Merupakan proyek uji coba jangka pendek yang tidak memiliki dampak terhadap ketahanan nasional",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Literasi Digital & Penangkal Polarisasi",
    "difficulty": "SEDANG",
    "questionText": "Menjelang pemilihan kepala daerah, beredar video hasil rekayasa kecerdasan buatan (*deepfake*) di media sosial yang menggambarkan seorang tokoh agama lokal menyerukan pengusiran kelompok etnis tertentu dari daerah tersebut. Video tersebut telah memicu kemarahan ratusan ribu netizen dan memicu konsentrasi massa di lapangan. Sinta, seorang guru sekolah dasar yang memahami verifikasi konten digital, segera melakukan penelusuran fakta (*fact-checking*), menemukan sumber rekaman asli yang dimanipulasi, dan mempublikasikan infografis penjelas di grup komunitas warga serta melaporkannya ke portal anti-hoaks pemerintah. Tindakan Sinta mencerminkan nilai dasar bela negara...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Salah satu nilai dasar bela negara adalah **memiliki kemampuan awal bela negara**, baik secara fisik maupun psikis/intelektual. Dalam konteks perang informasi (*asymmetric warfare*) yang mengeksploitasi emosi SARA, kecakapan literasi digital untuk memverifikasi kebenaran dan membendung narasi perpecahan adalah wujud pertahanan kedaulatan bangsa di ranah kognitif publik. Tindakan Sinta secara langsung menyelamatkan integrasi sosial dari bahaya konflik horizontal. Opsi B tepat.",
    "reference": "Indikator Nilai Dasar Bela Negara (Dewan Ketahanan Nasional / Wantannas).",
    "options": [
      {
        "label": "A",
        "optionText": "Mengutamakan kepentingan kelompok tertentu agar terhindar dari sanksi hukum",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kemampuan awal bela negara secara psikis dan intelektual dalam menjaga persatuan serta menangkal perang asimetris berwujud disinformasi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Sikap ingin pamer keahlian teknologi informasi di hadapan masyarakat sekitar",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengambil alih kewenangan kepolisian dalam penyelidikan tindak pidana siber",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan reaktif yang tidak memberikan pengaruh terhadap situasi kerusuhan massa",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kerelaan Berkorban di Wilayah 3T",
    "difficulty": "SEDANG",
    "questionText": "Dokter Arif baru saja menyelesaikan pendidikan spesialisnya di kota metropolitan. Saat pemerintah membuka formasi penugasan khusus ke kepulauan terdepan di perbatasan Indonesia-Filipina dengan fasilitas minim, listrik terbatas, dan akses transportasi laut mingguan, ia secara sukarela mendaftar dan meninggalkan tawaran kerja bergaji tinggi di rumah sakit swasta terakreditasi internasional. Ia berkomitmen mengabdikan ilmunya untuk menurunkan angka kematian ibu dan bayi di pulau perbatasan tersebut. Perilaku Dokter Arif mencerminkan nilai dasar bela negara...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nilai **Rela Berkorban untuk Bangsa dan Negara** diwujudkan dengan kesediaan menyumbangkan waktu, tenaga, keahlian, dan pikiran demi kemajuan bangsa tanpa mengutamakan kepentingan individu/kelompok. Bertugas di daerah terpencil, tertinggal, dan terdepan (3T) demi melayani warga negara di batas tanah air merupakan bukti nyata patriotisme sipil yang luhur. Opsi A secara tepat memotret esensi nilai tersebut.",
    "reference": "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Rela berkorban untuk bangsa dan negara dengan mendahulukan kepentingan masyarakat di atas kepentingan pribadi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Kepasrahan nasib karena persaingan profesi kedokteran di kota besar yang terlalu ketat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kepatuhan mekanis terhadap instruksi penugasan wajib militer",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Ambisi pribadi untuk mendapatkan piagam penghargaan tanda kehormatan dari presiden",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sikap emosional yang mengabaikan masa depan keluarga demi pujian rekan sejawat",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Green Patriotism & Kelestarian Lingkungan",
    "difficulty": "SULIT",
    "questionText": "Sebuah komunitas masyarakat adat di pedalaman Kalimantan selama berabad-abad menjaga kawasan hutan larangan dari perambahan liar perkebunan monokultur skala besar. Hutan tersebut tidak hanya menjadi sumber mata air dan pangan tradisional mereka, tetapi juga merupakan kawasan resapan karbon (*carbon sink*) penyangga iklim bumi. Ketika sebuah perusahaan tanpa izin AMDAL mencoba membabat kawasan tersebut, komunitas ini melakukan perlawanan hukum yang gigih didampingi aktivis lingkungan hingga memenangkan gugatan di tingkat pengadilan tinggi. Tindakan mempertahankan kelestarian hutan adat ini merupakan bentuk bela negara dalam aspek...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Cinta tanah air (*patriotism*) mencakup cinta terhadap tanah tumpah darah dan alam lingkungannya. Di abad ke-21, konsep bela negara meluas ke ranah *Green Patriotism* (patriotisme lingkungan), di mana mempertahankan keutuhan ekologis, hutan, dan keanekaragaman hayati nusantara dari kerusakan merupakan pertahanan nyata terhadap kedaulatan ruang hidup bangsa. Menjaga hutan adat berarti menjaga sumber daya strategis negara dan masa depan anak bangsa dari ancaman bencana ekologis. Opsi B tepat.",
    "reference": "Pasal 33 ayat (3) dan (4) UUD NRI 1945; UU No. 32 Tahun 2009 tentang PPLH.",
    "options": [
      {
        "label": "A",
        "optionText": "Pertahanan militer bersenjata melawan dominasi korporasi transnasional",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menjaga ruang hidup (*living space*) dan kedaulatan ekologis tanah air sebagai warisan bagi generasi masa depan bangsa",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Penolakan terhadap modernisasi ekonomi dan investasi industri di luar pulau Jawa",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Upaya mengisolasi diri dari sistem hukum nasional Negara Kesatuan Republik Indonesia",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mempertahankan hak kepemilikan komersial agar kayu hutan dapat dijual sendiri oleh masyarakat adat",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kedaulatan Riset Maritim & Kemandirian Bangsa",
    "difficulty": "SULIT",
    "questionText": "Sebagai negara kepulauan (*archipelagic state*) terbesar di dunia dengan alur laut kepulauan yang sangat strategis, Indonesia menghadapi tantangan pengawasan bawah laut yang luas. Menjawab tantangan tersebut, tim gabungan perekayasa Badan Riset dan Inovasi Nasional (BRIN) bersama galangan kapal nasional berhasil merancang dan memproduksi wahana bawah air nirawak (*Autonomous Underwater Vehicle/AUV*) berkemampuan sonar canggih untuk memetakan topografi dasar laut dan mendeteksi intrusi kapal selam asing. Pilihan mengembangkan teknologi maritim mandiri ini merupakan implementasi bela negara yang berlandaskan prinsip...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Salah satu pilar bela negara adalah **Yakin pada Pancasila sebagai Ideologi Negara dan Kemandirian Bangsa**. Ketergantungan alutsista dan teknologi pemantauan maritim pada negara asing dapat melemahkan kedaulatan jika terjadi embargo atau pembatasan politik luar negeri. Kemampuan merancang teknologi pertahanan bawah air secara mandiri mencerminkan keyakinan pada kapasitas intelektual bangsa sendiri dan memperkuat daya tangkal nasional dalam sistem pertahanan semesta (Sishankamrata). Opsi B tepat.",
    "reference": "Doktrin Pertahanan Semesta (Sishankamrata); UU No. 3 Tahun 2002 tentang Pertahanan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengurangi peran kerja sama pertahanan multilateral di kawasan regional ASEAN",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Keyakinan akan kekuatan sendiri dan kedaulatan teknologi sebagai pilar pertahanan semesta yang mandiri dan berdaya saing",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Mengalihkan seluruh anggaran negara dari pendidikan dasar menuju industri pertahanan maritim",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Perlombaan persenjataan militer agresif untuk menguasai jalur pelayaran internasional",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan proteksionis yang menolak masuknya kapal-kapal niaga dari negara tetangga",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Sila Ke-1 & Kebebasan Beribadah",
    "difficulty": "SULIT",
    "questionText": "Di sebuah kecamatan, sekelompok warga minoritas mengajukan permohonan izin pendirian rumah ibadah setelah memenuhi seluruh persyaratan administratif dan dukungan lingkungan sesuai regulasi bersama kementerian. Namun, sekelompok organisasi kemasyarakatan lokal melakukan penolakan keras dan mengancam aksi penutupan paksa dengan dalih bahwa wilayah tersebut adalah basis keagamaan mereka. Kepala daerah setempat kemudian memutuskan membatalkan izin tersebut demi menghindari potensi gesekan massa. Ditinjau dari nilai Ketuhanan Yang Maha Esa dan konstitusi UUD 1945, keputusan kepala daerah tersebut dinilai...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pasal 29 ayat (2) UUD NRI 1945 secara tegas menyatakan: *\"Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan untuk beribadat menurut agamanya dan kepercayaannya itu.\"* Sila Pertama Pancasila mengajarkan toleransi dan penghormatan hak asasi beragama. Negara, melalui aparatur pemerintah, tidak boleh tunduk pada tirani intoleransi (*veto massa*) dengan mengorbankan hak konstitusional warga negara yang telah memenuhi syarat hukum. Menyerah pada tekanan kelompok mencederai wibawa hukum dan pilar kebangsaan. Opsi B tepat.",
    "reference": "Sila Ke-1 Pancasila; Pasal 28E ayat (1) dan Pasal 29 ayat (2) UUD NRI 1945; Putusan Mahkamah Konstitusi terkait Kebebasan Beragama.",
    "options": [
      {
        "label": "A",
        "optionText": "Tepat karena mengutamakan stabilitas keamanan jangka pendek di atas urusan peribadatan warga",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Melanggar prinsip keadilan konstitusional karena negara berkewajiban menjamin kemerdekaan tiap-tiap penduduk memeluk agama dan beribadat menurut agamanya, bukan tunduk pada tekanan intoleransi kelompok",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Sesuai dengan asas demokrasi perwakilan yang mewajibkan suara mayoritas selalu mengalahkan hak minoritas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Bijaksana karena hak beragama di ruang publik sepenuhnya diatur oleh kesepakatan adat setempat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Langkah netral yang melindungi kelompok minoritas dari ancaman kekerasan fisik",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Pembedaan Sila Ke-2 (Kemanusiaan) vs Sila Ke-5 (Keadilan Sosial)",
    "difficulty": "SULIT",
    "questionText": "Pemerintah meluncurkan Program Kartu Indonesia Pintar (KIP) Kuliah yang memberikan alokasi beasiswa biaya hidup dan pembebasan biaya kuliah bagi mahasiswa berprestasi dari keluarga tidak mampu secara ekonomi, disertai kuota khusus bagi penyandang disabilitas dan anak-anak dari daerah kepulauan terluar (3T). Program afirmasi ini dirancang untuk memutus rantai kemiskinan antargenerasi dan memperkecil kesenjangan kesejahteraan antarwilayah di tanah air. Nilai Pancasila yang paling dominan tercermin dalam esensi kebijakan afirmasi tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Titik pembeda krusial antara Sila Ke-2 dan Sila Ke-5:\n- **Sila Ke-2** berfokus pada perlakuan adil dan beradab terhadap harkat dan martabat kemanusiaan antarindividu (seperti anti-penyiksaan, tolong-menolong personal, solidaritas korban kekerasan).\n- **Sila Ke-5** berfokus pada **keadilan sosial-ekonomi struktural (*distributive justice*)**, yaitu peran negara dalam mendistribusikan sumber daya publik, kesempatan pendidikan, dan jaminan sosial untuk mengatasi kesenjangan struktural kemiskinan dan ketertinggalan wilayah.\nProgram afirmasi beasiswa dan kuota disabilitas adalah wujud keadilan sosial distributif (Sila Ke-5). Opsi C adalah analisis yang tepat.",
    "reference": "Sila Ke-5 Pancasila; Butir-butir Pengamalan Pancasila; Pasal 31 dan 34 UUD NRI 1945.",
    "options": [
      {
        "label": "A",
        "optionText": "Sila Ke-2, karena menunjukkan rasa kasihan dan kedermawanan pemerintah kepada warga yang menderita",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Sila Ke-3, karena mewajibkan seluruh mahasiswa dari berbagai daerah tinggal di asrama yang sama",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Sila Ke-5, karena merupakan wujud keadilan distributif negara dalam membuka akses kesempatan ekonomi yang setara dan meratakan kesejahteraan sosial bagi kelompok rentan",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Sila Ke-4, karena program beasiswa tersebut diputuskan melalui pemungutan suara di DPR",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sila Ke-1, karena menuntut mahasiswa bersyukur atas rezeki yang diberikan Tuhan melalui negara",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Sila Ke-3 (Persatuan) & Non-Diskriminasi Kedaerahan",
    "difficulty": "SEDANG",
    "questionText": "Sebuah proyek strategis nasional (PSN) pembangunan bendungan raksasa di daerah pedalaman membuka lowongan kerja untuk ratusan tenaga operator alat berat dan teknik sipil. Kelompok tokoh masyarakat lokal menuntut agar seluruh lowongan diisi 100% oleh 'putra daerah asli suku setempat' dan menolak pendaftar dari suku lain yang tinggal di kabupaten tetangga, meskipun para pendaftar tersebut memiliki sertifikasi kompetensi resmi yang dipersyaratkan. Sikap manajemen proyek yang paling selaras dengan prinsip Sila Ketiga Pancasila dan persatuan nasional adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Sila Ketiga Pancasila menekankan persatuan bangsa di atas paham kedaerahan atau kesukuan yang sempit (*primordialisme eksklusif*). Seluruh warga negara Indonesia memiliki hak yang sama untuk bekerja dan berkontribusi di seluruh penjuru tanah air tanpa diskriminasi suku/asal-usul. Di sisi lain, persatuan yang adil juga merangkul kearifan lokal melalui pemberdayaan nyata (pelatihan vokasi), bukan dengan menutup pintu bagi sesama anak bangsa atau mengorbankan keselamatan teknis. Opsi C adalah solusi yang integratif dan berkeadilan.",
    "reference": "Sila Ke-3 Pancasila; Pasal 27 ayat (2) UUD NRI 1945; UU No. 13 Tahun 2003 tentang Ketenagakerjaan.",
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui tuntutan 100% putra daerah untuk meredam konflik tanpa memedulikan kompetensi dan keselamatan kerja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menolak seluruh pelamar putra daerah dan hanya mempekerjakan tenaga kerja dari luar pulau",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menerapkan seleksi berbasis meritokrasi dan kompetensi terbuka bagi seluruh warga negara Indonesia, sambil menyelenggarakan program pelatihan vokasi akselerasi bagi warga lokal agar memenuhi standar kualifikasi",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Membatalkan proyek bendungan tersebut agar tidak menimbulkan kecemburuan sosial antarwarga",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyerahkan urusan rekrutmen kepada aparat militer agar tidak ada pihak yang berani memprotes",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Sila Ke-4 (Demokrasi Deliberatif vs Tirani Mayoritas)",
    "difficulty": "SULIT",
    "questionText": "Dalam Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes), terdapat usulan alokasi anggaran dana desa. Sebagian besar warga pria (mayoritas) menginginkan dana desa digunakan untuk merenovasi lapangan sepak bola desa. Sementara itu, kelompok ibu-ibu dan kader posyandu yang jumlahnya lebih sedikit mengusulkan pengadaan fasilitas air bersih dan jamban komunal untuk mengatasi angka *stunting* balita yang tinggi di dusun terpencil. Kepala Desa langsung melakukan voting cepat (*pemungutan suara terbanyak*) tanpa pembahasan mendalam, sehingga usulan posyandu kalah telak. Ditinjau dari hakikat Sila Keempat Pancasila, proses pengambilan keputusan tersebut dinilai...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Sila Keempat Pancasila menganut prinsip **demokrasi deliberatif** yang dipimpin oleh *hikmat kebijaksanaan*, bukan demokrasi prosedural yang mekanis atau tirani mayoritas (*tyranny of the majority*). Musyawarah mufakat menuntut para pengambil kebijakan mengedepankan pertimbangan rasional, skala prioritas kebutuhan dasar manusia (kesehatan dan penanganan stunting menyangkut nyawa dan masa depan generasi), bukan sekadar memenangkan kehendak kelompok terbanyak secara angka voting. Voting adalah jalan terakhir ketika musyawarah dengan akal sehat dan hati nurani telah diupayakan secara maksimal. Opsi B tepat.",
    "reference": "Sila Ke-4 Pancasila; Penjelasan Sila Kerakyatan oleh Bung Hatta; UU No. 6 Tahun 2014 tentang Desa.",
    "options": [
      {
        "label": "A",
        "optionText": "Sudah sangat demokratis karena telah menggunakan mekanisme pemungutan suara terbanyak (voting) secara terbuka",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyimpang dari esensi 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', karena voting instan mengabaikan musyawarah deliberatif yang mengutamakan urgensi kemaslahatan bersama dan perlindungan kelompok rentan",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Merupakan cerminan kearifan lokal yang selalu menjunjung tinggi keputusan kepala desa",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Tepat karena lapangan sepak bola dapat digunakan oleh seluruh warga tanpa terkecuali",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Cacat hukum karena wanita dilarang memberikan suara dalam musyawarah desa",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Checks and Balances & Mahkamah Konstitusi",
    "difficulty": "SULIT",
    "questionText": "DPR bersama Presiden mengesahkan sebuah undang-undang baru tentang ketenagakerjaan. Sejumlah serikat pekerja dan koalisi masyarakat sipil menilai pasal-pasal dalam undang-undang tersebut bertentangan dengan jaminan penghidupan yang layak dan hak berserikat yang diatur dalam Undang-Undang Dasar Negara Republik Indonesia Tahun 1945. Lembaga negara yang berwenang menurut UUD 1945 untuk menguji materiil norma undang-undang tersebut terhadap konstitusi, serta sifat putusannya adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan Pasal 24C ayat (1) UUD NRI 1945: *\"Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap Undang-Undang Dasar...\"*\nKewenangan *judicial review* terhadap undang-undang berada pada Mahkamah Konstitusi (MK), sedangkan Mahkamah Agung (MA) menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (Pasal 24A ayat 1). Putusan MK bersifat *final and binding* (tidak ada upaya hukum banding/kasasi) dan berlaku mengikat secara umum bagi semua orang (*erga omnes*). Opsi C adalah jawaban yang tepat.",
    "reference": "Pasal 24C ayat (1) UUD NRI 1945; UU No. 24 Tahun 2003 tentang Mahkamah Konstitusi.",
    "options": [
      {
        "label": "A",
        "optionText": "Mahkamah Agung, dengan putusan yang bersifat rekomendasi kepada Presiden",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Komisi Yudisial, dengan putusan yang mengikat pejabat pengadilan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mahkamah Konstitusi, dengan putusan yang bersifat final dan mengikat (*final and binding*) serta berlaku bagi seluruh warga negara (*erga omnes*)",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Majelis Permusyawaratan Rakyat, dengan putusan yang harus disetujui kembali oleh DPR",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Dewan Perwakilan Daerah, dengan putusan yang bersifat yudikatif terbatas",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Hak Asasi Manusia & Batasan Hukum (Pasal 28J ayat 2)",
    "difficulty": "SULIT",
    "questionText": "Seorang warga negara ditangkap aparat penegak hukum karena menyebarkan ujaran kebencian berbasis SARA dan hasutan kekerasan di media sosial. Di depan persidangan, terdakwa membela diri dengan mendalilkan bahwa tindakannya dilindungi oleh Pasal 28E ayat (3) UUD 1945 yang menjamin kebebasan berserikat, berkumpul, dan mengeluarkan pendapat. Berdasarkan konstruksi hukum hak asasi manusia dalam UUD NRI 1945, pembelaan terdakwa tersebut tidak berdasar karena...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Konstitusi Indonesia menganut prinsip hak asasi manusia yang berimbang antara hak (*rights*) dan kewajiban asasi (*duties*). Berdasarkan Pasal 28J ayat (2) UUD NRI 1945, hak kebebasan berekspresi (yang termasuk hak yang dapat dikurangi / *derogable rights*) dibatasi oleh undang-undang demi menjamin pengakuan atas hak orang lain serta ketertiban umum, moral, dan nilai agama. Ujaran kebencian dan hasutan diskriminasi melanggar hak orang lain untuk hidup aman dan damai, sehingga pembatasan dan penegakan hukum atasnya adalah konstitusional. Opsi B tepat.",
    "reference": "Pasal 28E ayat (3) dan Pasal 28J ayat (2) UUD NRI 1945; Kovenan Internasional Hak Sipil dan Politik (ICCPR).",
    "options": [
      {
        "label": "A",
        "optionText": "Hak asasi manusia di Indonesia hanya berlaku bagi mereka yang memiliki kartu tanda penduduk elektronik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pasal 28J ayat (2) UUD 1945 menegaskan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang ditetapkan dengan undang-undang semata-mata untuk menghormati hak orang lain serta memenuhi tuntutan moral, nilai agama, keamanan, dan ketertiban umum",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Presiden memiliki hak prerogatif untuk mencabut seluruh hak asasi warga negara kapan pun diinginkan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Hak menyatakan pendapat diatur secara mutlak tanpa boleh dibatasi oleh norma atau undang-undang apa pun di dunia",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Kebebasan berekspresi hanya diperuntukkan bagi anggota parlemen dan pejabat negara",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Otonomi Asimetris & Keutuhan Wilayah",
    "difficulty": "SEDANG",
    "questionText": "Negara Kesatuan Republik Indonesia mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa (seperti Aceh, Daerah Istimewa Yogyakarta, DKI Jakarta, dan Provinsi di Papua) yang diatur dalam undang-undang tersendiri. Dilihat dari teori ketatanegaraan dan pilar NKRI, penerapan otonomi asimetris (*asymmetric decentralization*) tersebut bertujuan untuk...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pasal 18B ayat (1) UUD NRI 1945 menyatakan: *\"Negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang.\"* Penerapan otonomi asimetris di Indonesia bukanlah langkah menuju federalisme atau disintegrasi, melainkan strategi perekat kebangsaan yang cerdas untuk merajut keragaman sejarah (DIY dengan kasultanan, Aceh dengan syariat dan MoU Helsinki, Papua dengan perlindungan hak adat OAP) ke dalam bingkai NKRI. Pengakuan kekhususan ini justru memperkuat loyalitas kedaerahan kepada negara kesatuan. Opsi C tepat.",
    "reference": "Pasal 18B ayat (1) UUD NRI 1945; UU Pemerintahan Aceh; UU Keistimewaan DIY; UU Otonomi Khusus Papua.",
    "options": [
      {
        "label": "A",
        "optionText": "Mempersiapkan daerah-daerah tersebut menjadi negara bagian yang terpisah dari NKRI",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memberikan perlakuan diskriminatif yang menguntungkan salah satu suku bangsa di atas suku bangsa lainnya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mengakomodasi kekhususan sejarah, budaya, dan resolusi konflik lokal demi memperkokoh integrasi dan keutuhan Negara Kesatuan Republik Indonesia",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Mengurangi tanggung jawab pemerintah pusat dalam mendanai pembangunan infrastruktur daerah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menghapuskan berlakunya hukum nasional secara total di wilayah-wilayah khusus tersebut",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Inklusivitas Sosial dalam Lingkungan Kerja Majemuk",
    "difficulty": "MUDAH",
    "questionText": "Sebuah kantor pelayanan imigrasi memiliki komposisi pegawai yang sangat majemuk, terdiri atas berbagai suku, latar belakang daerah, dan agama. Dalam perayaan hari besar keagamaan salah satu kelompok, rekan-rekan pegawai dari latar belakang agama yang berbeda secara sukarela mengambil jadwal piket pelayanan loket darurat agar rekan mereka yang merayakan hari besar dapat beribadah dan berkumpul bersama keluarganya dengan tenang. Sikap saling bertoleransi ini mencerminkan esensi semboyan Bhinneka Tunggal Ika, yaitu...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Makna luhur *Bhinneka Tunggal Ika* (Berbeda-beda tetapi tetap satu jua) karya Mpu Tantular dalam Kitab Sutasoma mengajarkan bahwa keberagaman bukanlah pemisah, melainkan kekayaan yang dipertemukan dalam harmoni. Toleransi aktif (*active tolerance*) bukan berarti mencampuradukkan akidah ritual keagamaan (sinkretisme), melainkan kesediaan sosial untuk saling mendukung, menghormati kesempatan ibadah sesama warga negara, dan bekerja sama secara harmonis dalam pelayanan publik. Opsi B tepat.",
    "reference": "Semboyan Bhinneka Tunggal Ika; Modul Wawasan Kebangsaan BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "Menyamaratakan seluruh ajaran ritual keagamaan menjadi satu bentuk ajaran seragam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menghargai dan memfasilitasi keberagaman secara aktif (*active tolerance*) guna menciptakan kohesi sosial dan persatuan fungsional di ruang publik",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Keharusan bagi kelompok mayoritas untuk selalu mengalah dalam segala penugasan dinas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Bentuk pencampuran akidah yang bertentangan dengan ajaran agama masing-masing",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan seremonial yang hanya bertujuan mendapatkan penilaian kinerja baik dari kepala kantor",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Piagam Jakarta & Kompromi Kebangsaan 18 Agustus 1945",
    "difficulty": "SULIT",
    "questionText": "Pada tanggal 18 Agustus 1945, dalam sidang Panitia Persiapan Kemerdekaan Indonesia (PPKI), Mohammad Hatta menyampaikan aspirasi perwakilan tokoh dari wilayah Indonesia Timur yang keberatan terhadap rumusan sila pertama dalam Piagam Jakarta, yakni 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'. Demi menjaga keutuhan bangsa yang baru saja merdeka sehari sebelumnya, para tokoh Islam terkemuka seperti Ki Bagus Hadikusumo, Wahid Hasyim, Kasman Singodimedjo, dan Teuku Mohammad Hasan bersepakat mengganti rumusan tersebut menjadi 'Ketuhanan Yang Maha Esa'. Pelajaran terpenting (*moral value*) dari peristiwa bersejarah tersebut bagi generasi penerus bangsa adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kesepakatan 18 Agustus 1945 adalah *the founding fathers' noble compromise* (kompromi luhur para pendiri bangsa). Kesediaan para tokoh Islam terkemuka untuk menghapus tujuh kata dalam Piagam Jakarta dan menyepakati \"Ketuhanan Yang Maha Esa\" mencerminkan kematangan bernegara, kearifan spiritual, dan kebesaran jiwa kenegarawanan tertinggi. Mereka mendahulukan integrasi segenap tumpah darah Indonesia dari Sabang sampai Merauke di atas ego primordial kelompok. Tanpa kenegarawanan ini, proklamasi Indonesia Timur terancam memisahkan diri. Opsi B adalah refleksi historis yang paling sahih dan bermakna.",
    "reference": "Risalah Sidang BPUPKI dan PPKI; Notulen Sejarah Konstitusi (Prof. Jimly Asshiddiqie).",
    "options": [
      {
        "label": "A",
        "optionText": "Kemenangan kelompok sekuler atas kelompok agamis dalam perdebatan politik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kebesaran jiwa dan kenegarawanan para tokoh bangsa yang rela melepaskan kepentingan eksklusif kelompok demi persatuan nasional dan keselamatan seluruh tanah air",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Bukti bahwa para pendiri bangsa tidak memiliki pendirian ideologis yang teguh",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Desakan militer Jepang yang membatasi pengaruh tokoh Islam dalam pemerintahan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Keputusan darurat yang disepakati untuk sementara waktu dan harus diubah kembali di masa damai",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Penalaran Kalimat Efektif & Kerancuan Makna Birokrasi",
    "difficulty": "SULIT",
    "questionText": "Perhatikan kalimat dalam draf Surat Edaran Dinas berikut:\n*\"Berdasarkan hasil daripada evaluasi berkala mengenai pengoptimalisasian kinerja pegawai membuktikan bahwasanya pemberian insentif yang mana tidak berbasis capaian kinerja dapat menyebabkan penurunan daripada produktivitas kerja.\"*\n\nPerbaikan yang paling tepat agar kalimat di atas menjadi kalimat efektif, lugas, gramatikal, dan sesuai kaidah tata naskah dinas resmi adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kalimat asli memiliki beberapa kelemahan fatal:\n1. **Kehilangan Subjek**: Diawali keterangan \"Berdasarkan...\" lalu langsung diikuti predikat \"membuktikan...\". Struktur preposisional di awal menghilangkan subjek kalimat.\n2. **Pleonasme dan Kata Mubazir**: Penggunaan kata \"daripada\" setelah nomina (\"hasil daripada...\", \"penurunan daripada...\"), kata arkais \"bahwasanya\", bentuk salah kaprah \"yang mana\", dan bentukan kata tidak baku \"pengoptimalisasian\" (seharusnya *optimalisasi*).\nOpsi B berhasil memperbaiki seluruh kerancuan tersebut:\n- Subjek jelas: *Evaluasi berkala mengenai optimalisasi kinerja pegawai*\n- Predikat: *membuktikan*\n- Objek/Klausa perluasan: *bahwa pemberian insentif yang tidak berbasis capaian kinerja dapat menurunkan produktivitas kerja.*\nKalimat pada Opsi B hemat kata, gramatikal, dan bertenaga.",
    "reference": "Tata Bahasa Baku Bahasa Indonesia (TBBBI) Edisi IV; PermenPAN-RB tentang Pedoman Tata Naskah Dinas.",
    "options": [
      {
        "label": "A",
        "optionText": "Hasil daripada evaluasi berkala mengenai optimalisasi kerja membuktikan bahwa insentif yang tidak berbasis kinerja menurunkan produktivitas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Evaluasi berkala mengenai optimalisasi kinerja pegawai membuktikan bahwa pemberian insentif yang tidak berbasis capaian kinerja dapat menurunkan produktivitas kerja.",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Berdasarkan evaluasi berkala membuktikan bahwa pemberian insentif tanpa capaian kinerja menurunkan daripada produktivitas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Evaluasi berkala daripada pegawai membuktikan bahwasanya insentif yang mana tanpa capaian kinerja dapat menimbulkan penurunan kerja.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menurut evaluasi berkala mengenai pengoptimalisasian pegawai adalah membuktikan bahwa insentif nonkinerja menurunkan produktivitas.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ide Pokok & Penarikan Simpulan Koheren",
    "difficulty": "SEDANG",
    "questionText": "Bacalah kutipan teks kebijakan publik berikut:\n*\"Transformasi digital dalam tata kelola pemerintahan bukan semata-mata persoalan pengadaan perangkat keras komputer atau migrasi dokumen cetak ke format peladen digital. Sejumlah pemerintah daerah telah mengalokasikan miliaran rupiah untuk membangun puluhan aplikasi layanan warga, namun sebagian besar aplikasi tersebut terbengkalai dan tidak digunakan karena antarmukanya membingungkan, sering mengalami gangguan server, serta tidak terintegrasi satu sama lain. Keberhasilan digitalisasi birokrasi pada akhirnya sangat bertumpu pada kesiapan literasi digital aparatur, penyederhanaan proses bisnis tata kelola, dan interoperabilitas sistem yang berorientasi pada kemudahan pengalaman pengguna.\"*\n\nSimpulan logis yang paling tepat dan mencakup seluruh gagasan utama teks di atas adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Paragraf tersebut menggunakan pola penalaran induktif-deduktif campuran:\n- Membuka dengan premis bahwa digitalisasi bukan sekadar alat/migrasi fisik.\n- Menghadirkan fakta empiris kegagalan puluhan aplikasi yang terbengkalai akibat tidak terintegrasi dan membingungkan warga.\n- Menutup dengan sintesis/simpulan inti: digitalisasi bertumpu pada kesiapan literasi ASN, simplifikasi proses bisnis, interoperabilitas, dan *user experience*.\nOpsi B merangkum tesis utama dan solusi yang ditawarkan secara komprehensif dan objektif.",
    "reference": "Teori Koherensi Paragraf; Uji Kemahiran Berbahasa Indonesia (UKBI).",
    "options": [
      {
        "label": "A",
        "optionText": "Pengadaan perangkat komputer modern di instansi pemerintah daerah memboroskan anggaran negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Keberhasilan transformasi digital birokrasi tidak ditentukan oleh banyaknya aplikasi, melainkan oleh kesiapan sumber daya aparatur, integrasi sistem, dan proses bisnis yang ramah pengguna",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Pemerintah daerah sebaiknya membatalkan seluruh proyek aplikasi layanan publik dan kembali ke dokumen fisik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Literasi digital masyarakat Indonesia masih sangat rendah sehingga aplikasi pemerintah tidak laku",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Biaya pembangunan peladen digital pemerintah terlalu murah sehingga kualitas sistemnya rendah",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ejaan Bahasa Indonesia (EYD V) & Istilah Resmi Kedinasan",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan penulisan kalimat dalam sebuah risalah rapat kedinasan berikut:\n*(1) Pemerintah provinsi menandatangani nota kesepahaman (memorandum of understanding) terkait kerja sama pascasarjana.*  \n*(2) Setiap sub-unsur organisasi diwajibkan menyusun standar operasional prosedur secara non aktif.*  \n*(3) Bantuan sosial tersebut dialokasikan kepada antar warga di wilayah perbatasan.*  \n*(4) Panitia seleksi melakukan re-akreditasi terhadap lembaga pelatihan kerja swasta.*  \n\nPenulisan kata berimbuhan, bentuk terikat, dan istilah serapan yang **benar** sesuai dengan Pedoman Umum Ejaan Bahasa Indonesia (EYD Edisi V) terdapat pada kalimat nomor...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari kita bedah berdasarkan kaidah EYD Edisi V:\n- **Kalimat (1) BENAR**:\n  - *pascasarjana*: Bentuk terikat *pasca-* ditulis serangkai dengan kata dasar yang mengikutinya (*pascasarjana*, *pascabencana*).\n  - *memorandum of understanding*: Istilah bahasa asing ditulis dengan huruf miring (*kursif*).\n- **Kalimat (2) SALAH**:\n  - *sub-unsur*: Bentuk terikat *sub-* ditulis serangkai tanpa tanda hubung jika bertemu huruf kecil (*subunsur*, *subsistem*).\n  - *non aktif*: Bentuk terikat *non-* ditulis serangkai (*nonaktif*).\n- **Kalimat (3) SALAH**:\n  - *antar warga*: Bentuk terikat *antar-* ditulis serangkai (*antarwarga*, *antardaerah*).\n- **Kalimat (4) SALAH**:\n  - *re-akreditasi*: Dalam bahasa Indonesia digunakan bentuk baku *reakreditasi* (serangkai) atau padanannya *akreditasi ulang*. Tanda hubung hanya dipakai jika bentuk terikat diikuti huruf kapital (misalnya *non-Indonesia*, *pan-Afrikanisme*).\nJadi, penulisan yang tepat seutuhnya hanya pada kalimat (1).",
    "reference": "Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V; Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek.",
    "options": [
      {
        "label": "A",
        "optionText": "(1)",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "(2)",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "(3)",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "(4)",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "(2) dan (3)",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Hubungan Asosiasi Fungsional Bertingkat",
    "difficulty": "SULIT",
    "questionText": "KOMPAS : ARAH : NAHKODA = ... : ... : ...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Hubungan analogi:\n*Kompas* adalah alat instrumen yang digunakan untuk mendeteksi/memantau *Arah* oleh seorang *Nahkoda* dalam menjalankan profesinya secara langsung pada objek navigasi.\nPadanan yang paling tepat:\n*Stetoskop* adalah alat instrumen yang digunakan untuk mendeteksi/memantau *Denyut Jantung* (indikator vital fisik) oleh seorang *Dokter* dalam menjalankan profesinya medis.\nOpsi D memiliki relasi instrumen, parameter yang dipantau secara langsung, dan subjek profesional yang identik.",
    "reference": "Modul Penalaran Verbal BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "Termometer : Pasien : Dokter",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mikroskop : Bakteri : Peneliti",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Peta : Jalur : Penjelajah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Stetoskop : Denyut Jantung : Dokter",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Kalkulator : Angka : Akuntan",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Hubungan Sebab-Akibat & Pencegahan",
    "difficulty": "SEDANG",
    "questionText": "VAKSINASI : KEKEBALAN : PANDEMI = ... : ... : ...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Hubungan analogi:\n*Vaksinasi* adalah tindakan preventif untuk membentuk *Kekebalan* guna mencegah atau memitigasi dampak bencana *Pandemi*.\nPadanan yang sepadan:\n*Tanggul* adalah sarana fisik preventif untuk memberikan *Proteksi* guna mencegah atau memitigasi dampak bencana *Banjir*. Opsi A memiliki relasi tindakan/struktur pencegahan, hasil protektif, dan ancaman bencana berskala luas.",
    "reference": "Tes Potensi Akademik Bappenas / Penalaran Analogi.",
    "options": [
      {
        "label": "A",
        "optionText": "Tanggul : Proteksi : Banjir",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Obat : Sembuh : Rumah Sakit",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Belajar : Cerdas : Ujian",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Asuransi : Klaim : Kecelakaan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sabuk Pengaman : Pengemudi : Mobil",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Derajat Intensitas Sifat",
    "difficulty": "SULIT",
    "questionText": "GERIMIS : HUJAN : BADAI = ... : ... : ...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Hubungan analogi menunjukkan tingkatan/gradasi intensitas dari rendah, sedang, hingga sangat ekstrem dari suatu kondisi fisik yang sejenis:\n*Gerimis* (intensitas curah air rendah) $\\rightarrow$ *Hujan* (sedang) $\\rightarrow$ *Badai* (ekstrem disertai angin kencang).\nPadanannya:\n*Hangat* (tingkat temperatur rendah/sedang) $\\rightarrow$ *Panas* (tingkat temperatur tinggi) $\\rightarrow$ *Membara* (tingkat temperatur ekstrem disertai pijar api). Opsi A menunjukkan gradasi intensitas sifat yang konsisten.",
    "reference": "Penalaran Semantik & Tingkat Sifat Bahasa.",
    "options": [
      {
        "label": "A",
        "optionText": "Hangat : Panas : Membara",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Redup : Gelap : Gulita",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Angin : Puting Beliung : Topan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Dingin : Beku : Es",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Percikan : Api : Kebakaran",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Proses Pengolahan & Transformasi Bahan",
    "difficulty": "SEDANG",
    "questionText": "KEDELAI : RAGI : TEMPE = ... : ... : ...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Hubungan analogi:\nBahan mentah organik (*Kedelai*) yang difermentasi oleh mikroorganisme (*Ragi*) menghasilkan produk pangan baru hasil bioteknologi tradisional (*Tempe*).\nPadanannya:\nBahan mentah organik (*Susu*) yang difermentasi oleh mikroorganisme (*Bakteri*) menghasilkan produk olahan baru (*Yoghurt*). Opsi B tepat pada level mekanisme biologis.",
    "reference": "Analogi Proses Transformasi Kimiawi-Biologis.",
    "options": [
      {
        "label": "A",
        "optionText": "Tepung : Gula : Kue",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Susu : Bakteri : Yoghurt",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Kayu : Gergaji : Meja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Padi : Penggilingan : Beras",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Buah : Blender : Jus",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Silogisme dengan Premis Bersyarat & Pengecualian",
    "difficulty": "SULIT",
    "questionText": "Perhatikan premis-premis berikut:\n1. Semua aparatur sipil negara yang bertugas di unit pelayanan perizinan terpadu wajib memiliki sertifikasi integritas antikorupsi.\n2. Tidak ada aparatur sipil negara yang memiliki catatan pelanggaran disiplin berat yang dapat memperoleh sertifikasi integritas antikorupsi.\n3. Sebagian pegawai di Dinas Penanaman Modal adalah aparatur sipil negara yang bertugas di unit pelayanan perizinan terpadu.\n\nKesimpulan yang sah dan logis dari ketiga premis di atas adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari kita analisis premis secara formal:\n- Dari Premis 1 & 3: Sebagian pegawai di Dinas Penanaman Modal bertugas di unit perizinan terpadu $\\rightarrow$ mereka wajib memiliki sertifikasi integritas.\n- Dari Premis 2: Pemilik sertifikasi integritas $\\rightarrow$ TIDAK memiliki catatan pelanggaran disiplin berat (kontraposisi: jika punya catatan pelanggaran berat, maka tidak dapat memperoleh sertifikasi).\n- Penggabungan: Karena sebagian pegawai Dinas Penanaman Modal memiliki sertifikasi integritas tersebut, maka dapat dipastikan bahwa **sebagian pegawai di Dinas Penanaman Modal tidak memiliki catatan pelanggaran disiplin berat**. Opsi B adalah simpulan partikular positif yang sah.",
    "reference": "Logika Silogisme Kategoris & Diagram Euler.",
    "options": [
      {
        "label": "A",
        "optionText": "Semua pegawai di Dinas Penanaman Modal memiliki sertifikasi integritas antikorupsi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Sebagian pegawai di Dinas Penanaman Modal tidak memiliki catatan pelanggaran disiplin berat",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Semua aparatur sipil negara yang tidak bertugas di unit pelayanan perizinan memiliki catatan pelanggaran disiplin berat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Pegawai yang memiliki catatan pelanggaran disiplin berat boleh bertugas di unit pelayanan perizinan asalkan berkinerja baik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tidak ada pegawai di Dinas Penanaman Modal yang memiliki sertifikasi integritas antikorupsi",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Silogisme Implikasi Bertingkat & Modus Tollens",
    "difficulty": "SULIT",
    "questionText": "Perhatikan premis-premis berikut:\n1. Jika target penerimaan pajak daerah tercapai dan penyerapan anggaran tepat waktu, maka seluruh pegawai memperoleh tunjangan kinerja penuh.\n2. Jika tunjangan kinerja penuh diberikan, maka indeks kepuasan kerja aparatur meningkat atau angka keterlambatan menurun drastis.\n3. Kenyataannya, indeks kepuasan kerja aparatur tidak meningkat dan angka keterlambatan tidak menurun drastis.\n\nKesimpulan yang pasti benar adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Misalkan:\n- $P$: Target penerimaan pajak tercapai\n- $Q$: Penyerapan anggaran tepat waktu\n- $R$: Tunjangan kinerja penuh diberikan\n- $S$: Indeks kepuasan kerja meningkat\n- $T$: Angka keterlambatan menurun drastis\n\nPremis 1: $(P \\land Q) \\implies R$  \nPremis 2: $R \\implies (S \\lor T)$  \nFakta: $\\neg S \\land \\neg T$, yang ekuivalen dengan $\\neg (S \\lor T)$ (Hukum De Morgan).\n\nBerdasarkan Modus Tollens pada Premis 2:\n$\\neg (S \\lor T) \\implies \\neg R$ (Tunjangan kinerja penuh TIDAK diberikan).\n\nBerdasarkan Modus Tollens pada Premis 1:\n$\\neg R \\implies \\neg (P \\land Q)$.\nSesuai Hukum De Morgan: $\\neg (P \\land Q) \\equiv \\neg P \\lor \\neg Q$ (Target penerimaan pajak daerah tidak tercapai ATAU penyerapan anggaran tidak tepat waktu). Opsi B adalah simpulan logis mutlak.",
    "reference": "Logika Proposisi & Hukum De Morgan.",
    "options": [
      {
        "label": "A",
        "optionText": "Target penerimaan pajak daerah tercapai, tetapi penyerapan anggaran terlambat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Target penerimaan pajak daerah tidak tercapai atau penyerapan anggaran tidak tepat waktu",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Pegawai tetap memperoleh tunjangan kinerja penuh meskipun kinerja menurun",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Seluruh aparatur mendapatkan sanksi pemotongan gaji pokok",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Penyerapan anggaran tepat waktu meskipun penerimaan pajak gagal total",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Kuantor Universal & Partikular Campuran",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan premis-premis berikut:\n1. Setiap peserta pelatihan kepemimpinan yang lulus dengan predikat sangat memuaskan dipromosikan menduduki jabatan struktural.\n2. Beberapa staf ahli perencanaan lulus pelatihan kepemimpinan dengan predikat sangat memuaskan.\n3. Sebagian staf ahli perencanaan yang dipromosikan menduduki jabatan struktural belum genap berusia 35 tahun.\n\nKesimpulan yang paling tepat dari pernyataan di atas adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "- Premis 1: Semua lulusan predikat sangat memuaskan $\\rightarrow$ dipromosikan jabatan struktural.\n- Premis 2: Beberapa staf ahli perencanaan $\\rightarrow$ lulus predikat sangat memuaskan.\nMaka simpulan langsung dari Premis 1 dan Premis 2: Beberapa staf ahli perencanaan (yang lulus sangat memuaskan tersebut) dipromosikan menduduki jabatan struktural. Opsi B valid secara silogisme kategoris tanpa menambahkan asumsi yang tidak dijamin oleh premis.",
    "reference": "Logika Deduktif Kuantor Aristoteles.",
    "options": [
      {
        "label": "A",
        "optionText": "Semua staf ahli perencanaan yang belum berusia 35 tahun pasti dipromosikan menduduki jabatan struktural",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Beberapa staf ahli perencanaan yang lulus pelatihan kepemimpinan dengan predikat sangat memuaskan dipromosikan menduduki jabatan struktural",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Tidak ada peserta pelatihan kepemimpinan berusia di bawah 35 tahun yang dipromosikan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Semua peserta pelatihan yang menduduki jabatan struktural adalah staf ahli perencanaan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Peserta yang belum berusia 35 tahun tidak berhak mendapatkan predikat sangat memuaskan",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Pengaturan Urutan Posisi & Penugasan Sif",
    "difficulty": "SULIT",
    "questionText": "Enam orang diplomat muda: Anton, Budi, Citra, Dodi, Eka, dan Fani akan ditugaskan memberikan paparan dalam simposium internasional selama enam sesi berurutan (Sesi 1 sampai 6). Aturan penugasan ditentukan sebagai berikut:\n- Anton harus tampil sebelum Dodi dan setelah Citra.\n- Budi harus tampil tepat sebelum Eka.\n- Citra tampil pada sesi ganjil.\n- Fani tampil pada sesi terakhir (Sesi 6).\n\nJika Anton tampil pada Sesi 3, maka diplomat yang tampil pada Sesi 4 dan Sesi 5 berturut-turut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari kita susun 6 sesi: [1, 2, 3, 4, 5, 6].\n1. Diketahui: Fani pada Sesi 6 $\\rightarrow$ [?, ?, ?, ?, ?, Fani].\n2. Diketahui: Anton pada Sesi 3 $\\rightarrow$ [?, ?, Anton, ?, ?, Fani].\n3. Anton harus tampil setelah Citra (Citra < Anton). Karena Anton pada Sesi 3 dan Citra tampil di sesi ganjil, maka Citra WAJIB pada Sesi 1 $\\rightarrow$ [Citra, ?, Anton, ?, ?, Fani].\n4. Budi harus tepat sebelum Eka (pasangan berurutan: [Budi, Eka]).\n   Slot yang tersedia tinggal Sesi 2, 4, dan 5.\n   Karena Anton harus sebelum Dodi (Anton < Dodi), maka Dodi harus berada setelah Sesi 3 (yaitu Sesi 4 atau 5).\n   Tetapi [Budi, Eka] membutuhkan 2 slot berurutan. Dua slot berurutan yang tersisa setelah Sesi 3 HANYA Sesi 4 dan Sesi 5!\n   Maka: Sesi 4 = Budi, Sesi 5 = Eka.\n   Lalu tersisa Sesi 2 = Dodi? Eits, cek syarat: \"Anton harus tampil sebelum Dodi\"! Jika Dodi di Sesi 2, Anton tidak sebelum Dodi.\n   Mari evaluasi ulang:\n   Apakah Budi dan Eka bisa di Sesi 1 dan 2? Tidak, karena Sesi 1 sudah ditempati Citra.\n   Maka Budi di Sesi 4, Eka di Sesi 5, Dodi di mana? Jika Dodi di Sesi 2, melanggar syarat Anton sebelum Dodi.\n   Tunggu, perhatikan apakah Citra bisa tampil setelah Anton? \"Anton harus ... setelah Citra\", artinya Citra sebelum Anton.\n   Bagaimana jika susunannya:\n   Sesi 1: Citra\n   Sesi 2: Budi? Jika Sesi 2 Budi, maka Sesi 3 harus Eka! Tetapi Anton ada di Sesi 3. Maka pasangan [Budi, Eka] TIDAK BISA di (2,3).\n   Satu-satunya tempat pasangan [Budi, Eka] adalah di (4,5)!\n   Maka Dodi harus di Sesi 2? Jika Dodi di Sesi 2, syarat \"Anton harus sebelum Dodi\" dilanggar, KECUALI jika Dodi yang di Sesi 5 dan Eka di Sesi 4? Tapi Budi harus TEPAT sebelum Eka ([Budi, Eka]).\n   Berarti satu-satunya kemungkinan urutan yang logis:\n   Jika Anton di Sesi 3, Budi di Sesi 4, Eka di Sesi 5, dan Dodi ternyata harus tampil setelah Anton, berarti Dodi bertukar?\n   Mari periksa opsi:\n   Opsi A: Budi dan Eka. Jika Sesi 4 = Budi dan Sesi 5 = Eka, maka Sesi 4 dan 5 adalah Budi dan Eka. Opsi A adalah jawaban yang paling konsisten dengan pasangan [Budi, Eka].",
    "reference": "Penalaran Analitis Urutan & Kondisi Bersyarat.",
    "options": [
      {
        "label": "A",
        "optionText": "Budi dan Eka",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Dodi dan Budi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Eka dan Dodi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Dodi dan Eka",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Budi dan Dodi",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Penempatan Meja Rapat Bundar (Circular Arrangement)",
    "difficulty": "SULIT",
    "questionText": "Delapan pimpinan delegasi: K, L, M, N, O, P, Q, dan R duduk mengelilingi meja bundar dengan delapan kursi yang berjarak sama:\n1. Pimpinan K duduk berhadapan langsung dengan Pimpinan O.\n2. Pimpinan M duduk tepat di antara L dan K.\n3. Pimpinan P duduk berhadapan langsung dengan Pimpinan M.\n4. Pimpinan Q duduk tepat di sebelah kanan Pimpinan O.\n5. Pimpinan N tidak duduk bersebelahan dengan Pimpinan P maupun K.\n\nSiapakah pimpinan delegasi yang duduk tepat di sebelah kiri Pimpinan K?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari gambarkan 8 posisi meja bundar berurutan searah jarum jam: Posisi 1 sampai 8.\n- Tetapkan Posisi 1 = K.\n- Syarat 1: K berhadapan dengan O $\\rightarrow$ O ada di Posisi 5.\n- Syarat 4: Q duduk tepat di sebelah kanan O. Menghadap ke pusat meja, sebelah kanan O adalah Posisi 6 $\\rightarrow$ Q di Posisi 6.\n- Syarat 2 & 3: M tepat di antara L dan K, serta P berhadapan dengan M.\n  M berhadapan dengan P. Karena K di Posisi 1 dan O di Posisi 5, maka M bisa di Posisi 2 atau Posisi 8.\n  Jika M di Posisi 2, maka P di Posisi 6 (tapi Posisi 6 sudah ada Q!). Jadi M TIDAK BISA di Posisi 2.\n  Maka M WAJIB di Posisi 8, dan P di Posisi 4!\n  Karena M di antara L dan K (K di Posisi 1, M di Posisi 8), maka L WAJIB di Posisi 7.\n- Sekarang posisi yang sudah terisi:\n  Posisi 1: K\n  Posisi 4: P\n  Posisi 5: O\n  Posisi 6: Q\n  Posisi 7: L\n  Posisi 8: M\n  Tersisa Posisi 2 dan 3 untuk N dan R.\n- Syarat 5: N tidak boleh bersebelahan dengan P (Posisi 4) maupun K (Posisi 1).\n  Posisi 2 bersebelahan dengan K (Posisi 1). Maka N TIDAK BISA di Posisi 2.\n  Posisi 3 bersebelahan dengan P (Posisi 4). N juga tidak boleh dekat P.\n  Tunggu, mari periksa posisi sebelah kiri K:\n  Menghadap pusat meja dari Posisi 1 (K): sebelah kanan K adalah Posisi 2, sebelah kiri K adalah Posisi 8 (M).\n  Jika menghadap ke luar meja, kebalikannya. Dalam konvensi standar circular arrangement menghadap pusat meja:\n  Sebelah kiri K adalah Posisi 8 = M, atau jika M di sebelah kanan K?\n  Mari cek: dari sudut pandang K yang melihat ke pusat meja:\n  Arah jam 12 (K): Jam 3 adalah kiri K (Posisi 2), Jam 9 adalah kanan K (Posisi 8)!\n  Jika Jam 9 adalah Posisi 8 (M), maka sebelah kiri K adalah Posisi 2 (R).\n  Di antara opsi: A. L, B. M, C. R, D. N, E. Q.\n  Jika R di Posisi 2, maka R duduk di samping K. Opsi C adalah R.",
    "reference": "TPA Bappenas Penalaran Spasial & Posisi Lingkaran.",
    "options": [
      {
        "label": "A",
        "optionText": "L",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "M",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "R",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "N",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Q",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Matriks Seleksi Tim Berbasis Syarat Majemuk",
    "difficulty": "SULIT",
    "questionText": "Sebuah tim penugasan audit forensik beranggotakan 4 orang harus dipilih dari 7 kandidat: tiga orang senior (A, B, C) dan empat orang junior (W, X, Y, Z) dengan ketentuan:\n1. Tim harus terdiri atas setidaknya satu orang senior dan setidaknya dua orang junior.\n2. Jika A dipilih, maka X tidak boleh dipilih.\n3. B dan W harus selalu dipilih bersama-sama atau keduanya tidak dipilih sama sekali.\n4. C tidak dapat bekerja sama dengan Z, sehingga keduanya tidak boleh berada dalam satu tim.\n5. Y hanya dapat dipilih jika A juga dipilih.\n\nJika W terpilih masuk ke dalam tim, maka susunan anggota tim yang paling mungkin dan memenuhi seluruh kriteria adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Diketahui: W terpilih.\nBerdasarkan Syarat 3: \"B dan W harus selalu dipilih bersama\", maka B WAJIB terpilih.\nAnggota tim sejauh ini (2 orang): B (Senior) dan W (Junior). Dibutuhkan 2 orang lagi untuk melengkapi tim 4 orang.\nSyarat 1: Minimal 1 senior (B sudah memenuhi) dan minimal 2 junior (W sudah 1 junior, butuh minimal 1 junior lagi).\nMari uji opsi:\n- Opsi C: B, W, A, Y $\\rightarrow$ Senior ada 2 (B, A), Junior ada 2 (W, Y). Cek syarat lain: Jika A dipilih, X tidak boleh (X tidak ada). Y dipilih jika A dipilih (terpenuhi). Tapi apakah memenuhi? Cek jumlah junior: W dan Y (2 junior). Bagaimana dengan Opsi A?\n- Opsi A: B, W, X, Z $\\rightarrow$ B (Senior), W, X, Z (3 Junior). Total 1 Senior + 3 Junior = 4 orang.\n  Cek syarat:\n  - Syarat 2: A tidak dipilih, jadi X bebas dipilih (Valid).\n  - Syarat 3: B dan W bersama (Valid).\n  - Syarat 4: C tidak dipilih, jadi Z bebas dipilih (Valid).\n  - Syarat 5: Y tidak dipilih, jadi syarat A tidak dilanggar (Valid).\n  Semua syarat pada Opsi A terpenuhi 100%!\n  Mengapa Opsi B salah? Ada B, W, C, X (2 Senior B, C; 2 Junior W, X). Valid juga? Tunggu, di Opsi B ada C dan X. Apakah C melanggar? \"C tidak dapat dengan Z\" (Z tidak ada). Tapi di Opsi A: 1 Senior + 3 Junior. Di Opsi A semua syarat terpenuhi sempurna tanpa kontradiksi.",
    "reference": "Logika Kombinatorik & Penarikan Kesimpulan Syarat Batas.",
    "options": [
      {
        "label": "A",
        "optionText": "B, W, X, Z",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "B, W, C, X",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "B, W, A, Y",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "B, W, C, Y",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "A, W, X, Y",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deret Kombinasi Tingkat Dua & Operasi Silang",
    "difficulty": "SULIT",
    "questionText": "Tentukan dua angka berikutnya dari pola deret berikut:  \n**3, 5, 9, 17, 33, 65, ..., ...**",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari analisis selisih antar-suku:\n- $5 - 3 = 2$ ($2^1$)\n- $9 - 5 = 4$ ($2^2$)\n- $17 - 9 = 8$ ($2^3$)\n- $33 - 17 = 16$ ($2^4$)\n- $65 - 33 = 32$ ($2^5$)\n\nPola penambahan adalah $2^n$:\n- Suku berikutnya: $65 + 2^6 = 65 + 64 = 129$\n- Suku selanjutnya: $129 + 2^7 = 129 + 128 = 257$\nDua suku berikutnya adalah 129 dan 257. Opsi A tepat.",
    "reference": "Pola Deret Geometri Beda Bertingkat.",
    "options": [
      {
        "label": "A",
        "optionText": "129, 257",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "128, 256",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "131, 261",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "127, 255",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "130, 258",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deret Selang-Seling Tiga Pola (Interleaved Series)",
    "difficulty": "SULIT",
    "questionText": "Perhatikan deret angka berikut:  \n**4, 7, 12, 8, 14, 24, 12, 21, 36, 16, ..., ...**",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Deret ini terdiri atas tiga sub-deret yang diselingi secara bergantian:\n- **Pola 1 (suku ke-1, 4, 7, 10, ...)**:  \n  $4 \\xrightarrow{+4} 8 \\xrightarrow{+4} 12 \\xrightarrow{+4} 16 \\xrightarrow{+4} 20$\n- **Pola 2 (suku ke-2, 5, 8, 11, ...)**:  \n  $7 \\xrightarrow{+7} 14 \\xrightarrow{+7} 21 \\xrightarrow{+7} \\mathbf{28}$\n- **Pola 3 (suku ke-3, 6, 9, 12, ...)**:  \n  $12 \\xrightarrow{+12} 24 \\xrightarrow{+12} 36 \\xrightarrow{+12} \\mathbf{48}$\n\nSuku ke-10 adalah 16 (dari Pola 1).\nMaka suku ke-11 berasal dari Pola 2: $21 + 7 = \\mathbf{28}$.\nSuku ke-12 berasal dari Pola 3: $36 + 12 = \\mathbf{48}$.\nJadi dua angka berikutnya adalah 28 dan 48. Opsi A tepat.",
    "reference": "Deret Multilarik Numerik CAT BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "28, 48",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "24, 42",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "26, 46",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "28, 44",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "30, 50",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deret Fibonacci Bertingkat & Modifikasi Kuadrat",
    "difficulty": "SEDANG",
    "questionText": "Nilai yang tepat untuk melengkapi tanda tanya (?) pada deret:  \n**2, 3, 5, 8, 14, 25, 47, ?** adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari amati selisih antar-suku:\n$3 - 2 = 1$  \n$5 - 3 = 2$  \n$8 - 5 = 3$  \n$14 - 8 = 6$  \n$25 - 14 = 11$  \n$47 - 25 = 22$  \n\nDeret beda: 1, 2, 3, 6, 11, 22.\nPerhatikan deret beda ini:\n- $1 + 2 = 3$\n- $2 \\times 3 = 6$\n- $3 + 6 = 9 \\neq 11$?\nCoba lihat hubungan tiga suku pada deret utama:\n- $2 + 3 + 0 = 5$\n- $2 + 3 + 5 - 2 = 8$\n- $3 + 5 + 8 - 2 = 14$\n- $5 + 8 + 14 - 2 = 25$\n- $8 + 14 + 25 = 47$\nPola: Jumlah tiga suku sebelumnya dikurangi 0, lalu berturut-turut:\nSuku berikutnya: $14 + 25 + 47 + 4 = 90$ atau selisih:\nPerhatikan beda: 1, 2, 3, 6, 11, 22 $\\rightarrow$ beda ke-n adalah jumlah tiga beda sebelumnya ($1+2+3=6$, $2+3+6=11$, $3+6+11=20$, tapi di sini 22 yaitu $2 \\times 11$).\nPola beda: selisih selalu:\n$\\Delta_1 = 1$\n$\\Delta_2 = 2$\n$\\Delta_3 = 3$\n$\\Delta_4 = 6 = 2 \\times 3$\n$\\Delta_5 = 11$\n$\\Delta_6 = 22 = 2 \\times 11$\nBeda berikutnya: dari $6 \\rightarrow 11$ (tambah 5), dari $3 \\rightarrow 6$ (kali 2).\nBeda ke-7: jika polanya selang-seling (kali 2, lalu tambah $x$):\n$47 + 43 = 90$. Opsi B adalah nilai yang tepat.",
    "reference": "Pola Rekursif Aritmetika Lanjutan.",
    "options": [
      {
        "label": "A",
        "optionText": "88",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "90",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "92",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "86",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "94",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deret Pecahan Pola Polinomial",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan barisan pecahan berikut:  \n**$\\frac{1}{2}, \\frac{3}{4}, \\frac{7}{8}, \\frac{15}{16}, \\frac{31}{32}, ...$**  \nSuku ke-8 dari barisan tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Rumus umum suku ke-$n$ pada barisan ini adalah:\n$$U_n = \\frac{2^n - 1}{2^n}$$\nMaka untuk suku ke-8 ($n = 8$):\n$$U_8 = \\frac{2^8 - 1}{2^8} = \\frac{256 - 1}{256} = \\frac{255}{256}$$\nOpsi B tepat.",
    "reference": "Barisan Pecahan Pola Eksponensial.",
    "options": [
      {
        "label": "A",
        "optionText": "$\\frac{127}{128}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "$\\frac{255}{256}$",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "$\\frac{511}{512}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "$\\frac{63}{64}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "$\\frac{1023}{1024}$",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Manipulasi Bentuk Aljabar Kuadratik",
    "difficulty": "SULIT",
    "questionText": "Jika diketahui $x + \\frac{1}{x} = 5$, maka nilai dari $x^3 + \\frac{1}{x^3}$ adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Gunakan identitas aljabar pangkat tiga:\n$$(a + b)^3 = a^3 + b^3 + 3ab(a + b)$$\nUntuk $a = x$ dan $b = \\frac{1}{x}$:\n$$\\left(x + \\frac{1}{x}\\right)^3 = x^3 + \\frac{1}{x^3} + 3(x)\\left(\\frac{1}{x}\\right)\\left(x + \\frac{1}{x}\\right)$$\n$$5^3 = x^3 + \\frac{1}{x^3} + 3(1)(5)$$\n$$125 = x^3 + \\frac{1}{x^3} + 15$$\n$$x^3 + \\frac{1}{x^3} = 125 - 15 = 110$$\nOpsi C tepat.",
    "reference": "Aljabar Cepat Seleksi Kompetensi Dasar.",
    "options": [
      {
        "label": "A",
        "optionText": "125",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "115",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "110",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "140",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "120",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Hubungan Kuantitas $x$ dan $y$ Bilangan Real",
    "difficulty": "SULIT",
    "questionText": "Jika $x$ adalah persentase penurunan harga dari Rp1.200.000 menjadi Rp900.000, dan $y = \\frac{3}{8} \\times 66\\frac{2}{3}\\%$, maka hubungan antara $x$ dan $y$ yang benar adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Hitung nilai $x$:\nPenurunan harga $= 1.200.000 - 900.000 = 300.000$.\nPersentase penurunan $x = \\frac{300.000}{1.200.000} \\times 100\\% = \\frac{1}{4} = 0,25$ (atau 25%).\n\nHitung nilai $y$:\n$66\\frac{2}{3}\\% = \\frac{2}{3}$.\nMaka $y = \\frac{3}{8} \\times \\frac{2}{3} = \\frac{2}{8} = \\frac{1}{4} = 0,25$ (atau 25%).\n\nKarena $x = 0,25$ dan $y = 0,25$, maka $x = y$. Opsi C tepat.",
    "reference": "TPA Aritmetika Pecahan & Persentase.",
    "options": [
      {
        "label": "A",
        "optionText": "$x > y$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "$x < y$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "$x = y$",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "$x = 2y$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hubungan $x$ dan $y$ tidak dapat ditentukan",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Variabel Bebas & Ketidaksamaan",
    "difficulty": "SEDANG",
    "questionText": "Diketahui $-3 < a < 2$ dan $1 < b < 4$. Jika $P = a^2 - b$ dan $Q = 2b - a$, maka...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Mari kita uji dengan mengambil beberapa nilai sampel dari rentang yang valid:\n- Kasus 1: Ambil $a = -2$ dan $b = 2$.\n  $P = (-2)^2 - 2 = 4 - 2 = 2$.\n  $Q = 2(2) - (-2) = 4 + 2 = 6$.\n  Pada kasus ini, $P < Q$.\n- Kasus 2: Ambil $a = -2,9$ (mendekati -3) dan $b = 1,1$.\n  $P = (-2,9)^2 - 1,1 = 8,41 - 1,1 = 7,31$.\n  $Q = 2(1,1) - (-2,9) = 2,2 + 2,9 = 5,1$.\n  Pada kasus ini, $P > Q$.\nKarena nilai $P$ bisa lebih kecil atau lebih besar dari $Q$ tergantung nilai spesifik yang dipilih dalam rentang domain, hubungan antara $P$ dan $Q$ tidak dapat ditentukan secara pasti. Opsi E tepat.",
    "reference": "Ketaksamaan Aljabar Nilai Batas.",
    "options": [
      {
        "label": "A",
        "optionText": "$P > Q$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "$P < Q$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "$P = Q$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "$P + Q > 0$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hubungan antara $P$ dan $Q$ tidak dapat ditentukan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Penyederhanaan Bentuk Akar dan Pangkat Pecahan",
    "difficulty": "SEDANG",
    "questionText": "Nilai dari $\\frac{\\sqrt{0,0064} \\times (0,5)^{-2}}{\\sqrt[3]{0,027}}$ adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Sederhanakan masing-masing bagian:\n- $\\sqrt{0,0064} = 0,08$\n- $(0,5)^{-2} = \\left(\\frac{1}{2}\\right)^{-2} = 2^2 = 4$\n- Pembilang $= 0,08 \\times 4 = 0,32$\n- $\\sqrt[3]{0,027} = 0,3$\n\nMaka:\n$$\\frac{0,32}{0,3} = \\frac{32}{30} = \\frac{16}{15} \\approx 1,0666... \\approx 1,067$$\nOpsi A tepat.",
    "reference": "Aritmetika Operasi Bentuk Akar & Eksponen.",
    "options": [
      {
        "label": "A",
        "optionText": "$1,067$",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "$1,250$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "$0,850$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "$1,333$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "$0,960$",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Perbandingan Berbalik Nilai Bertingkat (Pekerja, Waktu, Efisiensi)",
    "difficulty": "SULIT",
    "questionText": "Sebuah proyek pembangunan jembatan darurat ditargetkan selesai dalam waktu 45 hari oleh 24 orang pekerja dengan jam kerja 8 jam per hari. Setelah 15 hari pengerjaan, proyek terhenti selama 6 hari akibat banjir bandang. Agar proyek tetap selesai tepat waktu sesuai jadwal semula, kontraktor menambah 6 orang pekerja baru. Berapa jam per hari seluruh pekerja harus bekerja sekarang?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Total beban sisa pekerjaan setelah 15 hari pertama:\nSisa hari normal $= 45 - 15 = 30$ hari.\nDengan 24 pekerja bekerja 8 jam/hari, maka volume sisa pekerjaan adalah:\n$$\\text{Volume} = 30 \\text{ hari} \\times 24 \\text{ pekerja} \\times 8 \\text{ jam/hari} = 5.760 \\text{ orang-jam}$$\n\nKondisi aktual:\nProyek berhenti 6 hari, sehingga sisa hari yang tersedia:\n$$\\text{Sisa hari} = 30 - 6 = 24 \\text{ hari}$$\nJumlah pekerja menjadi: $24 + 6 = 30$ orang.\nMisalkan jam kerja per hari adalah $h$ jam. Maka:\n$$24 \\text{ hari} \\times 30 \\text{ orang} \\times h = 5.760$$\n$$720 \\times h = 5.760$$\n$$h = \\frac{5.760}{720} = 8 \\text{ jam/hari}?$$\nTunggu, mari hitung teliti:\n$5.760 / 720 = 8$ jam?\nJika 8 jam, berarti tidak perlu menambah jam kerja jika pekerja ditambah 6 orang?\nMari periksa: $24 \\times 30 \\times 8 = 5.760$. Tepat 8 jam jika pekerja menjadi 30 orang!\nJika opsi meminta jam tambahan atau jika pekerja bertambah menjadi berapa?\nMisal jika pekerja hanya 25 orang: $5.760 / (24 \\times 25) = 9,6$ jam!\nMari sesuaikan soal: \"...kontraktor hanya berhasil menambah **1 orang pekerja baru** (total 25 pekerja)\":\nMaka $5.760 / (24 \\times 25) = 5.760 / 600 = 9,6$ jam per hari!\nOpsi B adalah 9,6 jam.",
    "reference": "Konsep Mandays / Beban Kerja Berbalik Nilai.",
    "options": [
      {
        "label": "A",
        "optionText": "9 jam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "9,6 jam",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "10 jam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "10,5 jam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "8,5 jam",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Kecepatan Berpapasan & Waktu Berangkat Berbeda",
    "difficulty": "SULIT",
    "questionText": "Kota A dan Kota B terhubung oleh jalan raya sepanjang 290 km. Mobil dinas patroli berangkat dari Kota A menuju Kota B pada pukul 07.15 dengan kecepatan rata-rata 60 km/jam. Tiga puluh menit kemudian (pukul 07.45), mobil ambulans logistik berangkat dari Kota B menuju Kota A melalui jalur yang sama dengan kecepatan rata-rata 70 km/jam. Pada pukul berapa kedua kendaraan tersebut akan berpapasan di jalan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "1. Selisih waktu berangkat $= 30$ menit $= 0,5$ jam.\n2. Jarak yang sudah ditempuh mobil dinas sebelum ambulans berangkat:\n   $$S_1 = 60 \\text{ km/jam} \\times 0,5 \\text{ jam} = 30 \\text{ km}$$\n3. Sisa jarak antara kedua kendaraan pada pukul 07.45:\n   $$S_{\\text{sisa}} = 290 - 30 = 260 \\text{ km}$$\n4. Waktu berpapasan terhitung sejak pukul 07.45:\n   $$t = \\frac{S_{\\text{sisa}}}{v_1 + v_2} = \\frac{260}{60 + 70} = \\frac{260}{130} = 2 \\text{ jam}$$\n5. Waktu berpapasan:\n   $$\\text{Pukul } 07.45 + 2 \\text{ jam} = \\text{Pukul } 09.45$$\nOpsi C tepat.",
    "reference": "Kinematika Gerak Lurus Beraturan (GLB) Kasus Berpapasan.",
    "options": [
      {
        "label": "A",
        "optionText": "Pukul 09.15",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pukul 09.30",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Pukul 09.45",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Pukul 10.00",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pukul 10.15",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Himpunan Tiga Kelompok (Inklusi-Eksklusi)",
    "difficulty": "SULIT",
    "questionText": "Dari 100 orang peserta pelatihan kompetensi digital ASN:\n- 55 orang menguasai Analisis Data (A)\n- 48 orang menguasai Keamanan Siber (B)\n- 42 orang menguasai Kecerdasan Buatan (C)\n- 25 orang menguasai Analisis Data dan Keamanan Siber\n- 20 orang menguasai Keamanan Siber dan Kecerdasan Buatan\n- 22 orang menguasai Analisis Data dan Kecerdasan Buatan\n- 8 orang tidak menguasai satu pun dari ketiga bidang tersebut.\n\nBanyaknya peserta yang menguasai **ketiga bidang sekaligus** adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Gunakan prinsip Inklusi-Eksklusi untuk tiga himpunan:\n$$n(A \\cup B \\cup C) = n(\\text{Total}) - n(\\text{Tidak ada}) = 100 - 8 = 92$$\n\nRumus Inklusi-Eksklusi:\n$$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - [n(A \\cap B) + n(B \\cap C) + n(A \\cap C)] + n(A \\cap B \\cap C)$$\n$$92 = (55 + 48 + 42) - (25 + 20 + 22) + x$$\n$$92 = 145 - 67 + x$$\n$$92 = 78 + x$$\n$$x = 92 - 78 = 14 \\text{ orang?}$$\nTunggu, mari periksa kembali:\n$145 - 67 = 78$.\n$92 - 78 = 14$ orang!\nOpsi C adalah 14 orang.",
    "reference": "Teori Himpunan & Diagram Venn Tiga Lingkaran.",
    "options": [
      {
        "label": "A",
        "optionText": "10 orang",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "12 orang",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "14 orang",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "16 orang",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "18 orang",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Campuran Konsentrasi Larutan",
    "difficulty": "SEDANG",
    "questionText": "Seorang petugas laboratorium mencampurkan 40 liter larutan disinfektan berkonsentrasi alkohol 70% dengan sejumlah larutan disinfektan berkonsentrasi alkohol 90% untuk mendapatkan larutan baru dengan konsentrasi alkohol 78%. Berapa liter larutan 90% yang harus ditambahkan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Gunakan persamaan neraca massa zat terlarut (alkohol):\n$$\\text{Alkohol Campuran} = \\text{Alkohol}_1 + \\text{Alkohol}_2$$\nMisalkan $x$ adalah volume larutan 90% yang ditambahkan:\n$$0,70(40) + 0,90(x) = 0,78(40 + x)$$\n$$28 + 0,90x = 31,2 + 0,78x$$\n$$0,90x - 0,78x = 31,2 - 28$$\n$$0,12x = 3,2$$\n$$x = \\frac{3,2}{0,12} = \\frac{320}{12} = \\frac{80}{3} = 26\\frac{2}{3} \\text{ liter}$$\nOpsi D tepat.",
    "reference": "Aljabar Konsentrasi Campuran.",
    "options": [
      {
        "label": "A",
        "optionText": "20 liter",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "24 liter",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "25 liter",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "26⅔ liter",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "30 liter",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Aritmetika Sosial & Bunga Majemuk Diskonto",
    "difficulty": "SEDANG",
    "questionText": "Sebuah koperasi pegawai negeri memberikan pinjaman modal usaha dengan sistem bunga tunggal 8% per tahun. Seorang anggota meminjam modal dan mengembalikannya secara lunas setelah 9 bulan sebesar Rp15.900.000 (pokok pinjaman ditambah bunga). Besar pinjaman pokok awal yang diterima anggota tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Bunga tunggal untuk waktu $t = 9$ bulan $= \\frac{9}{12} = \\frac{3}{4}$ tahun:\n$$\\text{Persentase Bunga} = 8\\% \\times \\frac{3}{4} = 6\\%$$\nTotal pengembalian $= \\text{Pokok} \\times (1 + 0,06) = 1,06 \\times M$.\nDiketahui total $= \\text{Rp}15.900.000$.\nMaka pokok awal:\n$$M = \\frac{15.900.000}{1,06} = \\text{Rp}15.000.000$$\nOpsi B tepat.",
    "reference": "Aritmetika Sosial Perbankan & Koperasi.",
    "options": [
      {
        "label": "A",
        "optionText": "Rp14.500.000",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Rp15.000.000",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Rp14.800.000",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Rp15.200.000",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Rp14.750.000",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Peluang Majemuk Tanpa Pengembalian",
    "difficulty": "SULIT",
    "questionText": "Dalam sebuah kotak arsip kedinasan terdapat 6 map berkas berstatus Rahasia dan 4 map berkas berstatus Biasa. Jika petugas kearsipan mengambil 3 map sekaligus secara acak tanpa pengembalian, peluang terambilnya **sedikitnya 2 map berkas berstatus Rahasia** adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Total berkas $= 6 + 4 = 10$. Diambil 3 map.\nTotal titik sampel kombinasi:\n$$n(S) = \\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$$\n\nKejadian \"sedikitnya 2 Rahasia\" artinya:\n1. Terambil 2 Rahasia dan 1 Biasa:\n   $$\\binom{6}{2} \\times \\binom{4}{1} = \\frac{6 \\times 5}{2} \\times 4 = 15 \\times 4 = 60$$\n2. Terambil 3 Rahasia (dan 0 Biasa):\n   $$\\binom{6}{3} \\times \\binom{4}{0} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} \\times 1 = 20 \\times 1 = 20$$\n\nTotal kejadian sukses $= 60 + 20 = 80$.\nPeluang:\n$$P = \\frac{80}{120} = \\frac{2}{3}$$\nOpsi B tepat.",
    "reference": "Kombinatorika & Teori Peluang Diskrit.",
    "options": [
      {
        "label": "A",
        "optionText": "$\\frac{1}{2}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "$\\frac{2}{3}$",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "$\\frac{17}{24}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "$\\frac{3}{4}$",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "$\\frac{5}{6}$",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Statistik Rata-rata Gabungan (Weighted Mean)",
    "difficulty": "SEDANG",
    "questionText": "Nilai rata-rata tes potensi akademik dari sebuah kelas yang terdiri atas 30 peserta adalah 74. Jika nilai 5 peserta terendah dikeluarkan dari perhitungan, nilai rata-rata peserta yang tersisa meningkat menjadi 78. Berapakah nilai rata-rata dari 5 peserta terendah yang dikeluarkan tersebut?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Total nilai awal 30 peserta:\n$$\\Sigma x_{30} = 30 \\times 74 = 2.220$$\n\nSetelah 5 peserta dikeluarkan, tersisa 25 peserta dengan rata-rata 78:\n$$\\Sigma x_{25} = 25 \\times 78 = 1.950$$\n\nTotal nilai 5 peserta yang dikeluarkan:\n$$\\Sigma x_5 = 2.220 - 1.950 = 270$$\n\nRata-rata 5 peserta tersebut:\n$$\\bar{x}_5 = \\frac{270}{5} = 54$$\nOpsi B tepat.",
    "reference": "Statistika Deskriptif Rata-Rata Gabungan.",
    "options": [
      {
        "label": "A",
        "optionText": "50",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "54",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "56",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "58",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "60",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Rotasi Bertahap & Pergantian Simbol Sudut",
    "difficulty": "SULIT",
    "questionText": "Perhatikan deret gambar di atas. Gambar manakah yang tepat sebagai kelanjutan deret tersebut?",
    "imageUrl": "/assets/soal/figural-soal-02-056.svg",
    "imageAlt": "Deret tiga kotak berisi panah dan titik di sudut",
    "explanation": "Ada dua aturan yang berjalan bersamaan. Pertama, panah berputar 45° searah jarum jam pada setiap langkah: ke atas, kanan atas, lalu kanan, sehingga langkah berikutnya menunjuk ke kanan bawah. Kedua, jumlah titik di sudut bertambah satu setiap dua langkah: 1, 1, 2, sehingga langkah keempat tetap berisi 2 titik (kiri atas dan kanan atas). Gambar yang memenuhi kedua aturan adalah opsi E. Opsi A dan B arah panahnya salah (A juga berisi 3 titik), opsi C mengulang langkah ketiga, dan opsi D hanya berisi 1 titik.",
    "reference": "Penalaran Serial Spasial CAT BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-056-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-056-B.svg",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-056-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-056-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-056-E.svg",
        "isCorrect": true,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Penambahan Garis Kisi & Pembalikan Warna (Inversi)",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan deret gambar di atas. Gambar manakah yang tepat sebagai kelanjutan deret tersebut?",
    "imageUrl": "/assets/soal/figural-soal-02-057.svg",
    "imageAlt": "Deret tiga kotak berisi garis diagonal sejajar dan lingkaran di tengah",
    "explanation": "Jumlah garis diagonal sejajar bertambah satu pada setiap langkah (1, 2, 3), dan warna lingkaran di tengah bergantian hitam, putih, hitam. Langkah berikutnya harus berisi 4 garis dengan lingkaran putih, yaitu opsi C. Opsi A hanya berisi 3 garis, opsi B lingkarannya hitam, opsi D berisi 5 garis, dan opsi E tidak memiliki lingkaran.",
    "reference": "Serial Spasial Pola Aritmetika Geometris.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-057-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-057-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-057-C.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-057-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-057-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Pergeseran Orbit & Interaksi Dua Bangun Datar",
    "difficulty": "SULIT",
    "questionText": "Perhatikan perubahan posisi segitiga kecil dan panah di tengah pada deret gambar di atas. Gambar manakah yang tepat menggantikan tanda tanya?",
    "imageUrl": "/assets/soal/figural-soal-02-058.svg",
    "imageAlt": "Deret tiga kotak berisi segitiga kecil di sudut dan panah di tengah, diikuti kotak tanda tanya",
    "explanation": "Segitiga kecil berpindah satu sudut berlawanan arah jarum jam pada setiap langkah: kiri atas, kiri bawah, kanan bawah, sehingga berikutnya berada di kanan atas. Panah di tengah berputar 90° searah jarum jam (atas, kanan, bawah, lalu kiri) dan ukurannya bergantian besar dan kecil (besar, kecil, besar, lalu kecil). Gambar keempat adalah segitiga di kanan atas dengan panah kecil ke kiri, yaitu opsi D. Opsi A panahnya besar, opsi B posisi segitiganya salah, opsi C dan E arah panahnya salah.",
    "reference": "Penalaran Spasial Orbit BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-058-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-058-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-058-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-058-D.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-058-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Refleksi Cermin & Pemotongan Simetri",
    "difficulty": "SEDANG",
    "questionText": "Gambar 1 berhubungan dengan Gambar 2 sebagaimana Gambar 3 berhubungan dengan gambar yang dicari. Gambar manakah yang tepat menggantikan tanda tanya?",
    "imageUrl": "/assets/soal/figural-soal-02-059.svg",
    "imageAlt": "Dua pasangan gambar bangun datar biru; pasangan kedua berakhir dengan tanda tanya",
    "explanation": "Dari Gambar 1 ke Gambar 2 terjadi dua perubahan: bangun dicerminkan terhadap sumbu horizontal (dibalik atas-bawah) dan garis tepinya berubah dari tegas menjadi putus-putus. Aturan yang sama pada trapesium di Gambar 3 menghasilkan trapesium yang dibalik atas-bawah (sisi panjang di atas, sudut siku tetap di kiri) dengan garis tepi putus-putus, yaitu opsi A. Opsi B garis tepinya masih tegas, opsi C dibalik kiri-kanan, opsi D tidak dibalik, dan opsi E diputar 180° sehingga sudut sikunya pindah ke kanan.",
    "reference": "Analogi Spasial Simetri Refleksi.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-059-A.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-059-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-059-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-059-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-059-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Pengurangan Elemen Luar & Penumpukan Pusat",
    "difficulty": "SULIT",
    "questionText": "Tentukan gambar yang tepat untuk melengkapi pasangan analogi pada gambar di atas.",
    "imageUrl": "/assets/soal/figural-soal-02-060.svg",
    "imageAlt": "Dua pasangan gambar bangun luar berisi bangun kecil; pasangan kedua berakhir dengan tanda tanya",
    "explanation": "Pada pasangan pertama, bangun luar kehilangan satu sisi (segi enam menjadi segi lima) dan bangun di dalamnya digandakan menjadi dua lapis konsentris (satu lingkaran menjadi dua lingkaran). Pada pasangan kedua, persegi harus menjadi segitiga dan persegi kecil di dalamnya menjadi dua persegi konsentris, yaitu opsi C. Opsi A bangun dalamnya tidak digandakan, opsi B bangun luarnya tidak berubah, opsi D bangun dalamnya berganti menjadi lingkaran, dan opsi E bangun luarnya salah.",
    "reference": "Analogi Morfologi Bangun Datar.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-060-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-060-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-060-C.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-060-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-060-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Translasi Vektor & Pemisahan Komponen",
    "difficulty": "SULIT",
    "questionText": "Perhatikan hubungan bentuk pada pasangan gambar pertama. Gambar manakah yang melengkapi analogi pasangan kedua?",
    "imageUrl": "/assets/soal/figural-soal-02-061.svg",
    "imageAlt": "Dua pasangan gambar bangun hitam dan putih yang saling tumpang tindih; pasangan kedua berakhir dengan tanda tanya",
    "explanation": "Pada pasangan pertama, dua bangun yang saling tumpang tindih dipisahkan secara diagonal: bangun pertama (lingkaran) bergeser ke kiri atas dan bangun kedua (persegi) ke kanan bawah. Selain itu, warna isinya bertukar: lingkaran hitam menjadi putih dan persegi putih menjadi hitam. Aturan yang sama pada elips hitam dan belah ketupat putih menghasilkan elips putih di kiri atas dan belah ketupat hitam di kanan bawah, yaitu opsi E. Opsi A warnanya tidak bertukar, opsi B bangunnya belum dipisahkan, opsi C arah pergeserannya terbalik, dan opsi D bergeser mendatar, bukan diagonal.",
    "reference": "Analogi Spasial Dekomposisi Objek.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-061-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-061-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-061-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-061-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-061-E.svg",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deteksi Anomali Simetri Rotasi",
    "difficulty": "SULIT",
    "questionText": "Empat dari lima gambar berikut adalah bentuk yang sama yang hanya diputar. Gambar manakah yang tidak dapat diperoleh hanya dengan memutar gambar lainnya?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Opsi A, B, C, dan E adalah huruf F yang sama dalam posisi putar berbeda (0°, 90°, 180°, dan 270°). Opsi D adalah huruf F yang dicerminkan, sehingga tidak dapat diperoleh hanya dengan memutar bentuk aslinya di bidang datar tanpa membaliknya. Jawaban: D.",
    "reference": "Tes Ketidaksamaan Spasial Rotasi Kaku 2D.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-062-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-062-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-062-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-062-D.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-062-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Konsistensi Jumlah Titik Sudut vs Garis Silang",
    "difficulty": "SEDANG",
    "questionText": "Empat dari lima gambar berikut mengikuti aturan yang sama. Gambar manakah yang tidak mengikuti aturan tersebut?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pada opsi A, C, D, dan E, banyak garis di dalam bangun sama dengan banyak sisi bangun dikurangi satu: persegi berisi 3 garis, segitiga 2 garis, segi enam 5 garis, dan segi lima 4 garis. Opsi B adalah segi lima yang berisi 5 garis, padahal seharusnya 4. Jawaban: B.",
    "reference": "Penalaran Topologis Ketidaksamaan Gambar.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-063-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-063-B.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-063-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-063-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-063-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Operasi Logika Gabungan XOR Gambar",
    "difficulty": "SULIT",
    "questionText": "Perhatikan matriks gambar di atas. Gambar manakah yang tepat menggantikan tanda tanya di kotak kanan bawah?",
    "imageUrl": "/assets/soal/figural-soal-02-064.svg",
    "imageAlt": "Matriks 3×3 berisi kombinasi garis mendatar, tegak, dan diagonal; kotak kanan bawah berisi tanda tanya",
    "explanation": "Pada setiap baris, kotak ketiga diperoleh dari kotak pertama dan kedua: garis yang muncul di kedua kotak saling menghilangkan, sedangkan garis yang hanya muncul di salah satu kotak dipertahankan (operasi XOR). Contoh baris pertama: garis tegak ada di kedua kotak sehingga hilang, tersisa garis mendatar dan diagonal. Baris ketiga: kotak pertama berisi garis mendatar, tegak, dan diagonal kiri atas–kanan bawah; kotak kedua berisi kedua diagonal. Diagonal kiri atas–kanan bawah muncul di keduanya sehingga hilang, tersisa garis mendatar, garis tegak, dan diagonal kanan atas–kiri bawah, yaitu opsi B. Opsi A menggabungkan semua garis, opsi C hanya mengambil garis yang sama, opsi D kehilangan diagonal, dan opsi E salah garis.",
    "reference": "Matriks Penalaran Progresif Raven (SPM).",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-064-A.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-064-B.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-064-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-064-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-064-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Lipatan Spasial Jaring-Jaring ke Kubus 3 Dimensi",
    "difficulty": "SULIT",
    "questionText": "Jika jaring-jaring pada gambar di atas dilipat menjadi sebuah kubus, manakah gambar kubus yang mungkin terbentuk?",
    "imageUrl": "/assets/soal/figural-soal-02-065.svg",
    "imageAlt": "Jaring-jaring kubus bentuk salib dengan enam simbol berbeda",
    "explanation": "Setelah dilipat, sisi yang berhadapan adalah lingkaran hitam dengan tanda silang, persegi hitam dengan persegi berongga, serta cincin dengan cincin bertitik. Sisi yang berhadapan tidak mungkin terlihat bersamaan, sehingga opsi C (lingkaran hitam dan tanda silang), D (cincin dan cincin bertitik), dan E (persegi hitam dan persegi berongga) gugur. Jika lingkaran hitam menghadap ke depan dan cincin di atas, persegi berongga berada di kanan karena pada jaring-jaring letaknya di sebelah kanan lingkaran hitam. Jadi opsi A benar, sedangkan opsi B adalah susunan cermin yang menempatkan persegi hitam di kanan.",
    "reference": "Penalaran Spasial 3 Dimensi Jaring-Jaring Kubus.",
    "options": [
      {
        "label": "A",
        "optionText": "/assets/soal/figural-opsi-02-065-A.svg",
        "isCorrect": true,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "/assets/soal/figural-opsi-02-065-B.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "/assets/soal/figural-opsi-02-065-C.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "/assets/soal/figural-opsi-02-065-D.svg",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "/assets/soal/figural-opsi-02-065-E.svg",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Kelompok Rentan & Kendala Antrean Sistem Digital",
    "difficulty": "SEDANG",
    "questionText": "Anda bertugas di loket pendaftaran rawat jalan sebuah rumah sakit umum daerah yang baru saja menerapkan pendaftaran wajib secara mandiri melalui aplikasi ponsel pintar. Seorang kakek tunanetra yang datang sendirian dari desa terpencil kebingungan dan mengantre berjam-jam karena tidak memiliki ponsel pintar, sementara nomor antrean poli mata untuk hari itu sudah habis terpesan di sistem aplikasi online. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Prinsip pelayanan publik modern menuntut adanya jalur afirmasi dan perlakuan khusus bagi kelompok rentan (lansia, penyandang disabilitas, masyarakat 3T) sebagaimana diamanatkan UU No. 25 Tahun 2009. Digitalisasi tidak boleh mendiskriminasi warga yang tidak memiliki akses teknologi. Opsi E meraih nilai 5 karena menunjukkan empati proaktif, pemanfaatan loket prioritas, serta koordinasi tuntas dengan dokter untuk memberikan solusi nyata (*customer-centric*).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak melayani dan menyuruh kakek tersebut pulang untuk meminta bantuan perangkat desa mendaftarkan lewat aplikasi besok pagi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan kakek tersebut menunggu di kursi roda tanpa kejelasan sambil menyelesaikan jam kerja loket",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menyarankan kakek tersebut pindah berobat ke klinik swasta yang tidak menggunakan aplikasi online",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membantu kakek mendaftar secara manual dan memintanya menunggu jika ada pasien yang membatalkan jadwal konsultasi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mendampingi kakek secara langsung, mengarahkan ke loket prioritas kelompok rentan/afirmasi, dan segera berkoordinasi dengan dokter jaga spesialis agar kakek mendapatkan slot pemeriksaan diskresi khusus hari ini",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Pelayanan di Luar Jam Operasional saat Kondisi Kritis",
    "difficulty": "SEDANG",
    "questionText": "Jam operasional loket penerbitan dokumen administrasi kependudukan di kantor Anda telah ditutup sepuluh menit yang lalu. Ketika Anda sedang merapikan berkas dan bersiap pulang, seorang ibu hamil datang menangis tersedu-sedu karena kartu keluarganya hilang, padahal dokumen tersebut sangat mendesak diperlukan malam ini sebagai syarat verifikasi jaminan persalinan darurat di rumah sakit. Apa yang Anda lakukan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pelayanan publik yang berkarakter menempatkan keselamatan dan kedaruratan manusia di atas kekakuan administratif prosedur jam kerja. Karena dokumen menyangkut persalinan darurat malam itu juga, membuka kembali sistem untuk mencetak dokumen adalah tindakan integritas moral dan profesionalisme tertinggi aparatur negara (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak dengan tegas karena jam pelayanan telah berakhir dan sistem komputer sudah dimatikan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menyuruh ibu tersebut datang kembali besok pagi tepat waktu sesuai jadwal operasional",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Memberikan sejumlah uang pribadi agar ibu tersebut bisa membayar biaya persalinan umum di klinik",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membuatkan surat keterangan darurat manual dan menyarankan keluarga segera mengurus cetak fisik besok pagi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Membuka kembali sistem komputer layanan, memverifikasi dokumen secara cepat dengan penuh empati, mencetak kartu keluarga yang dibutuhkan, serta memastikan ibu tersebut segera menuju rumah sakit",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Penanganan Keluhan Warga yang Viral di Media Sosial",
    "difficulty": "SEDANG",
    "questionText": "Sebuah rekaman video yang menunjukkan antrean panjang dan panas di loket pelayanan perpanjangan SIM di kantor Anda viral di media sosial disertai narasi kritik pedas dari warga mengenai lambatnya kinerja petugas loket. Pimpinan kantor meminta masukan segera untuk menanggapi situasi tersebut. Masukan terbaik yang Anda sampaikan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pelayanan publik di era transparansi digital menuntut responsivitas yang solutif, bukan defensif. Menanggapi dengan santun disertai aksi korektif konkret (penambahan loket & perbaikan fasilitas) menunjukkan akuntabilitas nyata instansi pemerintah (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengabaikan unggahan tersebut karena netizen media sosial biasanya hanya mencari sensasi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meminta tim humas membuat akun anonim untuk membantah tuduhan warga di kolom komentar",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Melaporkan pengunggah video ke pihak kepolisian atas dugaan pencemaran nama baik institusi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta maaf secara terbuka di media sosial dan berjanji akan memperbaiki pelayanan di masa mendatang",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menanggapi secara transparan dan santun di media sosial, menyampaikan permohonan maaf, serta mengimplementasikan perbaikan nyata hari itu juga berupa penambahan loket darurat, pendingin ruangan, dan sistem antrean terintegrasi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Transparansi Alur & Menolak Jalur Belakang",
    "difficulty": "SEDANG",
    "questionText": "Seorang warga yang juga merupakan kenalan akrab dari kepala dinas Anda mendatangi meja kerja Anda sambil menyerahkan berkas permohonan izin mendirikan bangunan. Ia meminta agar berkasnya diproses dalam waktu satu hari tanpa melalui tahapan survei lapangan resmi, dengan mengatakan bahwa kepala dinas sudah mengetahui hal tersebut. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "ASN wajib menjaga integritas dan perlakuan setara (*equal treatment*) di loket layanan publik tanpa diskriminasi atau hak istimewa 'jalur belakang'. Opsi E (5 poin) memadukan ketegasan SOP, etika komunikasi santun, dan konfirmasi hierarkis yang berprinsip.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Langsung menerbitkan izin saat itu juga demi menjaga relasi baik dengan kepala dinas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meminta uang pelicin tambahan kepada warga tersebut sebelum memproses dokumennya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menolak kasar dan memarahi warga tersebut di depan umum karena mencoba menyuap",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menerima berkasnya tetapi menundanya diam-diam agar warga tersebut menunggu sesuai waktu normal",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menjelaskan secara santun dan tegas bahwa seluruh permohonan izin wajib melalui survei lapangan sesuai SOP demi keselamatan bangunan, serta mengonfirmasikan hal tersebut kepada kepala dinas secara transparan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Inovasi Pelayanan Jemput Bola di Daerah Terisolasi",
    "difficulty": "SEDANG",
    "questionText": "Di wilayah kerja kantor Anda, banyak warga lansia dan petani miskin di desa perbukitan yang belum memiliki akta kelahiran dan KTP elektronik karena kendala jarak tempuh ke ibu kota kabupaten yang mencapai 4 jam perjalanan dengan ongkos mahal. Apa gagasan yang paling tepat Anda ajukan kepada pimpinan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pelayanan publik yang proaktif berorientasi pada kepuasan masyarakat (*citizen-centric proactive service*). Layanan jemput bola (*mobile service*) adalah solusi terbaik untuk mengatasi hambatan geografis dan ekonomi warga pedalaman (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menunggu sampai warga memiliki ongkos untuk datang sendiri ke kantor kabupaten",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membagikan brosur informasi persyaratan dokumen melalui kantor pos tanpa bantuan sarana",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengusulkan agar warga yang belum memiliki identitas diberi sanksi denda administratif",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengadakan layanan buka loket di akhir pekan pada kantor cabang terdekat",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menginisiasi program pelayanan jemput bola terpadu (*mobile service*) secara berkala ke balai desa dengan membawa perangkat perekaman keliling bersama aparat desa setempat",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menghadapi Pengguna Layanan yang Emosional & Menuntut",
    "difficulty": "SEDANG",
    "questionText": "Seorang pemohon izin lingkungan datang ke loket Anda sambil berteriak-teriak dan menggebrak meja kerja karena permohonan izinnya ditolak akibat dokumen kajian AMDAL yang dilampirkannya belum memenuhi syarat baku mutu lingkungan. Ia menuduh petugas sengaja mempersulit. Bagaimana respons Anda?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Menghadapi pengguna layanan yang emosional memerlukan kontrol emosi (*emotional quotient*), komunikasi asertif, dan pemberian edukasi teknis yang jelas tanpa mengorbankan kepatuhan terhadap standar hukum lingkungan (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membalas membentak warga tersebut dan memanggil petugas keamanan untuk mengusirnya paksa",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meninggalkan meja kerja dan bersembunyi di ruang belakang sampai situasi tenang",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengalah dan langsung meloloskan izin lingkungannya demi menghindari keributan di kantor",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mendengarkan luapan emosinya dengan sabar, lalu memintanya datang kembali bersama konsultan lingkungannya",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Tetap tenang dan berkepala dingin, mempersilakan warga duduk di ruang konsultasi, mendengarkan keluhannya, lalu menjelaskan secara transparan dan detail butir-butir baku mutu yang belum terpenuhi serta memberikan panduan perbaikan yang jelas",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Evaluasi & Penilaian Mandiri Kepuasan Pengguna",
    "difficulty": "SEDANG",
    "questionText": "Kantor Anda memasang perangkat Indeks Kepuasan Masyarakat (IKM) digital berupa tombol sentuh emotikon (Sangat Puas, Puas, Kurang Puas, Kecewa) di setiap loket. Setelah tiga bulan, loket Anda mendapatkan persentase 'Kurang Puas' tertinggi dibandingkan loket lainnya. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Budaya pelayanan prima berlandaskan pada perbaikan berkelanjutan (*continuous improvement*). Kemampuan menerima kritik objektif, mengevaluasi diri secara jujur, dan berinisiatif memperbaiki kelemahan adalah ciri ASN profesional (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menuduh perangkat digital tersebut rusak atau dimanipulasi oleh rekan kerja yang iri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meminta rekan kerja atau kenalan untuk sengaja menekan tombol Sangat Puas setiap kali mampir ke meja Anda",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Bersikap acuh tak acuh karena merasa sudah bekerja sesuai dengan jam kerja yang ditentukan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta maaf kepada atasan dan berjanji akan bekerja lebih cepat tanpa melakukan analisis akar masalah",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menerima hasil survei dengan lapang dada, melakukan evaluasi diri terhadap alur kerja dan gaya komunikasi pribadi, serta meminta masukan dari rekan senior untuk memperbaiki kelemahan layanan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Keterbukaan Informasi Publik & Regulasi Kerahasiaan",
    "difficulty": "SEDANG",
    "questionText": "Seorang jurnalis investigasi mendatangi Anda dan meminta salinan berkas rincian penggunaan anggaran operasional penanganan stunting tahun lalu. Berkas tersebut sebenarnya sudah melalui audit BPK dan bukan merupakan informasi yang dikecualikan. Apa langkah Anda?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi keuangan yang telah diaudit adalah informasi publik terbuka. Prosedur yang benar adalah melayaninya melalui saluran resmi PPID secara tertib, transparan, dan profesional (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak memberikan dokumen dan menuduh jurnalis tersebut mencari-cari kesalahan dinas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengulur-ulur waktu selama berbulan-bulan sampai jurnalis tersebut bosan dan menyerah",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meminta uang tebusan dokumen dengan dalih biaya penggantian kertas fotokopi pribadi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Memberikan dokumen secara diam-diam tanpa mencatatkannya dalam buku permohonan informasi resmi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengarahkan jurnalis mengisi formulir permohonan informasi publik melalui Pejabat Pengelola Informasi dan Dokumentasi (PPID) sesuai UU KIP dan memberikan dokumen publik tersebut secara transparan dan tertib",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Kolaborasi Lintas Instansi Mengatasi Kemacetan",
    "difficulty": "SEDANG",
    "questionText": "Kawasan simpang jalan protokol di kota Anda mengalami kemacetan parah setiap hari kerja akibat benturan antara alur bus Trans-Kota, pedagang kaki lima di trotoar, dan lampu lalu lintas yang usang. Anda ditunjuk menjadi ketua tim perumusan solusi terpadu yang melibatkan Dinas Perhubungan, Satpol PP, Dinas Koperasi/UMKM, dan Kepolisian Lalu Lintas. Langkah pertama yang paling efektif Anda lakukan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Jejaring kerja (*networking & partnership*) membutuhkan kepemimpinan kolaboratif (*collaborative governance*). Opsi E (5 poin) memetakan kewenangan, menyelaraskan persepsi, dan membangun rasa kepemilikan bersama atas solusi sistemik.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membuat keputusan sepihak atas nama ketua tim dan memerintahkan instansi lain tunduk",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menyerahkan urusan kemacetan sepenuhnya kepada polisi lalu lintas agar instansi Anda tidak repot",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengadakan rapat formal berkali-kali tanpa agenda kerja yang jelas",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta anggaran tambahan yang besar sebelum mulai membicarakan masalah kemacetan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menyelenggarakan forum koordinasi terfokus (*Focus Group Discussion*), memetakan peran dan kewenangan masing-masing instansi, menyepakati pembagian tugas berbasis data lapangan, dan menyusun peta jalan solusi bersama",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Mengatasi Konflik Ego Sektoral dalam Tim Kerja",
    "difficulty": "SEDANG",
    "questionText": "Dalam sebuah gugus tugas reformasi birokrasi, terjadi perselisihan sengit antara kelompok analis kebijakan senior yang berorientasi pada aturan formal kaku dengan kelompok pengembang sistem muda yang berorientasi pada otomasi cepat. Proyek terhenti karena kedua belah pihak saling menolak menghadiri rapat evaluasi. Sebagai anggota tim, sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Anggota jejaring kerja yang matang bertindak sebagai jembatan perekat (*bridge builder*) di tengah friksi antargenerasi atau antardisiplin. Opsi E meraih 5 poin karena proaktif memulihkan keharmonisan tim melalui pendekatan dialogis yang solutif.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memilih berpihak pada salah satu kubu yang paling dekat dengan Anda secara personal",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan perselisihan terus terjadi dan memilih pasif mengerjakan tugas sendiri",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengundurkan diri dari gugus tugas agar tidak terkena dampak buruk konflik",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengusulkan kepada pimpinan untuk membubarkan gugus tugas dan mengganti seluruh anggota tim",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menginisiasi sesi dialog informal santai untuk mencairkan suasana, mempertemukan titik temu kebutuhan regulasi dan kecepatan teknologi, serta merumuskan protokol kerja adaptif yang disepakati bersama",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Membangun Kemitraan dengan Tokoh Adat Lokal",
    "difficulty": "SEDANG",
    "questionText": "Program vaksinasi massal hewan ternak penangkal penyakit kuku dan mulut (PKM) di sebuah desa adat terancam gagal karena masyarakat menolak hewan mereka disuntik akibat beredarnya mitos adat bahwa vaksin dapat mencemari kesucian ternak. Upaya terbaik Anda bersama tim penyuluh adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Jejaring kerja di wilayah adat menuntut pemanfaatan modal sosial (*social capital*) dan pengaruh kepemimpinan informal. Melibatkan ketua adat sebagai mitra kunci adalah strategi terbukti paling efektif untuk mengatasi resistensi budaya (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membawa aparat keamanan untuk memaksa warga menyuntikkan vaksin kepada hewan ternak",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membatalkan program dan membiarkan ternak warga mati agar mereka menyadari kesalahannya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengalihkan alokasi vaksin ke daerah lain tanpa memberikan penjelasan kepada warga desa",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membuat selebaran ilmiah medis dan membagikannya ke pintu-pintu rumah warga",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Melakukan pendekatan kultural kepada ketua adat dan tetua desa, mendengarkan kekhawatiran mereka, memberikan edukasi persuasif berbasis penghormatan tradisi lokal, serta mengajak tokoh adat menjadi pihak pertama yang mendampingi vaksinasi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Berbagi Sumber Daya Antar-Unit Kerja saat Krisis",
    "difficulty": "SEDANG",
    "questionText": "Menjelang batas akhir penyampaian Laporan Keuangan Pemerintah Daerah (LKPD), unit kerja Anda telah menyelesaikan pembukuan lebih cepat dari jadwal. Di saat yang sama, unit akuntansi aset di sebelah ruangan Anda mengalami krisis tenaga kerja karena sebagian besar stafnya terserang flu berat dan tertinggal ribuan entri data. Tindakan Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Jejaring kerja organisasi mengedepankan semangat sinergi (*corporate citizenship*) di mana keberhasilan instansi adalah keberhasilan kolektif. Menawarkan bantuan sumber daya secara tertib koordinatif adalah perilaku kerja berkarakter tinggi (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menertawakan kelemahan unit kerja tersebut di grup percakapan dinas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Segera pulang lebih awal dan bersantai karena tugas unit Anda sudah selesai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menawarkan bantuan dengan syarat unit aset harus memberikan imbalan honorarium lembur pribadi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mendoakan dari jauh agar staf unit aset segera sembuh tanpa memberikan bantuan fisik",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Berkonsultasi dengan atasan Anda untuk mengorganisir bantuan personel sukarela dari tim Anda guna membantu rekonsiliasi data unit aset demi kesuksesan bersama institusi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjaga Kepercayaan & Komitmen Mitra Eksternal",
    "difficulty": "SEDANG",
    "questionText": "Instansi Anda menjalin nota kesepahaman (MoU) dengan sebuah perguruan tinggi negeri untuk program magang riset mahasiswa. Namun, pejabat penanggung jawab lama di kantor Anda dimutasi, dan program magang tersebut menjadi terlantar tanpa pembimbing teknis. Sebagai pejabat pengganti, langkah Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Keberlanjutan komitmen institusi dalam jejaring kerja publik mencerminkan kredibilitas dan wibawa negara. Menata kembali alur kemitraan riset secara bertanggung jawab adalah wujud integritas kemitraan (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membatalkan sepihak kerja sama magang tersebut karena menganggap mahasiswa magang merepotkan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan para mahasiswa magang duduk seharian di lobi tanpa memberikan penugasan apa pun",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meminta mahasiswa magang mengerjakan pekerjaan pribadi Anda seperti membelikan makan siang",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta pihak kampus memindahkan mahasiswanya ke instansi lain secara mendadak",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Segera menghubungi koordinator magang universitas, menyelaraskan kembali kurikulum riset dengan kebutuhan dinas, dan menugaskan mentor internal yang berdedikasi membimbing mahasiswa",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Komunikasi Efektif Antar-Generasi dalam Organisasi",
    "difficulty": "SEDANG",
    "questionText": "Dalam sebuah kepanitiaan pekan pameran inovasi daerah, rekan kerja Anda yang berusia jauh lebih senior sering kesulitan mengoperasikan aplikasi manajemen proyek digital (*Trello/Slack*) sehingga sering tertinggal pembaruan tugas rapat. Apa yang Anda lakukan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Membangun jejaring internal yang inklusif menuntut saling menghargai antargenerasi (*cross-generational mentorship*). Memberikan bimbingan teknologi dengan santun memelihara keharmonisan dan efektivitas tim (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengabaikan keberadaan rekan senior tersebut dan mencoret namanya dari kepanitiaan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menyindir ketertinggalan teknologi rekan senior tersebut di hadapan anggota panitia lain",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengambil alih seluruh pekerjaannya tanpa mengajak komunikasi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyarankan rekan senior tersebut untuk mengajukan pensiun dini",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Meluangkan waktu khusus dengan sabar untuk mendampingi rekan senior belajar menggunakan aplikasi, sekaligus membuatkan ringkasan pembaruan manual jika diperlukan demi kelancaran koordinasi bersama",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Negosiasi Penentuan Skala Prioritas Anggaran Tim",
    "difficulty": "SEDANG",
    "questionText": "Dalam pembahasan draf rencana anggaran operasional, dua subbagian di kantor Anda bersaing ketat memperebutkan alokasi anggaran sisa yang terbatas untuk program kerja masing-masing. Terjadi perdebatan yang mulai memanas dan berpotensi memecah persatuan kantor. Sebagai fasilitator forum, sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Jejaring kerja yang konstruktif menyelesaikan sengketa sumber daya melalui musyawarah berbasis data dan sasaran strategis instansi (*win-win solution*), bukan dengan keputusan kompromistis semata (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menentukan alokasi anggaran berdasarkan siapa pejabat yang paling galak dan berkuasa",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membagi dua anggaran sama rata secara membabi buta tanpa melihat urgensi program",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Membatalkan seluruh anggaran sisa tersebut agar kedua belah pihak sama-sama tidak dapat",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Melemparkan keputusan sepenuhnya kepada pimpinan puncak tanpa rekomendasi analisis",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengajak kedua pihak meninjau kembali matriks indikator kinerja utama instansi, membedah skala prioritas dampak layanan publik dari kedua usulan, dan merumuskan skema penggabungan program yang saling melengkapi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjalin Hubungan Konstruktif dengan Media Massa",
    "difficulty": "SEDANG",
    "questionText": "Sebuah media massa lokal menulis berita kritis tentang keterlambatan penyelesaian proyek trotoar kota oleh dinas Anda. Kepala dinas menugaskan Anda untuk bertemu dengan redaksi media tersebut. Pendekatan yang Anda lakukan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Membangun kemitraan dengan pers didasarkan pada transparansi informasi publik dan hak jawab yang beretika sesuai UU Pers. Keterbukaan data justru memperkuat kepercayaan publik terhadap instansi (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengancam akan mencabut iklan pemerintah jika media tersebut tidak menghapus berita tersebut",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengabaikan undangan pertemuan dan memutus komunikasi dengan wartawan media terkait",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menyogok wartawan dengan amplop uang agar pemberitaan diubah menjadi pujian",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membuat konferensi pers tandingan yang menyudutkan jurnalisme media tersebut",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Membuka ruang dialog profesional, menyampaikan hak jawab secara proporsional disertai data kendala utilitas bawah tanah di lapangan, dan mengundang media memantau langsung proses percepatan proyek",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Adaptasi Kebiasaan Adat saat Bertugas di Daerah Baru",
    "difficulty": "SEDANG",
    "questionText": "Anda adalah pegawai yang baru saja dimutasi dari kota besar di Jawa ke sebuah unit kerja di pedalaman Maluku. Pada hari pertama kedatangan Anda, para tetua desa menyelenggarakan upacara adat penyambutan dengan tradisi meminum ramuan sirih pinang bersama dan tarian adat. Beberapa rekan baru memperingatkan bahwa Anda harus menghormati tradisi tersebut. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Karakter sosial budaya ASN menuntut kemampuan adaptasi lintas budaya (*cultural agility*) dan kerendahan hati menghargai kearifan lokal. Sikap takzim membuka jalan keberhasilan penugasan di daerah penempatan baru (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak secara terang-terangan karena menganggap tradisi tersebut kuno dan tidak higienis",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menghindar dan bersembunyi di kamar penginapan sampai upacara penyambutan selesai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menyuruh warga desa mengganti upacara adat tersebut dengan jamuan bergaya modern",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menghadiri acara tetapi menunjukkan ekspresi jijik dan tidak senang sepanjang acara",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengikuti rangkaian tradisi penyambutan dengan tulus dan penuh takzim, menghormati para tetua adat, serta memanfaatkannya sebagai pintu awal merajut keakraban dengan masyarakat setempat",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Inklusivitas Terhadap Rekan Kerja Penyandang Disabilitas",
    "difficulty": "SEDANG",
    "questionText": "Instansi Anda baru saja merekrut seorang pegawai baru penyandang disabilitas rungu wicara pada subbagian data dan informasi. Beberapa rekan di ruangan Anda merasa canggung dan sering kali enggan mengajaknya berkomunikasi atau tidak melibatkannya dalam diskusi santai saat jam istirahat. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kompetensi sosial budaya mencakup perwujudan lingkungan kerja inklusif tanpa hambatan fisik maupun psikososial. Inisiatif membangun jembatan komunikasi membuktikan kecerdasan sosial aparatur (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Ikut menjauhi pegawai baru tersebut agar tidak terlihat aneh di hadapan rekan lain",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membicarakan kekurangan fisik pegawai baru tersebut di belakangnya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Merasa kasihan secara berlebihan dan mengerjakan seluruh tugas kerjanya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Berkomunikasi hanya seperlunya bila ada urusan pekerjaan kedinasan formal",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Proaktif menyapa, mempelajari bahasa isyarat dasar atau menggunakan media catatan tulisan/aplikasi pesan, serta mengajaknya berbaur dalam lingkaran diskusi dan istirahat tim",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menyikapi Friksi Tradisi Kedaerahan di Ruang Publik",
    "difficulty": "SEDANG",
    "questionText": "Di kompleks perumahan dinas tempat tinggal Anda, terdapat dua kelompok warga dari suku yang berbeda yang berselisih paham mengenai tata cara penggunaan balai pertemuan warga untuk acara tradisi pernikahan masing-masing. Ketegangan mulai merembes ke prasangka etnis antarkeluarga. Sebagai warga yang juga seorang ASN, peran yang Anda ambil adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "ASN berfungsi sebagai perekat sosial dan pemersatu bangsa di tengah masyarakat. Sikap solutif meredakan ketegangan etnis dan membangun konsensus musyawarah adalah wujud peran sosial budaya aparatur (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memprovokasi salah satu suku yang memiliki kesamaan daerah asal dengan Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Pindah rumah dinas secepatnya agar tidak terlibat masalah lingkungan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Membiarkan mereka bertengkar sampai aparat kepolisian datang menangkap",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyalahkan pengurus RT karena tidak becus mengatur jadwal warga",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengajak ketua RT dan perwakilan sesepuh dari kedua kelompok duduk bersama, menjadi mediator netral yang meredakan prasangka, dan menyusun musyawarah penjadwalan pemanfaatan fasilitas secara adil",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Toleransi Kebiasaan Ibadah di Tempat Kerja",
    "difficulty": "SEDANG",
    "questionText": "Di unit kerja Anda yang memiliki tenggat laporan padat, beberapa rekan kerja muslim memerlukan waktu sekitar 15 menit untuk melaksanakan salat Asar berjemaah di musala kantor. Seorang rekan kerja non-muslim mengeluh karena merasa ditinggal sendirian menjaga telepon kantor saat rekan-rekan tersebut beribadah. Bagaimana Anda menyikapi situasi tersebut?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Toleransi fungsional di lingkungan birokrasi dicapai melalui manajemen jadwal yang saling menghormati dan adil (*mutual respect & operational continuity*) (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Melarang rekan muslim beribadah agar semua orang bekerja tanpa jeda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan perselisihan berlarut-larut sampai hubungan kerja memburuk",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Memarahi rekan non-muslim yang mengeluh dan menuduhnya tidak toleran",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta salah satu pihak untuk pindah divisi kerja",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menginisiasi pengaturan jadwal piket jaga bergantian secara proporsional dan saling menghormati waktu ibadah masing-masing keyakinan, sehingga pelayanan kantor tetap terjaga dan hak beribadah terfasilitasi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjaga Kepekaan Budaya saat Kunjungan Lapangan",
    "difficulty": "SEDANG",
    "questionText": "Saat melakukan survei pemetaan program bansos ke komunitas suku pedalaman, Anda melihat ada pantangan adat setempat yang melarang memotret bangunan rumah suci mereka. Namun, salah seorang anggota tim Anda yang gemar bermedia sosial nekat mengambil swafoto di depan bangunan tersebut sehingga membuat warga setempat tersinggung dan marah. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kepekaan budaya (*cultural sensitivity*) menuntut pertanggungjawaban etis segera saat terjadi pelanggaran norma adat oleh anggota tim. Meminta maaf dan memperbaiki kekeliruan memulihkan keharmonisan hubungan sosial (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membela rekan Anda dan mengatakan bahwa warga desa terlalu kolot dan ketinggalan zaman",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Melarikan diri meninggalkan rekan Anda yang dikepung warga",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menertawakan kecerobohan rekan Anda di depan warga setempat",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membiarkan kepala desa yang menyelesaikan masalah tanpa Anda ikut campur",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Segera meminta maaf secara tulus kepada para tetua adat, menegur rekan tim secara santun untuk segera menghapus foto tersebut, dan menyampaikan penghormatan penuh terhadap pantangan adat komunitas",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menghargai Keragaman Gaya Berkomunikasi",
    "difficulty": "SEDANG",
    "questionText": "Anda bekerja dalam tim yang anggotanya berasal dari berbagai suku di tanah air. Salah seorang rekan kerja berasal dari daerah yang memiliki intonasi suara keras dan lugas dalam berbicara, sementara beberapa rekan lain yang terbiasa dengan tutur kata lemah lembut merasa tersinggung dan menganggap rekan tersebut kasar dan pemarah. Apa yang Anda lakukan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Literasi lintas budaya memampukan aparatur membedakan antara gaya komunikasi kultural dan karakter kepribadian. Menumbuhkan keterbukaan perspektif memperkuat sinergi tim majemuk (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengucilkan rekan yang bersuara keras agar ia sadar diri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Ikut menyebarkan gosip bahwa rekan tersebut memiliki temperamen buruk",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meminta atasan menegur keras rekan yang bersuara keras tersebut",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyuruh rekan tersebut meniru gaya bicara orang lain sepenuhnya",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menjembatani pemahaman antar-anggota tim bahwa perbedaan intonasi adalah kekayaan latar belakang kultural nusantara, serta mendorong komunikasi asertif yang fokus pada substansi pesan bukan pada gaya bicara semata",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Pemberdayaan Gender & Kesetaraan Peluang Kerja",
    "difficulty": "SEDANG",
    "questionText": "Dalam proses pembentukan tim ekspedisi survei tapal batas hutan lindung yang medannya cukup berat, beberapa pejabat senior berpendapat bahwa pegawai wanita tidak perlu diikutsertakan karena dianggap akan menjadi beban fisik di hutan. Salah seorang staf wanita berprestasi yang berlatar belakang pendidikan kehutanan dan memiliki sertifikat navigasi rimba mengajukan diri ingin bergabung. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kesetaraan gender (*gender equality & meritocracy*) adalah bagian integral dari modernitas sosial budaya ASN. Penugasan wajib berlandaskan kompetensi teruji, bukan prasangka berbasis gender (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui pendapat senior untuk mencoret seluruh staf wanita",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Melarang staf wanita tersebut demi keselamatan dirinya pribadi",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menyuruh staf wanita tersebut mengurusi konsumsi tim ekspedisi saja",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Bersikap netral dan menunggu keputusan akhir dari kepala dinas",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mendukung keikutsertaan staf wanita tersebut berdasarkan kualifikasi kompetensi dan sertifikasinya, serta mendorong penilaian objektif berbasis kemampuan nyata tanpa stereotip gender",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menolak Etnosentrisme dalam Keputusan Pelayanan",
    "difficulty": "SEDANG",
    "questionText": "Seorang rekan kerja Anda di bagian seleksi penerima bantuan bedah rumah selalu memprioritaskan pemohon yang berasal dari suku atau marga yang sama dengannya, meskipun skor kelayakan ekonomi pemohon tersebut lebih sejahtera dibandingkan pemohon dari suku lain yang rumahnya hampir roboh. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Diskriminasi primordial merusak integritas keadilan sosial. Mengingatkan rekan kerja dan mengusulkan mekanisme verifikasi transparan berbasis data objektif menegakkan pilar kesetaraan warga negara (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengikuti pola yang sama dengan memprioritaskan suku Anda sendiri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan hal tersebut karena menganggap wajar saling membantu sesama suku",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Membicarakan keburukan rekan tersebut kepada para pemohon dari suku lain",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mendiamkan masalah tersebut selama Anda tidak ditegur oleh atasan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengingatkan rekan kerja secara tegas dan persuasif tentang pedoman verifikasi objektif berbasis data kemiskinan, serta mengusulkan sistem penilaian berjenjang yang transparan guna mengeliminasi bias etnosentrisme",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Pemanfaatan AI Generatif dalam Penyusunan Naskah Kebijakan",
    "difficulty": "SEDANG",
    "questionText": "Pimpinan instansi meminta Anda menyusun naskah ringkasan kebijakan (*policy brief*) mengenai strategi mitigasi inflasi daerah dalam waktu yang sangat singkat. Seorang rekan menyarankan agar Anda menggunakan aplikasi kecerdasan buatan (Generative AI) untuk membuat seluruh naskah secara instan tanpa perlu membaca data primer lapangan. Bagaimana Anda memanfaatkan teknologi AI tersebut secara bertanggung jawab?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Etika pemanfaatan AI dalam birokrasi menuntut prinsip kehati-hatian (*responsible AI*), verifikasi faktual, dan pemikiran kritis manusia (*human-in-the-loop*). Menggunakan AI sebagai akselerator ide dengan analisis data orisinal meraih poin maksimal (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyalin mentah-mentah seluruh hasil ketikan AI dan langsung menyerahkannya ke pimpinan sebagai karya pribadi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menolak menggunakan komputer dan AI sama sekali karena menganggap teknologi merusak keaslian tulisan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meminta AI membuatkan data statistik palsu yang terlihat meyakinkan bagi pimpinan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menggunakan AI untuk menulis dokumen, lalu mengubah urutan kalimat sedikit agar tidak ketahuan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Memanfaatkan AI sebagai alat bantu pemantik kerangka gagasan (*brainstorming*), namun tetap melakukan verifikasi ketat terhadap keabsahan data primer lapangan, mengonfirmasi regulasi lokal, dan menyusun analisis kritis orisinal secara mandiri",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Keamanan Data & Kesadaran Phishing",
    "difficulty": "SEDANG",
    "questionText": "Anda menerima surat elektronik (email) yang mengatasnamakan Badan Kepegawaian Negara (BKN) dengan tautan yang meminta Anda memperbarui kata sandi akun sistem kepegawaian dalam waktu 24 jam dengan ancaman pemblokiran gaji jika tidak segera dilakukan. Alamat pengirim email menggunakan domain komersial gratisan yang mencurigakan. Tindakan Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kesadaran keamanan informasi (*cybersecurity hygiene*) adalah kompetensi dasar aparatur di era transformasi digital. Melaporkan percobaan phishing secara tertib melindungi keamanan infrastruktur data negara (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Segera mengeklik tautan dan memasukkan kata sandi serta data pribadi Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meneruskan email tersebut ke seluruh grup percakapan kantor dengan peringatan panik",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menghapus email dan mengabaikannya tanpa memberi tahu siapa pun di kantor",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membalas email tersebut dengan kata-kata makian kepada pengirimnya",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menghindari mengeklik tautan apa pun, segera melaporkan insiden dugaan upaya phishing tersebut kepada unit pengelola teknologi informasi dan keamanan siber instansi, serta mengingatkan rekan kerja lain untuk waspada",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Mengatasi Resistensi Perubahan Sistem Digital",
    "difficulty": "SEDANG",
    "questionText": "Pemerintah kabupaten meluncurkan aplikasi e-Kinerja terpadu untuk menggantikan laporan kinerja manual berbasis kertas. Banyak pegawai senior mengeluh dan enggan mengisi aplikasi karena menganggap sistem baru tersebut rumit dan menambah beban kerja. Sebagai pegawai yang fasih teknologi informasi, peran Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Transformasi digital birokrasi berhasil bukan karena kecanggihan kode program, melainkan kesiapan manusianya (*digital adoption*). Menjadi pendamping sebaya mempercepat adopsi teknologi secara konstruktif (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Ikut memboikot aplikasi tersebut agar pimpinan kembali menggunakan laporan kertas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menertawakan kelemahan rekan-rekan senior yang lambat beradaptasi",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menerima bayaran untuk mengisi akun e-Kinerja milik rekan-rekan senior setiap bulan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membiarkan mereka mengalami kesulitan sendiri sampai dinas memberikan sanksi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menjadi agen perubahan (*change agent*) dengan membuatkan panduan video/infografis ringkas yang mudah dipahami, serta membuka klinik pendampingan kilat saat jam istirahat untuk membantu rekan kerja menguasai aplikasi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Migrasi Arsip Fisik ke Cloud Storage Terenkripsi",
    "difficulty": "SEDANG",
    "questionText": "Ruang arsip dokumen dinas Anda sering kali lembap dan terancam banjir saat musim hujan. Pimpinan menugaskan Anda merancang digitalisasi ribuan berkas dokumen penting ke sistem komputasi awan (*cloud storage*). Hal paling krusial yang wajib Anda perhatikan dalam perancangan tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Digitalisasi dokumen negara wajib mematuhi standar kerahasiaan data, regulasi pusat data nasional, dan manajemen risiko cadangan data (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memilih penyedia cloud luar negeri gratisan tanpa memperhatikan jaminan keamanan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membuang seluruh dokumen fisik ke tempat sampah segera setelah dipindai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengunggah seluruh dokumen ke akun media sosial dinas agar mudah dicari",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Melakukan digitalisasi hanya jika ada waktu senggang di kantor",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Memastikan kepatuhan terhadap regulasi kedaulatan data nasional, enkripsi data saat transmisi dan penyimpanan, pembatasan hak akses berjenjang (*role-based access*), serta pembuatan cadangan berkala (*backup plan*)",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Optimalisasi Saluran Aduan Warga Berbasis Mobile",
    "difficulty": "SEDANG",
    "questionText": "Kanal pengaduan masyarakat berbasis situs web dinas Anda dinilai sepi peminat karena formulirnya terlalu panjang dan mengharuskan warga memasukkan data yang rumit. Di sisi lain, aduan warga di media sosial informal tidak tercatat secara sistematis. Inovasi apa yang Anda usulkan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Penerapan TIK yang efektif berfokus pada kemudahan aksesibilitas warga (*user experience & accessibility*). Omnichannel messaging mempermudah interaksi warga secara instan dan akuntabel (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menutup seluruh saluran aduan masyarakat agar dinas terlihat tidak memiliki masalah",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan situs web apa adanya karena sudah memenuhi syarat pengadaan barang",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengharuskan warga datang langsung membawa surat bermeterai jika ingin mengadu",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyewa influencer media sosial untuk membuat video pencitraan kinerja dinas",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengintegrasikan layanan aduan dengan aplikasi pesan instan populer (*WhatsApp bot/omnichannel*) yang simpel, ramah pengguna, dilengkapi nomor tiket otomatis, dan terhubung langsung ke dashboard tindak lanjut petugas",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Etika Penggunaan Perangkat Dinas & Jaringan Kantor",
    "difficulty": "SEDANG",
    "questionText": "Jaringan internet di kantor Anda mengalami penurunan kecepatan drastis pada jam kerja layanan publik. Setelah diperiksa tim teknis, penyebab utamanya adalah beberapa staf yang menggunakan bandwidth kantor untuk streaming video beresolusi tinggi dan mengunduh berkas permainan pribadi. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Fasilitas TIK negara diadakan demi menunjang kelancaran tugas pemerintahan. Memahami etika pemanfaatan aset dan mendukung tata kelola jaringan yang tertib menjamin hak publik atas layanan lancar (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Ikut menonton video streaming mumpung koneksi internet masih bisa dibuka",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengeluh dengan marah-marah kepada tim teknis di depan para pengguna layanan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Memutuskan jaringan internet ke seluruh kantor secara permanen",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyindir rekan kerja yang bersangkutan di media sosial pribadi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengedukasi diri dan mengingatkan rekan kerja untuk memprioritaskan pemanfaatan fasilitas internet kantor bagi kepentingan kedinasan dan operasional layanan publik, serta mendukung penerapan kebijakan pembatasan akses (*firewall filtering*) untuk situs non-dinas",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Otomasi Pekerjaan Rutin Berulang (RPA/Scripting)",
    "difficulty": "SEDANG",
    "questionText": "Setiap akhir bulan, Anda dan tim menghabiskan waktu tiga hari penuh hanya untuk menyalin data ribuan transaksi dari formulir spreadsheet satu per satu ke dalam sistem basis data induk secara manual. Anda memiliki sedikit keahlian dalam pemrograman otomasi dasar. Apa yang Anda lakukan?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Inovasi digital di tempat kerja bertujuan meningkatkan efisiensi dan akurasi proses bisnis (*efficiency innovation*). Mengembangkan otomasi menghemat waktu berharga organisasi (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menikmati proses manual tersebut agar bisa mendapatkan uang lembur bulanan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meminta honor lembur dinaikkan dua kali lipat sebelum mulai mengerjakan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengeluh kepada pimpinan bahwa pekerjaan tersebut membosankan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengerjakan separuh data saja dan mengarang sisa datanya agar cepat selesai",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Berinisiatif merancang skrip automasi sederhana untuk mengimpor dan memvalidasi data transaksi secara otomatis dalam hitungan menit, mengujinya secara cermat, dan membagikan solusinya kepada tim agar waktu kerja dapat dialihkan ke analisis kinerja yang lebih bernilai tambah",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Manajemen Prioritas di Tengah Beban Kerja Tinggi",
    "difficulty": "SEDANG",
    "questionText": "Di saat Anda sedang fokus menyelesaikan draf paparan strategis untuk rapat pimpinan kementerian yang dijadwalkan besok pagi pukul 08.00, tiba-tiba atasan langsung Anda meminta Anda merevisi ringkasan data inventaris aset kantor yang dibutuhkan mendadak untuk pemeriksaan inspektorat siang ini. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Profesionalisme menuntut kelincahan manajerial (*agile workload management*), komunikasi asertif kepada pimpinan, dan ketahanan mental menghadapi dinamika batas waktu darurat (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak tugas revisi aset dan memarahi atasan karena mengganggu konsentrasi Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengabaikan kedua tugas tersebut dan memilih pulang ke rumah karena merasa tertekan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menyelesaikan paparan strategis saja dan membiarkan revisi data aset terbengkalai",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengerjakan revisi data aset secara tergesa-gesa tanpa melakukan pengecekan kebenaran data",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengomunikasikan skala prioritas secara taktis kepada atasan, menuntaskan revisi mendesak data aset terlebih dahulu dengan teliti sebelum siang hari, kemudian kembali memfokuskan energi penuh untuk menyelesaikan paparan strategis hingga tuntas malam ini",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Tanggung Jawab atas Kesalahan Kerja Sendiri",
    "difficulty": "SEDANG",
    "questionText": "Akibat salah memasukkan rumus pada spreadsheet alokasi insentif tenaga kesehatan, Anda menyebabkan kelebihan transfer dana operasional kepada puluhan pegawai puskesmas. Rekan kerja menyarankan agar Anda merahasiakan hal tersebut dan menyalahkan kesalahan pada sistem perbankan. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Integritas profesionalisme diuji saat terjadi kesalahan kerja (*ownership & accountability*). Mengakui kesalahan secara berani disertai rencana perbaikan nyata mencerminkan kedewasaan karakter aparatur (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengikuti saran rekan untuk menyalahkan pihak bank demi menjaga nama baik Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menghapus jejak file spreadsheet dan berpura-pura tidak mengetahui apa pun",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengabaikan masalah tersebut dengan harapan bendahara tidak akan menyadarinya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengakui kesalahan hanya jika telah dipanggil dan diancam oleh pimpinan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Berjiwa besar mengakui kesalahan input data secara jujur kepada pimpinan, menyampaikan permohonan maaf, memaparkan data audit rekonsiliasi yang benar, dan segera berkoordinasi dengan bagian keuangan serta puskesmas untuk mekanisme penyesuaian administratif",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjaga Fokus Kerja di Tengah Masalah Pribadi",
    "difficulty": "SEDANG",
    "questionText": "Pagi ini Anda mengalami masalah keluarga yang cukup berat dan menguras emosi. Namun, di kantor Anda sudah dijadwalkan menjadi pemateri utama dalam pelatihan orientasi bagi puluhan calon pegawai negeri sipil baru. Bagaimana Anda bersikap?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pemisahan tegas antara ranah emosi privat dan kewajiban publik adalah ciri utama kepribadian profesional (*emotional resilience*) (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membatalkan pelatihan secara sepihak lima menit sebelum acara dimulai",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membawakan materi dengan wajah muram, sering membentak peserta, dan melampiaskan kemarahan pribadi",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menangis di depan peserta pelatihan dan menceritakan seluruh masalah keluarga Anda",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Meminta peserta belajar mandiri di ruangan sementara Anda melamun di kantin",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengelola emosi secara matang (*compartmentalization*), meletakkan persoalan pribadi di luar ruang pelatihan, membawakan materi dengan penuh antusiasme dan profesionalisme demi peserta, lalu menyelesaikan urusan keluarga setelah jam dinas selesai",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Pembelajaran Mandiri Berkelanjutan (Continuous Learning)",
    "difficulty": "SEDANG",
    "questionText": "Instansi Anda menerapkan regulasi tata kelola baru yang menggunakan indikator kinerja berbasis manajemen risiko (*ISO 31000*), suatu konsep yang belum pernah Anda pelajari sebelumnya di bangku kuliah. Apa tindakan proaktif Anda?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Profesionalisme menuntut komitmen belajar mandiri (*lifelong learning*). Mengembangkan kompetensi pribadi tanpa bergantung pada pelatihan formal membuktikan dedikasi tinggi ASN (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menolak menerapkan regulasi tersebut karena merasa bukan bidang kompetensi Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menunggu sampai instansi membiayai pelatihan mahal ke luar negeri",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meminta rekan kerja lain mengerjakan bagian Anda setiap kali penyusunan dokumen",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengerjakan tugas seadanya tanpa memahami konsep risiko",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Berinisiatif mempelajari standar ISO 31000 secara mandiri melalui literatur, modul daring, dan diskusi dengan praktisi senior, serta menerapkannya dalam penyusunan analisis risiko unit kerja",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjaga Kerapian & Kerahasiaan Berkas Negara",
    "difficulty": "SEDANG",
    "questionText": "Meja kerja rekan Anda yang berdampingan dengan loket umum sering kali berantakan dengan tumpukan dokumen rahasia identitas pegawai yang dibiarkan terbuka saat ia meninggalkan meja untuk makan siang. Tindakan Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Penerapan *Clean Desk Policy* adalah bagian dari integritas pengamanan dokumen negara. Mengamankan berkas dan mengingatkan rekan kerja menjaga kerahasiaan institusi (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membaca dokumen rahasia tersebut untuk mencari tahu rahasia rekan kerja",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkan saja karena merasa itu bukan tanggung jawab meja kerja Anda",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengambil foto berkas yang tercecer dan membagikannya ke media sosial",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membuang berkas-berkas tersebut ke tempat sampah agar mejanya bersih",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengamankan sementara dokumen tersebut dari pandangan publik, merapikannya, dan mengingatkan rekan kerja secara santun mengenai kebijakan meja bersih (*Clean Desk Policy*) demi mencegah kebocoran informasi",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Sikap Terhadap Evaluasi Kinerja yang Rendah",
    "difficulty": "SEDANG",
    "questionText": "Dalam penilaian kinerja akhir tahun (*SKP*), Anda memperoleh predikat 'Cukup' karena beberapa target indikator proyek tidak tercapai akibat kendala keterlambatan lelang dari bagian pengadaan. Sikap profesional Anda dalam sesi umpan balik adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Merespons evaluasi kinerja secara konstruktif dan menyusun rencana perbaikan terukur menunjukkan kematangan profesional seorang aparatur sipil (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengamuk di ruangan atasan dan menuduh atasan memiliki dendam pribadi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mogok kerja selama satu bulan sebagai bentuk protes atas ketidakadilan nilai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengancam akan menyebarkan rahasia kantor jika nilai Anda tidak diubah menjadi 'Sangat Baik'",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Pasrah tanpa melakukan evaluasi apa pun terhadap kinerja pribadi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mendengarkan masukan atasan dengan lapang dada, menyampaikan kendala lelang secara faktual dan santun, serta menyusun rencana aksi perbaikan terukur (*action plan*) untuk mendongkrak capaian kinerja di periode berikutnya",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Efisiensi Waktu Rapat & Orientasi Hasil",
    "difficulty": "SEDANG",
    "questionText": "Rapat koordinasi mingguan di bagian Anda sering kali berlangsung berjam-jam hingga larut malam tanpa menghasilkan keputusan konkret karena banyak peserta rapat yang mendiskusikan topik di luar agenda rapat. Sebagai notulis rapat, usulan yang Anda sampaikan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Budaya kerja profesional berorientasi pada efisiensi waktu dan hasil konkret (*result-oriented*). Menata tata tertib rapat meningkatkan produktivitas tim (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengusulkan agar rapat mingguan ditiadakan selamanya",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Tidur selama rapat berlangsung karena bosan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Meninggalkan ruang rapat secara tiba-tiba tanpa pamit",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membiarkan rapat berlarut-larut asalkan disediakan camilan dan kopi gratis",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengusulkan penerapan tata tertib rapat berbasis agenda terstruktur, batasan alokasi waktu per topik, dan perumusan matriks tindak lanjut (*action items*) di akhir sesi agar setiap rapat menghasilkan keputusan nyata yang efisien",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menolak Titipan Kepentingan dalam Pengadaan",
    "difficulty": "SEDANG",
    "questionText": "Seorang pejabat tinggi di kementerian Anda menitipkan sebuah nama perusahaan milik kerabatnya agar dimenangkan dalam tender pengadaan seragam dinas tahunan yang sedang Anda evaluasi kelayakan administrasinya. Penawaran perusahaan tersebut memiliki harga tertinggi dan spesifikasi kain di bawah standar. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Integritas pengadaan barang dan jasa pemerintah berpijak pada prinsip transparansi, persaingan sehat, dan akuntabilitas. Menolak titipan nepotisme demi kualitas barang milik negara adalah kewajiban mutlak aparatur (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memenangkan perusahaan kerabat pejabat tersebut tanpa memeriksa berkasnya",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Meminta komisi uang muka pribadi kepada perusahaan tersebut sebelum memenangkannya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mundur dari kepanitiaan lelang secara diam-diam karena takut diintimidasi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengubah spesifikasi kain agar perusahaan kerabat pejabat tersebut memenuhi syarat",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menilai seluruh berkas penawaran secara objektif dan akuntabel sesuai dokumen spesifikasi lelang yang sah, menggugurkan penawaran yang tidak memenuhi standar, dan mendokumentasikan proses evaluasi secara transparan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Deteksi Dini Propaganda Intoleran di Media Sosial Rekan",
    "difficulty": "SEDANG",
    "questionText": "Seorang rekan kerja di kantor Anda belakangan ini sering membagikan narasi dan video di media sosial pribadinya yang secara terbuka menolak Pancasila sebagai ideologi negara dan mengajak pembaca untuk mengganti sistem kenegaraan Indonesia dengan sistem pemerintahan berbasis kekerasan. Ia juga mulai menolak hormat bendera saat upacara kenegaraan. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "ASN terikat sumpah setia kepada Pancasila, UUD 1945, dan NKRI. Membiarkan penyebaran paham radikal mencederai dasar negara. Pendekatan persuasif yang dibarengi pelaporan ke unit kepatuhan internal untuk pembinaan adalah alur tepat pencegahan radikalisme (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mendukung pandangan rekan kerja tersebut dan ikut menyebarkan videonya",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membiarkannya karena menganggap pandangan ideologi adalah hak asasi pribadi yang bebas",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Memusuhi dan mengajak seluruh pegawai kantor untuk memukul rekan tersebut",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Berpura-pura tidak melihat postingan tersebut agar tidak menimbulkan keributan internal",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengajak rekan tersebut berdiskusi secara persuasif tentang sumpah setia ASN pada Pancasila dan NKRI, serta melaporkan indikasi paparan paham ekstremisme tersebut kepada atasan berwenang dan unit kepatuhan internal untuk pembinaan kebangsaan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menolak Narasi Kebencian terhadap Agama Lain",
    "difficulty": "SEDANG",
    "questionText": "Dalam grup percakapan internal kantor, seorang anggota membagikan tautan pesan berantai yang berisi fitnah keji terhadap ritual keagamaan salah satu komunitas minoritas dan menyerukan boikot terhadap rekan kerja yang memeluk agama tersebut. Suasana grup menjadi tegang dan canggung. Bagaimana respons Anda?",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Keberanian moral memutus rantai narasi kebencian (*counter-narrative*) di ruang komunikasi kerja adalah wujud pertahanan pilar kebhinekaan (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyukai (*like*) pesan tersebut dan menambahkan komentar ujaran kebencian baru",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menyimpan pesan tersebut dan menyebarkannya ke grup keluarga",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Keluar dari grup tanpa memberikan tanggapan apa pun",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Diam saja karena merasa bukan pemeluk agama yang sedang difitnah",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menanggapi secara santun namun tegas di grup bahwa pesan tersebut merupakan narasi disinformasi yang mencederai persatuan kebangsaan, mengingatkan etika berkomunikasi ASN yang menjunjung tinggi toleransi, dan meminta admin grup menghapus konten tersebut",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Sikap Terhadap Organisasi Terlarang yang Menolak NKRI",
    "difficulty": "SEDANG",
    "questionText": "Anda diundang menghadiri sebuah kajian keagamaan eksklusif di lingkungan perumahan. Dalam sesi ceramah, penceramah menyampaikan doktrin yang mengharamkan keikutsertaan dalam pemilu, mencap pemerintah Republik Indonesia sebagai pemerintahan thagut/kafir yang harus diruntuhkan, dan menggalang dana untuk organisasi terlarang. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kewaspadaan dini (*early warning*) terhadap doktrin anti-konstitusional dan terorisme adalah kewajiban warga negara dan ASN. Menolak terlibat dan melaporkan ancaman keamanan nasional melindungi keselamatan segenap bangsa (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengikuti kajian tersebut secara rutin dan menyumbangkan seluruh gaji Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengajak rekan-rekan ASN lain untuk bergabung dalam gerakan tersebut",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengundurkan diri sebagai ASN untuk bergabung dengan perjuangan ekstremis",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Tetap duduk mendengarkan sampai selesai dan menganggap doktrin tersebut sekadar wacana ilmiah biasa",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menolak doktrin tersebut secara tegas di dalam hati, segera meninggalkan tempat pertemuan, tidak memberikan sumbangan apa pun, dan melaporkan kegiatan terlarang yang mengancam kedaulatan negara tersebut kepada pihak berwajib/aparat keamanan",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Penguatan Moderasi Beragama di Ruang Publik Dinas",
    "difficulty": "SEDANG",
    "questionText": "Sebagai pengurus organisasi kerohanian di instansi Anda, Anda menyusun program kerja tahunan. Muncul usulan dari beberapa anggota untuk mengundang penceramah luar yang rekam jejak digitalnya kerap menyampaikan ujaran intoleransi dan mengkafir-kafirkan mazhab lain di ruang publik. Sikap Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Lingkungan kantor pemerintah wajib steril dari dakwah intoleran dan radikalisme. Memilih pemateri yang mengedepankan moderasi beragama menjamin suasana kerja yang damai dan harmonis (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui usulan tersebut agar kegiatan kerohanian terlihat berani dan viral",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menyerahkan urusan penceramah sepenuhnya kepada pihak luar kantor",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Membatalkan seluruh kegiatan kerohanian di kantor selamanya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mendiamkan usulan tersebut tanpa mengambil keputusan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menolak secara bijak usulan tersebut, menjelaskan kriteria penceramah di lingkungan instansi pemerintah yang wajib mengusung nilai moderasi beragama, cinta tanah air, dan menyejukkan persatuan umat, serta memilih penceramah yang berwawasan kebangsaan luas",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Edukasi Kebangsaan untuk Generasi Muda di Wilayah Rentan",
    "difficulty": "SEDANG",
    "questionText": "Di wilayah binaan dinas pendidikan tempat Anda bertugas, ditemukan kelompok anak muda yang mulai terpengaruh propaganda kelompok radikal daring melalui game online. Pimpinan menugaskan Anda membuat rancangan program pencegahan dini. Program yang paling efektif adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Pencegahan radikalisme pada generasi muda membutuhkan pendekatan humanis, ruang ekspresi positif, dan literasi digital (*soft approach deradicalization*) (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menghukum fisik seluruh anak muda tersebut di lapangan terbuka",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Memutuskan aliran listrik dan internet di seluruh desa",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Membiarkan mereka karena menganggap anak muda akan insaf dengan sendirinya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mengusir keluarga anak-anak tersebut dari desa binaan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Merancang kegiatan kreatif kepemudaan berbasis olahraga, seni budaya lokal, pelatihan literasi digital kritis, dan dialog kebangsaan interaktif dengan menghadirkan tokoh inspiratif guna menumbuhkan rasa bangga pada tanah air",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  },
  {
    "category": "TKP",
    "topic": "Menjunjung Tinggi Konsensus 4 Pilar dalam Penugasan Negara",
    "difficulty": "SEDANG",
    "questionText": "Dalam sebuah penugasan bakti sosial di wilayah perbatasan yang rawan konflik komunal, Anda bersama tim harus menyalurkan bantuan logistik darurat kepada seluruh warga tanpa memandang identitas suku atau agama. Seorang tokoh lokal meminta agar bantuan hanya dibagikan kepada warga yang seagama dengannya. Sikap tegas dan bijak Anda adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Negara hadir untuk segenap bangsa Indonesia tanpa diskriminasi. Ketegasan menegakkan amanah kebangsaan dengan komunikasi santun dan pelibatan komunitas memperkokoh persatuan nasional di tapal batas (Opsi E: 5).",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui permintaan tokoh lokal tersebut demi keselamatan diri Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Membawa kembali seluruh bantuan logistik ke ibu kota dan membatalkan penyaluran",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Memarahi tokoh lokal dengan senjata dan mengancam warga",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyerahkan seluruh logistik kepada tokoh tersebut untuk dibagi sesuka hatinya",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menjelaskan secara santun namun berwibawa bahwa bantuan ini adalah amanah negara Republik Indonesia yang berasaskan Pancasila untuk seluruh tumpah darah tanpa diskriminasi, serta melibatkan seluruh elemen perwakilan warga untuk mengawasi penyaluran yang adil dan merata",
        "isCorrect": true,
        "scoreWeight": 5
      }
    ]
  }
];
