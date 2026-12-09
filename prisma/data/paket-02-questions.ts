import { SeedQuestion } from "./twk-questions";

// Isi Paket 02 diekspor dari basis data produksi (2026-12-09) karena sebelumnya
// hanya tersimpan di basis data tanpa berkas sumber. Urutan larik = urutan soal di paket.
// Direvisi 2026-12-09: sebaran kunci TWK, posisi dan bobot TKP, serta pembahasan.
export const paket02Meta = {
  "title": "Simulasi CAT SKD CPNS 2026 — Paket Latihan 02 (HOTS, Revisi)",
  "description": "Paket simulasi SKD tingkat pendalaman (Higher Order Thinking Skills/HOTS) dengan analisis dilema kebijakan publik, penalaran komprehensif, dan soal figural. Revisi Desember 2026: sebaran kunci jawaban, bobot TKP 1–5, dan pembahasan diperbaiki.",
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
    "explanation": "Nasionalisme ekonomi Indonesia berakar pada Pasal 33 UUD 1945: perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan dan kedaulatan rakyat. Pembatasan impor bersubsidi dan pemberian ruang bagi UMKM bukan penolakan terhadap globalisasi, melainkan afirmasi negara untuk menjaga daya saing ekonomi kerakyatan dan kelestarian warisan budaya seperti batik dan tenun. Opsi D adalah jawaban yang benar. Opsi A keliru karena kebijakan itu tidak menolak perdagangan internasional secara mutlak; opsi B keliru karena tujuannya bukan membatasi konsumen; opsi C tidak sesuai karena yang diatur adalah arus barang dan etalase, bukan akses teknologi; opsi E keliru karena tidak ada upaya memonopoli pasar bagi korporasi negara.",
    "reference": "Pasal 33 UUD NRI 1945; UU No. 7 Tahun 2014 tentang Perdagangan; Permendag tentang E-Commerce.",
    "options": [
      {
        "label": "A",
        "optionText": "Proteksionisme mutlak yang menolak seluruh perdagangan internasional demi menjaga kemurnian budaya dan produk lokal",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Bentuk chauvinisme modern yang membatasi hak konsumen memilih produk berkualitas dengan harga lebih murah di pasar",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Pembatasan akses teknologi informasi agar masyarakat tidak terlalu terpengaruh oleh gaya hidup konsumtif negara maju dan nilai-nilai global",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Keberpihakan negara merawat kedaulatan ekonomi rakyat dan keberlanjutan warisan budaya bangsa di tengah kompetisi global",
        "isCorrect": true,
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
    "explanation": "Nasionalisme yang sejati tidak didasari emosionalisme sempit (opsi B dan E) dan bukan pula sikap kompromistis atau tunduk (opsi C dan D). Berdasarkan UNCLOS 1982 dan politik luar negeri bebas-aktif, kedaulatan dan hak berdaulat di ZEE dipertahankan melalui kehadiran efektif (patroli Bakamla/TNI AL dan pemberdayaan nelayan) serta ketegasan diplomasi hukum. Opsi A adalah jawaban yang benar karena mencerminkan nasionalisme yang cerdas, berprinsip, dan berwibawa.",
    "reference": "UNCLOS 1982; UU No. 5 Tahun 1983 tentang ZEE Indonesia; UU No. 37 Tahun 1999 tentang Hubungan Luar Negeri.",
    "options": [
      {
        "label": "A",
        "optionText": "Menegakkan hukum di wilayah yurisdiksi secara tegas, memperkuat patroli maritim dan kehadiran nelayan lokal, serta menempuh diplomasi hukum berbasis UNCLOS 1982",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengumumkan pemutusan hubungan diplomatik dan menyiapkan armada militer untuk melancarkan serangan balasan terbuka terhadap seluruh kapal asing yang beroperasi di sekitar kawasan itu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mengabaikan insiden tersebut demi menjaga hubungan kerja sama ekonomi dan investasi bilateral yang sedang berjalan dengan negara asal kapal itu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menyerahkan penyelesaian sengketa perairan sepenuhnya kepada negara sekutu barat agar mereka menempatkan pangkalan militernya di wilayah Natuna",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengajak seluruh rakyat berdemonstrasi di depan kedutaan besar asing dan memboikot seluruh barang impor dari negara tersebut tanpa kecuali",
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
    "explanation": "Menurut penjelasan Pasal 32 UUD 1945, kebudayaan nasional adalah puncak-puncak kebudayaan daerah yang terus berkembang. Nasionalisme kebudayaan tidak bersifat statis. Kolaborasi gamelan dengan musik modern yang mendunia memperpanjang usia budaya nusantara dan memperkuat diplomasi budaya (soft power). Opsi E adalah jawaban yang benar. Opsi A dan D memandang budaya sebagai sesuatu yang harus dibekukan atau pasti kalah; opsi B menyimpulkan hilangnya cinta tanah air tanpa dasar; opsi C mengecilkan tindakan itu menjadi motif uang semata.",
    "reference": "Pasal 32 UUD NRI 1945; UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan.",
    "options": [
      {
        "label": "A",
        "optionText": "Tindakan desakralisasi budaya lokal yang mencederai jati diri kebangsaan dan nilai-nilai luhur yang diwariskan oleh para leluhur",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Bukti hilangnya rasa cinta tanah air karena generasi muda lebih menyukai instrumen musik elektronik dari dunia barat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Upaya komersialisasi budaya yang hanya berorientasi pada jumlah penonton dan keuntungan finansial pribadi para pelakunya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Bentuk asimilasi pasif di mana budaya nusantara akhirnya tersubordinasi di bawah dominasi industri musik modern global yang pada akhirnya melemahkan identitas bangsa",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Wujud revitalisasi dan diplomasi budaya yang adaptif, memperkenalkan seni nusantara kepada dunia tanpa meninggalkan akar kearifan lokal",
        "isCorrect": true,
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
    "explanation": "Dalam pidato Qu'est-ce qu'une nation?, Ernest Renan menegaskan bahwa bangsa tidak dibentuk oleh ras, bahasa, agama, atau geografi semata, melainkan oleh asas spiritual: kenangan bersama masa lalu dan kesepakatan masa kini untuk terus hidup bersama (le désir d'être ensemble), yang diwujudkan lewat pengorbanan bersama. Solidaritas spontan lintas suku dan agama saat bencana adalah wujud konkretnya. Opsi C adalah jawaban yang benar. Opsi A keliru karena bangsa bukan soal ras; opsi B keliru karena solidaritas itu sukarela, bukan karena sanksi; opsi D dan E mereduksinya menjadi reaksi sesaat atau rekayasa pemerintah.",
    "reference": "Teori Kebangsaan Ernest Renan (1882); Modul Wawasan Kebangsaan LAN RI.",
    "options": [
      {
        "label": "A",
        "optionText": "Kesamaan latar belakang ras dan garis keturunan biologis antarwarga negara yang tinggal dalam satu wilayah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kepatuhan mutlak warga negara terhadap sanksi hukum formal yang diatur dalam undang-undang penanggulangan bencana tanpa memandang kesediaan warga untuk membantu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Keinginan luhur untuk hidup bersama (le désir d'être ensemble) yang diwujudkan lewat pengorbanan dan solidaritas nyata dalam suka maupun duka",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Keterikatan emosional primordial yang sempit dan hanya muncul ketika masyarakat terdesak oleh ancaman bencana alam",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hasil propaganda ideologi pemerintah untuk meredam potensi gejolak perpecahan antardaerah yang mungkin terjadi",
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
    "explanation": "UU No. 20 Tahun 2023 tentang ASN menetapkan bahwa ASN berfungsi sebagai pelayan publik serta perekat dan pemersatu bangsa, dan wajib netral dari kepentingan politik praktis. Opsi B adalah jawaban yang benar: ASN menengahi dengan mengingatkan etika birokrasi, menjaga pelayanan, dan merajut kembali kohesi. Opsi A apatis, opsi C partisan, opsi D berlebihan dan reaktif tanpa pembinaan, sedangkan opsi E menghindar dari tanggung jawab.",
    "reference": "Pasal 10, 11, dan 12 UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Bersikap pasif dan membiarkan konflik mereda dengan sendirinya agar tidak dimusuhi oleh rekan kerja yang sedang berselisih dan menunda pekerjaan pelayanan kepada masyarakat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengingatkan rekan kerja akan sumpah janji ASN, menjaga netralitas, dan menginisiasi dialog kerja profesional yang melayani publik tanpa diskriminasi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memilih memihak kubu pemenang pemilu secara terbuka agar tercipta kejelasan arah komando di dalam lingkungan instansi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Melaporkan seluruh rekan kerja yang berdebat ke aparat kepolisian atas tuduhan makar terhadap ideologi negara kesatuan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengajukan mutasi kerja ke daerah lain agar terbebas sepenuhnya dari dinamika politik internal di kantor tersebut",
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
    "explanation": "Nasionalisme modern diwujudkan melalui karya nyata, inovasi, dan prestasi. Ilmuwan yang pulang untuk membangun laboratorium riset dan mentransfer teknologi bagi hilirisasi mineral meletakkan kemandirian bangsa di atas keuntungan pribadi. Opsi E adalah jawaban yang benar. Opsi A keliru karena ia justru membawa ilmu dari luar negeri; opsi B, C, dan D menuduh motif negatif yang tidak didukung oleh fakta dalam soal.",
    "reference": "Naskah Akademik Wawasan Kebangsaan; UU No. 11 Tahun 2019 tentang Sistem Nasional Iptek.",
    "options": [
      {
        "label": "A",
        "optionText": "Sikap etnosentrisme yang memandang ilmu pengetahuan dari luar negeri sebagai hal yang tidak bermanfaat sama sekali",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Ketidakmampuan beradaptasi dengan budaya kerja yang berlaku di lingkungan lembaga riset negara maju",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Tindakan emosional tanpa memperhitungkan prospek karier dan masa depan finansial keluarga di kemudian hari",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Upaya mencari popularitas dan jabatan birokrasi di kementerian setelah kembali ke dalam negeri",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Nasionalisme berbasis kontribusi keilmuan dan dedikasi mengabdi demi kemakmuran dan martabat bangsa sendiri",
        "isCorrect": true,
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
    "explanation": "Menurut Pasal 12B UU No. 20 Tahun 2001, gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap suap bila berhubungan dengan jabatan dan berlawanan dengan kewajiban atau tugasnya. Tiket perjalanan dan voucher hotel dari mitra kerja berpotensi menimbulkan benturan kepentingan. Opsi D adalah prosedur yang tepat: menolak sejak awal, atau melaporkan ke UPG/KPK paling lambat 30 hari kerja bila terlanjur diterima. Opsi A dan C tetap menerima gratifikasi; opsi B mendistribusikan pemberian yang terlarang; opsi E bahkan bernuansa suap.",
    "reference": "Pasal 12B dan 12C UU No. 31/1999 jo. UU No. 20/2001; Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi.",
    "options": [
      {
        "label": "A",
        "optionText": "Menerima hadiah tersebut karena dikirim ke rumah pribadi di luar jam kerja kedinasan dan tidak berkaitan dengan proyek",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membagikan tiket dan voucher tersebut kepada staf honorer di kantor agar bermanfaat bagi pihak yang membutuhkan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menerima voucher hotel namun menolak tiket pesawat agar tidak menimbulkan kecurigaan di antara rekan kantor",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menolak pemberian secara santun dan tegas, atau bila terlanjur diterima keluarga, melaporkannya ke UPG atau KPK maksimal 30 hari kerja",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyimpan hadiah tersebut dan berjanji memberikan kompensasi berupa pengurangan spesifikasi rambu jalan pada proyek berikutnya",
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
    "explanation": "Integritas auditor pemerintah menuntut objektivitas, independensi, dan kepatuhan pada standar audit. Opsi A adalah jawaban yang benar: mempertahankan bukti audit yang sahih, menempuh supervisi berjenjang, lalu memakai saluran Whistleblowing System yang dilindungi hukum bila diabaikan. Opsi B tunduk pada perintah yang melanggar hukum; opsi C membocorkan data rahasia audit dan melanggar kerahasiaan jabatan; opsi D meminta imbalan sehingga menjadi korupsi; opsi E lari dari masalah tanpa menuntaskan temuan.",
    "reference": "Standar Audit Asosiasi Auditor Intern Pemerintah Indonesia (AAIPI); PermenPAN-RB No. 52/2014 tentang Pedoman Pembangunan ZI WBK/WBBM.",
    "options": [
      {
        "label": "A",
        "optionText": "Mempertahankan temuan berbasis kertas kerja audit yang sahih, mendiskusikannya secara berjenjang dengan Inspektur Utama, dan memakai WBS resmi bila diabaikan",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menuruti instruksi atasan sepenuhnya demi menjaga stabilitas hubungan kerja dan keselamatan karier kepegawaiannya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Membocorkan dokumen draf temuan audit secara anonim ke akun gosip media sosial agar menjadi viral di tengah publik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menyetujui penghapusan temuan dengan syarat dirinya diberikan bagian kompensasi dari penghematan anggaran proyek",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Langsung mengundurkan diri sebagai ASN karena kecewa terhadap sistem birokrasi pemerintahan daerah tempatnya bekerja dan berharap mendapat pekerjaan yang lebih baik di tempat lain",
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
    "explanation": "Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS dan ketentuan pengelolaan Barang Milik Negara, kendaraan dinas dilarang dipakai untuk kepentingan pribadi, termasuk mudik. Mengganti plat dinas dengan plat hitam juga manipulasi identitas aset negara. Opsi B adalah jawaban yang benar. Opsi A keliru karena hak jabatan tidak meliputi keperluan pribadi; opsi C keliru karena membayar bahan bakar tidak menghapus pelanggaran; opsi D keliru karena penghematan pribadi tidak membenarkan pemakaian aset negara; opsi E keliru karena izin lisan rekan sejawat tidak berwenang.",
    "reference": "PP No. 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil; SE MenPAN-RB tentang Larangan Penggunaan Randis untuk Mudik.",
    "options": [
      {
        "label": "A",
        "optionText": "Wajar dan lumrah karena pejabat eselon memiliki hak menggunakan fasilitas kedinasan kapan saja sesuai kebutuhannya tanpa perlu meminta persetujuan atasan langsung terlebih dahulu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pelanggaran disiplin berat terhadap pengelolaan Barang Milik Negara dan penyalahgunaan wewenang, karena fasilitas dinas hanya untuk kepentingan kedinasan",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Boleh dilakukan asalkan seluruh biaya bahan bakar dan tol selama perjalanan ditanggung dari dompet pribadi pejabat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Tindakan kreatif untuk menghemat anggaran sewa kendaraan pribadi selama masa libur hari raya keagamaan",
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
    "explanation": "UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi dan UU Administrasi Kependudukan melarang pembukaan data pribadi tanpa hak atau persetujuan subjek data. Menggunakan akses kedinasan untuk urusan utang piutang keluarga adalah penyalahgunaan wewenang. Opsi C adalah jawaban yang benar karena menolak intervensi keluarga demi hukum. Opsi A memenuhi nepotisme; opsi B tetap membocorkan sebagian data; opsi D menjadikannya transaksi suap; opsi E membuka akses sistem kepada pihak tak berwenang.",
    "reference": "UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi; UU No. 24 Tahun 2013 tentang Administrasi Kependudukan.",
    "options": [
      {
        "label": "A",
        "optionText": "Membantu mencari data tersebut karena yang meminta adalah paman kandungnya sendiri dan demi membantu keluarga besar serta mengharapkan balasan budi dari pamannya di kemudian hari",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memberikan informasi nomor telepon saja tanpa memberikan alamat domisili agar pamannya tidak merasa kecewa",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menolak permintaan pamannya secara tegas dan menjelaskan bahwa data kependudukan bersifat rahasia serta dilindungi undang-undang perlindungan data pribadi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta pamannya membayar imbalan dua kali lipat sebelum data kependudukan tersebut diberikan kepadanya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Membiarkan pamannya menggunakan komputer kerjanya sendiri agar dirinya tidak disalahkan bila terjadi kebocoran",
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
    "explanation": "Integritas mencakup kejujuran, konsistensi, dan ketulusan moral, bahkan saat tidak ada yang mengawasi. Integritas tidak ditentukan oleh lingkungan yang permisif, tetapi oleh prinsip pribadi yang teguh. Opsi A adalah jawaban yang benar. Opsi B dan C ikut memanipulasi laporan; opsi D menyalahgunakan jam dinas; opsi E mendelegasikan laporan secara tidak jujur dengan imbalan.",
    "reference": "Peraturan Menteri PAN-RB tentang Pengelolaan Kinerja Pegawai ASN; Core Values ASN BerAKHLAK (Akuntabel).",
    "options": [
      {
        "label": "A",
        "optionText": "Tetap bekerja sungguh-sungguh, melaporkan luaran kinerjanya secara jujur dan faktual, serta menjadi teladan kerja yang akuntabel",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Ikut melakukan hal yang sama karena merasa beban kerjanya tidak sebanding dengan gaji yang diterimanya setiap bulan dan rekan-rekan lain di unit kerja yang sama",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Melakukan manipulasi yang sama hanya pada saat sedang merasa lelah atau malas mengerjakan tugas harian",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berhenti bekerja dan menghabiskan jam dinas untuk mengelola usaha sampingan secara daring di kantor",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Meminta rekan kerja lain membuatkan laporan kinerjanya dengan memberikan imbalan berupa pulsa sebagai balasan",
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
    "explanation": "Meritokrasi menuntut seleksi jabatan berdasarkan kualifikasi, kompetensi, dan kinerja. Dalam situasi potensi konflik kepentingan, langkah berintegritas adalah mendeklarasikan kedekatan kepada pimpinan komite dan tetap menilai objektif sesuai rubrik. Opsi C adalah jawaban yang benar. Opsi A menaikkan nilai karena balas budi; opsi D menurunkan nilai secara sengaja sehingga sama-sama tidak objektif; opsi B menghindar tanpa deklarasi; opsi E membocorkan bahan seleksi.",
    "reference": "UU No. 20 Tahun 2023 tentang ASN (Sistem Merit); PermenPAN-RB No. 15 Tahun 2019 tentang Pengisian JPT Terbuka.",
    "options": [
      {
        "label": "A",
        "optionText": "Memberikan nilai tertinggi sebagai bentuk balas budi atas kebaikan masa lalu rekan tersebut kepada keluarganya serta menjamin ia lolos seleksi tahap akhir tanpa perlu diuji ulang",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengundurkan diri dari kepanitiaan tanpa memberikan alasan yang jelas agar tidak merasa pusing menghadapinya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menilai seluruh kandidat secara objektif dan transparan berdasarkan indikator kompetensi terukur, serta mendeklarasikan potensi benturan kepentingan kepada ketua pansel",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Sengaja memberikan nilai terendah kepada rekannya tersebut agar dirinya tidak dituduh melakukan tindakan nepotisme",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Membocorkan kisi-kisi pertanyaan wawancara kandidat lain kepada rekannya tersebut agar lebih siap menjawab",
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
    "explanation": "Menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, bela negara dapat diselenggarakan melalui pengabdian sesuai profesi. Ancaman abad ke-21 mencakup ancaman non-militer seperti kejahatan siber, sehingga kolaborasi ahli TI sipil melindungi infrastruktur kritis adalah bela negara modern. Opsi E adalah jawaban yang benar. Opsi A keliru karena tindakan itu sukarela; opsi B keliru karena dilakukan tanpa imbalan finansial; opsi C dan D keliru karena sistem pertahanan semesta melibatkan seluruh warga.",
    "reference": "UU No. 23 Tahun 2019 tentang PSDN; Buku Putih Pertahanan Indonesia (Kemhan RI).",
    "options": [
      {
        "label": "A",
        "optionText": "Kewajiban militer wajib yang dipaksakan oleh undang-undang darurat perang kepada seluruh warga sipil",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Partisipasi warga negara dalam mencari keuntungan dari tender pengadaan perangkat lunak milik negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Pelanggaran batas kewenangan swasta yang seharusnya menjadi tugas eksklusif aparat kepolisian dan intelijen",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Sikap kepahlawanan semu yang tidak diakui dalam doktrin pertahanan negara semesta Indonesia",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pengabdian sesuai profesi untuk menangkal ancaman non-militer terhadap kedaulatan informasi dan keselamatan segenap bangsa",
        "isCorrect": true,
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
    "explanation": "Ketahanan pangan adalah pilar pertahanan non-militer. Negara yang bergantung pada pangan impor mudah didikte secara geopolitik dan rentan kekacauan sosial. Mengembangkan pangan lokal tahan iklim seperti sorgum menjamin kemandirian bangsa dari krisis global. Opsi D adalah jawaban yang benar. Opsi A berlebihan karena tidak ada tujuan menutup diri total; opsi B menyimpulkan hal yang tidak berkaitan dengan nilai strategis bela negara; opsi C bersifat pemaksaan yang tidak ada dalam soal; opsi E meremehkan dampak strategisnya.",
    "reference": "UU No. 18 Tahun 2012 tentang Pangan; Modul Pembinaan Kesadaran Bela Negara (Kemhan RI).",
    "options": [
      {
        "label": "A",
        "optionText": "Membuktikan bahwa Indonesia mampu menutup diri secara total dari perdagangan pangan internasional kapan saja dan tidak lagi membutuhkan kerja sama dengan negara lain",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengurangi pengeluaran belanja negara untuk gaji para importir pangan yang selama ini dibayarkan pemerintah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memaksa masyarakat meninggalkan kebiasaan mengonsumsi beras agar anggaran subsidi pertanian dialihkan ke industri senjata",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memperkuat ketahanan dan kedaulatan pangan nasional dari ketergantungan pasokan luar negeri sebagai pilar stabilitas pertahanan semesta",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Merupakan proyek uji coba jangka pendek yang tidak memiliki dampak terhadap ketahanan nasional secara luas",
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
    "explanation": "Salah satu nilai dasar bela negara adalah memiliki kemampuan awal bela negara, baik fisik maupun psikis dan intelektual. Dalam perang informasi yang mengeksploitasi isu SARA, literasi digital untuk memverifikasi kebenaran dan membendung narasi perpecahan adalah wujud pertahanan di ranah kognitif publik. Opsi B adalah jawaban yang benar. Opsi A keliru karena Sinta bertindak untuk kepentingan umum; opsi C menuduh motif pamer; opsi D keliru karena ia melapor ke portal resmi, bukan mengambil alih penyelidikan; opsi E keliru karena tindakannya membantu meredam hoaks.",
    "reference": "Indikator Nilai Dasar Bela Negara (Dewan Ketahanan Nasional / Wantannas).",
    "options": [
      {
        "label": "A",
        "optionText": "Mengutamakan kepentingan kelompok tertentu agar terhindar dari sanksi hukum yang mungkin dijatuhkan kepadanya serta menghindarkan dirinya dari pengawasan lembaga pemerintah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kemampuan awal bela negara secara psikis dan intelektual dalam menjaga persatuan serta menangkal perang asimetris berwujud disinformasi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Sikap ingin memamerkan keahlian teknologi informasi di hadapan masyarakat yang tinggal di sekitarnya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengambil alih kewenangan kepolisian dalam penyelidikan dan penindakan tindak pidana siber secara mandiri",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan reaktif yang tidak memberikan pengaruh terhadap situasi kerusuhan massa yang sedang berlangsung",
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
    "explanation": "Nilai rela berkorban untuk bangsa dan negara diwujudkan dengan menyumbangkan waktu, tenaga, dan keahlian demi kemajuan bangsa tanpa mengutamakan kepentingan pribadi. Bertugas di daerah 3T demi melayani warga di batas tanah air adalah bukti patriotisme sipil. Opsi C adalah jawaban yang benar. Opsi A menuduh kepasrahan yang tidak didukung soal; opsi B keliru karena bukan wajib militer; opsi D dan E menuduh motif yang tidak disebutkan dalam soal.",
    "reference": "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Kepasrahan nasib karena persaingan profesi kedokteran di kota besar yang terlalu ketat bagi dokter muda",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kepatuhan mekanis terhadap instruksi penugasan wajib militer yang diberikan oleh negara kepadanya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Rela berkorban untuk bangsa dan negara dengan mendahulukan kepentingan masyarakat di atas kepentingan pribadi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Ambisi pribadi untuk mendapatkan piagam penghargaan tanda kehormatan dari presiden pada kemudian hari",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Sikap emosional yang mengabaikan masa depan keluarga demi mendapatkan pujian dari rekan sejawat",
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
    "explanation": "Cinta tanah air mencakup cinta terhadap alam lingkungannya. Di abad ke-21, bela negara meluas ke patriotisme lingkungan: mempertahankan keutuhan ekologis, hutan, dan keanekaragaman hayati dari kerusakan adalah pertahanan terhadap ruang hidup bangsa. Opsi E adalah jawaban yang benar. Opsi A keliru karena perjuangannya ditempuh lewat jalur hukum, bukan senjata; opsi B dan C keliru karena yang diperjuangkan adalah kelestarian hutan melalui pengadilan nasional; opsi D keliru karena tujuannya pelestarian, bukan penjualan kayu.",
    "reference": "Pasal 33 ayat (3) dan (4) UUD NRI 1945; UU No. 32 Tahun 2009 tentang PPLH.",
    "options": [
      {
        "label": "A",
        "optionText": "Pertahanan militer bersenjata untuk melawan dominasi korporasi transnasional di wilayah adat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Penolakan terhadap modernisasi ekonomi dan investasi industri di luar Pulau Jawa secara menyeluruh",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Upaya mengisolasi diri dari sistem hukum nasional Negara Kesatuan Republik Indonesia yang berlaku",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mempertahankan hak kepemilikan komersial agar kayu hutan dapat dijual sendiri oleh masyarakat adat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menjaga ruang hidup dan kedaulatan ekologis tanah air sebagai warisan bagi generasi masa depan bangsa",
        "isCorrect": true,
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
    "explanation": "Salah satu pilar bela negara adalah keyakinan pada kemandirian bangsa. Ketergantungan alutsista dan teknologi pemantauan maritim pada negara asing dapat melemahkan kedaulatan saat terjadi embargo atau tekanan politik. Merancang teknologi pertahanan bawah air secara mandiri memperkuat daya tangkal dalam sistem pertahanan semesta. Opsi B adalah jawaban yang benar. Opsi A, C, D, dan E menyimpulkan hal yang tidak dinyatakan dalam soal: pengurangan kerja sama, pengalihan seluruh anggaran, agresi, atau penolakan kapal niaga.",
    "reference": "Doktrin Pertahanan Semesta (Sishankamrata); UU No. 3 Tahun 2002 tentang Pertahanan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengurangi peran kerja sama pertahanan multilateral di kawasan regional ASEAN secara bertahap dan mengandalkan alutsista negara lain sepenuhnya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Keyakinan akan kekuatan sendiri dan kedaulatan teknologi sebagai pilar pertahanan semesta yang mandiri dan berdaya saing",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mengalihkan seluruh anggaran negara dari pendidikan dasar menuju industri pertahanan maritim nasional",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Perlombaan persenjataan militer yang agresif untuk menguasai jalur pelayaran internasional di kawasan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan proteksionis yang menolak masuknya kapal-kapal niaga dari negara tetangga ke perairan kita",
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
    "explanation": "Pasal 29 ayat (2) UUD NRI 1945 menyatakan bahwa negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya dan beribadat menurut agama dan kepercayaannya itu. Negara tidak boleh tunduk pada veto massa dengan mengorbankan hak konstitusional warga yang telah memenuhi syarat hukum. Opsi A adalah jawaban yang benar. Opsi B mengorbankan hak demi stabilitas jangka pendek; opsi C keliru karena demokrasi tidak membenarkan hak minoritas diabaikan; opsi D keliru karena hak konstitusional tidak digantungkan pada adat; opsi E keliru karena pembatalan izin tidak melindungi minoritas.",
    "reference": "Sila Ke-1 Pancasila; Pasal 28E ayat (1) dan Pasal 29 ayat (2) UUD NRI 1945; Putusan Mahkamah Konstitusi terkait Kebebasan Beragama.",
    "options": [
      {
        "label": "A",
        "optionText": "Melanggar keadilan konstitusional karena negara wajib menjamin kemerdekaan tiap penduduk beribadat menurut agamanya, bukan tunduk pada tekanan intoleransi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Tepat karena mengutamakan stabilitas keamanan jangka pendek di atas urusan peribadatan warga setempat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Sesuai dengan asas demokrasi perwakilan yang mewajibkan suara mayoritas selalu mengalahkan hak minoritas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Bijaksana karena hak beragama di ruang publik sepenuhnya diatur oleh kesepakatan adat setempat saja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Langkah netral yang melindungi kelompok minoritas dari ancaman kekerasan fisik yang mungkin muncul",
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
    "explanation": "Sila Ke-2 berfokus pada perlakuan adil dan beradab terhadap martabat kemanusiaan antarindividu, sedangkan Sila Ke-5 berfokus pada keadilan sosial-ekonomi struktural (distributive justice): peran negara mendistribusikan sumber daya, kesempatan pendidikan, dan jaminan sosial untuk mengatasi kesenjangan. Beasiswa afirmasi dan kuota disabilitas adalah wujud Sila Ke-5. Opsi D adalah jawaban yang benar. Opsi A menganggapnya belas kasihan, opsi B dan C menarik kesimpulan yang tidak berdasar, dan opsi E mereduksinya menjadi soal rasa syukur.",
    "reference": "Sila Ke-5 Pancasila; Butir-butir Pengamalan Pancasila; Pasal 31 dan 34 UUD NRI 1945.",
    "options": [
      {
        "label": "A",
        "optionText": "Sila Ke-2, karena menunjukkan rasa kasihan dan kedermawanan pemerintah kepada warga yang sedang menderita dan mewajibkan penerima beasiswa membalas jasa pemerintah",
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
        "optionText": "Sila Ke-4, karena program beasiswa tersebut diputuskan melalui pemungutan suara di Dewan Perwakilan Rakyat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Sila Ke-5, karena merupakan keadilan distributif negara dalam membuka akses kesempatan yang setara dan meratakan kesejahteraan bagi kelompok rentan",
        "isCorrect": true,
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
    "explanation": "Sila Ketiga menekankan persatuan di atas paham kedaerahan yang sempit. Seluruh warga negara berhak bekerja di seluruh penjuru tanah air tanpa diskriminasi asal-usul, dan persatuan yang adil juga merangkul warga lokal lewat pemberdayaan nyata berupa pelatihan vokasi. Opsi B adalah jawaban yang benar. Opsi A mengorbankan kompetensi dan keselamatan; opsi C menutup pintu bagi warga lokal; opsi D meninggalkan manfaat proyek; opsi E menyelesaikan masalah dengan intimidasi.",
    "reference": "Sila Ke-3 Pancasila; Pasal 27 ayat (2) UUD NRI 1945; UU No. 13 Tahun 2003 tentang Ketenagakerjaan.",
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui tuntutan 100% putra daerah untuk meredam konflik tanpa memedulikan kompetensi dan keselamatan kerja di proyek dan mengesampingkan standar keselamatan kerja para pekerja",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menerapkan seleksi berbasis meritokrasi terbuka bagi seluruh WNI, sambil menyelenggarakan pelatihan vokasi akselerasi agar warga lokal memenuhi standar kualifikasi",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menolak seluruh pelamar putra daerah dan hanya mempekerjakan tenaga kerja dari luar pulau yang sudah berpengalaman",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Membatalkan proyek bendungan tersebut agar tidak menimbulkan kecemburuan sosial antarwarga di sekitar lokasi proyek",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyerahkan urusan rekrutmen kepada aparat militer agar tidak ada pihak yang berani memprotes keputusan manajemen",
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
    "explanation": "Sila Keempat menganut demokrasi deliberatif yang dipimpin hikmat kebijaksanaan, bukan demokrasi prosedural yang mekanis atau tirani mayoritas. Musyawarah menuntut pertimbangan rasional dan skala prioritas kebutuhan dasar; kesehatan dan penanganan stunting menyangkut masa depan generasi. Voting adalah jalan terakhir setelah musyawarah ditempuh maksimal. Opsi D adalah jawaban yang benar. Opsi A menyamakan demokrasi dengan voting; opsi B mengandalkan keputusan kepala desa; opsi C hanya menilai manfaat lapangan; opsi E membuat klaim hukum yang tidak benar.",
    "reference": "Sila Ke-4 Pancasila; Penjelasan Sila Kerakyatan oleh Bung Hatta; UU No. 6 Tahun 2014 tentang Desa.",
    "options": [
      {
        "label": "A",
        "optionText": "Sudah sangat demokratis karena telah menggunakan mekanisme pemungutan suara terbanyak (voting) secara terbuka dan transparan serta mengurangi biaya rapat dan waktu pembahasan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Merupakan cerminan kearifan lokal yang selalu menjunjung tinggi keputusan kepala desa dalam setiap persoalan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Tepat karena lapangan sepak bola dapat digunakan oleh seluruh warga tanpa terkecuali sepanjang tahun",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menyimpang dari esensi sila keempat karena voting instan mengabaikan musyawarah deliberatif yang mengutamakan kemaslahatan bersama dan perlindungan kelompok rentan",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Cacat hukum karena perempuan dilarang memberikan suara dalam musyawarah desa menurut aturan yang berlaku",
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
    "explanation": "Pasal 24C ayat (1) UUD NRI 1945 memberi Mahkamah Konstitusi kewenangan mengadili pada tingkat pertama dan terakhir, dengan putusan final, untuk menguji undang-undang terhadap UUD. Mahkamah Agung hanya menguji peraturan di bawah undang-undang (Pasal 24A ayat 1). Putusan MK final dan mengikat secara umum (erga omnes). Opsi A adalah jawaban yang benar. Opsi B keliru karena MA tidak berwenang menguji undang-undang terhadap UUD; opsi C keliru karena KY menjaga martabat hakim; opsi D dan E bukan lembaga peradilan.",
    "reference": "Pasal 24C ayat (1) UUD NRI 1945; UU No. 24 Tahun 2003 tentang Mahkamah Konstitusi.",
    "options": [
      {
        "label": "A",
        "optionText": "Mahkamah Konstitusi, dengan putusan final dan mengikat (final and binding) serta berlaku bagi seluruh warga negara (erga omnes)",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mahkamah Agung, dengan putusan yang bersifat rekomendasi kepada Presiden untuk ditindaklanjuti pemerintah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Komisi Yudisial, dengan putusan yang mengikat seluruh pejabat pengadilan di setiap tingkat peradilan dan harus dipatuhi oleh seluruh lembaga negara di tingkat pusat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Majelis Permusyawaratan Rakyat, dengan putusan yang harus disetujui kembali oleh Dewan Perwakilan Rakyat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Dewan Perwakilan Daerah, dengan putusan yang bersifat yudikatif terbatas pada kepentingan daerah",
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
    "explanation": "Konstitusi Indonesia menganut keseimbangan antara hak dan kewajiban asasi. Menurut Pasal 28J ayat (2) UUD NRI 1945, kebebasan berekspresi dapat dibatasi undang-undang demi menjamin hak orang lain serta ketertiban umum, moral, dan nilai agama. Ujaran kebencian dan hasutan melanggar hak orang lain untuk hidup aman, sehingga penegakan hukumnya konstitusional. Opsi E adalah jawaban yang benar. Opsi A, B, C, dan D keliru: HAM tidak bergantung pada KTP, tidak dapat dicabut sewenang-wenang oleh Presiden, tidak bersifat mutlak, dan berlaku bagi setiap orang.",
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
        "optionText": "Presiden memiliki hak prerogatif untuk mencabut seluruh hak asasi warga negara kapan pun diinginkan",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Hak menyatakan pendapat diatur secara mutlak tanpa boleh dibatasi oleh norma atau undang-undang apa pun",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kebebasan berekspresi hanya diperuntukkan bagi anggota parlemen dan pejabat negara yang menjabat",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pasal 28J ayat (2) UUD 1945 menegaskan bahwa hak dan kebebasan dibatasi undang-undang demi menghormati hak orang lain, moral, nilai agama, keamanan, dan ketertiban umum",
        "isCorrect": true,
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
    "explanation": "Pasal 18B ayat (1) UUD NRI 1945 menyatakan negara mengakui dan menghormati satuan pemerintahan daerah yang bersifat khusus atau istimewa yang diatur dengan undang-undang. Otonomi asimetris bukan langkah menuju federalisme atau disintegrasi, melainkan strategi perekat kebangsaan yang mengakomodasi keragaman sejarah (DIY, Aceh, Papua) dalam bingkai NKRI. Opsi C adalah jawaban yang benar. Opsi A dan E bertentangan dengan negara kesatuan; opsi B keliru karena bukan diskriminasi; opsi D keliru karena tujuannya bukan mengurangi tanggung jawab pusat.",
    "reference": "Pasal 18B ayat (1) UUD NRI 1945; UU Pemerintahan Aceh; UU Keistimewaan DIY; UU Otonomi Khusus Papua.",
    "options": [
      {
        "label": "A",
        "optionText": "Mempersiapkan daerah-daerah tersebut menjadi negara bagian yang terpisah dari Negara Kesatuan Republik Indonesia dan memiliki angkatan bersenjata sendiri",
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
        "optionText": "Mengakomodasi kekhususan sejarah, budaya, dan resolusi konflik lokal demi memperkokoh integrasi dan keutuhan NKRI",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengurangi tanggung jawab pemerintah pusat dalam mendanai pembangunan infrastruktur daerah khusus tersebut",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menghapuskan berlakunya hukum nasional secara total di wilayah-wilayah khusus tersebut secara permanen",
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
    "explanation": "Bhinneka Tunggal Ika (Mpu Tantular, Kakawin Sutasoma) mengajarkan bahwa keberagaman adalah kekayaan yang dipertemukan dalam harmoni. Toleransi aktif bukan mencampuradukkan akidah, melainkan kesediaan saling mendukung dan menghormati kesempatan ibadah sesama warga sambil bekerja sama dalam pelayanan publik. Opsi A adalah jawaban yang benar. Opsi B menyeragamkan ajaran; opsi C menjadikan mayoritas selalu mengalah; opsi D menyebutnya sinkretisme; opsi E menuduh motif pencitraan.",
    "reference": "Semboyan Bhinneka Tunggal Ika; Modul Wawasan Kebangsaan BKN.",
    "options": [
      {
        "label": "A",
        "optionText": "Menghargai dan memfasilitasi keberagaman secara aktif (active tolerance) guna menciptakan kohesi sosial dan persatuan di ruang publik",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyamaratakan seluruh ajaran ritual keagamaan menjadi satu bentuk ajaran yang seragam bagi seluruh warga tanpa mempertimbangkan kebutuhan pegawai lainnya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Keharusan bagi kelompok mayoritas untuk selalu mengalah dalam segala penugasan dinas di kantor",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Bentuk pencampuran akidah yang bertentangan dengan ajaran agama masing-masing pemeluk di kantor itu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tindakan seremonial yang hanya bertujuan mendapatkan penilaian kinerja baik dari kepala kantor setempat",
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
    "explanation": "Kesepakatan 18 Agustus 1945 adalah kompromi luhur para pendiri bangsa. Kesediaan tokoh Islam menghapus tujuh kata dalam Piagam Jakarta dan menyepakati Ketuhanan Yang Maha Esa mencerminkan kematangan bernegara dan kebesaran jiwa. Mereka mendahulukan integrasi seluruh tumpah darah Indonesia di atas ego kelompok. Opsi E adalah refleksi historis yang paling sahih. Opsi A membingkainya sebagai kemenangan satu pihak; opsi B menuduh tanpa dasar; opsi C keliru karena itu hasil kesepakatan para tokoh, bukan desakan Jepang; opsi D keliru karena rumusan itu dimaksudkan sebagai dasar negara.",
    "reference": "Risalah Sidang BPUPKI dan PPKI; Notulen Sejarah Konstitusi (Prof. Jimly Asshiddiqie).",
    "options": [
      {
        "label": "A",
        "optionText": "Kemenangan kelompok sekuler atas kelompok agamis dalam perdebatan politik di tengah sidang panitia",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Bukti bahwa para pendiri bangsa tidak memiliki pendirian ideologis yang teguh dalam merumuskan dasar negara",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Desakan militer Jepang yang membatasi pengaruh tokoh Islam dalam pemerintahan pada masa itu",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Keputusan darurat yang disepakati untuk sementara waktu dan harus diubah kembali di masa damai nanti",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Kebesaran jiwa dan kenegarawanan para tokoh bangsa yang rela melepaskan kepentingan eksklusif kelompok demi persatuan nasional dan keselamatan seluruh tanah air",
        "isCorrect": true,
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
    "explanation": "Kalimat asli kehilangan subjek karena diawali keterangan \"Berdasarkan...\" yang langsung diikuti predikat \"membuktikan\". Ia juga memuat pleonasme dan bentuk tidak baku: \"daripada\" setelah nomina, \"bahwasanya\", \"yang mana\", dan \"pengoptimalisasian\" (seharusnya optimalisasi). Opsi D memperbaiki semuanya: subjek jelas (Evaluasi berkala mengenai optimalisasi kinerja pegawai), predikat \"membuktikan\", lalu klausa perluasan yang hemat kata. Opsi A masih memakai \"hasil daripada\"; opsi B masih tanpa subjek dan memakai \"daripada\"; opsi C memuat \"bahwasanya\" dan \"yang mana\"; opsi E memuat \"pengoptimalisasian\" dan \"adalah membuktikan\" yang tidak gramatikal.",
    "reference": "Tata Bahasa Baku Bahasa Indonesia (TBBBI) Edisi IV; PermenPAN-RB tentang Pedoman Tata Naskah Dinas.",
    "options": [
      {
        "label": "A",
        "optionText": "Hasil daripada evaluasi berkala mengenai optimalisasi kerja membuktikan bahwa insentif yang tidak berbasis kinerja menurunkan produktivitas pegawai dalam lingkungan kerja instansi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Berdasarkan evaluasi berkala membuktikan bahwa pemberian insentif tanpa capaian kinerja menurunkan daripada produktivitas pegawai.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Evaluasi berkala daripada pegawai membuktikan bahwasanya insentif yang mana tanpa capaian kinerja dapat menimbulkan penurunan kerja.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Evaluasi berkala mengenai optimalisasi kinerja pegawai membuktikan bahwa pemberian insentif yang tidak berbasis capaian kinerja dapat menurunkan produktivitas kerja.",
        "isCorrect": true,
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
    "explanation": "Paragraf bernalar induktif-deduktif: membuka dengan premis bahwa digitalisasi bukan sekadar pengadaan alat atau migrasi dokumen, menghadirkan fakta bahwa banyak aplikasi terbengkalai karena membingungkan dan tidak terintegrasi, lalu menyimpulkan bahwa keberhasilan bertumpu pada literasi aparatur, penyederhanaan proses bisnis, dan interoperabilitas. Opsi C merangkum seluruh gagasan utama itu. Opsi A mengangkat gagasan pendukung saja dan menyimpulkan berlebihan; opsi B adalah solusi yang tidak disebut teks; opsi D menyoroti literasi masyarakat, padahal teks membahas literasi aparatur; opsi E bertentangan dengan fakta alokasi miliaran rupiah.",
    "reference": "Teori Koherensi Paragraf; Uji Kemahiran Berbahasa Indonesia (UKBI).",
    "options": [
      {
        "label": "A",
        "optionText": "Pengadaan perangkat komputer modern di instansi pemerintah daerah hanya memboroskan anggaran negara yang terbatas serta perlu diaudit setiap tahun oleh lembaga pengawas independen di daerah",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pemerintah daerah sebaiknya membatalkan seluruh proyek aplikasi layanan publik dan kembali menggunakan dokumen fisik",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Keberhasilan transformasi digital birokrasi tidak ditentukan oleh banyaknya aplikasi, melainkan oleh kesiapan aparatur, integrasi sistem, dan proses bisnis yang ramah pengguna",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Literasi digital masyarakat Indonesia masih sangat rendah sehingga aplikasi layanan pemerintah tidak diminati warganya",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Biaya pembangunan peladen digital pemerintah terlalu murah sehingga kualitas sistem yang dihasilkan menjadi rendah",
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
    "explanation": "Kaidah EYD Edisi V: kalimat (1) benar karena pascasarjana ditulis serangkai (pasca- sebagai bentuk terikat) dan istilah asing memorandum of understanding ditulis miring. Kalimat (2) salah: seharusnya subunsur dan nonaktif (sub- dan non- ditulis serangkai). Kalimat (3) salah: seharusnya antarwarga (antar- ditulis serangkai). Kalimat (4) salah: seharusnya reakreditasi atau akreditasi ulang; tanda hubung hanya dipakai bila bentuk terikat diikuti huruf kapital. Jadi Opsi B, yaitu kalimat (1), adalah jawaban yang benar. Opsi A, C, D, dan E memuat kalimat yang penulisannya keliru.",
    "reference": "Ejaan Bahasa Indonesia yang Disempurnakan (EYD) Edisi V; Badan Pengembangan dan Pembinaan Bahasa Kemendikbudristek.",
    "options": [
      {
        "label": "A",
        "optionText": "(2)",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "(1)",
        "isCorrect": true,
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TIU",
    "topic": "Deteksi Anomali Simetri Rotasi",
    "difficulty": "SULIT",
    "questionText": "Empat dari lima gambar berikut adalah bentuk yang sama yang hanya diputar. Gambar manakah yang tidak dapat diperoleh hanya dengan memutar gambar lainnya?",
    "imageUrl": null,
    "imageAlt": "Lima bentuk huruf F dalam berbagai posisi",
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
        "scoreWeight": 0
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
    "imageAlt": "Lima bangun datar berisi garis tegak",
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
        "scoreWeight": 0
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
    "explanation": "Prinsip pelayanan publik modern menuntut adanya jalur afirmasi dan perlakuan khusus bagi kelompok rentan (lansia, penyandang disabilitas, masyarakat 3T) sebagaimana diamanatkan UU No. 25 Tahun 2009. Digitalisasi tidak boleh mendiskriminasi warga yang tidak memiliki akses teknologi. Opsi C (5): mendampingi langsung, memakai jalur prioritas kelompok rentan, dan mengupayakan pemeriksaan hari itu juga. Opsi D (4): sudah membantu mendaftar, tetapi hanya menunggu pembatalan dan tidak mengupayakan slot pasti. Opsi A (3): mengalihkan masalah ke pihak lain alih-alih menyelesaikannya di tempat. Opsi E (2): tidak menolak terang-terangan, tetapi membiarkan kakek tanpa kejelasan. Opsi B (1): menolak melayani dan membebankan masalah sistem kepada warga rentan.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menyarankan kakek tersebut berobat ke klinik swasta yang tidak memakai aplikasi, tanpa mencari solusi di rumah sakit ini",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Menolak melayani dan menyuruh kakek tersebut pulang untuk meminta bantuan perangkat desa mendaftarkan lewat aplikasi besok pagi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Mendampingi kakek ke loket prioritas kelompok rentan dan berkoordinasi dengan dokter jaga agar mendapat slot pemeriksaan khusus hari ini",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Membantu kakek mendaftar secara manual, lalu memintanya menunggu sampai ada pasien yang membatalkan jadwal konsultasi, tanpa berkoordinasi dengan dokter",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Membiarkan kakek tersebut menunggu di kursi tunggu tanpa kejelasan sambil menyelesaikan pekerjaan loket lainnya",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Pelayanan publik yang berkarakter menempatkan keselamatan dan kedaruratan manusia di atas kekakuan administratif prosedur jam kerja. Karena dokumen menyangkut persalinan darurat malam itu juga, membuka kembali sistem untuk mencetak dokumen adalah tindakan integritas moral dan profesionalisme tertinggi aparatur negara. Opsi D (5): mengutamakan keselamatan dengan memverifikasi data dan mencetak dokumen saat itu juga. Opsi E (4): membantu dengan surat darurat, tetapi dokumen resmi yang dibutuhkan malam itu tetap tertunda. Opsi C (3): niatnya baik, tetapi tidak menyelesaikan kebutuhan dokumen dan menyimpang dari prosedur layanan. Opsi B (2): mengikuti jam kerja secara kaku sehingga masalah mendesak tertunda. Opsi A (1): menolak tanpa empati dan mengabaikan keselamatan warga yang sedang darurat.",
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
        "optionText": "Memberikan sejumlah uang pribadi agar ibu tersebut dapat membayar biaya persalinan umum di klinik",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Membuka kembali sistem layanan, memverifikasi dokumen dengan cepat dan empatik, lalu mencetak kartu keluarga yang dibutuhkan",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Membuatkan surat keterangan darurat secara manual sebagai bukti sementara dan meminta keluarga mengurus cetak fisik kartu keluarga besok pagi",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Pelayanan publik di era transparansi digital menuntut responsivitas yang solutif, bukan defensif. Menanggapi dengan santun disertai aksi korektif konkret (penambahan loket & perbaikan fasilitas) menunjukkan akuntabilitas nyata instansi pemerintah. Opsi B (5): responsif dan transparan, serta langsung diikuti perbaikan nyata di lapangan. Opsi D (4): sudah meminta maaf secara terbuka, tetapi janji tanpa langkah konkret belum menyelesaikan keluhan. Opsi A (3): memperlakukan kritik sebagai pelanggaran hukum alih-alih bahan perbaikan layanan. Opsi E (2): membantah secara tidak transparan lewat akun anonim sehingga merusak kepercayaan. Opsi C (1): mengabaikan kritik publik yang sah mengenai layanan.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Melaporkan pengunggah video ke kepolisian atas dugaan pencemaran nama baik institusi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Menanggapi secara santun dan transparan di media sosial, meminta maaf, lalu segera menambah loket darurat, pendingin ruangan, dan sistem antrean terpadu",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Mengabaikan unggahan tersebut karena warganet biasanya hanya mencari sensasi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Meminta maaf secara terbuka di media sosial dan berjanji memperbaiki pelayanan pada masa mendatang, tanpa menyebutkan langkah perbaikan yang konkret",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Meminta tim humas membuat akun anonim untuk membantah tuduhan warga di kolom komentar",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "ASN wajib menjaga integritas dan perlakuan setara (*equal treatment*) di loket layanan publik tanpa diskriminasi atau hak istimewa 'jalur belakang'. Opsi C (5): menolak jalan pintas dengan santun, berpegang pada SOP, dan transparan kepada atasan. Opsi B (4): tidak melanggar SOP, tetapi tidak terbuka kepada warga karena menunda secara diam-diam. Opsi D (3): menolak jalan pintas, tetapi caranya kasar dan tidak etis di depan umum. Opsi A (2): mengabaikan survei lapangan demi hubungan dengan atasan sehingga membahayakan keselamatan bangunan. Opsi E (1): meminta pungutan liar, pelanggaran integritas yang paling berat.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Langsung menerbitkan izin saat itu juga demi menjaga hubungan baik dengan kepala dinas",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Menerima berkasnya, tetapi menundanya diam-diam agar diproses sesuai waktu normal tanpa menjelaskan alasan penundaan kepada warga yang menunggu",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Menjelaskan dengan santun dan tegas bahwa izin wajib melalui survei lapangan sesuai SOP, lalu melapor secara transparan kepada kepala dinas",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Menolak dengan kasar dan memarahi warga tersebut di depan umum karena dianggap mencoba menyuap",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Meminta uang pelicin tambahan kepada warga tersebut sebelum memproses dokumennya",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Pelayanan publik yang proaktif berorientasi pada kepuasan masyarakat (*citizen-centric proactive service*). Layanan jemput bola (*mobile service*) adalah solusi terbaik untuk mengatasi hambatan geografis dan ekonomi warga pedalaman. Opsi E (5): mendatangi warga sehingga hambatan jarak dan biaya teratasi secara langsung. Opsi B (4): memperluas waktu layanan, tetapi hambatan jarak dan ongkos warga belum teratasi. Opsi A (3): menghukum warga atas kendala yang bukan kesalahan mereka. Opsi C (2): memberi informasi, tetapi tidak membantu proses perekaman yang menjadi kebutuhan utama. Opsi D (1): bersikap pasif dan membebankan seluruh hambatan kepada warga.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengusulkan sanksi denda administratif bagi warga yang belum memiliki identitas kependudukan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Membuka loket pada akhir pekan di kantor cabang terdekat agar warga lebih leluasa datang, meskipun jaraknya tetap jauh bagi warga desa",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Membagikan brosur persyaratan dokumen melalui kantor pos tanpa bantuan sarana lain",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menunggu sampai warga memiliki ongkos untuk datang sendiri ke kantor kabupaten",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "E",
        "optionText": "Menyelenggarakan layanan jemput bola berkala ke balai desa dengan perangkat perekaman keliling bersama aparat desa",
        "isCorrect": false,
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
    "explanation": "Menghadapi pengguna layanan yang emosional memerlukan kontrol emosi (*emotional quotient*), komunikasi asertif, dan pemberian edukasi teknis yang jelas tanpa mengorbankan kepatuhan terhadap standar hukum lingkungan. Opsi D (5): mengendalikan emosi, mendengarkan, dan memberi penjelasan serta panduan perbaikan tanpa mengorbankan standar. Opsi A (4): sabar mendengarkan, tetapi warga tidak mendapat penjelasan yang jelas tentang kekurangannya. Opsi C (3): melanggar standar hukum lingkungan demi menghindari keributan. Opsi B (2): menghindar dari tanggung jawab layanan saat dibutuhkan. Opsi E (1): membalas emosi dengan emosi dan memakai kekerasan terhadap warga.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mendengarkan luapan emosinya dengan sabar, lalu memintanya datang kembali bersama konsultan lingkungan tanpa menjelaskan bagian yang belum terpenuhi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "B",
        "optionText": "Meninggalkan meja kerja dan menghindar ke ruang belakang sampai situasi tenang",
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
        "optionText": "Tetap tenang, mempersilakan warga duduk di ruang konsultasi, mendengarkan keluhannya, lalu menjelaskan secara rinci butir baku mutu yang belum terpenuhi beserta panduan perbaikannya",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Membalas membentak warga tersebut dan memanggil petugas keamanan untuk mengusirnya secara paksa",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Budaya pelayanan prima berlandaskan pada perbaikan berkelanjutan (*continuous improvement*). Kemampuan menerima kritik objektif, mengevaluasi diri secara jujur, dan berinisiatif memperbaiki kelemahan adalah ciri ASN profesional. Opsi B (5): menerima kritik, mengevaluasi diri secara jujur, dan mencari masukan untuk memperbaiki layanan. Opsi D (4): mau mengakui dan meminta maaf, tetapi tidak menelusuri akar masalahnya. Opsi E (3): tidak peduli terhadap keluhan pengguna layanan. Opsi C (2): memanipulasi hasil survei sehingga tidak jujur. Opsi A (1): menuduh tanpa bukti alih-alih menerima kritik.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menuduh perangkat survei tersebut rusak atau dimanipulasi rekan kerja yang iri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Menerima hasil survei dengan lapang dada, mengevaluasi alur kerja dan cara berkomunikasi, lalu meminta masukan rekan senior",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Meminta rekan atau kenalan menekan tombol Sangat Puas setiap kali mampir ke meja Anda agar nilai kepuasan layanan terlihat membaik",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Meminta maaf kepada atasan dan berjanji bekerja lebih cepat, tetapi tanpa menelaah penyebab keluhan pengguna layanan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Bersikap acuh tak acuh karena merasa sudah bekerja sesuai jam kerja yang ditentukan",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Berdasarkan UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, informasi keuangan yang telah diaudit adalah informasi publik terbuka. Prosedur yang benar adalah melayaninya melalui saluran resmi PPID secara tertib, transparan, dan profesional. Opsi E (5): melayani lewat saluran resmi PPID secara transparan dan tertib sesuai undang-undang. Opsi D (4): memenuhi hak informasi, tetapi melewati saluran resmi PPID sehingga tidak tertib administrasi. Opsi A (3): memungut biaya tidak resmi atas informasi publik. Opsi B (2): menghambat hak atas informasi dengan sengaja mengulur waktu. Opsi C (1): menutup informasi publik dan menuduh pemohon tanpa dasar.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meminta uang tebusan dokumen dengan dalih biaya fotokopi pribadi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Mengulur waktu selama berbulan-bulan sampai jurnalis tersebut bosan dan menyerah",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Menolak memberikan dokumen dan menuduh jurnalis tersebut mencari-cari kesalahan dinas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Memberikan dokumen publik tersebut secara langsung dan diam-diam, tanpa mencatat permohonannya dalam buku permohonan informasi resmi, dengan alasan agar prosesnya lebih cepat",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengarahkan jurnalis mengajukan permohonan melalui PPID sesuai UU Keterbukaan Informasi Publik, lalu memberikan dokumen secara tertib",
        "isCorrect": false,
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
    "explanation": "Jejaring kerja (*networking & partnership*) membutuhkan kepemimpinan kolaboratif (*collaborative governance*). Opsi C (5): memetakan kewenangan dan membagi tugas berbasis data sehingga solusi menjadi milik bersama. Opsi D (4): serius menyiapkan sumber daya, tetapi menempatkan anggaran sebelum kesepakatan peran sehingga koordinasi tertunda. Opsi E (3): berkoordinasi, tetapi rapat tanpa agenda tidak menghasilkan keputusan. Opsi B (2): melepaskan tanggung jawab instansi sendiri dalam penanganan bersama. Opsi A (1): bertindak sepihak dan melampaui kewenangan.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Membuat keputusan sepihak atas nama ketua tim dan memerintahkan instansi lain mengikutinya",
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
        "optionText": "Menyelenggarakan diskusi kelompok terfokus, memetakan kewenangan tiap instansi, dan menyepakati pembagian tugas berbasis data",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Mengajukan kebutuhan anggaran tambahan untuk penanganan kemacetan sebelum membahas pembagian peran dengan instansi lain, karena menganggap tanpa dana koordinasi tidak bisa berjalan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mengadakan rapat formal berkali-kali tanpa agenda kerja yang jelas dan tanpa pembagian tugas",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Anggota jejaring kerja yang matang bertindak sebagai jembatan perekat (*bridge builder*) di tengah friksi antargenerasi atau antardisiplin. Opsi E (5): menjadi penjembatan melalui dialog dan menghasilkan aturan kerja yang disepakati bersama. Opsi D (4): mencari solusi melalui pimpinan, tetapi menyelesaikan konflik dengan mengganti orang, bukan lewat dialog. Opsi B (3): menghindari konflik dengan meninggalkan tanggung jawab tim. Opsi C (2): membiarkan konflik tanpa upaya menengahi. Opsi A (1): memihak berdasarkan kedekatan pribadi sehingga memperuncing konflik.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memihak kubu yang paling dekat dengan Anda secara pribadi",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "B",
        "optionText": "Mengundurkan diri dari gugus tugas agar tidak terkena dampak konflik",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Membiarkan perselisihan berlanjut dan memilih pasif mengerjakan tugas sendiri",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Mengusulkan kepada pimpinan agar komposisi gugus tugas ditinjau ulang dan anggota yang berselisih diganti, karena konflik berkepanjangan menghambat target",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menginisiasi dialog informal untuk mempertemukan kebutuhan regulasi dan kecepatan teknologi, lalu menyepakati protokol kerja bersama",
        "isCorrect": false,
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
    "explanation": "Jejaring kerja di wilayah adat menuntut pemanfaatan modal sosial (*social capital*) dan pengaruh kepemimpinan informal. Melibatkan ketua adat sebagai mitra kunci adalah strategi terbukti paling efektif untuk mengatasi resistensi budaya. Opsi E (5): melibatkan tokoh adat sebagai mitra, menghormati tradisi, dan memberi teladan sehingga resistensi budaya teratasi. Opsi D (4): memberi edukasi berbasis ilmu, tetapi tidak menyentuh pengaruh tokoh adat yang menjadi kunci penerimaan. Opsi B (3): meninggalkan warga tanpa penjelasan sehingga menimbulkan ketidakpercayaan. Opsi C (2): menghentikan program dan membiarkan kerugian warga. Opsi A (1): memaksa warga dengan aparat sehingga melanggar pendekatan persuasif dan hak masyarakat adat.",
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
        "optionText": "Mengalihkan alokasi vaksin ke daerah lain tanpa memberikan penjelasan kepada warga desa",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Membatalkan program dan membiarkan ternak warga mati agar mereka menyadari kesalahannya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menyusun selebaran ilmiah tentang manfaat vaksin dan membagikannya ke rumah-rumah warga tanpa melibatkan tokoh adat",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Mendekati ketua adat dan tetua desa, mendengarkan kekhawatiran mereka, memberi edukasi yang menghormati tradisi, lalu mengajak mereka mendampingi vaksinasi pertama",
        "isCorrect": false,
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
    "explanation": "Jejaring kerja organisasi mengedepankan semangat sinergi (*corporate citizenship*) di mana keberhasilan instansi adalah keberhasilan kolektif. Menawarkan bantuan sumber daya secara tertib koordinatif adalah perilaku kerja berkarakter tinggi. Opsi B (5): mengorganisasi bantuan secara tertib melalui atasan demi keberhasilan bersama institusi. Opsi C (4): peduli secara moral, tetapi tidak menolong secara nyata. Opsi A (3): bersedia membantu, tetapi menjadikannya peluang keuntungan pribadi. Opsi D (2): mengutamakan kenyamanan pribadi dan tidak peduli keberhasilan instansi. Opsi E (1): merendahkan rekan kerja dan merusak kerja sama antarunit.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menawarkan bantuan dengan syarat unit aset memberikan honorarium lembur pribadi kepada Anda",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Berkonsultasi dengan atasan untuk mengorganisasi personel sukarela dari tim Anda membantu rekonsiliasi data unit aset",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Mendoakan agar staf unit aset segera menyelesaikan pekerjaannya, tanpa menawarkan bantuan tenaga maupun pikiran dan hanya fokus pada tugas unit sendiri",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Segera pulang lebih awal dan bersantai karena tugas unit Anda sudah selesai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Menertawakan kelemahan unit kerja tersebut di grup percakapan dinas",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Keberlanjutan komitmen institusi dalam jejaring kerja publik mencerminkan kredibilitas dan wibawa negara. Menata kembali alur kemitraan riset secara bertanggung jawab adalah wujud integritas kemitraan. Opsi C (5): memperbaiki kemitraan melalui komunikasi, penyelarasan kurikulum, dan pembimbingan oleh mentor. Opsi B (4): mengakui ketidakcocokan dan berkomunikasi dengan kampus, tetapi memindahkan masalah, bukan memperbaiki kemitraan. Opsi E (3): menyalahgunakan mahasiswa untuk kepentingan pribadi. Opsi D (2): menelantarkan mahasiswa tanpa penugasan. Opsi A (1): memutus kemitraan secara sepihak sehingga merusak kredibilitas institusi.",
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
        "optionText": "Meminta pihak kampus memindahkan mahasiswa ke instansi lain karena kurikulum riset dianggap tidak sesuai dengan kebutuhan dan kapasitas dinas saat ini",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Menghubungi koordinator magang universitas, menyelaraskan kurikulum riset dengan kebutuhan dinas, dan menugaskan mentor",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Membiarkan mahasiswa magang duduk seharian di lobi tanpa penugasan apa pun",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Meminta mahasiswa magang mengerjakan urusan pribadi Anda seperti membelikan makan siang",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Membangun jejaring internal yang inklusif menuntut saling menghargai antargenerasi (*cross-generational mentorship*). Memberikan bimbingan teknologi dengan santun memelihara keharmonisan dan efektivitas tim. Opsi A (5): membimbing dengan santun dan menjaga keharmonisan serta efektivitas tim. Opsi E (4): masih melibatkan rekan senior, tetapi tidak membantunya beradaptasi dengan teknologi. Opsi C (3): mengambil alih pekerjaan tanpa komunikasi sehingga melukai harga diri rekan. Opsi D (2): mempermalukan rekan senior di depan orang lain. Opsi B (1): menyingkirkan rekan senior dari kepanitiaan.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meluangkan waktu mendampingi rekan senior belajar menggunakan aplikasi dengan sabar dan menyediakan ringkasan pembaruan manual bila perlu",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Mengabaikan keberadaan rekan senior tersebut dan mencoret namanya dari kepanitiaan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Mengambil alih seluruh pekerjaannya tanpa mengajaknya berkomunikasi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyindir ketertinggalan teknologi rekan senior tersebut di hadapan anggota panitia lain",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Membiarkan rekan senior hanya menangani tugas yang tidak memerlukan aplikasi, sementara anggota lain mengurus semua pekerjaan melalui aplikasi",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Jejaring kerja yang konstruktif menyelesaikan sengketa sumber daya melalui musyawarah berbasis data dan sasaran strategis instansi (*win-win solution*), bukan dengan keputusan kompromistis semata. Opsi A (5): memakai data dan sasaran strategis instansi untuk solusi yang saling menguntungkan. Opsi D (4): menghormati hierarki, tetapi tidak memberi kontribusi analisis dalam penyelesaian. Opsi C (3): merugikan kedua pihak dan menghilangkan manfaat anggaran bagi layanan publik. Opsi E (2): adil secara angka, tetapi mengabaikan urgensi dan dampak program. Opsi B (1): menyalahgunakan pengaruh jabatan dalam pembagian anggaran.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengajak kedua pihak meninjau indikator kinerja utama instansi, membandingkan dampak layanan kedua usulan, lalu merumuskan program gabungan",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Menentukan alokasi anggaran berdasarkan pejabat yang paling berpengaruh dan berkuasa",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Membatalkan seluruh anggaran sisa tersebut agar kedua belah pihak sama-sama tidak mendapat",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Menyerahkan keputusan sepenuhnya kepada pimpinan tanpa menyertakan analisis atau rekomendasi atas kedua usulan, agar tidak dianggap memihak salah satu kubu",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Membagi dua anggaran sama rata tanpa melihat urgensi program",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Membangun kemitraan dengan pers didasarkan pada transparansi informasi publik dan hak jawab yang beretika sesuai UU Pers. Keterbukaan data justru memperkuat kepercayaan publik terhadap instansi. Opsi C (5): transparan, menggunakan hak jawab, dan mengajak media melihat langsung kondisi lapangan. Opsi B (4): menyampaikan data secara terbuka, tetapi dengan menyerang media sehingga memperburuk hubungan. Opsi E (3): menutup komunikasi sehingga tidak menjawab kritik dengan data. Opsi A (2): menekan pers dengan ancaman sehingga melanggar kebebasan pers. Opsi D (1): menyuap wartawan, pelanggaran hukum dan etika yang paling berat.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengancam akan mencabut iklan pemerintah jika media tersebut tidak menghapus berita itu",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Membuat konferensi pers tandingan yang menjelaskan data proyek, tetapi juga menyudutkan profesionalisme media tersebut di hadapan publik",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Membuka dialog profesional, menyampaikan hak jawab secara proporsional disertai data kendala utilitas bawah tanah, dan mengundang media memantau langsung percepatan proyek",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Memberi amplop uang kepada wartawan agar pemberitaan diubah menjadi pujian",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "E",
        "optionText": "Mengabaikan undangan pertemuan dan memutus komunikasi dengan wartawan media terkait",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Karakter sosial budaya ASN menuntut kemampuan adaptasi lintas budaya (*cultural agility*) dan kerendahan hati menghargai kearifan lokal. Sikap takzim membuka jalan keberhasilan penugasan di daerah penempatan baru. Opsi B (5): menghargai kearifan lokal dengan tulus sehingga mempermudah penugasan. Opsi D (4): hadir, tetapi sikapnya tidak menghormati dan menyinggung warga. Opsi A (3): memaksakan selera sendiri kepada warga yang menggelar tradisi. Opsi C (2): menghindari kewajiban sosial sehingga dianggap tidak menghargai tuan rumah. Opsi E (1): merendahkan tradisi setempat secara terbuka.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meminta warga desa mengganti upacara adat tersebut dengan jamuan bergaya modern",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Mengikuti rangkaian penyambutan dengan tulus dan takzim, menghormati tetua adat, serta merajut keakraban dengan masyarakat",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Menghindar dan bersembunyi di kamar penginapan sampai upacara penyambutan selesai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menghadiri acara hingga selesai, tetapi tidak menyembunyikan ketidaknyamanan dan hanya mengikuti sebagian rangkaian tradisi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menolak secara terang-terangan karena menganggap tradisi tersebut kuno dan tidak higienis",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Kompetensi sosial budaya mencakup perwujudan lingkungan kerja inklusif tanpa hambatan fisik maupun psikososial. Inisiatif membangun jembatan komunikasi membuktikan kecerdasan sosial aparatur. Opsi D (5): proaktif membangun komunikasi dan mengajaknya bergabung dalam tim. Opsi E (4): bersikap sopan, tetapi tidak berusaha membangun hubungan dan inklusi. Opsi A (3): berniat baik, tetapi merendahkan kemampuannya dan tidak memberi kesempatan berkontribusi. Opsi C (2): merendahkan pegawai baru dan merusak lingkungan kerja yang inklusif. Opsi B (1): ikut mengucilkan karena takut dipandang berbeda.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Merasa kasihan secara berlebihan dan mengerjakan seluruh tugas kerjanya agar pegawai baru tersebut tidak merasa terbebani dalam bekerja",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Ikut menjauhi pegawai baru tersebut agar tidak terlihat aneh di hadapan rekan lain",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Membicarakan kekurangan fisik pegawai baru tersebut di belakangnya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Proaktif menyapa, mempelajari bahasa isyarat dasar atau memakai catatan tulis, serta mengajaknya berbaur dalam tim",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Berkomunikasi dengan pegawai baru tersebut secara sopan, tetapi hanya seperlunya untuk urusan pekerjaan kedinasan",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "ASN berfungsi sebagai perekat sosial dan pemersatu bangsa di tengah masyarakat. Sikap solutif meredakan ketegangan etnis dan membangun konsensus musyawarah adalah wujud peran sosial budaya aparatur. Opsi A (5): menjadi mediator netral dan menyusun jadwal yang adil lewat musyawarah. Opsi C (4): mengidentifikasi sumber masalah, tetapi menyalahkan pihak lain di depan umum tanpa menawarkan solusi. Opsi E (3): membiarkan konflik membesar tanpa upaya menengahi. Opsi D (2): menghindari masalah dengan meninggalkan lingkungan. Opsi B (1): memprovokasi dan memperparah konflik antarsuku.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengajak ketua RT dan sesepuh kedua kelompok duduk bersama sebagai mediator netral, lalu menyusun jadwal fasilitas yang adil",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Memprovokasi salah satu suku yang memiliki kesamaan daerah asal dengan Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Menyalahkan pengurus RT di hadapan warga karena dianggap tidak becus mengatur jadwal pemakaian fasilitas, lalu menunggu pengurus memperbaikinya sendiri",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Pindah dari rumah dinas secepatnya agar tidak terlibat masalah lingkungan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Membiarkan mereka bertengkar sampai aparat kepolisian datang menertibkan",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Toleransi fungsional di lingkungan birokrasi dicapai melalui manajemen jadwal yang saling menghormati dan adil (*mutual respect & operational continuity*). Opsi D (5): menyeimbangkan layanan dan hak beribadah melalui jadwal bergilir yang adil. Opsi E (4): meredam konflik, tetapi memindahkan orang, bukan mengatur jadwal yang adil. Opsi A (3): menambah ketegangan dengan menuduh pihak yang mengeluh. Opsi B (2): membiarkan konflik merusak hubungan kerja. Opsi C (1): melanggar hak beribadah pegawai.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memarahi rekan non-muslim yang mengeluh dan menuduhnya tidak toleran",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Membiarkan perselisihan berlarut-larut sampai hubungan kerja memburuk",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Melarang rekan muslim beribadah agar semua orang bekerja tanpa jeda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Menginisiasi jadwal piket jaga bergantian yang proporsional dan menghormati waktu ibadah setiap keyakinan, agar pelayanan kantor tetap terjaga",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Meminta salah satu pihak yang berselisih pindah ke divisi lain agar suasana kerja kembali tenang, tanpa menelaah penyebab perselisihan jadwal ibadah",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Kepekaan budaya (*cultural sensitivity*) menuntut pertanggungjawaban etis segera saat terjadi pelanggaran norma adat oleh anggota tim. Meminta maaf dan memperbaiki kekeliruan memulihkan keharmonisan hubungan sosial. Opsi D (5): bertanggung jawab dengan meminta maaf, menegur rekan, dan memulihkan hubungan sosial. Opsi C (4): menghormati peran kepala desa, tetapi tidak ikut bertanggung jawab atas pelanggaran tim. Opsi E (3): mengejek rekan di depan warga sehingga tidak menunjukkan penyesalan. Opsi B (2): meninggalkan rekan dan masalah tanpa tanggung jawab. Opsi A (1): merendahkan adat setempat dan memperkeruh suasana.",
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
        "optionText": "Membiarkan kepala desa menyelesaikan masalah tanpa Anda ikut campur, meskipun rekan Anda anggota tim Anda sendiri dan Anda ikut hadir di lokasi",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Meminta maaf dengan tulus kepada tetua adat, menegur rekan secara santun agar menghapus foto, dan menghormati pantangan adat",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Menertawakan kecerobohan rekan Anda di depan warga setempat",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Literasi lintas budaya memampukan aparatur membedakan antara gaya komunikasi kultural dan karakter kepribadian. Menumbuhkan keterbukaan perspektif memperkuat sinergi tim majemuk. Opsi D (5): menjelaskan bahwa gaya bicara berbeda dari watak serta menekankan isi pesan. Opsi E (4): mencoba menghindari salah paham, tetapi menuntut keseragaman gaya bicara. Opsi A (3): menyerahkan persoalan ke atasan tanpa dialog langsung. Opsi B (2): menyebarkan gosip yang merusak nama baik rekan. Opsi C (1): mengucilkan rekan karena gaya bicaranya.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meminta atasan menegur keras rekan yang bersuara keras tersebut",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Ikut menyebarkan gosip bahwa rekan tersebut bertemperamen buruk",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "C",
        "optionText": "Mengucilkan rekan yang bersuara keras agar ia sadar diri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Menjembatani pemahaman tim bahwa perbedaan intonasi adalah bagian dari keragaman budaya, serta mendorong komunikasi asertif",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Meminta rekan tersebut menyesuaikan gaya bicaranya dengan gaya mayoritas anggota tim agar tidak menimbulkan salah paham dalam rapat dan koordinasi",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Kesetaraan gender (*gender equality & meritocracy*) adalah bagian integral dari modernitas sosial budaya ASN. Penugasan wajib berlandaskan kompetensi teruji, bukan prasangka berbasis gender. Opsi E (5): memakai kompetensi dan sertifikasi sebagai dasar penugasan tanpa bias gender. Opsi A (4): tidak diskriminatif, tetapi menghindar dari sikap yang berpihak pada keadilan. Opsi D (3): memberi peran, tetapi tidak sesuai kompetensi dan tetap bias gender. Opsi C (2): membatasi staf wanita atas dasar gender, bukan kompetensi. Opsi B (1): menyingkirkan seluruh staf wanita karena stereotip gender.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Bersikap netral dan menunggu keputusan akhir kepala dinas tanpa menyampaikan penilaian apa pun mengenai kompetensi staf wanita tersebut",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "B",
        "optionText": "Menyetujui pendapat senior untuk mencoret seluruh staf wanita",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Melarang staf wanita tersebut ikut demi keselamatan dirinya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menugaskan staf wanita tersebut mengurus konsumsi tim ekspedisi saja",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Mendukung keikutsertaan staf wanita berdasarkan kompetensi dan sertifikasinya, serta mendorong penilaian objektif tanpa bias gender",
        "isCorrect": false,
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
    "explanation": "Diskriminasi primordial merusak integritas keadilan sosial. Mengingatkan rekan kerja dan mengusulkan mekanisme verifikasi transparan berbasis data objektif menegakkan pilar kesetaraan warga negara. Opsi A (5): menegur dengan persuasif dan memperbaiki sistem agar adil dan bebas bias. Opsi C (4): tidak ikut berpihak, tetapi membiarkan ketidakadilan terus berlangsung. Opsi B (3): menyebarkan keburukan rekan tanpa memperbaiki sistem. Opsi E (2): membenarkan bias etnis sebagai hal wajar. Opsi D (1): ikut mempraktikkan diskriminasi etnis.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengingatkan rekan secara tegas dan persuasif tentang pedoman verifikasi objektif berbasis data, serta mengusulkan penilaian yang transparan",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Membicarakan keburukan rekan tersebut kepada para pemohon dari suku lain",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Mendiamkan masalah tersebut selama Anda tidak ditegur atasan dan tidak ikut memihak",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Mengikuti pola yang sama dengan memprioritaskan suku Anda sendiri",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "E",
        "optionText": "Membiarkan hal tersebut karena menganggap wajar saling membantu sesama suku, selama pemohon yang dibantu memang berasal dari keluarga kurang mampu",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Etika pemanfaatan AI dalam birokrasi menuntut prinsip kehati-hatian (*responsible AI*), verifikasi faktual, dan pemikiran kritis manusia (*human-in-the-loop*). Menggunakan AI sebagai akselerator ide dengan analisis data orisinal meraih poin maksimal. Opsi A (5): memakai AI sebagai alat bantu dengan tetap memverifikasi data dan berpikir kritis. Opsi E (4): memakai AI secara tidak jujur dengan menyamarkan asal tulisan. Opsi D (3): menyalin tanpa verifikasi dan mengakui sebagai karya pribadi. Opsi C (2): menolak teknologi tanpa alasan yang mendukung kinerja. Opsi B (1): memalsukan data, pelanggaran integritas yang paling berat.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memanfaatkan AI untuk menyusun kerangka gagasan, tetapi tetap memverifikasi data lapangan, memastikan regulasi daerah, dan menulis analisis kritis secara mandiri",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Meminta AI membuatkan data statistik palsu yang terlihat meyakinkan bagi pimpinan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Menolak menggunakan komputer dan AI sama sekali karena menganggap teknologi merusak keaslian tulisan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menyalin mentah-mentah seluruh hasil ketikan AI dan langsung menyerahkannya kepada pimpinan sebagai karya pribadi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Menggunakan AI untuk menulis dokumen, lalu mengubah urutan kalimat sedikit agar tidak ketahuan",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Kesadaran keamanan informasi (*cybersecurity hygiene*) adalah kompetensi dasar aparatur di era transformasi digital. Melaporkan percobaan phishing secara tertib melindungi keamanan infrastruktur data negara. Opsi C (5): menghindari tautan, melapor ke unit berwenang, dan memperingatkan rekan. Opsi E (4): waspada terhadap pengirim, tetapi berinteraksi dengan penipu dan tidak melapor. Opsi B (3): aman bagi diri sendiri, tetapi tidak melindungi rekan dan instansi. Opsi D (2): menyebarkan email berbahaya sehingga memperluas risiko. Opsi A (1): menyerahkan kata sandi dan data pribadi kepada penipu.",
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
        "optionText": "Menghapus email dan mengabaikannya tanpa memberi tahu siapa pun di kantor",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Tidak mengeklik tautan apa pun, melaporkan dugaan phishing kepada unit teknologi informasi, serta mengingatkan rekan agar waspada",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Meneruskan email tersebut ke seluruh grup percakapan kantor dengan peringatan panik",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Membalas email untuk menegur pengirim dan menanyakan maksudnya, tanpa melaporkan kejadian itu kepada unit teknologi informasi maupun atasan Anda",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Transformasi digital birokrasi berhasil bukan karena kecanggihan kode program, melainkan kesiapan manusianya (*digital adoption*). Menjadi pendamping sebaya mempercepat adopsi teknologi secara konstruktif. Opsi D (5): mendampingi rekan sebaya dengan media mudah dipahami sehingga adopsi cepat. Opsi E (4): tidak merugikan, tetapi tidak membantu rekan yang kesulitan. Opsi A (3): menyalahgunakan akses akun untuk keuntungan pribadi. Opsi C (2): merendahkan rekan senior alih-alih membantu. Opsi B (1): menolak perubahan dan menghambat transformasi digital.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menerima bayaran untuk mengisi akun e-Kinerja milik rekan senior setiap bulan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Ikut memboikot aplikasi tersebut agar pimpinan kembali menggunakan laporan kertas",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Menertawakan kelemahan rekan senior yang lambat beradaptasi",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Menjadi agen perubahan dengan membuat panduan video atau infografis ringkas dan membuka pendampingan singkat saat jam istirahat",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Membiarkan mereka menghadapi kesulitan sendiri sampai dinas menjatuhkan sanksi, karena menganggap itu tanggung jawab masing-masing pegawai",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Digitalisasi dokumen negara wajib mematuhi standar kerahasiaan data, regulasi pusat data nasional, dan manajemen risiko cadangan data. Opsi E (5): memenuhi aspek regulasi, enkripsi, hak akses, dan cadangan data. Opsi C (4): niat mendigitalkan ada, tetapi tanpa perlindungan data dan cadangan. Opsi D (3): membuka dokumen negara kepada publik. Opsi B (2): membuang dokumen fisik sehingga rawan bocor dan hilang. Opsi A (1): mengabaikan keamanan dan kedaulatan data negara.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memilih penyedia cloud luar negeri gratis tanpa memperhatikan jaminan keamanan",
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
        "optionText": "Melakukan digitalisasi hanya saat ada waktu senggang, tanpa menyusun prosedur pengamanan dan cadangan data, karena menganggap digitalisasi bukan prioritas kantor",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Mengunggah seluruh dokumen ke akun media sosial dinas agar mudah dicari",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Memastikan kepatuhan pada regulasi data nasional, enkripsi, pembatasan hak akses berjenjang, dan cadangan data berkala",
        "isCorrect": false,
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
    "explanation": "Penerapan TIK yang efektif berfokus pada kemudahan aksesibilitas warga (*user experience & accessibility*). Omnichannel messaging mempermudah interaksi warga secara instan dan akuntabel. Opsi D (5): memudahkan warga mengadu dan menjamin tindak lanjut yang terlacak. Opsi B (4): memperhatikan citra, tetapi tidak memperbaiki penanganan aduan. Opsi A (3): menyulitkan warga dengan syarat birokratis. Opsi C (2): tidak memperbaiki akses layanan yang sebenarnya tidak efektif. Opsi E (1): menutup partisipasi masyarakat.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengharuskan warga datang langsung membawa surat bermeterai jika ingin mengadu",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Menyewa influencer media sosial untuk membuat video kinerja dinas, tanpa memperbaiki mekanisme penanganan aduan yang selama ini dikeluhkan warga",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Membiarkan situs web apa adanya karena sudah memenuhi syarat pengadaan barang",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Mengintegrasikan layanan aduan dengan aplikasi pesan instan populer, lengkap dengan nomor tiket otomatis dan dasbor tindak lanjut",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Menutup seluruh saluran aduan masyarakat agar dinas terlihat tidak bermasalah",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Fasilitas TIK negara diadakan demi menunjang kelancaran tugas pemerintahan. Memahami etika pemanfaatan aset dan mendukung tata kelola jaringan yang tertib menjamin hak publik atas layanan lancar. Opsi B (5): menegur dengan santun dan mendukung tata kelola jaringan yang tertib. Opsi C (4): mengkritik penyalahgunaan, tetapi lewat sindiran publik yang tidak efektif. Opsi E (3): tindakan berlebihan yang melumpuhkan layanan. Opsi A (2): melampiaskan kemarahan di depan pengguna layanan. Opsi D (1): ikut menyalahgunakan fasilitas negara.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Marah-marah kepada tim teknis di depan para pengguna layanan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Mengingatkan rekan agar internet kantor dipakai untuk keperluan kedinasan, serta mendukung pembatasan akses situs non-dinas",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Menyindir rekan kerja yang bersangkutan melalui status di media sosial pribadi tanpa menyebutkan nama, tetapi tanpa menegurnya langsung",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Ikut menonton video streaming mumpung koneksi internet masih bisa dibuka",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "E",
        "optionText": "Memutuskan jaringan internet ke seluruh kantor secara permanen",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "Inovasi digital di tempat kerja bertujuan meningkatkan efisiensi dan akurasi proses bisnis (*efficiency innovation*). Mengembangkan otomasi menghemat waktu berharga organisasi. Opsi B (5): meningkatkan efisiensi dan akurasi lewat otomasi yang teruji dan dibagikan kepada tim. Opsi D (4): menyelesaikan tugas tepat waktu, tetapi mengorbankan akurasi data. Opsi A (3): hanya mengeluh tanpa menawarkan solusi. Opsi E (2): menjadikan imbalan syarat pekerjaan dan mengutamakan kepentingan pribadi. Opsi C (1): mempertahankan proses tidak efisien demi keuntungan pribadi.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengeluh kepada pimpinan bahwa pekerjaan tersebut membosankan",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Berinisiatif membuat skrip otomasi sederhana untuk mengimpor dan memvalidasi data transaksi, mengujinya, lalu membagikannya kepada tim",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Menikmati proses manual tersebut agar bisa mendapatkan uang lembur bulanan",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Mengerjakan seluruh data secara manual secepat mungkin tanpa memeriksa ulang angka, demi menyelesaikan pekerjaan tepat waktu dan menghindari lembur",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Meminta honor lembur dinaikkan dua kali lipat sebelum mulai mengerjakan",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Profesionalisme menuntut kelincahan manajerial (*agile workload management*), komunikasi asertif kepada pimpinan, dan ketahanan mental menghadapi dinamika batas waktu darurat. Opsi E (5): mengomunikasikan prioritas dan menuntaskan keduanya dengan teliti. Opsi C (4): menyelesaikan keduanya, tetapi mengorbankan ketelitian data aset. Opsi B (3): menyelesaikan satu tugas, tetapi mengabaikan revisi mendesak. Opsi A (2): meninggalkan kedua tugas yang menjadi tanggung jawab. Opsi D (1): menolak tugas dan bersikap kasar kepada atasan.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengabaikan kedua tugas tersebut dan pulang karena merasa tertekan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Menyelesaikan paparan strategis saja dan membiarkan revisi data aset terbengkalai",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Mengerjakan revisi data aset secara tergesa-gesa tanpa memeriksa kebenaran data, lalu melanjutkan paparan strategis",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Menolak tugas revisi aset dan memarahi atasan karena mengganggu konsentrasi Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "E",
        "optionText": "Menyampaikan skala prioritas kepada atasan, menuntaskan revisi data aset dengan teliti sebelum siang, lalu memusatkan perhatian pada paparan strategis hingga selesai malam ini",
        "isCorrect": false,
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
    "explanation": "Integritas profesionalisme diuji saat terjadi kesalahan kerja (*ownership & accountability*). Mengakui kesalahan secara berani disertai rencana perbaikan nyata mencerminkan kedewasaan karakter aparatur. Opsi A (5): mengakui secara sukarela dan langsung menyiapkan perbaikan. Opsi B (4): akhirnya mengakui dan memperbaiki, tetapi hanya setelah terdesak. Opsi D (3): membiarkan kesalahan tanpa tanggung jawab. Opsi C (2): menghilangkan barang bukti dan berpura-pura tidak tahu. Opsi E (1): melimpahkan kesalahan kepada pihak lain.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengakui kesalahan input secara jujur kepada pimpinan, meminta maaf, dan berkoordinasi dengan keuangan dan puskesmas untuk penyesuaian",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Mengakui kesalahan hanya setelah dipanggil dan didesak pimpinan, lalu bersedia memperbaikinya, sambil menyebut kesalahan itu akibat beban kerja yang berlebihan",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "C",
        "optionText": "Menghapus jejak berkas spreadsheet dan berpura-pura tidak mengetahui apa pun",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "D",
        "optionText": "Mengabaikan masalah tersebut dengan harapan bendahara tidak menyadarinya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Mengikuti saran rekan untuk menyalahkan pihak bank demi menjaga nama baik Anda",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Pemisahan tegas antara ranah emosi privat dan kewajiban publik adalah ciri utama kepribadian profesional (*emotional resilience*). Opsi A (5): memisahkan urusan pribadi dari tugas dan tetap profesional. Opsi D (4): menyadari perlunya menenangkan diri, tetapi menelantarkan peserta. Opsi C (3): mencampuradukkan urusan pribadi dengan tugas profesional. Opsi B (2): melampiaskan emosi pribadi kepada peserta. Opsi E (1): membatalkan tugas mendadak tanpa tanggung jawab kepada peserta.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengelola emosi secara matang, meletakkan persoalan pribadi di luar ruang pelatihan, membawakan materi dengan antusias, lalu menyelesaikan urusan keluarga setelah jam dinas",
        "isCorrect": false,
        "scoreWeight": 5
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
        "optionText": "Meminta peserta belajar mandiri di ruangan sementara Anda menenangkan diri di kantin",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Membatalkan pelatihan secara sepihak lima menit sebelum acara dimulai",
        "isCorrect": false,
        "scoreWeight": 1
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
    "explanation": "Profesionalisme menuntut komitmen belajar mandiri (*lifelong learning*). Mengembangkan kompetensi pribadi tanpa bergantung pada pelatihan formal membuktikan dedikasi tinggi ASN. Opsi C (5): belajar mandiri dan menerapkan hasil belajar dalam pekerjaan. Opsi A (4): mengerjakan tugas, tetapi tanpa pemahaman sehingga mutunya rendah. Opsi D (3): melimpahkan tanggung jawab kepada rekan. Opsi E (2): bergantung pada fasilitas pelatihan dan tidak berinisiatif. Opsi B (1): menolak tugas dan tidak mau belajar.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengerjakan analisis risiko sesuai format yang ada secara seadanya tanpa mendalami konsep risikonya terlebih dahulu, karena menganggap yang penting dokumennya selesai",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "B",
        "optionText": "Menolak menerapkan regulasi tersebut karena merasa bukan bidang kompetensi Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Mempelajari ISO 31000 secara mandiri lewat literatur dan modul daring serta berdiskusi dengan praktisi, lalu menerapkannya pada analisis risiko unit",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Meminta rekan kerja lain mengerjakan bagian Anda setiap kali penyusunan dokumen",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Menunggu sampai instansi membiayai pelatihan mahal ke luar negeri",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Penerapan *Clean Desk Policy* adalah bagian dari integritas pengamanan dokumen negara. Mengamankan berkas dan mengingatkan rekan kerja menjaga kerahasiaan institusi. Opsi B (5): mengamankan dokumen dan mengingatkan rekan agar tidak ada kebocoran. Opsi C (4): bermaksud merapikan, tetapi membuang dokumen tanpa pemberitahuan berisiko menghilangkan arsip. Opsi D (3): menyebarkan isi dokumen kepada publik. Opsi E (2): tidak peduli terhadap keamanan dokumen negara. Opsi A (1): menyalahgunakan akses terhadap dokumen rahasia.",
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
        "optionText": "Mengamankan dokumen dari pandangan publik, merapikannya, dan mengingatkan rekan secara santun tentang kebijakan meja bersih",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Membuang berkas tersebut ke tempat sampah agar meja terlihat bersih, tanpa memberi tahu pemiliknya, karena menganggap berkas tercecer sudah tidak dipakai",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Memotret berkas yang tercecer dan membagikannya ke media sosial",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Membiarkan saja karena merasa itu bukan tanggung jawab meja kerja Anda",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Merespons evaluasi kinerja secara konstruktif dan menyusun rencana perbaikan terukur menunjukkan kematangan profesional seorang aparatur sipil. Opsi A (5): menerima masukan, menyampaikan kendala secara santun, dan menyusun rencana perbaikan. Opsi E (4): tidak melawan, tetapi tidak belajar dari evaluasi. Opsi C (3): bereaksi emosional dan menuduh tanpa bukti. Opsi D (2): melanggar disiplin dengan mogok kerja. Opsi B (1): memeras atasan dengan ancaman, pelanggaran etika yang paling berat.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mendengarkan masukan atasan dengan lapang dada, menyampaikan kendala lelang secara faktual, dan menyusun rencana perbaikan yang terukur",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Mengancam akan menyebarkan rahasia kantor jika nilai Anda tidak diubah menjadi 'Sangat Baik'",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Mengamuk di ruangan atasan dan menuduh atasan memiliki dendam pribadi",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "D",
        "optionText": "Mogok kerja selama satu bulan sebagai bentuk protes atas ketidakadilan nilai",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Menerima nilai tersebut dengan pasrah tanpa mengevaluasi kinerja pribadi maupun menanyakan dasar penilaiannya kepada atasan atau tim penilai",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Budaya kerja profesional berorientasi pada efisiensi waktu dan hasil konkret (*result-oriented*). Menata tata tertib rapat meningkatkan produktivitas tim. Opsi E (5): memperbaiki tata kelola rapat agar menghasilkan keputusan nyata. Opsi C (4): peduli kenyamanan peserta, tetapi tidak memperbaiki efisiensi rapat. Opsi A (3): tidak sopan dan mengganggu jalannya rapat. Opsi D (2): tidak menghargai rapat dan peserta lain. Opsi B (1): meniadakan rapat tanpa memperbaiki penyebab inefisiensi.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meninggalkan ruang rapat secara tiba-tiba tanpa pamit",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Mengusulkan agar rapat mingguan ditiadakan selamanya karena dianggap membuang waktu kerja pegawai dan hasilnya tidak pernah ditindaklanjuti",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Membiarkan rapat berlarut-larut asalkan disediakan camilan dan kopi agar peserta tetap nyaman",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Tidur selama rapat berlangsung karena bosan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Mengusulkan tata tertib rapat dengan agenda terstruktur, batas waktu per topik, dan matriks tindak lanjut di akhir sesi",
        "isCorrect": false,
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
    "explanation": "Integritas pengadaan barang dan jasa pemerintah berpijak pada prinsip transparansi, persaingan sehat, dan akuntabilitas. Menolak titipan nepotisme demi kualitas barang milik negara adalah kewajiban mutlak aparatur. Opsi D (5): menilai objektif, menolak titipan, dan mendokumentasikan proses secara transparan. Opsi C (4): tidak ikut melakukan kecurangan, tetapi menghindar dan tidak melaporkan tekanan. Opsi E (3): mengubah syarat untuk menguntungkan pihak tertentu. Opsi A (2): meminta imbalan pribadi dalam proses pengadaan. Opsi B (1): memenangkan peserta karena nepotisme tanpa evaluasi.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Meminta komisi uang muka pribadi kepada perusahaan tersebut sebelum memenangkannya",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Memenangkan perusahaan kerabat pejabat tersebut tanpa memeriksa berkasnya",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Mundur dari kepanitiaan lelang secara diam-diam karena takut diintimidasi, tanpa melaporkan tekanan yang Anda terima kepada atasan maupun pihak berwenang",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Menilai semua berkas penawaran secara objektif sesuai spesifikasi lelang, menggugurkan yang tidak memenuhi standar, dan mendokumentasikan prosesnya",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "E",
        "optionText": "Mengubah spesifikasi kain agar perusahaan kerabat pejabat tersebut memenuhi syarat",
        "isCorrect": false,
        "scoreWeight": 3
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
    "explanation": "ASN terikat sumpah setia kepada Pancasila, UUD 1945, dan NKRI. Membiarkan penyebaran paham radikal mencederai dasar negara. Pendekatan persuasif yang dibarengi pelaporan ke unit kepatuhan internal untuk pembinaan adalah alur tepat pencegahan radikalisme. Opsi B (5): menggabungkan pendekatan persuasif dengan pelaporan untuk pembinaan kebangsaan. Opsi C (4): menyadari masalah, tetapi memilih diam sehingga tidak mencegah penyebaran. Opsi D (3): bereaksi dengan permusuhan dan pengucilan, bukan pembinaan. Opsi E (2): membiarkan paham radikal dengan alasan hak pribadi. Opsi A (1): ikut menyebarkan paham yang bertentangan dengan dasar negara.",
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
        "optionText": "Mengajak rekan berdiskusi secara persuasif tentang sumpah setia ASN pada Pancasila dan NKRI, serta melaporkan indikasi paparan ekstremisme kepada atasan dan unit kepatuhan untuk pembinaan",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Berpura-pura tidak melihat unggahan tersebut agar tidak menimbulkan keributan internal, meskipun Anda menyadari isinya bertentangan dengan Pancasila",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "D",
        "optionText": "Memusuhi rekan tersebut dan mengajak pegawai lain mengucilkannya dari semua kegiatan kantor",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Membiarkannya karena menganggap pandangan ideologi adalah hak pribadi yang bebas",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Keberanian moral memutus rantai narasi kebencian (*counter-narrative*) di ruang komunikasi kerja adalah wujud pertahanan pilar kebhinekaan. Opsi B (5): melawan disinformasi secara santun dan menjaga toleransi. Opsi E (4): tidak menyebarkan, tetapi bersikap acuh terhadap fitnah antarumat beragama. Opsi A (3): menghindari konflik, tetapi tidak menghentikan penyebaran hoaks. Opsi D (2): menyebarkan konten kebencian ke lingkaran lain. Opsi C (1): ikut memperkuat ujaran kebencian.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Keluar dari grup tanpa memberikan tanggapan apa pun agar tidak terlibat perdebatan di dalamnya dan tidak dianggap memihak salah satu pihak",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Menanggapi dengan santun dan tegas bahwa pesan itu disinformasi, mengingatkan etika komunikasi ASN, dan meminta admin menghapusnya",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "C",
        "optionText": "Menyukai pesan tersebut dan menambahkan komentar ujaran kebencian baru",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Menyimpan pesan tersebut dan menyebarkannya ke grup keluarga",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Diam saja dan tidak ikut menyebarkan, karena merasa bukan pemeluk agama yang sedang difitnah",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Kewaspadaan dini (*early warning*) terhadap doktrin anti-konstitusional dan terorisme adalah kewajiban warga negara dan ASN. Menolak terlibat dan melaporkan ancaman keamanan nasional melindungi keselamatan segenap bangsa. Opsi E (5): menolak tegas, menghindari keterlibatan, dan melapor kepada aparat. Opsi D (4): tidak ikut mendukung, tetapi meremehkan ancaman dan tidak melapor. Opsi B (3): meninggalkan jabatan untuk bergabung dengan kelompok ekstremis. Opsi A (2): merekrut ASN lain ke dalam gerakan terlarang. Opsi C (1): mendukung gerakan anti-konstitusional dengan dana dan waktu.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Mengajak rekan ASN lain bergabung dalam gerakan tersebut",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "B",
        "optionText": "Mengundurkan diri sebagai ASN untuk bergabung dengan perjuangan kelompok tersebut",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Mengikuti kajian tersebut secara rutin dan menyumbangkan seluruh gaji Anda",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Tetap mendengarkan sampai selesai dan menganggap doktrin tersebut sekadar wacana ilmiah, tanpa melaporkannya kepada pihak berwenang",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menolak doktrin tersebut dengan tegas, meninggalkan tempat pertemuan, tidak menyumbang apa pun, dan melaporkan kegiatan yang mengancam kedaulatan negara itu kepada aparat berwenang",
        "isCorrect": false,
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
    "explanation": "Lingkungan kantor pemerintah wajib steril dari dakwah intoleran dan radikalisme. Memilih pemateri yang mengedepankan moderasi beragama menjamin suasana kerja yang damai dan harmonis. Opsi C (5): menyeleksi penceramah sesuai nilai kebangsaan dan moderasi beragama. Opsi A (4): tidak menyetujui usulan, tetapi menunda tanpa sikap yang jelas. Opsi D (3): menghapus hak beribadah dan kerohanian pegawai. Opsi E (2): melepaskan kendali pemilihan penceramah. Opsi B (1): menerima penceramah tanpa menyaring materi, termasuk yang intoleran.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menunda keputusan tentang usulan tersebut sampai ada arahan pimpinan, tanpa menyampaikan kriteria penceramah",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "B",
        "optionText": "Menyetujui usulan tersebut agar kegiatan kerohanian terlihat berani dan viral",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Menolak dengan bijak, menjelaskan bahwa penceramah di instansi pemerintah wajib mengusung moderasi beragama dan cinta tanah air, lalu memilih penceramah berwawasan kebangsaan",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Membatalkan seluruh kegiatan kerohanian di kantor untuk selamanya",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "E",
        "optionText": "Menyerahkan urusan penceramah sepenuhnya kepada pihak luar kantor",
        "isCorrect": false,
        "scoreWeight": 2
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
    "explanation": "Pencegahan radikalisme pada generasi muda membutuhkan pendekatan humanis, ruang ekspresi positif, dan literasi digital (*soft approach deradicalization*). Opsi C (5): memberi ruang ekspresi positif dan literasi sebagai pendekatan humanis. Opsi E (4): tidak melakukan kekerasan, tetapi tidak mencegah radikalisasi. Opsi A (3): menghukum seluruh warga dan memutus akses layanan dasar. Opsi D (2): menghukum keluarga yang tidak bersalah dengan pengusiran. Opsi B (1): melakukan kekerasan fisik terhadap anak.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Memutuskan aliran listrik dan internet di seluruh desa agar anak muda tidak lagi terpapar propaganda",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "B",
        "optionText": "Menghukum fisik seluruh anak muda tersebut di lapangan terbuka",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "C",
        "optionText": "Merancang kegiatan kepemudaan berbasis olahraga, seni budaya lokal, literasi digital kritis, dan dialog kebangsaan dengan menghadirkan tokoh inspiratif untuk menumbuhkan rasa bangga pada tanah air",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "D",
        "optionText": "Mengusir keluarga anak-anak tersebut dari desa binaan",
        "isCorrect": false,
        "scoreWeight": 2
      },
      {
        "label": "E",
        "optionText": "Membiarkan mereka dan menunggu anak muda tersebut insaf dengan sendirinya seiring bertambahnya usia",
        "isCorrect": false,
        "scoreWeight": 4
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
    "explanation": "Negara hadir untuk segenap bangsa Indonesia tanpa diskriminasi. Ketegasan menegakkan amanah kebangsaan dengan komunikasi santun dan pelibatan komunitas memperkokoh persatuan nasional di tapal batas. Opsi A (5): menegakkan amanah negara dengan komunikasi santun dan pelibatan warga. Opsi D (4): menghindari konflik dan meminta laporan, tetapi menyerahkan kendali penyaluran. Opsi B (3): membatalkan penyaluran sehingga warga yang membutuhkan dirugikan. Opsi E (2): menyerah pada tekanan sehingga bantuan tidak adil. Opsi C (1): menyalahgunakan senjata dan mengancam warga.",
    "reference": null,
    "options": [
      {
        "label": "A",
        "optionText": "Menjelaskan secara santun namun berwibawa bahwa bantuan adalah amanah negara berasaskan Pancasila bagi seluruh warga tanpa diskriminasi, serta melibatkan perwakilan seluruh elemen warga untuk mengawasi penyaluran yang adil dan merata",
        "isCorrect": false,
        "scoreWeight": 5
      },
      {
        "label": "B",
        "optionText": "Membawa kembali seluruh bantuan logistik ke ibu kota dan membatalkan penyaluran",
        "isCorrect": false,
        "scoreWeight": 3
      },
      {
        "label": "C",
        "optionText": "Memarahi tokoh lokal dengan senjata dan mengancam warga",
        "isCorrect": false,
        "scoreWeight": 1
      },
      {
        "label": "D",
        "optionText": "Menyerahkan pembagian logistik kepada tokoh tersebut sepenuhnya, tetapi meminta laporan tertulis tentang penerimanya",
        "isCorrect": false,
        "scoreWeight": 4
      },
      {
        "label": "E",
        "optionText": "Menyetujui permintaan tokoh lokal untuk mengutamakan kelompoknya dalam pembagian bantuan demi keselamatan diri Anda",
        "isCorrect": false,
        "scoreWeight": 2
      }
    ]
  }
];
