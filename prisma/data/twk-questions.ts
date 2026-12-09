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
    "explanation": "Nasionalisme ekonomi yang matang melindungi kedaulatan ekonomi secara adil dan solutif. Opsi D benar: standar mutu (SNI) membina daya saing produsen lokal, sedangkan aturan bea masuk melindungi industri nasional dari persaingan curang (*predatory pricing*). Opsi A terlalu ekstrem dan menutup diri dari kemajuan; opsi B bersifat memaksa serta menghukum konsumen; opsi C hanya berupa imbauan tanpa instrumen kebijakan; opsi E menguntungkan pemain asing tanpa jaminan nyata bagi pelaku lokal.",
    "reference": "Silabus Resmi TWK BKN — Materi Nasionalisme Ekonomi & Ketahanan Pasar Lokal.",
    "options": [
      {
        "label": "A",
        "optionText": "Menutup akses seluruh platform perdagangan daring asing selama beberapa tahun agar industri kecil dalam negeri tumbuh tanpa tekanan pesaing luar negeri.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Mewajibkan seluruh pegawai pemerintah mengonsumsi produk UMKM dan memberi sanksi administratif kepada masyarakat yang membeli produk impor melalui platform daring.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mengimbau masyarakat lewat kampanye media sosial agar mencintai produk dalam negeri, sementara mekanisme pasar tetap dibiarkan berjalan tanpa campur tangan kebijakan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menyusun standar mutu (SNI) yang mudah diakses UMKM dan memperketat aturan bea masuk bagi impor yang dijual di bawah harga wajar (*predatory pricing*).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menurunkan pungutan pajak bagi peritel besar asing agar bersedia menampung produk kerajinan lokal di gerai mereka dan membuka kemitraan dengan perajin.",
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
    "explanation": "Nasionalisme Indonesia berpijak pada kesadaran kesatuan nasib (*common destiny*) dan solidaritas kemanusiaan lintas identitas kedaerahan. Opsi A menangkap esensi persatuan dan senasib sepenanggungan yang mengikat seluruh bangsa. Opsi B menilai kesiapan pemerintah daerah, bukan makna aksi relawan; opsi C menggeser fokus ke pencitraan; opsi D mengaitkan aksi spontan dengan kewajiban administratif; opsi E memuat tujuan politik yang tidak menjadi dasar aksi kemanusiaan tersebut.",
    "reference": "Silabus Resmi TWK BKN — Materi Solidaritas Kebangsaan & Penanggulangan Bencana.",
    "options": [
      {
        "label": "A",
        "optionText": "Menunjukkan ikatan persaudaraan sebangsa dan setanah air yang melampaui sekat geografis dan sentimen kedaerahan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membuktikan bahwa pemerintah daerah setempat belum siap menangani kedaruratan sehingga relawan harus mengambil alih peran pemerintah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjadi ajang bagi organisasi kemasyarakatan untuk menaikkan reputasi dan citra publik melalui liputan media nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Merupakan kewajiban administratif yang diatur dalam undang-undang penanggulangan bencana, sehingga relawan bertindak karena perintah regulasi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Bertujuan mencegah potensi perpecahan politik pascabencana yang biasanya muncul ketika bantuan dianggap tidak merata.",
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
    "explanation": "Nasionalisme Indonesia bersifat humanis (sesuai Sila ke-2 dan ajaran Bung Karno: *\"Internasionalisme tidak dapat hidup subur kalau tidak berakar di dalam buminya nasionalisme\"*). Opsi E benar karena mengangkat martabat bangsa di kancah global tanpa merendahkan bangsa lain. Opsi B adalah chauvinisme; opsi A mempertentangkan budaya daerah dan nasional; opsi C bertumpu pada motif ekonomi; opsi D memandang budaya lain sebagai pesaing yang harus dikalahkan.",
    "reference": "Silabus Resmi TWK BKN — Materi Diplomasi Kebudayaan & Prestasi Internasional.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengutamakan budaya daerah di atas budaya nasional demi menarik perhatian juri festival internasional yang menyukai keunikan lokal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menegaskan bahwa kebudayaan Indonesia lebih unggul daripada kebudayaan bangsa-bangsa lain yang bersaing di festival tersebut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mencari keuntungan komersial sebesar-besarnya bagi industri kreatif dalam negeri dari para investor asing yang hadir di festival.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berusaha menandingi pengaruh kebudayaan Barat yang mendominasi industri hiburan dunia melalui karya sinema nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memperkenalkan identitas dan martabat bangsa ke ranah global dengan tetap menghormati kebudayaan lain.",
        "isCorrect": true,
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
    "explanation": "Nasionalisme aparatur menolak patronase dan primordialisme sempit. Opsi C benar: sistem merit (kualifikasi, kompetensi, dan kinerja yang objektif) menjamin keadilan dan menjaga institusi dari sekat kedaerahan. Opsi A masih membiarkan asal daerah menjadi pertimbangan; opsi B menghindari tanggung jawab sebagai penilai; opsi D mengganti satu bentuk primordialisme dengan bentuk lain berupa jatah suku; opsi E berlebihan karena melompati mekanisme internal.",
    "reference": "Silabus Resmi TWK BKN — Materi Penolakan Primordialisme di Lingkungan Kerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Menyetujui usulan tersebut selama kandidat asal daerah itu memiliki kompetensi minimal yang memenuhi syarat kelulusan seleksi administrasi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membiarkan usulan tersebut diputuskan oleh pimpinan tertinggi agar tidak memicu gesekan di antara sesama anggota tim penilai.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menolak usulan tersebut dan menegaskan bahwa promosi jabatan ASN berbasis meritokrasi (kualifikasi, kompetensi, kinerja), bukan asal daerah.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengusulkan agar jabatan dibagi secara bergilir berdasarkan perwakilan suku dan daerah yang ada di kantor demi keadilan antardaerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Melaporkan anggota penilai tersebut langsung ke pihak kepolisian atas dugaan tindak pidana diskriminasi rasial tanpa klarifikasi internal.",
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
    "explanation": "Para pendiri bangsa menunjukkan nasionalisme yang matang: prinsip kedaulatan dipegang teguh, sementara perjuangan fisik dan diplomasi dijalankan terpadu. Opsi B benar karena menangkap fleksibilitas taktik dan kecerdasan rasional itu. Opsi A dan opsi D mengabaikan peran diplomasi; opsi C menafikan peran perjuangan bangsa sendiri; opsi E mengorbankan kedaulatan wilayah, padahal tujuannya justru kedaulatan seutuhnya.",
    "reference": "Silabus Resmi TWK BKN — Materi Sejarah Perjuangan Bangsa (Diplomasi Kedaulatan).",
    "options": [
      {
        "label": "A",
        "optionText": "Perjuangan fisik harus selalu didahulukan daripada jalur perundingan damai dalam menjaga kedaulatan dari penjajah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Fleksibilitas taktik dan kecerdasan rasional para pemimpin demi mencapai tujuan kedaulatan bangsa seutuhnya.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kemerdekaan suatu bangsa dapat diraih dengan menggantungkan nasib sepenuhnya pada mediasi pihak internasional.",
        "isCorrect": false,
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
        "optionText": "Pengorbanan sebagian wilayah kedaulatan dapat dibenarkan demi percepatan perdamaian dengan kekuatan kolonial.",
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
    "explanation": "Nasionalisme tidak sama dengan kepatuhan buta (*blind loyalty*). Opsi A benar: kritik berbasis data atas transparansi negara merupakan kontrol konstruktif (patriotisme korektif), sedangkan ajakan memboikot kewajiban dasar seperti pajak merongrong penyelenggaraan negara dan pelayanan publik. Opsi B menyamakan kritik dengan pembangkangan; opsi C membenarkan boikot tanpa melihat dampaknya bagi layanan publik; opsi D mempersempit kritik hanya pada forum formal; opsi E menyamakan dua sikap yang akibatnya berbeda.",
    "reference": "Silabus Resmi TWK BKN — Materi Patriotisme Kritis vs Disintegrasi.",
    "options": [
      {
        "label": "A",
        "optionText": "Kritik berbasis data adalah patriotisme korektif demi kebaikan bangsa, sedangkan ajakan boikot pajak mengancam kesinambungan negara.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kedua kelompok sama-sama melanggar etika berbangsa karena menentang ketetapan resmi pemerintah dalam pengelolaan anggaran negara.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Ajakan boikot pajak adalah ekspresi nasionalisme murni karena langsung membela kepentingan ekonomi rakyat kecil yang terbebani.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kritik di media sosial tidak bernilai nasionalisme karena tidak disampaikan lewat audiensi tatap muka di lembaga perwakilan rakyat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Keduanya merupakan hak asasi mutlak yang tidak dapat dinilai dari sudut pandang kesetiaan terhadap negara, sehingga setara.",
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
    "explanation": "Standar integritas ASN mewajibkan deklarasi dini atas setiap potensi benturan kepentingan (*conflict of interest*), lalu menghindari pengambilan keputusan (*recusal*). Opsi E benar karena menjaga objektivitas dan legitimasi pengadaan. Opsi A dan opsi D tetap memutuskan dalam posisi berbenturan kepentingan dan menyembunyikannya; opsi B adalah keputusan sepihak yang sama-sama tidak objektif; opsi C menyamarkan hubungan keluarga sehingga menjadi manipulasi.",
    "reference": "Silabus Resmi TWK BKN — Materi Benturan Kepentingan (*Conflict of Interest*).",
    "options": [
      {
        "label": "A",
        "optionText": "Memenangkan perusahaan kakaknya secara diam-diam karena penawarannya memang paling menguntungkan keuangan negara dan sesuai ketentuan administrasi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menggugurkan perusahaan kakaknya sejak awal tanpa mengevaluasi berkasnya agar tidak dicurigai oleh rekan kerja dan peserta lain.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Meminta kakaknya mengganti nama perusahaan dengan nama orang lain agar hubungan keluarga tidak teridentifikasi oleh panitia tender.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Tetap memproses lelang secara profesional dan objektif tanpa perlu memberitahukan hubungan kekerabatan kepada siapa pun.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mendeklarasikan potensi benturan kepentingan kepada atasan dan panitia lelang, lalu mengundurkan diri dari proses evaluasi tender tersebut.",
        "isCorrect": true,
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
    "explanation": "Berdasarkan UU No. 20 Tahun 2001 Jo. UU No. 31/1999 tentang Tindak Pidana Korupsi, penerimaan hadiah yang berhubungan dengan jabatan dan berlawanan dengan kewajiban dianggap gratifikasi. Opsi B benar: pejabat wajib menolak atau melaporkannya ke UPG/KPK paling lambat 30 hari kerja sejak tanggal penerimaan. Opsi A tetap menerima, hanya mengalihkan manfaatnya; opsi C berlindung di balik jeda waktu terbitnya izin; opsi D mengubah bentuk gratifikasi menjadi uang; opsi E menyimpan barang tanpa melapor.",
    "reference": "Silabus Resmi TWK BKN — Materi Gratifikasi Terselubung.",
    "options": [
      {
        "label": "A",
        "optionText": "Menerima parcel tersebut lalu membagikannya kepada tetangga kurang mampu agar manfaatnya dirasakan masyarakat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menolak parcel tersebut atau melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) atau KPK dalam batas waktu yang ditentukan peraturan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menerima kiriman tersebut karena izin pengusaha sudah terbit dua bulan lalu sehingga tidak lagi memengaruhi keputusan dinas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Meminta pengusaha mengganti parcel tersebut dengan uang tunai yang akan disumbangkan langsung ke panti asuhan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyimpan parcel tersebut di kantor dan tidak membawanya pulang ke rumah sampai ada kejelasan dari atasan.",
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
    "explanation": "Opsi D benar: pelaporan lewat kanal resmi WBS menjamin perlindungan identitas pelapor dan memastikan bukti ditindaklanjuti aparat pengawas internal pemerintah (APIP) secara objektif. Opsi A membiarkan penyimpangan; opsi B membocorkan dokumen ke publik tanpa proses hukum yang sah; opsi C menyelesaikan masalah di luar prosedur dan berpotensi menghilangkan bukti; opsi E menambah pelanggaran baru.",
    "reference": "Silabus Resmi TWK BKN — Materi Sistem Pelaporan Pelanggaran (*Whistleblowing*).",
    "options": [
      {
        "label": "A",
        "optionText": "Memilih diam dan mengabaikan temuan tersebut demi menjaga keharmonisan hubungan kerja dan masa depan kariernya di kantor.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyebarkan dokumen dugaan korupsi tersebut ke grup WhatsApp masyarakat umum tanpa mencantumkan identitas dirinya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Membicarakan temuan tersebut langsung dengan bendahara senior agar uangnya dikembalikan secara diam-diam tanpa proses formal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Melaporkan bukti temuan secara rahasia dan objektif melalui kanal *Whistleblowing System* (WBS) resmi inspektorat internal.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memalsukan tanda tangannya sendiri pada berkas berikutnya agar tidak ikut terseret dalam skema manipulasi tersebut.",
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
    "explanation": "Integritas menuntut pemisahan tegas antara urusan pribadi dan kedinasan. Opsi C benar: aset operasional diadakan semata-mata untuk menunjang tugas negara, sehingga pemakaiannya untuk rekreasi pribadi melanggar prinsip akuntabilitas barang milik negara (BMN). Opsi A mengatur siapa pengemudinya, bukan inti pelanggarannya; opsi B dan opsi D hanya dampak sampingan; opsi E menyoroti urusan cuti, bukan penyalahgunaan aset.",
    "reference": "Silabus Resmi TWK BKN — Materi Akuntabilitas Fasilitas dan Waktu Kerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Mobil dinas hanya boleh dikendarai oleh sopir khusus yang ditunjuk instansi, bukan oleh pegawai pemegang kendaraan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menimbulkan kecemburuan sosial di antara tetangga dan rekan kerja yang tidak memiliki kendaraan dinas.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Terjadi penyalahgunaan aset negara yang dibiayai APBN/APBD untuk kepentingan pribadi di luar tugas kedinasan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berisiko mempercepat penyusutan nilai aset kendaraan milik pemerintah daerah akibat pemakaian jarak jauh.",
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
    "explanation": "Loyalitas ASN bukanlah kepatuhan buta kepada atasan yang melanggar hukum, melainkan loyalitas kepada konstitusi dan integritas profesi. Opsi E benar: data faktual yang akurat adalah fondasi akuntabilitas publik dan memungkinkan perbaikan yang valid. Opsi A menjadikan hierarki di atas hukum; opsi B tetap memalsukan data, hanya dalam takaran kecil; opsi C dan opsi D menghindari tanggung jawab tanpa menyelesaikan masalah.",
    "reference": "Silabus Resmi TWK BKN — Materi Kejujuran Data dalam Laporan Kinerja.",
    "options": [
      {
        "label": "A",
        "optionText": "Menuruti instruksi pimpinan karena loyalitas hierarki adalah asas utama dalam tata kelola birokrasi dan memudahkan koordinasi.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menambah angka target secara moderat agar selisihnya tidak terlalu mencolok ketika laporan diaudit oleh pengawas internal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Meminta bagian lain yang menyusun laporan agar dirinya terbebas dari tanggung jawab hukum atas isi laporan tersebut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mengajukan cuti kerja agar tidak perlu menandatangani dokumen pertanggungjawaban akhir tahun yang dipersoalkan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menolak permintaan manipulasi data dan menyajikan data riil apa adanya disertai evaluasi kendala di lapangan.",
        "isCorrect": true,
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
    "explanation": "Integritas dalam pelayanan publik tercermin dari ketegasan menolak pungli/suap dengan tetap menjunjung etika kesopanan, profesionalisme, dan kepatuhan pada SOP. Opsi A memenuhi ketiganya. Opsi B tetap menerima uang yang bukan hak instansi; opsi C melanggar etika pelayanan; opsi D mempercepat proses di luar SOP; opsi E menghukum warga dengan menolak haknya atas layanan.",
    "reference": "Silabus Resmi TWK BKN — Materi Komitmen Antisuap dalam Pelayanan Publik.",
    "options": [
      {
        "label": "A",
        "optionText": "Mengembalikan uang dengan sopan, menjelaskan bahwa layanan tidak dipungut biaya di luar tarif resmi, dan memproses berkas sesuai SOP.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menerima uang tersebut lalu menyimpannya di kas sosial kantor, sementara berkas tetap diproses sesuai antrean normal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menegur warga tersebut dengan nada keras di depan pemohon lain agar menjadi pelajaran bagi pengguna layanan lainnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mempercepat proses permohonan selama tidak ada masyarakat lain yang sedang mengantre di loket pada saat itu.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menolak memproses permohonan warga tersebut seterusnya karena yang bersangkutan telah mencoba melakukan penyuapan.",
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
    "explanation": "Salah satu indikator nilai dasar \"Kesadaran Berbangsa dan Bernegara\" adalah disiplin menaati peraturan perundang-undangan, menghormati hak tenaga kerja, dan berkontribusi dalam sistem fiskal pembangunan nasional. Opsi C benar. Opsi A berkaitan dengan lingkungan hidup, bukan kepatuhan hukum; opsi B bukan makna rela berkorban; opsi D menyangkut ancaman militer; opsi E menyimpang dari makna Pancasila karena tidak ada kaitannya dengan penolakan modal asing.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Kesadaran Berbangsa dan Bernegara.",
    "options": [
      {
        "label": "A",
        "optionText": "Cinta tanah air melalui pelestarian flora dan fauna endemik serta pemeliharaan keanekaragaman hayati nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Rela berkorban demi kepentingan pribadi pemilik usaha di atas kepentingan kelompok usaha lainnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kesadaran berbangsa dan bernegara melalui ketaatan terhadap norma hukum dan kontribusi nyata pada pembangunan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kemampuan awal bela negara secara psikis dalam menghadapi ancaman militer dari negara lain.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Mengamalkan nilai Pancasila, khususnya melalui penolakan terhadap kepemilikan modal asing dalam kegiatan usaha.",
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
    "explanation": "Nelayan lokal merupakan komponen pendukung pertahanan semesta (Sishankamrata). Opsi D benar: memberi informasi maritim yang valid kepada penegak hukum resmi (Bakamla/TNI AL) menjadi wujud cinta tanah air dan bela negara yang terkoordinasi serta berlandaskan hukum. Opsi A dan opsi E bertindak main hakim sendiri dan membahayakan nelayan; opsi B menyerahkan kedaulatan kepada pihak asing; opsi C berkompromi dengan pelanggar hukum.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Cinta Tanah Air & Kedaulatan Sumber Daya.",
    "options": [
      {
        "label": "A",
        "optionText": "Melakukan konfrontasi fisik bersenjata secara langsung dengan kapal asing tersebut di tengah laut demi mengusirnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Berhenti melaut dan menyerahkan pengawasan perairan sepenuhnya kepada pasukan penjaga pantai negara lain.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjalin kesepakatan bagi hasil dengan nelayan asing agar perahu tradisional nelayan lokal tidak diganggu.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Melaporkan koordinat pergerakan kapal asing kepada otoritas keamanan laut (Bakamla/TNI AL).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menenggelamkan kapal asing tersebut dengan alat peledak rakitan secara mandiri tanpa menunggu aparat.",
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
    "explanation": "Rela berkorban untuk bangsa dan negara diwujudkan dengan kesediaan menyumbangkan tenaga, pikiran, dan kenyamanan pribadi demi kemaslahatan masyarakat serta penguatan ketahanan kesehatan di wilayah perbatasan. Opsi B benar. Opsi A berkaitan dengan kesiapan fisik; opsi C dengan ancaman ideologi; opsi D dengan tugas militer; opsi E dengan komitmen internasional. Tidak satu pun menggambarkan pengorbanan dokter tersebut.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Rela Berkorban untuk Bangsa dan Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Kemampuan awal bela negara secara fisik dan jasmani yang ditunjukkan lewat kesiapan menempuh medan berat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Rela berkorban untuk bangsa dengan mendahulukan kepentingan kemanusiaan publik daripada keuntungan pribadi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menjaga kedaulatan ideologi dari ancaman separatisme daerah yang berkembang di wilayah terpencil.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menjalankan kewajiban sebagai komponen cadangan militer dalam sistem pertahanan negara.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Melaksanakan amanat kerja sama internasional di bidang sanitasi dan kesehatan dunia.",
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
    "explanation": "Ancaman terhadap keutuhan negara tidak hanya berupa ancaman fisik, tetapi juga ancaman nir-militer seperti perang proksi (*proxy war*) dan infiltrasi ideologi radikal transnasional. Opsi E benar: menanamkan moderasi dan kesetiaan pada Pancasila merupakan benteng pertahanan ideologi. Opsi A, opsi B, dan opsi C bertumpu pada pendekatan militer atau intelijen yang bukan tugas pendidik; opsi D justru bertentangan dengan semangat persatuan.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Setia pada Pancasila sebagai Ideologi Negara.",
    "options": [
      {
        "label": "A",
        "optionText": "Kesiapsiagaan menghadapi ancaman agresi militer bersenjata dari negara tetangga di wilayah perbatasan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Pelaksanaan fungsi intelijen strategis di lingkungan institusi pendidikan formal untuk memantau peserta didik.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Pembentukan kader milisi cadangan bela negara di kalangan peserta didik di sekolah negeri.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Pengutamaan doktrin primordial demi memperkuat pertahanan identitas lokal dari pengaruh luar.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Penguatan daya tahan ideologis bangsa berlandaskan Pancasila dari ancaman disintegrasi pemikiran.",
        "isCorrect": true,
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
    "explanation": "\"Kemampuan Awal Bela Negara\" mencakup kesiapan psikis dan fisik, kecerdasan intelektual, serta keterampilan profesional yang didedikasikan untuk menangkal ancaman non-militer, dalam kasus ini ancaman siber terhadap kedaulatan data nasional. Opsi C benar. Opsi A dan opsi B bertumpu pada kemampuan militer yang tidak relevan dengan kasus ini; opsi D hanya soal kepatuhan organisasi profesi; opsi E bermotif kepentingan swasta.",
    "reference": "Silabus Resmi TWK BKN — Materi Nilai Dasar: Kemampuan Awal Bela Negara (Keamanan Siber).",
    "options": [
      {
        "label": "A",
        "optionText": "Keahlian intelijen militer lapangan bersenjata modern yang diterapkan dalam operasi pengamanan data.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Kemampuan fisik mengangkat senjata untuk mobilisasi komponen cadangan darat saat terjadi ancaman.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Kompetensi profesional, integritas etis, dan ketahanan psikis dalam melindungi kedaulatan ruang siber negara.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kepatuhan administratif terhadap instruksi serikat pekerja teknologi yang menaungi profesinya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Perlindungan terhadap kepentingan ekonomi perusahaan swasta penyedia server yang bermitra dengan kementerian.",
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
    "explanation": "Bela negara di ruang informasi menuntut ketahanan kognitif (*cognitive resilience*). Opsi A benar: cek fakta, tidak menyebarkan informasi yang belum terverifikasi, dan mengedukasi sekitar memutus rantai disinformasi serta melindungi persatuan. Opsi B memperkeruh suasana dengan narasi keras; opsi C menarik diri dan tidak berkontribusi; opsi D tidak proporsional dan merugikan layanan masyarakat; opsi E melepaskan tanggung jawab pribadi sebagai warga.",
    "reference": "Silabus Resmi TWK BKN — Materi Ancaman Hibrida (*Hybrid Threat*) & Literasi Digital.",
    "options": [
      {
        "label": "A",
        "optionText": "Memeriksa kebenaran informasi (*fact-checking*), tidak ikut menyebarkannya sebelum terverifikasi, dan mengedukasi lingkungan sekitar.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Membalas akun penyebar hoaks dengan narasi tandingan bernada keras agar opini publik tidak dikuasai mereka.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Menutup akun media sosial pribadi dan menjauh dari perbincangan publik sampai suasana menjelang pemilu mereda.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Mendesak pemerintah memutus sementara akses internet di seluruh wilayah selama masa pemilu berlangsung.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Menyerahkan penanganan sepenuhnya kepada aparat keamanan tanpa merasa perlu menjaga etika bermedia digital sendiri.",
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
    "explanation": "Keadilan sosial (Sila ke-5) berorientasi pada kemaslahatan umum (tata ruang anti-banjir), tetapi tidak boleh mengorbankan martabat kemanusiaan (Sila ke-2). Opsi B benar: relokasi beradab mewajibkan dialog, hunian pengganti yang layak, serta keberlanjutan mata pencaharian. Opsi A mengabaikan kemanusiaan; opsi C mengabaikan keselamatan warga dan kepentingan umum; opsi D dan opsi E memindahkan warga tanpa jaminan keberlanjutan hidup.",
    "reference": "Silabus Resmi TWK BKN — Materi Pancasila (Harmoni Sila ke-2 dan Sila ke-5).",
    "options": [
      {
        "label": "A",
        "optionText": "Menggusur paksa permukiman dengan alat berat dalam waktu 1x24 jam demi menyelamatkan kota dari ancaman banjir bandang berikutnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menyediakan rumah susun sewa yang layak, sarana mata pencaharian baru, dan dialog musyawarah dengan warga terdampak sebelum penataan.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Membiarkan warga tetap tinggal di bantaran sungai demi menghormati hak mereka untuk bertempat tinggal, sambil menunggu kondisi membaik.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memberikan uang tunai sekali bayar sebagai ganti rugi lalu mengakhiri komunikasi dengan warga yang dipindahkan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memindahkan seluruh warga ke permukiman di luar pulau tanpa jaminan lapangan pekerjaan dan akses pendidikan anak.",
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
    "explanation": "Esensi Sila ke-4 adalah *\"kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan\"*. Opsi D benar: musyawarah mufakat mengutamakan kebijaksanaan dan titik temu kepentingan bersama. Opsi A dan opsi E mengandalkan suara terbanyak tanpa mencari titik temu; opsi B bersifat otoriter; opsi C mengabaikan aspirasi kedua kelompok.",
    "reference": "Silabus Resmi TWK BKN — Materi Pancasila (Sila ke-4: Demokrasi Musyawarah).",
    "options": [
      {
        "label": "A",
        "optionText": "Langsung melakukan pemungutan suara terbuka agar keputusan segera diambil tanpa perdebatan yang berlarut-larut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Memutuskan sendiri sesuai pertimbangan kepala desa karena jabatan tersebut memegang mandat kepemimpinan tunggal.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Membatalkan kedua usulan dan mengalihkan anggarannya untuk renovasi kantor desa yang dinilai lebih mendesak.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Memfasilitasi musyawarah untuk mencapai mufakat, misalnya dengan anggaran bertahap atau fasilitas serbaguna terpadu.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Memilih usulan dari kelompok yang memiliki jumlah anggota paling banyak di desa tersebut.",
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
    "explanation": "Berdasarkan Pasal 24C ayat (1) UUD 1945, Mahkamah Konstitusi berwenang mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final untuk menguji undang-undang terhadap Undang-Undang Dasar. Opsi E benar: itulah instrumen pengawasan yudisial atas produk legislasi DPR dan Presiden. Opsi A, opsi B, opsi C, dan opsi D menggambarkan kewenangan yang tidak dikenal dalam UUD 1945 pascaamandemen.",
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
        "optionText": "DPR berhak membatalkan putusan MK apabila putusan tersebut dinilai merugikan stabilitas politik nasional.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "MK berwenang memberhentikan Presiden tanpa melalui proses pemakzulan di MPR.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Presiden berhak menentukan susunan hakim konstitusi tanpa persetujuan DPR dan Mahkamah Agung.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "MK berwenang menguji undang-undang yang disahkan DPR dan Presiden terhadap UUD 1945 (*judicial review*).",
        "isCorrect": true,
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
    "explanation": "Sebelum amandemen, kedaulatan dilakukan sepenuhnya oleh MPR. Setelah amandemen, kedaulatan dilaksanakan *\"menurut Undang-Undang Dasar\"*, sehingga prinsip kedaulatan rakyat (demokrasi) berpadu dengan kedaulatan hukum (nomokrasi). Opsi A benar. Opsi B mengabaikan mekanisme konstitusi; opsi C dan opsi D memberi kekuasaan tanpa batas pada satu lembaga; opsi E mengembalikan keadaan sebelum amandemen.",
    "reference": "Silabus Resmi TWK BKN — Materi UUD 1945 (Kedaulatan Rakyat & Negara Hukum).",
    "options": [
      {
        "label": "A",
        "optionText": "Kedaulatan rakyat dijalankan dalam koridor norma konstitusi, sehingga kekuasaan dibatasi hukum (*negara hukum konstitusional*).",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Rakyat dapat mengambil alih kekuasaan pemerintahan secara langsung kapan saja di luar mekanisme konstitusi jika dinilai perlu.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Seluruh kekuasaan negara berada di tangan lembaga perwakilan tanpa batas dan produknya tidak dapat diuji secara hukum.",
        "isCorrect": false,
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
    "explanation": "Nilai Bhinneka Tunggal Ika mengajarkan penghormatan terhadap martabat manusia dalam seluruh spektrum perbedaan, termasuk disabilitas. Opsi D benar: keadilan inklusif menuntut fasilitas ramah disabilitas (*reasonable accommodation*) dan kesetaraan peluang tanpa stigma. Opsi A membatasi peran atas dasar prasangka; opsi B membebani secara tidak adil; opsi C mengucilkan; opsi E menutup akses kerja bagi kelompok tersebut.",
    "reference": "Silabus Resmi TWK BKN — Materi Bhinneka Tunggal Ika (Inklusivitas Sosial).",
    "options": [
      {
        "label": "A",
        "optionText": "Membiarkan pegawai disabilitas tersebut hanya mengerjakan tugas administrasi ringan tanpa tanggung jawab strategis agar tidak terbebani.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Menuntut pegawai disabilitas tersebut bekerja melampaui jam kerja normal untuk membuktikan kemampuannya kepada rekan lain.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Memisahkan ruang kerja pegawai disabilitas agar tidak mengganggu ritme kerja pegawai lainnya di unit tersebut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Menerima bahwa kebhinekaan mencakup keberagaman kondisi fisik, lalu menyediakan aksesibilitas yang layak dan peluang setara berbasis potensi.",
        "isCorrect": true,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Tidak membuka kembali formasi khusus disabilitas pada periode rekrutmen berikutnya demi efisiensi kerja kantor.",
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
    "explanation": "Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, dalam NKRI terdapat 6 urusan pemerintahan absolut yang menjadi kewenangan Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Urusan konkuren dibagi antara pusat, provinsi, dan kabupaten/kota. Opsi C benar. Opsi A dan opsi B melawan asas kesatuan; opsi D meniadakan desentralisasi; opsi E melanggar urusan pertahanan dan politik luar negeri yang absolut.",
    "reference": "Silabus Resmi TWK BKN — Materi NKRI (Desentralisasi dan Otonomi Daerah).",
    "options": [
      {
        "label": "A",
        "optionText": "Pemerintah daerah memiliki kedaulatan penuh untuk membuat undang-undang terpisah dari konstitusi nasional demi kebutuhan daerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "B",
        "optionText": "Daerah otonom berhak menolak kebijakan strategis nasional apabila dinilai tidak menguntungkan pendapatan asli daerah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Urusan konkuren diserahkan kepada daerah otonom, sementara enam urusan absolut tetap menjadi kewenangan pemerintah pusat.",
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
        "optionText": "Daerah otonom diperbolehkan menjalin pakta pertahanan militer secara mandiri dengan negara asing demi keamanan wilayahnya.",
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
    "explanation": "Kalimat asli bermasalah: (1) tidak ada subjek yang jelas karena frasa preposisional \"Berdasarkan daripada...\" diikuti kata kerja \"memutuskan\"; (2) pleonasme pada \"berdasarkan daripada\" dan \"direvisi ulang kembali secepatnya\". Opsi B benar: Keterangan (*Berdasarkan hasil rapat...*), predikat pasif (*diputuskan*), lalu anak kalimat (*bahwa anggaran... harus segera direvisi*). Opsi A, opsi C, dan opsi D masih tanpa subjek; opsi C dan opsi D juga masih mubazir (*kembali secepatnya*, *ulang*); opsi E memuat \"daripada\" yang tidak perlu dan struktur yang janggal.",
    "reference": "Silabus Resmi TWK BKN — Materi Kalimat Efektif & Tata Naskah Dinas.",
    "options": [
      {
        "label": "A",
        "optionText": "Berdasarkan rapat koordinasi kemarin memutuskan bahwa anggaran kegiatan sosialisasi tersebut harus direvisi secepatnya.",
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
        "optionText": "Dari hasil rapat koordinasi kemarin memutuskan bahwa anggaran sosialisasi harus segera diubah kembali secepatnya.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Berdasarkan pada hasil rapat koordinasi kemarin memutuskan bahwa anggaran kegiatan sosialisasi segera direvisi ulang.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Hasil daripada rapat koordinasi kemarin adalah memutuskan bahwa anggaran sosialisasi akan direvisi kembali.",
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
    "explanation": "Opsi A benar: gelar akademik (*Prof. Dr.*, *S.H.*, *M.Hum.*) ditulis dengan tanda titik dan koma pemisah yang tepat, dan nama jabatan yang diikuti nama instansi resmi diawali huruf kapital. Opsi B salah: *Jawa barat* seharusnya *Jawa Barat*, *selat Madura* seharusnya *Selat Madura*, *hari selasa* seharusnya *hari Selasa*. Opsi C salah: *bahasa inggris* seharusnya *bahasa Inggris*. Opsi D salah: *Artificial intelligence* seharusnya *Artificial Intelligence*. Opsi E salah: *bupati Bogor* seharusnya *Bupati Bogor* karena diikuti nama daerah.",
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
        "optionText": "Gubernur Jawa barat meresmikan jembatan penyeberangan orang di selat Madura pada hari selasa kemarin bersama bupati setempat.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Mereka sedang mempelajari bahasa inggris dan adat istiadat suku Toraja di pedalaman Sulawesi Selatan sebagai bahan penelitian.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kegiatan seminar bertajuk \"Strategi Menghadapi Era Artificial intelligence\" diadakan di aula fakultas hukum universitas negeri tersebut.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Surat keputusan nomor: 45/Kpts/2024 ditandatangani oleh bupati Bogor di kantor bupati pada awal tahun anggaran.",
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
    "explanation": "Paragraf berpola induktif-deduktif dengan penekanan pada bantahan terhadap salah kaprah digitalisasi. Kalimat kedua (*\"Padahal, inti hakiki dari birokrasi digital adalah rekayasa ulang proses bisnis...\"*) merangkum gagasan utama. Opsi E benar. Opsi A adalah anggapan sempit yang justru dikritik teks; opsi B dan opsi C hanya detail atau dampak sampingan yang tidak dibahas sebagai pokok; opsi D tidak disebut dalam teks.",
    "reference": "Silabus Resmi TWK BKN — Materi Ide Pokok Paragraf Argumentatif.",
    "options": [
      {
        "label": "A",
        "optionText": "Manfaat utama pengalihan dokumen fisik menjadi format digital bagi efisiensi anggaran negara dan penghematan kertas.",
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
        "optionText": "Kesulitan masyarakat pedesaan dalam mengakses aplikasi layanan daring yang dibuat oleh pemerintah.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Kewajiban bagi seluruh aparatur sipil negara untuk menguasai keterampilan pemrograman komputer dasar.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Birokrasi digital hakikatnya adalah penataan ulang proses bisnis dan pola pikir, bukan sekadar menambah aplikasi.",
        "isCorrect": true,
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
    "explanation": "Paragraf membahas ketahanan pangan, dampak iklim, diversifikasi pangan, dan swasembada pertanian (kalimat 1, 2, 3, dan 5). Opsi D, yaitu kalimat (4), tiba-tiba beralih ke tarif tiket transportasi liburan sehingga merusak koherensi paragraf. Opsi A, opsi B, opsi C, dan opsi E masing-masing masih terkait dengan topik pangan.",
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
    "explanation": "*Defisit* dalam istilah keuangan berarti kekurangan anggaran (pengeluaran melampaui pendapatan). Lawan katanya dalam neraca fiskal adalah *surplus* (pendapatan melampaui pengeluaran), yaitu opsi C. Opsi A dan opsi B berkaitan dengan kemampuan membayar kewajiban, opsi D dengan kenaikan harga umum, dan opsi E dengan naik turunnya nilai; semuanya bukan antonim defisit.",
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
        "optionText": "Solvabilitas",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "C",
        "optionText": "Surplus",
        "isCorrect": true,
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
    "explanation": "Semua A (jabatan struktural) adalah B (wajib LHKPN); sebagian C (pejabat Dishub) adalah A. Simpulan partikular yang sah: sebagian C adalah B, yaitu opsi B. Opsi A menggeneralisasi menjadi 'semua' dan mengubah 'wajib' menjadi 'telah'; opsi C dan opsi E memuat informasi tentang pejabat nonstruktural yang tidak ada dalam premis; opsi D membalik arah premis.",
    "reference": "Silabus Resmi TWK BKN — Materi Penalaran Silogisme / Penarikan Simpulan Teks.",
    "options": [
      {
        "label": "A",
        "optionText": "Semua pejabat di lingkungan Dinas Perhubungan telah menyerahkan LHKPN secara transparan kepada lembaga berwenang.",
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
        "optionText": "Ada pejabat yang tidak menduduki jabatan struktural tetapi tetap wajib menyerahkan LHKPN secara transparan.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "D",
        "optionText": "Semua orang yang menyerahkan LHKPN adalah pejabat di lingkungan Dinas Perhubungan yang menduduki jabatan struktural.",
        "isCorrect": false,
        "scoreWeight": 0
      },
      {
        "label": "E",
        "optionText": "Pejabat Dinas Perhubungan yang tidak menduduki jabatan struktural dilarang menyerahkan LHKPN kepada lembaga berwenang.",
        "isCorrect": false,
        "scoreWeight": 0
      }
    ]
  }
];
