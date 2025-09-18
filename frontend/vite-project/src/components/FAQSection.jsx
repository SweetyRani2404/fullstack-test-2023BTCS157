import React, { useState } from 'react'

const faqs = [
  { q: 'How do I book an appointment?', a: 'Use our contact form below or call our reception. We will confirm your slot by email.' },
  { q: 'Do you offer emergency services?', a: 'Yes, our emergency desk operates 24/7 for urgent cases.' },
  { q: 'Which payment methods are accepted?', a: 'We accept cashless insurance, UPI, and all major cards.' },
  { q: 'Can I bring my own outfits for a shoot?', a: 'Absolutely. Our stylists can mix your pieces with studio wardrobe to complete the look.' },
  { q: 'What is your alteration timeline?', a: 'Standard alterations take 3–5 business days. Express options are available on request.' },
]

export default function FAQSection() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">FAQs</h2>
        <p className="mt-3 text-gray-600 max-w-3xl mx-auto">Everything you need to know about bookings, fittings, and delivery.</p>
      </div>
      <div className="mt-6 divide-y divide-gray-200">
        {faqs.map((item, idx) => (
          <button key={idx} onClick={() => setOpen(open === idx ? -1 : idx)} className="w-full text-left py-4 focus:outline-none">
            <div className="flex items-center justify-between">
              <p className="font-medium text-gray-900">{item.q}</p>
              <span className="text-indigo-600">{open === idx ? '−' : '+'}</span>
            </div>
            {open === idx && <p className="mt-2 text-sm text-gray-600">{item.a}</p>}
          </button>
        ))}
      </div>
    </section>
  )
}
