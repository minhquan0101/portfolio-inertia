import React from 'react'
export default function ProjectCard({ p }) {
  return (
    <a href={p.link} target="_blank" rel="noreferrer"
       className="block rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-lg">
      <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{p.title}</h3>
        <p className="text-sm opacity-80">{p.desc}</p>
      </div>
    </a>
  )
}
