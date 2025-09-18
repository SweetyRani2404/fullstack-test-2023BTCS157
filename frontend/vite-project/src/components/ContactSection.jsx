import React, { useState } from 'react'
import { sendEmail, submitContact } from '../lib/api.js'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)
    try {
      await submitContact(form)
      await sendEmail(form)
      setStatus({ ok: true, msg: 'Thanks! We have received your message.' })
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (err) {
      setStatus({ ok: false, msg: err?.message || 'Something went wrong.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 p-6 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Get In Touch</h2>
        <p className="mt-2 text-gray-600">Submit the form and we will email you a confirmation.</p>
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="name" value={form.name} onChange={onChange} placeholder="Your name" className="border rounded-lg p-3 focus:outline-indigo-600" required />
        <input name="email" value={form.email} onChange={onChange} placeholder="Email address" type="email" className="border rounded-lg p-3 focus:outline-indigo-600" required />
        <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" className="border rounded-lg p-3 focus:outline-indigo-600" required />
        <input name="subject" value={form.subject} onChange={onChange} placeholder="Subject" className="border rounded-lg p-3 focus:outline-indigo-600" required />
        <textarea name="message" value={form.message} onChange={onChange} placeholder="Message" className="border rounded-lg p-3 focus:outline-indigo-600 sm:col-span-2" rows={4} required />
        <div className="sm:col-span-2 flex items-center justify-center gap-4">
          <button disabled={loading} className="px-5 py-2.5 rounded-lg bg-[#1b1416] text-white font-semibold hover:bg-black disabled:opacity-60">{loading ? 'Sending...' : 'Submit'}</button>
          {status && (
            <span className={status.ok ? 'text-green-600' : 'text-red-600'}>{status.msg}</span>
          )}
        </div>
      </form>
    </section>
  )
}
