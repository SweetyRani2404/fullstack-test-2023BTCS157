import React from 'react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden text-white rounded-3xl shadow-lg ring-1 ring-white/10">
      <div className="absolute inset-0 bg-[#1b1416]" />
      {/* Accent shapes */}
      <div className="absolute -left-10 top-20 h-72 w-72 bg-[#f7c35f]/10 blur-2xl rounded-full" />
      <div className="absolute right-0 -bottom-20 h-96 w-96 bg-[#e11d48]/10 blur-3xl rounded-full" />

      <div className="relative mx-auto max-w-screen-2xl px-2 sm:px-3 lg:px-4 py-8 sm:py-14 grid md:grid-cols-[1.1fr_0.9fr] gap-6 md:gap-10 items-center">
        <div>
          <p className="uppercase tracking-widest text-white/60 text-xs">Discover the world of style</p>
          <h1 className="mt-3 text-5xl sm:text-7xl font-extrabold leading-[0.95]">
            Next <span className="italic text-white/90">Chapter</span>
            <br /> Awaits
          </h1>
          <p className="mt-4 text-white/80 max-w-xl">Editorial fashion made personal. Statement silhouettes, rich textures, and a palette that speaks in whispers and shouts.</p>
          <div className="mt-7 flex items-center gap-3">
            <a href="#services" className="inline-flex items-center rounded-full bg-[#f7c35f] text-[#1b1416] px-6 py-3 font-semibold hover:brightness-95">Find a Look</a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">Book a Session</a>
          </div>
        </div>
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-white/10">
          <img src="https://images.unsplash.com/photo-1542204637-e67bc7d41e48?q=80&w=1200&auto=format&fit=crop" alt="Editorial fashion" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b1416]/40" />
        </div>
      </div>
    </section>
  )
}
