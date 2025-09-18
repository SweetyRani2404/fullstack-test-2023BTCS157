import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-14 rounded-3xl bg-[#1b1416] text-white ring-1 ring-white/10">
      <div className="mx-auto max-w-screen-2xl px-2 sm:px-3 lg:px-4 py-10 grid sm:grid-cols-2 gap-6">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm bg-[#f7c35f]"></span>
            <span className="font-semibold tracking-widest">NOIR</span>
          </div>
          <p className="mt-3 text-sm text-white/70 max-w-sm">A modern fashion studio crafting elevated essentials and editorial looks.</p>
        </div>
        <div className="sm:text-right text-sm text-white/70 space-x-4">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
      <div className="border-top border-white/10 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} NOIR Studio. All rights reserved.</div>
    </footer>
  )
}
