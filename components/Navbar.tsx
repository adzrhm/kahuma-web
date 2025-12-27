"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-white shadow-sm" : "bg-transparent"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/kahumaaa.png" alt="KAHUMA Logo" width={36} height={36} />
          <span
            className={`text-lg font-semibold tracking-wide transition-colors
              ${scrolled ? "text-slate-900" : "text-white"}
            `}
          >
            KAHUMA
          </span>
        </Link>

        {/* Desktop Menu */}
        <div
          className={`hidden md:flex gap-8 text-sm tracking-wide transition-colors
            ${scrolled ? "text-slate-700" : "text-white"}
          `}
        >
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item === "Home" ? "" : item.toLowerCase()}`}
              className="relative group"
            >
              <span className="group-hover:text-[#26523e] transition-colors">
                {item}
              </span>
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#26523e] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden focus:outline-none
            ${scrolled ? "text-slate-900" : "text-white"}
          `}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-4 text-slate-700 text-sm font-medium">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <Link
                key={item}
                href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#26523e] transition"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
