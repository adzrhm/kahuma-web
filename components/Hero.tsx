export default function Hero() {
    return (
      <section className="relative min-h-screen flex items-center justify-center pt-24">
        
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/sunrise.jpg')" }}
        />
  
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/80" />
  
        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight tracking-tight">
            Empowering Decisions <br />
            <span className="text-white">
              Through Geospatial Intelligence
            </span>
          </h1>
  
          <p className="mt-6 text-lg text-slate-300">
            KAHUMA adalah konsultan GIS yang menyediakan layanan pemetaan,
            analisis spasial, dan pengembangan WebGIS untuk mendukung
            pengambilan keputusan berbasis data.
          </p>
  
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <button className="px-8 py-3 bg-[#26523e] hover:bg-[#3a6b54] text-white rounded-lg font-medium transition">
              Get in Touch
            </button>
  
            <button className="px-8 py-3 border border-white/40 hover:bg-white hover:text-slate-900 rounded-lg font-medium transition">
              Our Services
            </button>
          </div>
        </div>
      </section>
    )
  }
  