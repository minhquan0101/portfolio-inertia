import React, { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [ok, setOk] = useState(false)

  function handleChange(e){ setForm({ ...form, [e.target.name]: e.target.value }) }
  function handleSubmit(e){
    e.preventDefault()
    const items = JSON.parse(localStorage.getItem('contacts') || '[]')
    items.push({ ...form, createdAt: new Date().toISOString() })
    localStorage.setItem('contacts', JSON.stringify(items))
    setOk(true); setForm({ name:'', email:'', message:'' })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Tên"
        className="w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 outline-none" required/>
      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email"
        className="w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 outline-none" required/>
      <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Lời nhắn"
        className="w-full p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 outline-none" required/>
      <button className="px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
        Lưu
      </button>
      {ok && <p className="text-green-600 text-sm">Đã lưu vào LocalStorage</p>}
    </form>
  )
}
