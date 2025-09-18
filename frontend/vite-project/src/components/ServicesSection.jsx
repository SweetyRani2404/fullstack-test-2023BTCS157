import React from 'react'

const services = [
  { title: 'Personal Styling', desc: 'One-on-one sessions to refine your signature look.', icon: '🧥', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=640&auto=format&fit=crop' },
  { title: 'Editorial Shoots', desc: 'Creative direction and wardrobe for campaigns and magazines.', icon: '📸', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=640&auto=format&fit=crop' },
  { title: 'Custom Tailoring', desc: 'Bespoke fits and alterations by master tailors.', icon: '🪡', img: 'https://www.moodfabrics.com/blog/wp-content/uploads/AdobeStock_258604634.jpeg' },
  { title: 'Occasion Wear', desc: 'Curated looks for weddings, galas, and red-carpet events.', icon: '🎞️', img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=640&auto=format&fit=crop' },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Services</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">Boutique experiences designed for modern wardrobes—from everyday essentials to runway moments.</p>
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s) => (
          <div key={s.title} className="h-full rounded-xl border border-gray-100 bg-white overflow-hidden hover:shadow-md transition">
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
              <img src={s.img} alt={s.title} className="h-full w-full object-cover" />
            </div>
            <div className="p-5">
              <div className="text-2xl" aria-hidden>{s.icon}</div>
              <h3 className="mt-2 font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
