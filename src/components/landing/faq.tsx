import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function LandingFaq() {
  const faqs = [
    {
      question: "Apakah komposisi butir soal dan durasi waktu sesuai standar resmi CAT BKN?",
      answer:
        "Ya, template standar simulasi kami memuat tepat 110 butir soal yang terdiri dari 30 TWK, 35 TIU, dan 45 TKP dengan durasi pengerjaan 100 menit. Batas waktu dihitung secara otoritatif oleh server.",
    },
    {
      question: "Bagaimana cara kerja penilaian pada kategori TKP?",
      answer:
        "Berbeda dengan TWK dan TIU yang dinilai benar/salah (+5 atau 0), setiap opsi jawaban A–E pada TKP memiliki bobot nilai integer bertingkat antara 1 sampai 5 poin. Menjawab opsi paling optimal memberikan 5 poin, dan tidak menjawab memberikan 0 poin.",
    },
    {
      question: "Mengapa kartu pembahasan berstatus tertutup (collapsible) saat hasil ujian pertama kali dimuat?",
      answer:
        "Ini adalah fitur pedagogis khusus kami. Tujuannya adalah mencegah spoiler kunci jawaban agar peserta dapat melihat ringkasan nilai terlebih dahulu dan secara sengaja memilih nomor soal mana yang ingin dikaji pembahasannya secara mandiri.",
    },
    {
      question: "Apakah progres jawaban tetap aman jika koneksi internet terputus di tengah pengerjaan?",
      answer:
        "Ya. Setiap kali Anda memilih atau mengubah opsi jawaban, sistem melakukan autosave progresif ke server dalam waktu < 300 ms. Jika koneksi terputus sesaat, jawaban dicatat sementara di penyimpanan peramban lokal dan disinkronkan kembali saat koneksi pulih.",
    },
    {
      question: "Apakah platform ini menjamin kelulusan peserta dalam seleksi CPNS?",
      answer:
        "Tidak. Platform ini adalah sarana belajar dan simulasi mandiri independen untuk mengukur kesiapan fisik dan mental menghadapi ujian CAT. Kelulusan resmi sepenuhnya ditentukan oleh kemampuan masing-masing peserta dan mekanisme seleksi resmi dari BKN/KemenPANRB.",
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed text-base">
            Informasi lengkap seputar mekanisme simulasi, penilaian bobot, dan teknis pelaksanaan latihan.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3.5">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="rounded-2xl border border-slate-200/90 bg-white px-5 sm:px-6 shadow-subtle hover:border-slate-300 transition-colors"
            >
              <AccordionTrigger className="text-sm sm:text-base font-semibold text-slate-900 hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed pb-4 pt-1">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
