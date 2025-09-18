import React from 'react'

export default function AboutSection() {
  return (
    <section id="about" className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">About NOIR</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">NOIR Studio is a boutique fashion house crafting elevated essentials and editorial pieces. We blend classic tailoring with contemporary silhouettes—designed to move with you and stand out in every frame.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-[#1b1416] p-7 sm:p-8 text-white">
          <p className="text-4xl font-extrabold text-[#f7c35f]">15+</p>
          <p className="text-sm text-white/80">Years in fashion</p>
          <p className="mt-3 text-sm text-white/70">From capsule wardrobes to couture projects, our studio has evolved with the industry while preserving craftsmanship.</p>
        </div>
        <div className="rounded-2xl bg-[#1b1416] p-7 sm:p-8 text-white">
          <p className="text-4xl font-extrabold text-[#f7c35f]">300+</p>
          <p className="text-sm text-white/80">Editorial campaigns</p>
          <p className="mt-3 text-sm text-white/70">Partnered with photographers and brands to create iconic looks for magazines and global campaigns.</p>
        </div>
        <div className="rounded-2xl bg-[#1b1416] p-7 sm:p-8 text-white">
          <p className="text-4xl font-extrabold text-[#f7c35f]">24h</p>
          <p className="text-sm text-white/80">Stylist response time</p>
          <p className="mt-3 text-sm text-white/70">Fast consultations and clear guidance to help you choose silhouettes, fabrics, and finishings.</p>
        </div>
      </div>
    </section>
  )
}
