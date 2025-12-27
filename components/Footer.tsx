export default function Footer() {
    return (
      <footer className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 text-center">
          
          <p className="text-lg font-semibold tracking-wide text-slate-900">
            KAHUMA
          </p>
  
          <p className="mt-2 text-sm text-[#26523e]">
            Geospatial & GIS Consulting
          </p>
  
          <p className="mt-6 text-sm text-slate-500">
            © {new Date().getFullYear()} KAHUMA. All rights reserved.
          </p>
        </div>
      </footer>
    )
  }
  