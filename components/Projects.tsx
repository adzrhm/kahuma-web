const services = [
    {
      title: "Pemetaan (Mapping)",
      description:
        "Penyusunan peta tematik dan spasial menggunakan data lapangan, citra satelit, dan data sekunder untuk mendukung perencanaan dan analisis wilayah.",
    },
    {
      title: "Analisis Spasial",
      description:
        "Analisis berbasis GIS seperti kesesuaian lahan, aksesibilitas, overlay spasial, dan pemodelan untuk mendukung pengambilan keputusan.",
    },
    {
      title: "Pengembangan WebGIS",
      description:
        "Pembangunan platform WebGIS interaktif untuk visualisasi dan pengelolaan data spasial secara online.",
    },
  ]
  
  export default function Services() {
    return (
      <section className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-14">
            Our <span className="text-[#26523e]">Services</span>
          </h2>
  
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="
                  group rounded-2xl border border-slate-200 p-8
                  hover:border-[#26523e]/40
                  hover:shadow-xl
                  transition-all duration-300
                "
              >
                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-[#26523e] transition-colors">
                  {service.title}
                </h3>
  
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  