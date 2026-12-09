import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function LandingFaq() {
  const faqs = [
    {
      question: "Apakah komposisi soal dan durasinya sama dengan SKD?",
      answer:
        "Ya. Setiap paket memuat 110 soal, yaitu 30 TWK, 35 TIU, dan 45 TKP, dengan waktu pengerjaan 100 menit. Sisa waktu dihitung oleh server, bukan oleh jam di perangkat Anda.",
    },
    {
      question: "Bagaimana cara kerja penilaian pada kategori TKP?",
      answer:
        "TWK dan TIU dinilai benar atau salah: 5 poin atau 0. Pada TKP, setiap opsi A sampai E punya bobot 1 sampai 5 poin. Opsi terbaik bernilai 5, dan soal yang tidak dijawab bernilai 0.",
    },
    {
      question: "Mengapa kartu pembahasan tertutup saat hasil ujian pertama kali dibuka?",
      answer:
        "Agar Anda melihat ringkasan nilai lebih dulu tanpa langsung terpapar kunci jawaban, lalu memilih sendiri soal mana yang ingin dikaji pembahasannya.",
    },
    {
      question: "Apakah progres jawaban tetap aman jika koneksi internet terputus di tengah pengerjaan?",
      answer:
        "Ya. Setiap kali Anda memilih atau mengubah opsi, jawaban langsung dikirim ke server. Jika koneksi terputus sesaat, jawaban dicatat sementara di peramban dan dikirim ulang saat koneksi pulih.",
    },
    {
      question: "Apakah platform ini menjamin kelulusan peserta dalam seleksi CPNS?",
      answer:
        "Tidak. Platform ini adalah sarana latihan mandiri untuk mengukur kesiapan menghadapi ujian CAT. Kelulusan sepenuhnya ditentukan oleh kemampuan peserta dan mekanisme seleksi resmi BKN dan KemenPANRB.",
    },
  ];

  return (
    <section id="faq" className="border-t border-kertas-garis bg-kertas py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <div className="mb-10">
          <h2 className="font-serif text-3xl font-medium leading-[1.15] text-kertas-tinta sm:text-4xl">
            Tanya jawab
          </h2>
          <p className="mt-4 text-base leading-relaxed text-kertas-tinta-2">
            Soal komposisi paket, cara penilaian, dan apa yang terjadi bila koneksi terputus
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full border-t border-kertas-garis">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              value={`item-${idx}`}
              className="border-b border-kertas-garis"
            >
              <AccordionTrigger className="py-5 text-left text-base font-medium text-kertas-tinta hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-kertas-tinta-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
