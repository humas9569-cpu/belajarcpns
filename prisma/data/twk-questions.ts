export interface SeedQuestion {
  category: "TWK" | "TIU" | "TKP";
  topic: string;
  difficulty: "MUDAH" | "SEDANG" | "SULIT";
  questionText: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  explanation: string;
  reference: string | null;
  options: {
    label: string;
    optionText: string;
    isCorrect?: boolean;
    scoreWeight?: number;
  }[];
}

export const twkQuestions: SeedQuestion[] = [
  {
    "category": "TWK",
    "topic": "Nasionalisme Ekonomi & Ketahanan Pasar Lokal",
    "difficulty": "SULIT",
    "questionText": "Maraknya platform lokapasar lintas batas (*cross-border e-commerce*) belakangan ini menyebabkan produk manufaktur impor murah membanjiri pasar domestik, sehingga mengancam kelangsungan hidup ribuan pelaku UMKM lokal. Sebagai seorang aparatur sipil negara di bidang kebijakan perdagangan, tindakan yang paling mencerminkan implementasi rasa nasionalisme yang tepat adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme modern tidak diwujudkan lewat proteksionisme buta yang anti-kemajuan (pilihan A) ataupun paksaan berlebihan (pilihan B), melainkan melalui perlindungan kedaulatan ekonomi yang berkeadilan dan solutif. Pilihan C menyeimbangkan pembinaan daya saing produsen dalam negeri (lewat SNI) dengan instrumen hukum yang adil untuk melindungi industri nasional dari praktik persaingan curang (*predatory pricing*).",
    "reference": "Silabus Resmi TWK BKN — Materi Nasionalisme Ekonomi & Ketahanan Pasar Lokal.",
    "options": [
      {
        "label": "A",
        "optionText": "Memblokir total seluruh platform perdagangan daring asing demi melindungi industri kecil dalam negeri tanpa kompromi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mewajibkan seluruh pegawai pemerintah hanya mengonsumsi produk UMKM dan memberikan sanksi bagi masyarakat yang membeli produk impor.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Merumuskan kebijakan standardisasi mutu produk lokal (SNI) yang mudah diakses serta memperketat regulasi bea masuk produk impor berharga di bawah ambang wajar (*predatory pricing*).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengimbau masyarakat melalui kampanye media sosial agar berhenti membeli barang impor sembari membiarkan mekanisme pasar berjalan bebas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengurangi pungutan pajak bagi industri ritel besar asing agar mereka bersedia menampung produk kerajinan lokal di gerainya.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Solidaritas Kebangsaan & Penanggulangan Bencana",
    "difficulty": "SEDANG",
    "questionText": "Ketika suatu daerah di pelosok tanah air tertimpa bencana alam berskala besar yang melumpuhkan sendi ekonomi dan sosial, sekelompok relawan dari berbagai latar belakang suku, agama, dan provinsi lain segera turun memberikan bantuan logistik, trauma healing, serta rekonstruksi infrastruktur darurat. Fenomena aksi kemanusiaan tersebut mencerminkan wujud nasionalisme karena...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme Indonesia berpijak pada kesadaran kesatuan nasib (*common destiny*) dan solidaritas kemanusiaan lintas identitas kedaerahan. Pilihan B secara tepat menangkap esensi persatuan dan senasib sepenanggungan yang mengikat seluruh tumpah darah Indonesia.",
    "reference": "Silabus Resmi TWK BKN — Materi Solidaritas Kebangsaan & Penanggulangan Bencana.",
    "options": [
      {
        "label": "A",
        "optionText": "Membuktikan bahwa pemerintah daerah setempat tidak memiliki kesiapan dalam menangani kedaruratan bencana.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menunjukkan bahwa ikatan persaudaraan sebangsa dan setanah air melampaui sekat geografis dan sentimen kedaerahan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjadi ajang bagi organisasi kemasyarakatan untuk menaikkan reputasi dan citra publik di media nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Merupakan kewajiban administratif yang diatur dalam undang-undang penanggulangan bencana nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Bertujuan untuk mencegah potensi terjadinya perpecahan politik pasca bencana alam.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Diplomasi Kebudayaan & Prestasi Internasional",
    "difficulty": "SEDANG",
    "questionText": "Seorang sineas muda Indonesia memproduksi film dokumenter berbasis kearifan lokal masyarakat adat yang berhasil memenangkan penghargaan bergengsi di festival film internasional. Dalam pidato penerimaan penghargaannya, ia dengan bangga mengenakan kain tenun tradisional dan menyuarakan pesan perdamaian dunia. Sikap sineas tersebut mencerminkan nasionalisme positif karena...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme Indonesia adalah nasionalisme humanis (sesuai Sila ke-2 dan ajaran Bung Karno: *\"Internasionalisme tidak dapat hidup subur kalau tidak berakar di dalam buminya nasionalisme\"*). Mengangkat martabat bangsa di kancah global dengan tetap menghormati bangsa lain mencerminkan nasionalisme terbuka, bukan chauvinisme (pilihan B).",
    "reference": "Silabus Resmi TWK BKN — Materi Diplomasi Kebudayaan & Prestasi Internasional.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengutamakan budaya daerah di atas budaya nasional demi menarik perhatian juri internasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menunjukkan keunggulan mutlak kebudayaan Indonesia dibandingkan kebudayaan bangsa-bangsa lain di dunia.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memperkenalkan identitas dan martabat bangsa ke ranah global secara bermartabat tanpa merendahkan kebudayaan lain.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mencari keuntungan komersial sebesar-besarnya bagi industri kreatif dalam negeri dari investor asing.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Berusaha menandingi pengaruh kebudayaan barat yang mendominasi industri hiburan dunia.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Penolakan Primordialisme di Lingkungan Kerja",
    "difficulty": "SEDANG",
    "questionText": "Dalam proses seleksi internal promosi jabatan di sebuah kementerian, salah satu anggota tim penilai menyarankan agar kandidat yang dipilih berasal dari satu daerah asal dengan pimpinan kementerian demi mempermudah komunikasi dan koordinasi budaya kerja. Sikap Anda sebagai anggota tim penilai lain yang berjiwa nasionalis adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme aparatur menolak sistem patronase dan primordialisme sempit. Penerapan sistem merit (berdasarkan kualifikasi, kompetensi, dan kinerja yang objektif) menjamin keadilan sosial dan keutuhan institusi negara dari sekat-sekat kedaerahan.",
    "reference": "Silabus Resmi TWK BKN — Materi Penolakan Primordialisme di Lingkungan Kerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui usulan tersebut selama kandidat memiliki kompetensi minimal yang memenuhi syarat kelulusan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menolak tegas usulan tersebut dan menegaskan bahwa promosi jabatan ASN harus berbasis meritokrasi (kualifikasi, kompetensi, dan kinerja) tanpa diskriminasi primordial.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Membiarkan usulan tersebut diputuskan oleh pimpinan tertinggi agar tidak memicu gesekan di antara sesama penilai.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengusulkan agar jabatan dibagi secara bergilir berdasarkan perwakilan suku dan daerah yang ada di kantor.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Melaporkan anggota penilai tersebut langsung ke pihak kepolisian atas tuduhan tindak pidana diskriminasi rasial.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Sejarah Perjuangan Bangsa (Diplomasi Kedaulatan)",
    "difficulty": "SULIT",
    "questionText": "Perjuangan bangsa Indonesia mempertahankan kemerdekaan pada rentang tahun 1945–1949 tidak hanya dilakukan melalui kontak senjata di medan pertempuran, melainkan juga melalui meja diplomasi, salah satunya Konferensi Meja Bundar (KMB) tahun 1949. Nilai nasionalisme mendasar yang dapat dipetik dari strategi kombinasi perjuangan fisik dan diplomasi para pendiri bangsa tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Para pendiri bangsa menunjukkan nasionalisme yang matang: keteguhan prinsip kedaulatan (*diplomasi dan senjata*) dijalankan secara terpadu. Jalur diplomasi mencerminkan kecerdasan rasional, negosiasi yang luwes, dan pengakuan dunia internasional, sementara pertempuran fisik membuktikan bahwa rakyat pantang menyerah.",
    "reference": "Silabus Resmi TWK BKN — Materi Sejarah Perjuangan Bangsa (Diplomasi Kedaulatan).",
    "options": [
      {
        "label": "A",
        "optionText": "Perjuangan fisik harus selalu didahulukan daripada jalur perundingan damai dalam menjaga kedaulatan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kemerdekaan suatu bangsa dapat diraih dengan menggantungkan nasib sepenuhnya pada mediasi pihak internasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Fleksibilitas taktik dan kecerdasan rasional para pemimpin demi mencapai tujuan kedaulatan bangsa seutuhnya.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kekuatan militer merupakan satu-satunya faktor penentu pengakuan kedaulatan de jure dari negara penjajah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pengorbanan wilayah kedaulatan dapat dibenarkan demi percepatan perdamaian dengan kekuatan kolonial.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Patriotisme Kritis vs Disintegrasi",
    "difficulty": "SEDANG",
    "questionText": "Di ruang digital, sering muncul perdebatan sengit mengenai kebijakan fiskal negara. Sekelompok warganet melontarkan kritik berbasis data terhadap transparansi anggaran, sementara kelompok lain mengajak masyarakat untuk memboikot pembayaran pajak secara massal sebagai bentuk protes. Perbedaan hakiki kedua sikap tersebut dalam perspektif nasionalisme adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nasionalisme tidak sama dengan kepatuhan buta (*blind loyalty*). Warga negara yang kritis terhadap transparansi negara berbasis data sedang menjalankan fungsi kontrol konstruktif (patriotisme korektif). Sebaliknya, ajakan memboikot kewajiban dasar negara (seperti pajak) merongrong kelangsungan penyelenggaraan negara dan pelayanan publik.",
    "reference": "Silabus Resmi TWK BKN — Materi Patriotisme Kritis vs Disintegrasi.",
    "options": [
      {
        "label": "A",
        "optionText": "Kedua kelompok sama-sama melanggar etika berbangsa karena menentang ketetapan resmi pemerintah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kritik berbasis data adalah wujud patriotisme korektif demi kebaikan bangsa, sedangkan ajakan boikot pajak mengancam ketahanan dan kesinambungan negara.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Ajakan boikot pajak adalah ekspresi nasionalisme murni karena langsung membela kepentingan ekonomi rakyat kecil.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kritik di media sosial tidak memiliki nilai nasionalisme karena tidak disampaikan langsung melalui audiensi tatap muka di parlemen.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Keduanya merupakan hak asasi mutlak yang tidak dapat dinilai dari sudut pandang kesetiaan terhadap negara.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Benturan Kepentingan (*Conflict of Interest*)",
    "difficulty": "SEDANG",
    "questionText": "Budi adalah seorang pejabat pembuat komitmen (PPK) di sebuah dinas pekerjaan umum. Dalam sebuah tender terbuka pengadaan material jalan, perusahaan milik kakak kandungnya ikut serta mendaftar dengan harga penawaran yang secara administratif sangat kompetitif. Tindakan berintegritas yang wajib diambil oleh Budi adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Standar integritas ASN mewajibkan deklarasi dini atas setiap potensi benturan kepentingan (*conflict of interest*). Menghindari proses pengambilan keputusan (*recusal*) adalah langkah hukum dan etis yang benar untuk menjaga objektivitas dan legitimasi proses pengadaan barang/jasa pemerintah.",
    "reference": "Silabus Resmi TWK BKN — Materi Benturan Kepentingan (*Conflict of Interest*).",
    "options": [
      {
        "label": "A",
        "optionText": "Memenangkan perusahaan kakaknya secara diam-diam karena harganya memang paling menguntungkan keuangan negara.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menggugurkan perusahaan kakaknya sejak awal tanpa melakukan evaluasi berkas agar tidak dicurigai rekan kerja.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mendeklarasikan potensi benturan kepentingan kepada atasan dan komite lelang, lalu mengundurkan diri dari proses evaluasi lelang tersebut.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta kakaknya mengganti nama perusahaannya dengan nama orang lain agar tidak teridentifikasi hubungan keluarga.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tetap memproses lelang secara profesional tanpa perlu memberitahukan hubungan kekerabatan kepada siapapun.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Gratifikasi Terselubung",
    "difficulty": "SEDANG",
    "questionText": "Menjelang Hari Raya Idul Fitri, seorang kepala seksi perizinan menerima kiriman parcel mewah berisi barang elektronik dan kue bernilai jutaan rupiah di rumah pribadinya dari salah satu pengusaha yang izin usahanya telah terbit dua bulan lalu. Pengusaha tersebut menuliskan pesan bahwa hadiah tersebut murni tali silaturahmi tanpa maksud apa pun. Sikap berintegritas pejabat tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan UU No. 20 Tahun 2001 Jo. UU No. 31/1999 tentang Tindak Pidana Korupsi, penerimaan hadiah yang berhubungan dengan jabatan dan berlawanan dengan kewajiban dianggap gratifikasi. Pejabat wajib menolak atau segera melaporkannya ke UPG/KPK paling lambat 30 hari kerja sejak tanggal penerimaan.",
    "reference": "Silabus Resmi TWK BKN — Materi Gratifikasi Terselubung.",
    "options": [
      {
        "label": "A",
        "optionText": "Menerima parcel tersebut dan membagikannya kepada tetangga kurang mampu agar bermanfaat bagi sosial.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menerima kiriman tersebut karena izin pengusaha sudah terbit lama sehingga tidak mempengaruhi keputusan dinas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menolak atau melaporkan penerimaan tersebut kepada Unit Pengendalian Gratifikasi (UPG) KPK dalam batas waktu yang ditentukan regulasi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta pengusaha mengganti parcel tersebut dengan uang tunai untuk disumbangkan ke panti asuhan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyimpan parcel tersebut di kantor dan tidak membawanya pulang ke rumah.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Sistem Pelaporan Pelanggaran (*Whistleblowing*)",
    "difficulty": "SULIT",
    "questionText": "Rina, seorang staf akuntansi pemula di instansi pemerintah, menemukan indikasi manipulasi kuitansi fiktif dalam laporan pertanggungjawaban kegiatan dinas yang dilakukan oleh bendahara senior yang sangat disegani di kantornya. Jika Rina melapor secara terbuka, ia diancam akan dikucilkan oleh rekan sekerjanya. Langkah paling berintegritas yang sebaiknya Rina tempuh adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Melaporkan penyimpangan melalui kanal resmi WBS (Whistleblowing System) menjamin perlindungan identitas pelapor sekaligus memastikan bukti ditindaklanjuti oleh aparat pengawas internal pemerintah (APIP) secara objektif tanpa merusak tata kelola hukum (bukan membocorkan ke publik liar/pilihan B).",
    "reference": "Silabus Resmi TWK BKN — Materi Sistem Pelaporan Pelanggaran (*Whistleblowing*).",
    "options": [
      {
        "label": "A",
        "optionText": "Memilih diam dan mengabaikan temuan tersebut demi menjaga keharmonisan dan masa depan kariernya di kantor.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyebarkan dokumen dugaan korupsi tersebut ke grup WhatsApp masyarakat umum tanpa identitas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Melaporkan bukti temuan tersebut secara rahasia dan objektif melalui kanal *Whistleblowing System* (WBS) resmi inspektorat internal.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Membicarakan temuan tersebut secara langsung dengan bendahara senior agar uangnya dikembalikan secara diam-diam.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memalsukan tanda tangannya sendiri pada berkas berikutnya agar tidak terlibat dalam skema manipulasi tersebut.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Akuntabilitas Fasilitas dan Waktu Kerja",
    "difficulty": "MUDAH",
    "questionText": "Seorang aparatur sipil negara menggunakan mobil operasional dinas plat merah beserta fasilitas bahan bakar dinas untuk berlibur bersama keluarga ke luar kota pada akhir pekan dengan alasan merawat mobil agar mesinnya tetap prima. Perilaku tersebut mencerminkan pelanggaran integritas karena...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Integritas menuntut pemisahan tegas antara urusan pribadi dan kedinasan. Aset operasional dinas diadakan semata-mata untuk menunjang tugas negara bagi kepentingan publik, sehingga penggunaannya untuk rekreasi pribadi melanggar prinsip akuntabilitas barang milik negara (BMN).",
    "reference": "Silabus Resmi TWK BKN — Materi Akuntabilitas Fasilitas dan Waktu Kerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Mobil dinas hanya boleh dikendarai oleh sopir khusus yang ditunjuk instansi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Terjadi penyalahgunaan aset negara yang dibiayai APBN/APBD untuk kepentingan utilitas pribadi non-kedinasan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menimbulkan kecemburuan sosial di antara para tetangga yang tidak memiliki kendaraan dinas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berisiko mempercepat depresiasi nilai jual aset pemerintah daerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Perjalanan ke luar kota pada akhir pekan memerlukan izin cuti tahunan dari Menteri Pendayagunaan Aparatur Negara.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kejujuran Data dalam Laporan Kinerja",
    "difficulty": "SEDANG",
    "questionText": "Sebuah divisi kerja belum mencapai target capaian kinerja program pengentasan kemiskinan pada akhir triwulan IV. Kepala divisi meminta timnya untuk menggelembungkan data penerima manfaat program dengan memasukkan data tahun sebelumnya agar penyerapan anggaran dinilai berhasil dan mendapatkan predikat unit kerja prima. Tindakan yang mencerminkan integritas dari anggota tim adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Loyalitas ASN bukanlah kepatuhan buta kepada atasan yang melanggar hukum, melainkan loyalitas kepada konstitusi dan integritas profesi. Menyajikan data faktual yang akurat adalah fondasi akuntabilitas publik, sehingga rekomendasi perbaikan dapat dirumuskan secara valid.",
    "reference": "Silabus Resmi TWK BKN — Materi Kejujuran Data dalam Laporan Kinerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Menolak permintaan manipulasi data tersebut dan menyajikan data riil apa adanya disertai evaluasi kendala di lapangan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menuruti instruksi pimpinan karena loyalitas hierarki adalah asas utama dalam tata kelola birokrasi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menambah angka target secara moderat agar selisihnya tidak terlalu mencolok saat diaudit.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta bagian logistik lain yang menyusun laporan agar dirinya bebas dari tanggung jawab hukum.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengajukan cuti kerja agar tidak perlu menandatangani dokumen pertanggungjawaban akhir tahun.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Komitmen Antisuap dalam Pelayanan Publik",
    "difficulty": "MUDAH",
    "questionText": "Seorang warga mendatangi loket pelayanan publik dan menyelipkan sejumlah uang di dalam map berkas permohonannya seraya meminta agar berkasnya diproses dalam waktu satu jam, padahal SOP resmi menetapkan waktu penyelesaian 3 hari kerja. Respon petugas pelayanan yang paling berintegritas adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Integritas dalam pelayanan publik tercermin dari ketegasan menolak pungli/suap dengan tetap menjunjung tinggi etika kesopanan, profesionalisme, dan kepatuhan mutlak pada Standard Operating Procedure (SOP).",
    "reference": "Silabus Resmi TWK BKN — Materi Komitmen Antisuap dalam Pelayanan Publik.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengambil uang tersebut dan menyimpannya di kas sosial kantor, lalu memproses berkas sesuai antrean normal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mengembalikan uang tersebut dengan sopan, menegaskan bahwa pelayanan tidak dipungut biaya selain tarif resmi, dan memproses dokumen sesuai SOP.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memarahi warga tersebut di depan umum agar menjadi pelajaran bagi pemohon pelayanan lainnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mempercepat proses permohonan tersebut selama tidak ada masyarakat lain yang sedang mengantre di loket.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menolak memproses permohonan warga tersebut selamanya karena telah mencoba melakukan penyuapan.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nilai Dasar: Kesadaran Berbangsa dan Bernegara",
    "difficulty": "SEDANG",
    "questionText": "Bela negara tidak semata-mata dimaknai sebagai perjuangan memanggul senjata dalam peperangan konvensional. Di era pembangunan kontemporer, seorang pengusaha muda yang taat membayar pajak perusahaan tepat waktu, mendaftarkan seluruh pekerjanya ke dalam jaminan sosial ketenagakerjaan, dan mematuhi analisis dampak lingkungan (AMDAL) sejatinya sedang mengamalkan nilai bela negara, yaitu...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Salah satu indikator nilai dasar \"Kesadaran Berbangsa dan Bernegara\" adalah disiplin menaati hukum dan peraturan perundang-undangan yang berlaku, menghormati hak-hak tenaga kerja, serta berkontribusi aktif dalam sistem fiskal pembangunan nasional.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Kesadaran Berbangsa dan Bernegara.",
    "options": [
      {
        "label": "A",
        "optionText": "Cinta tanah air melalui pelestarian flora dan fauna endemik.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kesadaran berbangsa dan bernegara melalui ketaatan terhadap norma hukum dan kontribusi nyata pada pembangunan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Rela berkorban untuk kepentingan pribadi di atas kepentingan kelompok usaha.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kemampuan awal bela negara secara psikis dalam menghadapi ancaman militer.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengamalkan nilai Pancasila khususnya penolakan terhadap kepemilikan modal asing.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nilai Dasar: Cinta Tanah Air & Kedaulatan Sumber Daya",
    "difficulty": "SEDANG",
    "questionText": "Aktivitas penangkapan ikan secara ilegal, tidak dilaporkan, dan tidak diatur (*Illegal, Unreported, and Unregulated Fishing*) oleh kapal-kapal asing di perairan Laut Natuna Utara mengancam kedaulatan dan ekosistem laut Indonesia. Upaya bela negara yang paling tepat dilakukan oleh masyarakat nelayan lokal di garda terdepan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nelayan lokal merupakan komponen pendukung pertahanan semesta (Sishankamrata). Memberikan informasi intelijen maritim yang valid kepada penegak hukum resmi negara (Bakamla/TNI AL) mencerminkan wujud cinta tanah air dan bela negara yang terkoordinasi dan berlandaskan hukum.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Cinta Tanah Air & Kedaulatan Sumber Daya.",
    "options": [
      {
        "label": "A",
        "optionText": "Melakukan konfrontasi fisik bersenjata secara langsung dengan kapal asing tersebut di tengah laut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Berhenti melaut dan menyerahkan pengawasan sepenuhnya kepada pasukan penjaga pantai asing.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjadi mata dan telinga pertahanan maritim dengan melaporkan koordinat pergerakan kapal asing kepada otoritas keamanan laut (Bakamla/TNI AL).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menjalin kesepakatan bagi hasil dengan nelayan asing agar perahu tradisional nelayan lokal tidak diganggu.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menenggelamkan kapal asing tersebut dengan alat peledak rakitan secara mandiri.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nilai Dasar: Rela Berkorban untuk Bangsa dan Negara",
    "difficulty": "SEDANG",
    "questionText": "Seorang dokter spesialis memutuskan untuk meninggalkan praktik medisnya yang berpenghasilan tinggi di kota metropolitan demi mengabdi di puskesmas pedalaman daerah Tertinggal, Terdepan, dan Terluar (3T) yang minim fasilitas demi menurunkan angka kematian ibu dan anak. Sikap dokter tersebut merupakan wujud nyata nilai bela negara...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Rela berkorban untuk bangsa dan negara diwujudkan dengan kesediaan menyumbangkan tenaga, pikiran, dan kenyamanan pribadi demi kemaslahatan masyarakat dan penguatan ketahanan kesehatan di wilayah batas tanah air.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Rela Berkorban untuk Bangsa dan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Kemampuan awal bela negara secara fisik dan jasmani.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Rela berkorban untuk bangsa dan negara dengan mendahulukan kepentingan kemanusiaan publik daripada keuntungan pribadi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjaga kedaulatan ideologi dari ancaman separatisme daerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menjalankan kewajiban militer cadangan pertahanan negara.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Melaksanakan amanat kerja sama internasional di bidang sanitasi global.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nilai Dasar: Setia pada Pancasila sebagai Ideologi Negara",
    "difficulty": "SULIT",
    "questionText": "Di tengah pesatnya penetrasi ideologi transnasional yang mengusung narasi eksklusivisme dan penolakan terhadap konsensus kebangsaan, seorang pendidik di sekolah negeri konsisten mengajarkan nilai-nilai moderasi beragama, musyawarah, dan keadilan sosial dalam setiap mata pelajarannya. Tindakan pendidik tersebut mencerminkan dimensi bela negara...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Ancaman terhadap keutuhan negara tidak hanya berupa ancaman fisik, melainkan ancaman nir-militer berupa perang proksi (*proxy war*) dan infiltrasi ideologi radikal transnasional. Menanamkan moderasi dan kesetiaan pada Pancasila merupakan benteng pertahanan ideologi negara.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Setia pada Pancasila sebagai Ideologi Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Penguatan daya tahan ideologis bangsa berlandaskan Pancasila dari ancaman disintegrasi pemikiran.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kesiapsiagaan menghadapi ancaman agresi militer bersenjata dari negara tetangga.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Pelaksanaan fungsi intelijen strategis di lingkungan institusi pendidikan formal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Pembentukan kader milisi cadangan bela negara di kalangan peserta didik.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pengutamaan doktrin primordial demi memperkuat pertahanan identitas lokal.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Nilai Dasar: Kemampuan Awal Bela Negara (Keamanan Siber)",
    "difficulty": "SULIT",
    "questionText": "Seorang pakar teknologi informasi yang bekerja sebagai pengelola pusat data kementerian mendeteksi adanya upaya peretasan masif dari sindikat internasional yang berpotensi melumpuhkan sistem identitas kependudukan digital nasional. Ia bekerja tanpa henti selama 48 jam mengamankan enkripsi data dan menutup celah kerentanan server. Perilaku ini mencerminkan kemampuan awal bela negara berupa...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "\"Kemampuan Awal Bela Negara\" mencakup kesiapan psikis dan fisik, kecerdasan intelektual, serta keterampilan profesional yang didedikasikan untuk menangkal ancaman non-militer (dalam kasus ini ancaman siber/cyber warfare terhadap kedaulatan data nasional).",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Kemampuan Awal Bela Negara (Keamanan Siber).",
    "options": [
      {
        "label": "A",
        "optionText": "Keahlian intelijen militer lapangan bersenjata modern.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kompetensi profesional, integritas etis, dan ketahanan psikis dalam melindungi kedaulatan ruang siber negara.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kemampuan fisik angkat senjata untuk mobilisasi komponen cadangan darat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kepatuhan administratif terhadap instruksi serikat pekerja teknologi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Perlindungan terhadap kepentingan ekonomi perusahaan swasta penyedia server.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ancaman Hibrida (*Hybrid Threat*) & Literasi Digital",
    "difficulty": "SEDANG",
    "questionText": "Menjelang perhelatan pemilu nasional, ruang publik diramaikan oleh narasi hoaks bermuatan SARA dan disinformasi mendalam (*deepfake*) yang dirancang untuk mendelegitimasi penyelenggara pemilu dan memicu kerusuhan horizontal. Langkah bela negara yang paling efektif dan dapat dilakukan oleh seluruh lapisan masyarakat terdidik adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Partisipasi bela negara di ruang informasi modern menuntut ketahanan kognitif (*cognitive resilience*). Melakukan cek fakta dan memutus rantai transmisi disinformasi melindungi persatuan bangsa dari ancaman perang psikologis yang memecah belah.",
    "reference": "Silabus Resmi TWK BKN — Materi Ancaman Hibrida (*Hybrid Threat*) & Literasi Digital.",
    "options": [
      {
        "label": "A",
        "optionText": "Membalas akun-akun penyebar hoaks tersebut dengan memproduksi narasi kebencian tandingan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menutup akun media sosial pribadi dan tidak peduli terhadap apa pun yang terjadi di masyarakat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menerapkan verifikasi fakta (*fact-checking*), tidak turut menyebarkan berita yang belum terverifikasi, dan mengedukasi lingkungan sekitar tentang bahaya polarisasi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menuntut pemerintah untuk memutuskan seluruh sambungan internet di seluruh wilayah tanah air.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyerahkan penanganan sepenuhnya kepada aparat keamanan tanpa merasa perlu menjaga etika digital sendiri.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Pancasila (Harmoni Sila ke-2 dan Sila ke-5)",
    "difficulty": "SULIT",
    "questionText": "Pemerintah kota berencana menata kawasan bantaran sungai yang rawan banjir bandang. Di kawasan tersebut, terdapat permukiman liar warga miskin kota yang telah berdiri puluhan tahun. Dalam kerangka pengamalan Pancasila, kebijakan relokasi yang selaras dengan nilai keadilan sosial (Sila ke-5) sekaligus kemanusiaan yang adil dan beradab (Sila ke-2) adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Keadilan sosial (Sila ke-5) berorientasi pada kemaslahatan umum (tata ruang anti-banjir), namun tidak boleh mengorbankan harkat martabat kemanusiaan (Sila ke-2). Relokasi yang beradab mewajibkan dialog, penyediaan hunian pengganti yang layak, serta keberlanjutan mata pencaharian warga.",
    "reference": "Silabus Resmi TWK BKN — Materi Pancasila (Harmoni Sila ke-2 dan Sila ke-5).",
    "options": [
      {
        "label": "A",
        "optionText": "Menggusur paksa permukiman dengan alat berat dalam waktu 1x24 jam demi menyelamatkan kota dari bencana banjir.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membiarkan warga tetap tinggal di bantaran sungai demi menghormati hak asasi manusia mereka untuk bertempat tinggal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menyediakan rumah susun sewa sederhana yang layak, sarana mata pencaharian baru, serta dialog musyawarah yang memanusiakan warga terdampak sebelum penataan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memberikan sejumlah uang tunai sekali bayar lalu memutus komunikasi dengan warga yang digusur.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memindahkan seluruh warga ke luar pulau tanpa memberikan jaminan lapangan pekerjaan dan akses pendidikan anak.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Pancasila (Sila ke-4: Demokrasi Musyawarah)",
    "difficulty": "SEDANG",
    "questionText": "Dalam rapat penentuan anggaran pembangunan fasilitas desa, terjadi perbedaan pandangan yang tajam antara kelompok pemuda yang menginginkan pembangunan lapangan olahraga dan kelompok lansia yang memprioritaskan pembangunan posyandu lansia. Kepala Desa yang mengamalkan Sila ke-4 Pancasila sebaiknya...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Esensi Sila ke-4 adalah *\"kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan\"*. Musyawarah mufakat mengutamakan kebijaksanaan akal sehat dan integrasi kepentingan bersama, bukan sekadar tirani mayoritas (*voting cepat*) atau otoriterisme pemimpin.",
    "reference": "Silabus Resmi TWK BKN — Materi Pancasila (Sila ke-4: Demokrasi Musyawarah).",
    "options": [
      {
        "label": "A",
        "optionText": "Langsung melakukan voting terbuka agar keputusan cepat diambil tanpa berlama-lama berdebat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memutuskan sepihak sesuai selera pribadi kepala desa karena kepala desa memegang mandat kepemimpinan tunggal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memfasilitasi musyawarah mufakat untuk mencari titik temu, misalnya dengan mengombinasikan anggaran bertahap atau membangun fasilitas serbaguna terpadu.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Membatalkan kedua usulan tersebut dan mengalihkan anggarannya untuk renovasi kantor kepala desa.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memilih usulan kelompok yang memiliki jumlah anggota paling banyak di desa.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "UUD 1945 (Mekanisme *Checks and Balances*)",
    "difficulty": "SULIT",
    "questionText": "Setelah reformasi dan amandemen UUD NRI Tahun 1945, sistem ketatanegaraan Indonesia tidak lagi menganut prinsip supremasi parlemen (*MPR sebagai lembaga tertinggi negara*), melainkan beralih ke prinsip pemisahan dan pembagian kekuasaan (*checks and balances*). Bukti yuridis konstitusional mekanisme saling mengawasi antara Mahkamah Konstitusi (MK) dan lembaga pembentuk undang-undang (Presiden dan DPR) adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan Pasal 24C ayat (1) UUD 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap Undang-Undang Dasar. Ini adalah instrumen pengawasan yudisial atas produk legislasi DPR dan Presiden.",
    "reference": "Silabus Resmi TWK BKN — Materi UUD 1945 (Mekanisme *Checks and Balances*).",
    "options": [
      {
        "label": "A",
        "optionText": "Presiden dapat membubarkan DPR jika DPR menolak mengesahkan rancangan undang-undang yang diajukan pemerintah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "MK berwenang menguji materi undang-undang yang disahkan oleh DPR dan Presiden terhadap UUD 1945 (*judicial review*).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "DPR berhak membatalkan putusan MK apabila putusan tersebut dinilai merugikan stabilitas politik nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "MK memiliki wewenang untuk memberhentikan Presiden tanpa melalui proses persidangan pemakzulan di MPR.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Presiden berhak menentukan susunan hakim konstitusi tanpa persetujuan DPR dan Mahkamah Agung.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "UUD 1945 (Kedaulatan Rakyat & Negara Hukum)",
    "difficulty": "SEDANG",
    "questionText": "Pasal 1 ayat (2) UUD NRI Tahun 1945 pasca-amandemen berbunyi: *\"Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar\"*. Konsekuensi mendasar dari rumusan pasal tersebut terhadap praktik penyelenggaraan pemerintahan adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Sebelum amandemen, kedaulatan dilakukan sepenuhnya oleh MPR. Setelah amandemen, kedaulatan dilaksanakan *\"menurut Undang-Undang Dasar\"*, yang berarti Indonesia menyatukan prinsip kedaulatan rakyat (demokrasi) dengan prinsip kedaulatan hukum (nomokrasi), di mana kekuasaan dibatasi oleh konstitusi.",
    "reference": "Silabus Resmi TWK BKN — Materi UUD 1945 (Kedaulatan Rakyat & Negara Hukum).",
    "options": [
      {
        "label": "A",
        "optionText": "Rakyat dapat mengambil alih kekuasaan pemerintahan secara langsung kapan saja di luar mekanisme konstitusi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Seluruh kekuasaan negara berada di tangan lembaga perwakilan tanpa batas dan tidak dapat diuji secara hukum.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kedaulatan rakyat tidak lagi bersifat absolut bebas, melainkan dibatasi dan dipandu oleh koridor norma hukum konstitusi (*negara hukum konstitusional*).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Presiden memegang kekuasaan tak terbatas selama memperoleh legitimasi mayoritas dalam pemilihan umum.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "MPR kembali menjadi pemegang kedaulatan rakyat sepenuhnya sebagai lembaga tertinggi negara.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Bhinneka Tunggal Ika (Inklusivitas Sosial)",
    "difficulty": "SEDANG",
    "questionText": "Sebuah instansi pemerintah membuka formasi khusus bagi penyandang disabilitas dalam rekrutmen pegawai. Namun di lingkungan kerja, masih ada pegawai yang meragukan kapasitas kerja rekan disabilitas tersebut dan enggan melibatkannya dalam tugas tim strategis. Implementasi nilai Bhinneka Tunggal Ika yang tepat untuk mengatasi situasi tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Nilai Bhinneka Tunggal Ika mengajarkan penghormatan terhadap martabat kemanusiaan dalam segala spektrum perbedaan (termasuk disabilitas). Keadilan inklusif menuntut pemberian fasilitas ramah disabilitas (*reasonable accommodation*) serta kesetaraan peluang kerja tanpa stigma.",
    "reference": "Silabus Resmi TWK BKN — Materi Bhinneka Tunggal Ika (Inklusivitas Sosial).",
    "options": [
      {
        "label": "A",
        "optionText": "Membiarkan pegawai disabilitas tersebut hanya mengerjakan tugas administrasi ringan tanpa tanggung jawab.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyadari bahwa kebhinekaan mencakup keberagaman kondisi fisik, sehingga instansi wajib menyediakan aksesibilitas yang adil serta memberikan ruang aktualisasi setara berbasis potensi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menuntut pegawai disabilitas tersebut untuk bekerja melampaui batas jam kerja normal agar membuktikan kemampuannya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memisahkan ruang kerja pegawai disabilitas agar tidak mengganggu ritme kerja pegawai lainnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Membatalkan formasi khusus disabilitas pada periode rekrutmen berikutnya demi efisiensi kerja kantor.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "NKRI (Desentralisasi dan Otonomi Daerah)",
    "difficulty": "SULIT",
    "questionText": "Dalam kerangka Negara Kesatuan Republik Indonesia (NKRI), penyelenggaraan pemerintahan memadukan asas desentralisasi dengan asas kesatuan. Hubungan wewenang antara Pemerintah Pusat dan Pemerintah Daerah menurut peraturan perundang-undangan ditegakkan dengan prinsip...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, dalam konteks NKRI, terdapat 6 urusan pemerintahan absolut yang mutlak menjadi kewenangan Pemerintah Pusat: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter dan fiskal nasional, serta Agama. Urusan konkuren lainnya dibagi antara pusat, provinsi, dan kabupaten/kota.",
    "reference": "Silabus Resmi TWK BKN — Materi NKRI (Desentralisasi dan Otonomi Daerah).",
    "options": [
      {
        "label": "A",
        "optionText": "Pemerintah daerah memiliki kedaulatan penuh untuk membuat undang-undang terpisah dari konstitusi nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Daerah otonom berhak menolak kebijakan strategis nasional apabila dirasa tidak menguntungkan pendapatan asli daerah secara instan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Penyerahan urusan pemerintahan konkuren kepada daerah otonom dengan kewenangan mutlak tertentu tetap berada di tangan pemerintah pusat (seperti politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal, dan agama).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Pemerintah pusat memegang seluruh urusan pemerintahan tanpa memberikan kewenangan inisiatif apa pun kepada kepala daerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Daerah otonom diperbolehkan menjalin pakta pertahanan militer secara mandiri dengan negara asing.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kalimat Efektif & Tata Naskah Dinas",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan kalimat dalam draf nota dinas berikut:  \n*\"Berdasarkan daripada hasil rapat koordinasi kemarin memutuskan bahwa daripada anggaran kegiatan sosialisasi tersebut harus segera direvisi ulang kembali secepatnya.\"*\n\nPerbaikan kalimat di atas agar menjadi kalimat yang efektif dan baku adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Kalimat asli memiliki beberapa kelemahan parah:\n1. Rancu fungsi subjek-predikat (frasa preposisional *\"Berdasarkan daripada...\"* diikuti kata kerja transitif *\"memutuskan\"* tanpa subjek yang jelas).\n2. Pleonasme/mubazir kata: *\"berdasarkan daripada\"* (cukup *berdasarkan*), *\"direvisi ulang kembali secepatnya\"* (kata *revisi* sudah bermakna perbaikan/peninjauan kembali).  \nPilihan B memiliki struktur yang jelas: Keterangan (*Berdasarkan hasil rapat...*), Predikat pasif (*diputuskan*), dan Anak Kalimat subjek (*bahwa anggaran... harus segera direvisi*).",
    "reference": "Silabus Resmi TWK BKN — Materi Kalimat Efektif & Tata Naskah Dinas.",
    "options": [
      {
        "label": "A",
        "optionText": "Berdasarkan rapat koordinasi kemarin memutuskan bahwa anggaran kegiatan sosialisasi harus direvisi secepatnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Berdasarkan hasil rapat koordinasi kemarin, diputuskan bahwa anggaran kegiatan sosialisasi tersebut harus segera direvisi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Dari hasil rapat koordinasi kemarin memutuskan anggaran sosialisasi harus segera diubah kembali secepatnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berdasarkan pada hasil rapat koordinasi kemarin memutuskan bahwa kegiatan sosialisasi segera direvisi ulang.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hasil daripada rapat koordinasi kemarin adalah memutuskan revisi anggaran sosialisasi kembali.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ejaan Bahasa Indonesia (EYD V: Huruf Kapital & Tanda Baca)",
    "difficulty": "SEDANG",
    "questionText": "Penulisan ejaan yang tepat sesuai dengan Pedoman Umum Ejaan Bahasa Indonesia (EYD V) terdapat pada kalimat...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "* Pilihan A benar: Penulisan gelar akademik (*Prof. Dr.*, *S.H.*, *M.Hum.*) tepat dengan tanda titik dan koma pemisah; nama jabatan yang diikuti nama instansi resmi menggunakan huruf kapital (*Direktur Jenderal di Kementerian Keuangan Republik Indonesia*).  \n* Pilihan B salah: *\"Jawa barat\"* (seharusnya *Jawa Barat*), *\"selat Madura\"* (seharusnya *Selat Madura*), *\"hari selasa\"* (seharusnya *hari Selasa*).  \n* Pilihan C salah: *\"bahasa inggris\"* (nama bahasa tetap diawali huruf kapital pada nama bangsanya: *bahasa Inggris*).  \n* Pilihan D salah: *\"Artificial intelligence\"* (istilah asing belum miring / *Artificial Intelligence*).  \n* Pilihan E salah: *\"bupati Bogor\"* (seharusnya *Bupati Bogor* karena diikuti nama daerah).",
    "reference": "Silabus Resmi TWK BKN — Materi Ejaan Bahasa Indonesia (EYD V: Huruf Kapital & Tanda Baca).",
    "options": [
      {
        "label": "A",
        "optionText": "Prof. Dr. Hendra Gunawan, S.H., M.Hum. dilantik sebagai Direktur Jenderal di Kementerian Keuangan Republik Indonesia.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Gubernur Jawa barat meresmikan jembatan penyeberangan orang di selat Madura pada hari selasa kemarin.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mereka sedang mempelajari bahasa inggris dan adat istiadat suku Toraja di pedalaman Sulawesi Selatan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kegiatan seminar bertajuk \"Strategi Menghadapi Era Artificial intelligence\" diadakan di aula fakultas hukum.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Surat keputusan nomor: 45/Kpts/2024 ditandatangani oleh bupati Bogor di kantor bupati.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Ide Pokok Paragraf Argumentatif",
    "difficulty": "SEDANG",
    "questionText": "Bacalah paragraf berikut dengan cermat!  \n*Transformasi digital di sektor birokrasi publik sering kali dimaknai secara sempit hanya sebagai digitalisasi dokumen kertas menjadi format PDF atau pembuatan aplikasi gawai baru. Padahal, inti hakiki dari birokrasi digital adalah rekayasa ulang proses bisnis (*business process re-engineering*) agar rantai birokrasi menjadi lebih ramping, transparan, dan berpusat pada kepuasan masyarakat. Tanpa penyederhanaan alur layanan dan perubahan pola pikir aparatur, ribuan aplikasi yang dibangun justru akan menjadi beban redundansi baru yang menyulitkan warga.*\n\nGagasan utama (ide pokok) paragraf tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Paragraf berpola induktif-deduktif dengan penekanan pada bantahan terhadap salah kaprah digitalisasi. Kalimat kedua dan ketiga (*\"Padahal, inti hakiki dari birokrasi digital adalah rekayasa ulang proses bisnis...\"*) merangkum gagasan utama teks.",
    "reference": "Silabus Resmi TWK BKN — Materi Ide Pokok Paragraf Argumentatif.",
    "options": [
      {
        "label": "A",
        "optionText": "Manfaat utama pengalihan dokumen fisik menjadi format digital bagi efisiensi anggaran negara.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kebutuhan biaya operasional yang sangat besar dalam pengadaan ribuan aplikasi di sektor pemerintahan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Hakikat birokrasi digital terletak pada restrukturisasi proses bisnis dan pola pikir, bukan sekadar pelipatgandaan aplikasi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kesulitan masyarakat pedesaan dalam mengakses aplikasi layanan daring yang dibuat pemerintah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Kewajiban bagi seluruh aparatur sipil negara untuk menguasai keterampilan pemrograman komputer.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Kepaduan dan Koherensi Paragraf",
    "difficulty": "SEDANG",
    "questionText": "Perhatikan kalimat-kalimat berikut:  \n(1) Ketahanan pangan nasional menjadi pilar strategis dalam menjaga stabilitas kedaulatan negara.  \n(2) Fluktuasi iklim global dan fenomena El Nino berkepanjangan telah menurunkan produktivitas komoditas padi di sejumlah lumbung pangan domestik.  \n(3) Oleh karena itu, diversifikasi konsumsi pangan lokal non-beras seperti sorgum dan sagu perlu digalakkan secara masif.  \n(4) Harga tiket transportasi antarkota mengalami lonjakan signifikan menjelang masa libur akhir tahun.  \n(5) Sinergi antara riset pertanian modern dan subsidi pupuk tepat sasaran menjadi kunci penguatan swasembada masa depan.  \n\nKalimat yang tidak padu (sumbang) dalam paragraf di atas adalah nomor...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "Paragraf membahas isu ketahanan pangan, dampak iklim, diversifikasi pangan, dan swasembada pertanian (kalimat 1, 2, 3, dan 5). Kalimat (4) tiba-tiba melompat ke topik tarif tiket transportasi liburan, sehingga merusak koherensi paragraf (kalimat sumbang).",
    "reference": "Silabus Resmi TWK BKN — Materi Kepaduan dan Koherensi Paragraf.",
    "options": [
      {
        "label": "A",
        "optionText": "(1)",
        "isCorrect": false,
        "scoreWeight": 0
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
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "(5)",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Diksi & Sinonim Kontekstual",
    "difficulty": "MUDAH",
    "questionText": "Dalam laporan keuangan berkala, auditor mencatat bahwa belanja operasional mengalami *defisit* akibat pembengkakan biaya bahan bakar. Antonim (lawan kata) yang paling tepat untuk kata *defisit* dalam konteks neraca anggaran tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "*Defisit* dalam istilah keuangan berarti kekurangan dalam anggaran belanja (pengeluaran melampaui pendapatan). Lawan kata langsungnya dalam konteks neraca fiskal adalah *surplus* (kelebihan pendapatan melampaui pengeluaran).",
    "reference": "Silabus Resmi TWK BKN — Materi Diksi & Sinonim Kontekstual.",
    "options": [
      {
        "label": "A",
        "optionText": "Likuiditas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Surplus",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Solvabilitas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Inflasi",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Fluktuasi",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  },
  {
    "category": "TWK",
    "topic": "Penalaran Silogisme / Penarikan Simpulan Teks",
    "difficulty": "SULIT",
    "questionText": "Bacalah dua premis berikut dengan saksama!  \n*Premis 1:* Semua aparatur sipil negara yang menduduki jabatan struktural wajib menyerahkan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara transparan.  \n*Premis 2:* Sebagian pejabat di lingkungan Dinas Perhubungan menduduki jabatan struktural.  \n\nSimpulan deduktif yang paling sah dan logis dari kedua premis tersebut adalah...",
    "imageUrl": null,
    "imageAlt": null,
    "explanation": "* Semua A (jabatan struktural) adalah B (wajib LHKPN).  \n* Sebagian C (pejabat Dishub) adalah A (jabatan struktural).  \n* Simpulan silogisme partikular: Sebagian C adalah B (*Sebagian pejabat di lingkungan Dishub wajib menyerahkan LHKPN secara transparan*).",
    "reference": "Silabus Resmi TWK BKN — Materi Penalaran Silogisme / Penarikan Simpulan Teks.",
    "options": [
      {
        "label": "A",
        "optionText": "Semua pejabat di lingkungan Dinas Perhubungan telah menyerahkan LHKPN secara transparan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Sebagian pejabat di lingkungan Dinas Perhubungan wajib menyerahkan LHKPN secara transparan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Ada pejabat yang tidak menduduki jabatan struktural tetapi wajib menyerahkan LHKPN.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Semua orang yang menyerahkan LHKPN adalah pejabat di lingkungan Dinas Perhubungan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pejabat Dinas Perhubungan yang tidak menduduki jabatan struktural dilarang menyerahkan LHKPN.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  }
];
