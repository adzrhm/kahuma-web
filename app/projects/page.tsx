import Image from "next/image"

const projects = [
  {
    title: "Land Use Mapping",
    category: "Mapping",
    description:
      "Pemetaan penggunaan lahan berbasis citra satelit dan survei lapangan untuk mendukung perencanaan wilayah.",
    image: "/project-1.jpg",
  },
  {
    title: "Spatial Suitability Analysis",
    category: "Spatial Analysis",
    description:
      "Analisis kesesuaian lahan menggunakan pendekatan multi-kriteria berbasis GIS.",
    image: "/project-2.jpg",
  },
  {
    title: "Interactive WebGIS Platform",
    category: "WebGIS Development",
    description:
      "Pengembangan WebGIS interaktif untuk visualisasi dan pengelolaan data spasial secara online.",
    image: "/project-3.jpg",
  },
]

export default function Projects() {
  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center">
        <Image
          src="/project-bg.jpg"
          alt="KAHUMA Projects"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#26523e]/70" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-white">
          <h1 className="text-4xl md:text-5xl font-semibold">
            Our Projects
          </h1>
          <p className="mt-4 text-lg max-w-2xl text-gray-100">
            Spatial solutions delivered through mapping, analysis, and WebGIS development.
          </p>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-700 leading-relaxed text-lg">
            Setiap proyek KAHUMA dirancang untuk menjawab kebutuhan spesifik klien
            melalui pendekatan geospasial yang akurat dan aplikatif. Berikut
            beberapa contoh proyek yang telah kami kerjakan.
          </p>
        </div>
      </section>

      {/* ================= PROJECT LIST ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <div className="relative h-52">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <span className="text-sm font-medium text-[#26523e]">
                    {project.category}
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 bg-[#26523e] text-white text-center">
        <h2 className="text-3xl font-semibold">
          Have a Similar Project in Mind?
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-gray-200">
          Mari diskusikan kebutuhan pemetaan, analisis spasial, atau pengembangan
          WebGIS untuk proyek Anda.
        </p>

        <button className="mt-8 px-8 py-3 bg-white text-[#26523e] rounded-lg font-medium hover:bg-gray-100 transition">
          Contact Us
        </button>
      </section>
    </main>
  )
}
