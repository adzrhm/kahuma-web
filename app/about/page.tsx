import Image from "next/image"

export default function About() {
  return (
    <main>
      {/* ================= INTRO / HERO ================= */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center">
        {/* Background image */}
        <Image
          src="/about.jpg"
          alt="About KAHUMA"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#26523e]/70" />

        {/* Intro content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-white">
          <h1 className="text-4xl md:text-5xl font-semibold">
            About KAHUMA
          </h1>
        </div>
      </section>

      {/* ================= ABOUT CONTENT (ISI LAMA) ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-gray-700 leading-relaxed text-lg">
            KAHUMA adalah konsultan geospasial berskala kecil yang berfokus pada
            penyediaan solusi berbasis Sistem Informasi Geografis (GIS).
            Kami membantu institusi, peneliti, dan pelaku pembangunan dalam
            memahami data spasial secara lebih efektif melalui pendekatan
            analitis dan visualisasi yang informatif.
          </p>

          <p className="mt-6 text-gray-700 leading-relaxed text-lg">
            Dengan latar belakang pemetaan, analisis spasial, dan pengembangan
            WebGIS, KAHUMA berkomitmen untuk menghadirkan solusi yang tepat guna,
            akurat, dan berkelanjutan.
          </p>
        </div>
      </section>
    </main>
  )
}
