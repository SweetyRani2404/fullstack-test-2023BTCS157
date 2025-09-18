import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[#1b1416]/70 border-b border-white/10">
      <div className="mx-auto max-w-screen-2xl px-2 sm:px-3 lg:px-4 h-16 flex items-center justify-between">
        <a href="#" className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-[#f7c35f]"></span>
          <span className="font-semibold tracking-widest text-white">NOIR</span>
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-white/80">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href="#contact" className="rounded-full bg-white text-[#1b1416] px-4 py-2 text-sm font-semibold hover:bg-[#f7c35f] transition">Book Now</a>
      </div>
    </header>
  )
}
