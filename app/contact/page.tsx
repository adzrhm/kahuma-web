import Image from "next/image"

export default function Contact() {
  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] min-h-[480px] flex items-center">
        <Image
          src="/contact.jpg"
          alt="Contact KAHUMA"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#26523e]/70" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-white">
          <h1 className="text-4xl md:text-5xl font-semibold">
            Contact Us
          </h1>
          <p className="mt-4 text-lg max-w-2xl text-gray-100">
            Let’s discuss how geospatial data can support your project.
          </p>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-700 leading-relaxed text-lg">
            KAHUMA siap membantu kebutuhan pemetaan, analisis spasial, dan
            pengembangan WebGIS untuk mendukung pengambilan keputusan berbasis
            data.
          </p>
        </div>
      </section>

      {/* ================= CONTACT CONTENT ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Get in Touch
            </h2>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Silakan hubungi kami melalui informasi kontak berikut atau
              kirimkan pesan melalui formulir di samping.
            </p>

            <div className="mt-8 space-y-4 text-gray-700">
              <p>
                <span className="font-medium">Email:</span>{" "}
                hello@kahuma.id
              </p>
              <p>
                <span className="font-medium">Phone:</span>{" "}
                +62 8xx xxxx xxxx
              </p>
              <p>
                <span className="font-medium">Location:</span>{" "}
                Indonesia
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  className="mt-2 w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#26523e]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  className="mt-2 w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#26523e]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="mt-2 w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#26523e]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#26523e] text-white py-3 rounded-lg font-medium hover:bg-[#1f4433] transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
