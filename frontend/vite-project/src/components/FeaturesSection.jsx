import React from 'react'

const features = [
  { title: 'Crafted with care', desc: 'Hand-finished details and premium fabrics.', more: 'Every stitch is reviewed; trims and lining are selected for comfort and longevity.' },
  { title: 'Sustainable choice', desc: 'Ethically sourced materials and low-impact dyes.', more: 'We prioritize certified mills and small-batch production to reduce waste.' },
  { title: 'Tailored fit', desc: 'Custom sizing options for a flawless silhouette.', more: 'On-body adjustments, hem/waist refinements, and made-to-measure programs.' },
  { title: 'Express delivery', desc: 'Worldwide shipping with hassle-free returns.', more: 'Carefully packed garments and tracked delivery to your door.' },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Why Choose Us</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">Attention to detail, ethical production and designs that last beyond the season.</p>
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
            <h3 className="font-semibold text-gray-900 text-lg">{f.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
            <p className="mt-3 text-sm text-gray-600">{f.more}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
